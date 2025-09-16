// lib/utils/error-messages.ts
// Supabase 에러 메시지를 사용자 친화적인 한국어 메시지로 변환
// 인증 관련 에러들을 처리하여 적절한 안내 메시지 제공
// 관련 파일: app/signup/actions.ts, app/login/actions.ts

import { AuthError } from '@supabase/supabase-js'

export function getErrorMessage(error: AuthError | Error): string {
  if (error instanceof AuthError) {
    switch (error.message) {
      case 'User already registered':
        return '이미 가입된 이메일 주소입니다'
      case 'Invalid login credentials':
        return '이메일 또는 비밀번호가 올바르지 않습니다'
      case 'Email not confirmed':
        return '이메일 인증을 완료해주세요'
      case 'Password should be at least 6 characters':
        return '비밀번호는 최소 6자 이상이어야 합니다'
      case 'Invalid email':
        return '올바른 이메일 형식이 아닙니다'
      case 'Signup requires a valid password':
        return '유효한 비밀번호를 입력해주세요'
      default:
        return '인증 중 오류가 발생했습니다. 다시 시도해주세요.'
    }
  }

  return '알 수 없는 오류가 발생했습니다. 다시 시도해주세요.'
}
