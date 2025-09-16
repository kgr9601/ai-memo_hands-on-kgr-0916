// app/signup/actions.ts
// 회원가입 서버 액션
// Supabase Auth를 사용하여 회원가입 처리 및 에러 핸들링
// 관련 파일: app/signup/signup-form.tsx, lib/supabase/client.ts, lib/utils/error-messages.ts

'use server'

import { supabase } from '@/lib/supabase/client'
import { redirect } from 'next/navigation'
import { getErrorMessage } from '@/lib/utils/error-messages'

export async function signupAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: '이메일과 비밀번호를 모두 입력해주세요' }
  }

  // Supabase 클라이언트가 설정되지 않은 경우
  if (!supabase) {
    return { 
      error: 'Supabase 설정이 필요합니다. 환경 변수를 확인해주세요.' 
    }
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/callback`
      }
    })

    if (error) {
      return { error: getErrorMessage(error) }
    }

    // 회원가입 성공 시 온보딩 페이지로 리다이렉트
    if (data.user && !data.user.email_confirmed_at) {
      // 이메일 인증이 필요한 경우
      return { success: true, message: '이메일 인증 링크가 전송되었습니다' }
    }

    // 이메일 인증이 불필요한 경우 (자동 확인 설정된 경우)
    redirect('/onboarding')
  } catch (error) {
    console.error('Signup error:', error)
    return { error: '회원가입 중 오류가 발생했습니다. 다시 시도해주세요.' }
  }
}
