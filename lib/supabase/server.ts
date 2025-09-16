// lib/supabase/server.ts
// 서버 사이드 Supabase 클라이언트 설정
// 서버 액션에서 Supabase 서비스 롤 키를 사용하여 안전한 작업 수행
// 관련 파일: lib/supabase/client.ts, app/signup/actions.ts, app/layout.tsx

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

export const supabaseServer = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})
