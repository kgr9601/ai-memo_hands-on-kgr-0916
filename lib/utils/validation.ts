// lib/utils/validation.ts
// 폼 유효성 검사 유틸리티 함수들
// 이메일 형식 검증, 비밀번호 강도 검증 등을 제공
// 관련 파일: app/signup/signup-form.tsx, app/login/login-form.tsx

export interface ValidationResult {
  isValid: boolean
  error?: string
}

export function validateEmail(email: string): ValidationResult {
  if (!email) {
    return { isValid: false, error: '이메일을 입력해주세요' }
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  if (!emailRegex.test(email)) {
    return { isValid: false, error: '올바른 이메일 형식이 아닙니다' }
  }

  return { isValid: true }
}

export function validatePassword(password: string): ValidationResult {
  if (!password) {
    return { isValid: false, error: '비밀번호를 입력해주세요' }
  }

  if (password.length < 8) {
    return { isValid: false, error: '비밀번호는 최소 8자 이상이어야 합니다' }
  }

  // 영문, 숫자, 특수문자 중 2가지 이상 포함
  const hasLetter = /[a-zA-Z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password)
  
  const criteriaCount = [hasLetter, hasNumber, hasSpecial].filter(Boolean).length
  
  if (criteriaCount < 2) {
    return { 
      isValid: false, 
      error: '비밀번호는 영문, 숫자, 특수문자 중 2가지 이상을 포함해야 합니다' 
    }
  }

  return { isValid: true }
}
