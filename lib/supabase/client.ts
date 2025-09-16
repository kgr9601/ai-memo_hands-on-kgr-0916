// lib/supabase/client.ts
// Supabase 클라이언트 설정 파일
// 클라이언트 사이드에서 Supabase 서비스에 접근하기 위한 설정
// 관련 파일: lib/supabase/server.ts, app/signup/page.tsx, app/signup/actions.ts

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// 환경 변수가 설정되지 않은 경우 더미 클라이언트 생성
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
