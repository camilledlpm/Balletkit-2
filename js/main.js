/* BalletKit — menu mobile + AI Lesson Planner */

// ---------- Menu mobile ----------
(function () {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.main-nav');
  if (!burger || !nav) return;
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
})();

// ---------- Vidéo de présentation (hero) ----------
(function () {
  const hero = document.querySelector('.hero');
  const video = document.querySelector('.hero-video');
  const btn = document.querySelector('.play-btn');
  if (!hero || !video || !btn) return;
  btn.addEventListener('click', () => {
    video.controls = true;          // affiche les commandes : pause, volume, plein écran
    video.muted = false;
    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  });
  video.addEventListener('play', () => hero.classList.add('playing'));
  // À la fin, on revient au logo et au bouton
  video.addEventListener('ended', () => {
    hero.classList.remove('playing');
    video.controls = false;
    video.load();
  });
})();

// ---------- AI Lesson Planner ----------
(function () {
  const form = document.getElementById('planner');
  if (!form) return;

  const steps = [...form.querySelectorAll('.step')];
  const dots = [...document.querySelectorAll('.stepper li')];
  const stepName = document.getElementById('step-name');
  const names = ['Your class', 'Your objectives', 'Your preference', 'Your result'];
  let current = 1;

  function show(n) {
    current = n;
    steps.forEach(s => s.classList.toggle('active', Number(s.dataset.step) === n));
    dots.forEach((d, i) => {
      d.classList.toggle('active', i + 1 === n);
      d.classList.toggle('done', i + 1 < n);
    });
    stepName.textContent = names[n - 1];
    if (n > 1 || window.scrollY > 300) document.getElementById('planner-start').scrollIntoView({ behavior: 'smooth' });
  }

  const val = name => (form.querySelector(`input[name="${name}"]:checked`) || {}).value;
  const vals = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(i => i.value);

  // Vérifie les champs obligatoires de l'étape en cours
  function valid(step) {
    const required = { 1: ['age', 'level', 'duration', 'style'], 3: ['atmosphere'] }[step] || [];
    const missing = required.filter(n => !val(n));
    const msg = form.querySelector(`.step[data-step="${step}"] .error`);
    if (msg) msg.textContent = missing.length ? 'Please choose an option in each section.' : '';
    return missing.length === 0;
  }

  form.addEventListener('click', e => {
    const btn = e.target.closest('[data-go]');
    if (!btn) return;
    e.preventDefault();
    const to = Number(btn.dataset.go);
    if (to > current && !valid(current)) return;
    show(to);
  });

  document.getElementById('again').addEventListener('click', e => { e.preventDefault(); form.reset(); show(1); });

  show(1);
})();
