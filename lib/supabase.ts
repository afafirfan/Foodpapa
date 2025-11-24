import 'react-native-url-polyfill/auto'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://lontulkrznzbsuhwmcuc.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxvbnR1bGtyem56YnN1aHdtY3VjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMjA4NjMsImV4cCI6MjA3ODY5Njg2M30.87kydxvTM6-kSV47yyj7TLsanhaqV7LV6HifxcRefQo'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)