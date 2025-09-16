// __tests__/validation.test.ts
// 유효성 검사 함수들의 단위 테스트
// 이메일 형식 검증과 비밀번호 강도 검증 테스트
// 관련 파일: lib/utils/validation.ts, __tests__/signup-form.test.tsx

import { validateEmail, validatePassword } from '@/lib/utils/validation'

describe('validateEmail', () => {
  it('빈 이메일에 대해 오류를 반환해야 함', () => {
    const result = validateEmail('')
    expect(result.isValid).toBe(false)
    expect(result.error).toBe('이메일을 입력해주세요')
  })

  it('올바른 이메일 형식에 대해 유효함을 반환해야 함', () => {
    const result = validateEmail('test@example.com')
    expect(result.isValid).toBe(true)
    expect(result.error).toBeUndefined()
  })

  it('잘못된 이메일 형식에 대해 오류를 반환해야 함', () => {
    const testCases = [
      'invalid-email',
      '@example.com',
      'test@',
      'test@.com',
      'test..test@example.com'
    ]

    testCases.forEach(email => {
      const result = validateEmail(email)
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('올바른 이메일 형식이 아닙니다')
    })
  })
})

describe('validatePassword', () => {
  it('빈 비밀번호에 대해 오류를 반환해야 함', () => {
    const result = validatePassword('')
    expect(result.isValid).toBe(false)
    expect(result.error).toBe('비밀번호를 입력해주세요')
  })

  it('8자 미만 비밀번호에 대해 오류를 반환해야 함', () => {
    const result = validatePassword('1234567')
    expect(result.isValid).toBe(false)
    expect(result.error).toBe('비밀번호는 최소 8자 이상이어야 합니다')
  })

  it('영문, 숫자, 특수문자 중 2가지 이상 포함하지 않은 비밀번호에 대해 오류를 반환해야 함', () => {
    const testCases = [
      'abcdefgh', // 영문만
      '12345678', // 숫자만
      '!@#$%^&*', // 특수문자만
    ]

    testCases.forEach(password => {
      const result = validatePassword(password)
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('비밀번호는 영문, 숫자, 특수문자 중 2가지 이상을 포함해야 합니다')
    })
  })

  it('유효한 비밀번호에 대해 유효함을 반환해야 함', () => {
    const testCases = [
      'password123', // 영문 + 숫자
      'password!@#', // 영문 + 특수문자
      '123456!@#', // 숫자 + 특수문자
      'password123!', // 영문 + 숫자 + 특수문자
    ]

    testCases.forEach(password => {
      const result = validatePassword(password)
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })
  })
})
