'use strict';

(() => {
  const scene = document.createElement('div');
  scene.className = 'ambient-scene';
  scene.setAttribute('aria-hidden', 'true');
  const count = Math.max(3, Math.min(5, Number(document.currentScript.dataset.count) || 4));
  const artwork = { hornet: 'hornet', crawler: 'crawler', fish: 'spirit-fish' };
  const kinds = ['hornet', 'crawler', 'fish'];
  while (kinds.length < count) kinds.push(Math.random() < .5 ? 'crawler' : 'fish');

  // Stagger both margins together so two characters never meet at the same height.
  const gap = 16;
  const freeSpace = 80 - gap * (count - 1);
  const offsets = Array.from({ length: count }, () => Math.random() * freeSpace).sort((a, b) => a - b);
  const sides = ['left', 'right'];
  if (count === 5) sides.push('left', 'right');
  while (sides.length < count) sides.push(Math.random() < .5 ? 'left' : 'right');
  for (const [index, offset] of offsets.entries()) {
    const [kind] = kinds.splice(Math.floor(Math.random() * kinds.length), 1);
    const [side] = sides.splice(Math.floor(Math.random() * sides.length), 1);
    const height = 10 + index * gap + offset;
    const creature = document.createElement('div');
    creature.className = `ambient-creature ambient-${kind} ambient-${side}`;
    creature.style.setProperty('--top', `${height}%`);
    creature.style.setProperty('--offset', `${17 + Math.random() * 66}%`);
    creature.style.setProperty('--scale', kind === 'hornet' ? 1 : .76 + Math.random() * .24);
    creature.style.setProperty('--strip-y', `${33 + Math.random() * 34}%`);
    creature.style.setProperty('--weight', .7 + Math.random() * .6);
    creature.style.setProperty('--duration', `${15 + Math.random() * 9}s`);
    creature.style.setProperty('--delay', `${-Math.random() * 24}s`);
    const pose = document.createElement('div');
    pose.className = 'ambient-pose';
    const img = document.createElement('img');
    img.src = `assets/${artwork[kind]}.png`;
    img.alt = '';
    img.decoding = 'async';
    img.draggable = false;
    pose.append(img);
    creature.append(pose);
    scene.append(creature);
  }
  document.body.prepend(scene);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let preference = null;
  try { preference = localStorage.getItem('ambient-motion'); } catch (_) { /* Optional storage. */ }
  let paused = reducedMotion.matches || preference === 'paused';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ambient-toggle';
  function updateMotion() {
    document.documentElement.classList.toggle('ambient-paused', paused);
    // aria-pressed describes the stable action, rather than a changing label.
    button.textContent = 'Pause background motion';
    button.setAttribute('aria-pressed', String(paused));
    button.disabled = reducedMotion.matches;
    button.title = reducedMotion.matches ? 'Motion is off to match your device settings.' : '';
  }
  button.addEventListener('click', () => {
    paused = !paused;
    preference = paused ? 'paused' : 'playing';
    updateMotion();
    try { localStorage.setItem('ambient-motion', preference); } catch (_) { /* Still works without storage. */ }
  });
  reducedMotion.addEventListener('change', () => {
    paused = reducedMotion.matches || preference === 'paused';
    updateMotion();
  });
  document.addEventListener('visibilitychange', () => {
    scene.classList.toggle('ambient-sleeping', document.hidden);
  });
  updateMotion();
  document.querySelector('footer')?.append(button);
})();
