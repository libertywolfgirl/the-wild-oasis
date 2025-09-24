import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://spkxanpmtpxxocrkhbsc.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwa3hhbnBtdHB4eG9jcmtoYnNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjkyODAzMTcsImV4cCI6MjA0NDg1NjMxN30.UfbPClv_E8uGfjO3OrvSTVn9Enut6j414uCz7Xo__Ug";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
