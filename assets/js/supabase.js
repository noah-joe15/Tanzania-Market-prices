// Use the anon (public) key ONLY. Never put the service_role key in this repo.
const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR-ANON-KEY';

// Each page loads this first:
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function getSessionProfile() {
  const { data: { session } } = await db.auth.getSession();
  if (!session) return null;
  const { data } = await db.from('mp_profiles').select('*').eq('id', session.user.id).single();
  return data;
}

// Redirect away unless signed in with an allowed role
async function requireRole(roles, redirect = 'login.html') {
  const p = await getSessionProfile();
  if (!p || !p.active || !roles.includes(p.role)) { location.href = redirect; return null; }
  return p;
}

const fmtTZS = n => new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS', maximumFractionDigits: 0 }).format(n);
