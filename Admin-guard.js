(async function protectAdminPage() {
  if (!window.zamaDb) {
    window.location.replace('AdminLogin.html');
    return;
  }
  const { data: { session } } = await window.zamaDb.auth.getSession();
  if (!session) {
    sessionStorage.removeItem('zama_admin_logged_in');
    window.location.replace('AdminLogin.html');
  }
})();