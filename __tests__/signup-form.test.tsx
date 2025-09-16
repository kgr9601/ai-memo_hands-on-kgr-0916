// __tests__/signup-form.test.tsx
// 회원가입 폼 컴포넌트의 통합 테스트
// 폼 렌더링, 유효성 검사, 사용자 상호작용 테스트
// 관련 파일: app/signup/signup-form.tsx, __tests__/validation.test.ts

import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SignupForm } from '@/app/signup/signup-form'

// Supabase 액션 모킹
jest.mock('@/app/signup/actions', () => ({
  signupAction: jest.fn()
}))

const mockSignupAction = require('@/app/signup/actions').signupAction

describe('SignupForm', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('폼 요소들이 올바르게 렌더링되어야 함', () => {
    render(<SignupForm />)
    
    expect(screen.getByLabelText('이메일 주소')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호 확인')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '회원가입' })).toBeInTheDocument()
  })

  it('잘못된 이메일 입력 시 오류 메시지가 표시되어야 함', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const emailInput = screen.getByLabelText('이메일 주소')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'invalid-email')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('올바른 이메일 형식이 아닙니다')).toBeInTheDocument()
    })
  })

  it('짧은 비밀번호 입력 시 오류 메시지가 표시되어야 함', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const passwordInput = screen.getByLabelText('비밀번호')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(passwordInput, '123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('비밀번호는 최소 8자 이상이어야 합니다')).toBeInTheDocument()
    })
  })

  it('비밀번호와 비밀번호 확인이 일치하지 않을 때 오류 메시지가 표시되어야 함', async () => {
    const user = userEvent.setup()
    render(<SignupForm />)
    
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(passwordInput, 'password123')
    await user.type(confirmPasswordInput, 'different123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('비밀번호가 일치하지 않습니다')).toBeInTheDocument()
    })
  })

  it('유효한 정보 입력 시 signupAction이 호출되어야 함', async () => {
    const user = userEvent.setup()
    mockSignupAction.mockResolvedValue({ success: true })
    
    render(<SignupForm />)
    
    const emailInput = screen.getByLabelText('이메일 주소')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.type(confirmPasswordInput, 'password123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(mockSignupAction).toHaveBeenCalledWith(expect.any(FormData))
    })
  })

  it('회원가입 성공 시 성공 메시지가 표시되어야 함', async () => {
    const user = userEvent.setup()
    mockSignupAction.mockResolvedValue({ success: true })
    
    render(<SignupForm />)
    
    const emailInput = screen.getByLabelText('이메일 주소')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.type(confirmPasswordInput, 'password123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('회원가입이 완료되었습니다! 이메일로 전송된 인증 링크를 확인해주세요.')).toBeInTheDocument()
    })
  })

  it('회원가입 실패 시 에러 메시지가 표시되어야 함', async () => {
    const user = userEvent.setup()
    mockSignupAction.mockResolvedValue({ error: '이미 가입된 이메일 주소입니다' })
    
    render(<SignupForm />)
    
    const emailInput = screen.getByLabelText('이메일 주소')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.type(confirmPasswordInput, 'password123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('이미 가입된 이메일 주소입니다')).toBeInTheDocument()
    })
  })
})
