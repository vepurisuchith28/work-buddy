import { createClient } from "@supabase/supabase-js";


export const supabase = createClient(
"https://snltcjivvkfbznmpizjs.supabase.co",
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNubHRjaml2dmtmYnpubXBpempzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1NzAzMDYsImV4cCI6MjA4MDE0NjMwNn0.elEkZiHiwFUyUqiqiQQhQJDZhcarGfJrG4bY7UteSSI"
);