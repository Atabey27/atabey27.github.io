'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const emailAddress = 'hello@atabey27.dev';
  const root = document.documentElement;
  const themeButton = $('#themeBtn');
  let savedTheme;
  try { savedTheme = localStorage.getItem('atabey27-theme') || localStorage.getItem('theme'); } catch { /* Storage may be disabled. */ }
  function setTheme(theme, persist = false) {
    root.dataset.theme = theme;
    themeButton.textContent = theme === 'light' ? '☾' : '◐';
    themeButton.setAttribute('aria-label', theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç');
    $('meta[name="theme-color"]').content = theme === 'light' ? '#f5f8ff' : '#03060d';
    if (persist) {
      savedTheme = theme;
      try { localStorage.setItem('atabey27-theme', theme); } catch { /* The current theme still works. */ }
    }
  }
  setTheme(['light', 'dark'].includes(savedTheme) ? savedTheme : 'dark');
  const toggleTheme = () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true);
  themeButton.addEventListener('click', toggleTheme);
  $('#year').textContent = new Date().getFullYear();

  const menu = $('#menuBtn');
  const nav = $('#nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    menu.textContent = open ? '×' : '☰';
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('.nav a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', event => { if (!event.target.closest('.header')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });
  matchMedia('(min-width: 701px)').addEventListener('change', event => { if (event.matches) setMenu(false); });

  const sections = $$('main section[id]');
  const navLinks = $$('.nav a');
  let scrolling = false;
  function updateScroll() {
    const available = root.scrollHeight - innerHeight;
    $('#scrollProgress').style.transform = `scaleX(${available > 0 ? Math.min(1, scrollY / available) : 0})`;
    let active = 'home';
    for (const section of sections) if (section.getBoundingClientRect().top <= innerHeight * .4) active = section.id;
    if (available > 0 && scrollY >= available - 3) active = 'contact';
    navLinks.forEach(link => {
      const selected = link.hash === '#' + active;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
    scrolling = false;
  }
  function scheduleScroll() { if (!scrolling) { scrolling = true; requestAnimationFrame(updateScroll); } }
  addEventListener('scroll', scheduleScroll, { passive: true });
  addEventListener('resize', scheduleScroll, { passive: true });
  updateScroll();
  // Content is visible by default: failed or disabled JavaScript never hides sections.
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!reducedMotion.matches) entry.target.classList.add('reveal');
        reveal.unobserve(entry.target);
      }
    }), { threshold: .12 });
    $$('.project-card,.stack-group,.about-copy,.process-grid article,.contact-form').forEach(item => reveal.observe(item));
  }
  const art = $('.hero-art');
  art.addEventListener('pointermove', event => {
    if (reducedMotion.matches || !matchMedia('(pointer: fine)').matches) return;
    const box = art.getBoundingClientRect();
    art.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - .5) * 7}deg`);
    art.style.setProperty('--rx', `${((event.clientY - box.top) / box.height - .5) * -7}deg`);
  });
  art.addEventListener('pointerleave', () => { art.style.setProperty('--ry', '0deg'); art.style.setProperty('--rx', '0deg'); });

  const phrases = ['build something meaningful', 'flutter build --release', 'docker compose up -d', 'git commit -m "make it better"'];
  const typed = $('#typed');
  let phrase = 0, character = phrases[0].length, deleting = true, typingTimer;
  function type() {
    if (document.hidden || reducedMotion.matches) return;
    const word = phrases[phrase];
    character += deleting ? -1 : 1;
    typed.textContent = word.slice(0, character);
    let delay = deleting ? 35 : 65;
    if (character <= 0) { deleting = false; phrase = (phrase + 1) % phrases.length; delay = 220; }
    else if (!deleting && character >= word.length) { deleting = true; delay = 2400; }
    typingTimer = setTimeout(type, delay);
  }
  function syncTyping() {
    clearTimeout(typingTimer);
    if (reducedMotion.matches) { typed.textContent = phrases[0]; phrase = 0; character = phrases[0].length; deleting = true; }
    else if (!document.hidden) typingTimer = setTimeout(type, 2000);
  }
  document.addEventListener('visibilitychange', syncTyping);
  reducedMotion.addEventListener('change', syncTyping);
  syncTyping();

  $$('.filter').forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    $$('.filter').forEach(filter => { const active = filter === button; filter.classList.toggle('active', active); filter.setAttribute('aria-pressed', String(active)); });
    let count = 0;
    $$('.project-card').forEach(card => { card.hidden = category !== 'all' && card.dataset.cat !== category; if (!card.hidden) count++; });
    $('.projects-grid').classList.toggle('filtered', category !== 'all');
    $('#filterStatus').textContent = `${count} proje gösteriliyor.`;
    scheduleScroll();
  }));

  let toastTimer;
  function toast(message) { clearTimeout(toastTimer); $('#toast').textContent = message; $('#toast').classList.add('show'); toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 3500); }
  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(emailAddress);
      toast('E-posta adresi kopyalandı.');
    } catch {
      // Direct-file and permission-restricted browsers can still copy manually.
      const link = $('.email-row a');
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(link);
      selection.removeAllRanges(); selection.addRange(range);
      link.focus();
      toast('Adres seçildi. Ctrl/Cmd + C ile kopyalayabilirsin.');
    }
  }
  $('#copyEmail').addEventListener('click', copyEmail);

  const commandModal = $('#commandModal');
  const projectModal = $('#projectModal');
  const returnFocus = new WeakMap();
  function openDialog(dialog) {
    if (dialog.open) return;
    $$('dialog[open]').forEach(other => other.close());
    returnFocus.set(dialog, document.activeElement);
    dialog.showModal();
    document.body.classList.add('modal-open');
  }
  $$('dialog').forEach(dialog => {
    $('[data-close]', dialog).addEventListener('click', () => dialog.close());
    let startedOutside = false;
    const outside = event => { const box = dialog.getBoundingClientRect(); return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom; };
    dialog.addEventListener('pointerdown', event => { startedOutside = event.target === dialog && outside(event); });
    dialog.addEventListener('click', event => { if (startedOutside && event.target === dialog && outside(event)) dialog.close(); startedOutside = false; });
    dialog.addEventListener('close', () => {
      if (!$('dialog[open]')) {
        document.body.classList.remove('modal-open');
        returnFocus.get(dialog)?.focus({ preventScroll: true });
      }
    });
  });
  const search = $('#commandSearch');
  const commands = $$('#commandList button');
  let selected = 0;
  const normalize = text => text.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const visibleCommands = () => commands.filter(button => !button.hidden);
  function selectCommand(index) {
    const visible = visibleCommands();
    selected = visible.length ? (index + visible.length) % visible.length : 0;
    commands.forEach(button => button.classList.toggle('selected', button === visible[selected]));
  }
  function filterCommands() {
    const query = normalize(search.value.trim());
    commands.forEach(button => { button.hidden = !normalize(button.textContent).includes(query); });
    $('#commandEmpty').hidden = visibleCommands().length > 0;
    selectCommand(0);
  }
  function openCommands() { search.value = ''; filterCommands(); openDialog(commandModal); search.focus(); }
  $('#cmdBtn').addEventListener('click', openCommands);
  search.addEventListener('input', filterCommands);
  commands.forEach(button => {
    button.addEventListener('focus', () => selectCommand(visibleCommands().indexOf(button)));
    button.addEventListener('click', () => {
      commandModal.close();
      if (button.dataset.target) requestAnimationFrame(() => { location.hash = button.dataset.target; });
      else if (button.dataset.action === 'theme') toggleTheme();
      else if (button.dataset.action === 'copy') copyEmail();
    });
  });
  commandModal.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectCommand(selected + (event.key === 'ArrowDown' ? 1 : -1));
      const current = visibleCommands()[selected];
      current?.scrollIntoView({ block: 'nearest' });
      if (document.activeElement !== search) current?.focus();
    } else if (event.key === 'Enter' && document.activeElement === search) {
      event.preventDefault(); visibleCommands()[selected]?.click();
    }
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); if (commandModal.open) commandModal.close(); else openCommands(); }
  });

  const projects = {
    payroll: {
      title: 'Puantaj Takip', category: 'MOBİL / MESAİ & MAAŞ',
      intro: 'Mesai, maaş, izin ve aylık özetleri tek yerde yöneten mobil uygulama.',
      tags: ['Flutter', 'Dart', 'Firebase', 'Android'],
      problem: 'Çalışma saatleri, fazla mesai ve izinleri ayrı ayrı takip etmek, aylık tabloyu görmeyi zorlaştırıyor.',
      solution: 'İlgili kayıtları tek bir mobil deneyimde bir araya getirerek çalışma düzenini daha anlaşılır hale getirmek.',
      features: ['Puantaj ve çalışma günü takibi', 'Maaş ve fazla mesai hesaplamaları', 'İzin kayıtları ve aylık özetler'],
      note: 'Karttaki arayüz ve tutarlar sunum amaçlıdır. Bu portföye mağaza veya canlı demo bağlantısı eklenmemiştir.'
    },
    server: {
      title: 'Sunucu Yönetim Botu', category: 'SİSTEM / OTOMASYON',
      intro: 'VPS servisleri ve tekrarlayan yönetim görevleri için tek bir otomasyon akışı.',
      tags: ['Python', 'Docker', 'Linux', 'VPS'],
      problem: 'Sunucu yönetiminde aynı kontrolleri ve işlemleri elle tekrarlamak zaman kaybına neden oluyor.',
      solution: 'Servis takibi ve otomasyon görevlerini bir araya getirerek altyapı yönetimini sadeleştirmek.',
      features: ['VPS üzerinde servis takibi', 'Docker tabanlı altyapı', 'Tekrarlayan yönetim işleri için otomasyon'],
      note: 'Karttaki servisler ve Online durumları temsili bir görselleştirmedir; canlı sunucu verisi gösterilmez.'
    },
    portfolio: {
      title: 'Atabey27 Portfolio', category: 'WEB / KİŞİSEL DENEYİM',
      intro: 'Büyük tipografi, özgün proje görselleri ve özenli etkileşimlerle yeniden tasarlanan kişisel portföy.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
      problem: 'Projeleri ve teknik yaklaşımı anlaşılır biçimde sunarken hızlı ve rahat bir gezinme deneyimi sağlamak.',
      solution: 'Framework gerektirmeyen, masaüstü ve mobil ekranlara uyarlanan, semantik bir arayüz geliştirmek.',
      features: ['Kalıcı açık / koyu tema tercihi', 'Kategoriye göre proje filtreleme', 'Ctrl/Cmd + K komut menüsü ve klavye gezinmesi', 'Erişilebilir proje pencereleri ve azaltılmış hareket desteği', 'E-posta taslağı hazırlama ve adres kopyalama'],
      note: 'Bu projeyi şu anda kullanıyorsun. Form, e-posta uygulamasında taslak açar; sunucuya mesaj göndermez.'
    }
  };
  $$('[data-open]').forEach(button => button.addEventListener('click', () => {
    const project = projects[button.dataset.open];
    $('#modalTitle').textContent = project.title;
    $('#modalCategory').textContent = project.category;
    $('#modalText').textContent = project.intro;
    $('#modalProblem').textContent = project.problem;
    $('#modalSolution').textContent = project.solution;
    $('#modalNote').textContent = project.note;
    $('#modalTags').replaceChildren(...project.tags.map(tag => { const span = document.createElement('span'); span.textContent = tag; return span; }));
    $('#modalFeatures').replaceChildren(...project.features.map(feature => { const li = document.createElement('li'); li.textContent = feature; return li; }));
    openDialog(projectModal);
    projectModal.scrollTop = 0;
  }));
  $('#projectContact').addEventListener('click', () => projectModal.close());

  $('#contactForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const message = String(data.get('message')).trim();
    if (!name || !message) { $('#formStatus').textContent = 'Lütfen adını ve mesajını boş bırakma.'; return; }
    const body = `Merhaba Atabey27,\r\n\r\n${message}\r\n\r\nAd: ${name}\r\nE-posta: ${data.get('email')}\r\n`;
    const subject = String(data.get('subject')).replace(/[\r\n]/g, ' ');
    const mailto = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#formStatus').textContent = 'Taslak hazır. E-posta uygulaman açılmazsa adresi kopyalayıp mesajını gönderebilirsin.';
    location.href = mailto;
  });
})();
