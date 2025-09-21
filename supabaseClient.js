import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mabjbnbmglgpdvhwmbdw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hYmpibmJtZ2xncGR2aHdtYmR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0MTc4OTUsImV4cCI6MjA3Mzk5Mzg5NX0.imnK4aUZAwSrRj7mjq23MrwSB2usLMicNE1LVsH3EWI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);