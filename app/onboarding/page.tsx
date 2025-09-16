// app/onboarding/page.tsx
// 온보딩 페이지 - 회원가입 완료 후 사용자가 처음 보는 페이지
// 서비스 소개와 시작하기 안내를 제공
// 관련 파일: app/signup/actions.ts, app/auth/callback/route.ts, app/page.tsx

export default function OnboardingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
            환영합니다! 🎉
          </h1>
          <p className="text-gray-600 mb-8">
            AI 메모장 서비스에 가입해주셔서 감사합니다. 
            이제 똑똑한 메모 관리를 시작해보세요!
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <h3 className="font-medium text-gray-900 mb-2">📝 메모 작성</h3>
            <p className="text-sm text-gray-600">
              텍스트나 음성으로 메모를 작성하세요
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <h3 className="font-medium text-gray-900 mb-2">🤖 AI 요약</h3>
            <p className="text-sm text-gray-600">
              AI가 자동으로 메모를 요약하고 태그를 생성합니다
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <h3 className="font-medium text-gray-900 mb-2">🔍 스마트 검색</h3>
            <p className="text-sm text-gray-600">
              키워드나 내용으로 메모를 빠르게 찾을 수 있습니다
            </p>
          </div>
        </div>
        
        <div className="pt-8">
          <a
            href="/"
            className="inline-flex items-center justify-center w-full px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            메모장 시작하기
          </a>
        </div>
      </div>
    </div>
  )
}
