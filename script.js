(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ─── Scroll Reveal ───
  (function () {
    var reveals = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px 120px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  })();

  // ─── Counter Animation ───
  (function () {
    var counters = document.querySelectorAll('.stat-number[data-count]');
    if (!counters.length) return;
    var animated = false;

    function run() {
      if (animated) return;
      animated = true;
      counters.forEach(function (counter) {
        var target = parseInt(counter.getAttribute('data-count'), 10);
        var suffix = counter.getAttribute('data-suffix') || '';
        if (prefersReducedMotion) {
          counter.textContent = target + suffix;
          return;
        }
        var duration = 1400;
        var startTime = null;

        function step(ts) {
          if (startTime === null) startTime = ts;
          var elapsed = ts - startTime;
          var progress = Math.min(elapsed / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = Math.round(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(step);
          else counter.textContent = target + suffix;
        }
        requestAnimationFrame(step);
      });
    }

    if (!('IntersectionObserver' in window)) { run(); return; }
    var statsSection = document.querySelector('.stats-bar');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(); observer.disconnect(); }
      });
    }, { threshold: 0.25, rootMargin: '0px 0px -10% 0px' });
    observer.observe(statsSection || counters[0]);
  })();

  // ─── FAQ Accordion ───
  (function () {
    function closeAnswer(item) {
      var answer = item.querySelector('.faq-answer');
      answer.style.height = answer.scrollHeight + 'px';
      requestAnimationFrame(function () {
        answer.style.height = '0';
      });
      item.classList.remove('open');
      item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    }

    function openAnswer(item) {
      var answer = item.querySelector('.faq-answer');
      var inner = answer.querySelector('.faq-answer-inner');
      answer.style.height = inner.scrollHeight + 'px';
      answer.addEventListener('transitionend', function onEnd(e) {
        if (e.propertyName !== 'height') return;
        answer.style.height = 'auto';
        answer.removeEventListener('transitionend', onEnd);
      });
      item.classList.add('open');
      item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
    }

    document.querySelectorAll('.faq-question').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.parentElement;
        var isOpen = item.classList.contains('open');

        document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
          closeAnswer(openItem);
        });

        if (!isOpen) openAnswer(item);
      });
    });
  })();

  // ─── Mobile nav drawer ───
  (function () {
    var toggle = document.getElementById('navToggle');
    var drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    function close() {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    function open() {
      document.body.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
    }

    toggle.addEventListener('click', function () {
      if (document.body.classList.contains('nav-open')) close();
      else open();
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  })();

  // ─── Smooth scroll for anchor links ───
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

  // ─── Sticky mobile CTA (aparece após passar o hero, some ao chegar no rodapé) ───
  (function () {
    var sticky = document.getElementById('stickyCta');
    var hero = document.querySelector('.hero');
    var footer = document.querySelector('.footer');
    if (!sticky || !hero || !('IntersectionObserver' in window)) return;

    var heroVisible = true;
    var footerVisible = false;

    function update() {
      var show = !heroVisible && !footerVisible;
      sticky.classList.toggle('visible', show);
      document.body.classList.toggle('sticky-active', show);
    }

    var heroObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { heroVisible = entry.isIntersecting; });
      update();
    }, { threshold: 0 });
    heroObserver.observe(hero);

    if (footer) {
      var footerObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { footerVisible = entry.isIntersecting; });
        update();
      }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
      footerObserver.observe(footer);
    }
  })();

  // ─── Modals ───
  window.abrirModal = function (id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('aberto');
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('.modal-fechar');
    if (closeBtn) closeBtn.focus();
  };
  window.fecharModal = function (id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('aberto');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) window.fecharModal(overlay.id);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.aberto').forEach(function (m) {
        window.fecharModal(m.id);
      });
    }
  });
})();


window.setPlanoToggle = function (modo) {
  var priceEl = document.getElementById('plano-price');
  var economiaEl = document.getElementById('plano-economia');
  var btnMensal = document.getElementById('toggle-mensal');
  var btnAnual = document.getElementById('toggle-anual');
  if (!priceEl) return;
  if (modo === 'anual') {
    priceEl.innerHTML = '12x de R$ <span>147</span>';
    if (economiaEl) economiaEl.style.display = '';
    if (btnMensal) btnMensal.classList.remove('active');
    if (btnAnual) btnAnual.classList.add('active');
  } else {
    priceEl.innerHTML = 'R$ <span>197</span>/mês';
    if (economiaEl) economiaEl.style.display = 'none';
    if (btnMensal) btnMensal.classList.add('active');
    if (btnAnual) btnAnual.classList.remove('active');
  }
};
