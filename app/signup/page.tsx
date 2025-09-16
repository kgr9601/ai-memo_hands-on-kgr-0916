// app/signup/page.tsx
// 회원가입 페이지 메인 컴포넌트
// 이메일/비밀번호 회원가입 폼을 제공하고 Supabase Auth와 연동
// 관련 파일: app/signup/signup-form.tsx, app/signup/actions.ts, lib/supabase/server.ts

import { SignupForm } from './signup-form'
import { redirect } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'

export default async function SignupPage() {
  // 서버사이드에서 세션 체크 (환경 변수가 있는 경우에만)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  
  if (supabaseUrl && supabaseAnonKey) {
    try {
      const cookieStore = await cookies()
      const supabase = createClient(supabaseUrl, supabaseAnonKey, {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          }
        }
      })

      const { data: { session } } = await supabase.auth.getSession()
      
      if (session) {
        redirect('/')
      }
    } catch (error) {
      // 세션 체크 실패 시 계속 진행
      console.log('Session check failed:', error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            계정 생성
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            AI 메모장 서비스에 가입하여 시작하세요
          </p>
        </div>
        <SignupForm />
      </div>
    </div>
  )
}
