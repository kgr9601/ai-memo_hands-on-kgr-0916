// jest.config.js
// Jest 테스트 설정 파일
// React 컴포넌트 및 유틸리티 함수 테스트를 위한 환경 구성
// 관련 파일: __tests__/validation.test.ts, __tests__/signup-form.test.tsx

const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Next.js 앱의 경로 (next.config.js와 .env 파일이 있는 위치)
  dir: './',
})

// Jest에 전달할 사용자 정의 설정
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/$1',
  },
}

module.exports = createJestConfig(customJestConfig)