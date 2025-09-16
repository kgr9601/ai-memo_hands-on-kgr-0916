// jest.setup.js
// Jest 테스트 환경 초기 설정
// Testing Library와 Jest DOM 매처들을 설정
// 관련 파일: jest.config.js, __tests__/signup-form.test.tsx

import '@testing-library/jest-dom'

// Supabase 모킹을 위한 전역 설정
global.fetch = jest.fn()
