// Nastavení online funkcí. Návod je v README.md.
// Bez vyplnění hra funguje normálně (offline, bez účtů a žebříčku).
window.GRIFTER_CFG = {
  supabaseUrl: '',   // např. 'https://abcdefgh.supabase.co'
  supabaseKey: '',   // veřejný klíč (publishable / anon), nikdy ne secret / service_role
  paywall: false     // true = účet nutný, 1 hra denně zdarma, předplatné Hráč / Bez limitu
};
