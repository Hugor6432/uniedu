/* =========================================================
   UNIEDU — Main JavaScript
   ========================================================= */

// ── STORAGE (ilustrativo — sessionStorage) ──
const DB = {
  get(key) {
    try { return JSON.parse(sessionStorage.getItem('uniedu_' + key)) || []; }
    catch { return []; }
  },
  set(key, data) {
    try { sessionStorage.setItem('uniedu_' + key, JSON.stringify(data)); }
    catch { console.warn('Storage indisponível'); }
  },
  push(key, item) {
    const arr = this.get(key);
    item.id = Date.now();
    item.createdAt = new Date().toLocaleString('pt-BR');
    arr.push(item);
    this.set(key, arr);
    return item;
  }
};

// ── TOAST ──
function showToast(msg, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ── MODAL ──
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
  if (e.target.classList.contains('modal-close')) {
    e.target.closest('.modal-overlay')?.classList.remove('open');
  }
});

// ── NAVBAR HAMBURGER ──
document.addEventListener('DOMContentLoaded', () => {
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

  // Active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Animate progress bars on page
  document.querySelectorAll('.progress-bar[data-value]').forEach(bar => {
    setTimeout(() => { bar.style.width = bar.dataset.value + '%'; }, 300);
  });

  // Role selector (login page)
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const role = btn.dataset.role;
      const field = document.getElementById('matricula-label');
      if (field) {
        const labels = { gestor: 'CPF do Gestor', aluno: 'Matrícula', secretaria: 'SIAPE' };
        field.textContent = labels[role] || 'Identificação';
      }
    });
  });
});

// ── FORM VALIDATION ──
function validateField(input) {
  const val = input.value.trim();
  let ok = true;
  if (input.required && !val) ok = false;
  if (input.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) ok = false;
  if (input.dataset.minlen && val.length < +input.dataset.minlen) ok = false;
  input.classList.toggle('error', !ok);
  return ok;
}
function validateForm(form) {
  let ok = true;
  form.querySelectorAll('[required], [data-minlen]').forEach(f => {
    if (!validateField(f)) ok = false;
  });
  return ok;
}
document.addEventListener('blur', e => {
  if (e.target.matches('.form-control')) validateField(e.target);
}, true);

// ── GENERIC FORM SUBMIT ──
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-save]')) return;
  e.preventDefault();
  const form   = e.target;
  const key    = form.dataset.save;
  const msgOk  = form.dataset.msg  || 'Salvo com sucesso!';

  if (!validateForm(form)) {
    showToast('Preencha todos os campos obrigatórios.', 'error');
    return;
  }

  const data = {};
  new FormData(form).forEach((v, k) => { data[k] = v; });
  DB.push(key, data);
  showToast(msgOk, 'success');

  const alertEl = form.querySelector('.alert-success');
  if (alertEl) alertEl.classList.add('show');

  if (form.dataset.reset !== 'false') form.reset();

  // Refresh table if present
  const tableId = form.dataset.table;
  if (tableId && window['renderTable_' + tableId]) {
    window['renderTable_' + tableId]();
  }
});

// ── DELETE ROW ──
document.addEventListener('click', e => {
  if (!e.target.matches('[data-delete]')) return;
  const key = e.target.dataset.delete;
  const id  = +e.target.dataset.id;
  const arr = DB.get(key).filter(i => i.id !== id);
  DB.set(key, arr);
  e.target.closest('tr')?.remove();
  showToast('Registro removido.', 'info');
});
