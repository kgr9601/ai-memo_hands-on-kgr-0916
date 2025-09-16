// app/auth/callback/route.ts
// Supabase 인증 콜백 라우트 핸들러
// 이메일 인증 후 사용자를 적절한 페이지로 리다이렉트
// 관련 파일: app/signup/actions.ts, lib/supabase/client.ts

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/onboarding'

  if (code) {
    try {
      const { error } = await supabase.auth.exchangeCodeForSession(code)
      
      if (!error) {
        // 인증 성공 시 온보딩 페이지로 리다이렉트
        return NextResponse.redirect(`${origin}${next}`)
      }
    } catch (error) {
      console.error('Auth callback error:', error)
    }
  }

  // 인증 실패 시 로그인 페이지로 리다이렉트
  return NextResponse.redirect(`${origin}/login?error=auth_callback_error`)
}
