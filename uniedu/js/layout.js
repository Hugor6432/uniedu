/* =========================================================
   UNIEDU — Nav & Footer Injection
   ========================================================= */

(function () {
  const NAV_HTML = `
<nav class="navbar">
  <div class="nav-inner">
    <a href="index.html" class="nav-brand">
      <div class="badge">UI</div>
      <span>UNIEDU</span>
    </a>
    <button class="nav-hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
    <ul class="nav-menu">
      <li><a href="index.html">🏠 Início</a></li>
      <li><a href="dashboard.html">📊 Dashboard</a></li>
      <li><a href="alunos.html">🎓 Alunos</a></li>
      <li><a href="relatorios.html">📋 Relatórios</a></li>
      <li><a href="bolsas.html">💳 Bolsas</a></li>
      <li><a href="contato.html">✉️ Contato</a></li>
    </ul>
  </div>
</nav>`;

  const FOOTER_HTML = `
<footer>
  <div class="footer-inner">
    <div class="footer-brand">
      <div class="brand-name">UNIEDU</div>
      <p>Plataforma de Integração Educacional entre a Prefeitura de Maricá, SEDUC e Universidade de Vassouras — Campus Maricá.</p>
    </div>
    <div class="footer-links">
      <h4>Páginas</h4>
      <ul>
        <li><a href="index.html">Início</a></li>
        <li><a href="dashboard.html">Dashboard</a></li>
        <li><a href="alunos.html">Alunos</a></li>
        <li><a href="relatorios.html">Relatórios</a></li>
        <li><a href="bolsas.html">Bolsas</a></li>
        <li><a href="contato.html">Contato</a></li>
      </ul>
    </div>
    <div class="footer-links">
      <h4>Institucional</h4>
      <ul>
        <li><a href="#">Prefeitura de Maricá</a></li>
        <li><a href="#">Secretaria de Educação</a></li>
        <li><a href="#">Univassouras Campus Maricá</a></li>
        <li><a href="#">LGPD &amp; Privacidade</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2025 UNIEDU — Todos os direitos reservados.</span>
    <span>Desenvolvido para a disciplina de Gestão de Projetos · <a href="#">Univassouras</a></span>
  </div>
</footer>`;

  document.addEventListener('DOMContentLoaded', () => {
    // Inject nav
    const navPlaceholder = document.getElementById('nav-placeholder');
    if (navPlaceholder) navPlaceholder.outerHTML = NAV_HTML;

    // Inject footer
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) footerPlaceholder.outerHTML = FOOTER_HTML;

    // Re-trigger active link detection after injection
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(a => {
      if (a.getAttribute('href') === currentPage) a.classList.add('active');
    });

    // Re-attach hamburger
    const hamburger = document.querySelector('.nav-hamburger');
    const menu      = document.querySelector('.nav-menu');
    if (hamburger && menu) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        menu.classList.toggle('open');
      });
      menu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          hamburger.classList.remove('open');
          menu.classList.remove('open');
        });
      });
    }
  });
})();
