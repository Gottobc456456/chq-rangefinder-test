/* Compound HQ Ballistics — member account settings.
   Fill these in once the Supabase project exists (Supabase → Project Settings → API).
   The "anon public" key is safe to publish: row-level security keeps each member's data private.
   Leave url/key empty and the app runs in device-only mode (no sign-in button). */
window.CHQ_SUPABASE = {
  url: 'https://gpqdonbsxzvqmcgacwqq.supabase.co',
  key: 'sb_publishable_YlixTtNSyJDyYUqnjTNCpQ_zeJxX0nu',   // publishable key (safe to publish)
  site: 'https://app.compoundhq.com.au',   // where email confirm / password reset links land
  terms: 'https://compoundhq.com.au/ballistics-terms',
  privacy: 'https://compoundhq.com.au/ballistics-privacy'
};
