// ==========================================================================
// Kaviya's 21st Birthday Surprise — Interactive Engine
// ==========================================================================

const TARGET_TZ = 'Asia/Kolkata';
const BIRTH_DATE_STR = '2005-12-06';
const BIRTHDAY_21_DATE_STR = '2026-12-06';
const MIDNIGHT_TIME_STR = '00:00:00';

const REASONS_21 = [
  'The way your smile makes an entire room feel warmer in half a second.',
  'How your voice feels like my favorite song even on the hardest days.',
  'Your kindness — gentle, quiet, and endlessly genuine.',
  'The sparkle in your eyes whenever you talk about something you love.',
  'Because your name, Kaviya, means poetry — and you are my favorite verse.',
  'The comfort of just sitting beside you with nothing needing to be said.',
  'Your strength and grace, even when life tries to test your patience.',
  'How effortlessly you turn small ordinary moments into forever memories.',
  'Your laugh — the most contagious, pure sound in my universe.',
  'The way you care so deeply for the people lucky enough to be in your life.',
  'Every cute expression you make when you’re pretending to be mad.',
  'Your dreaminess and the gentle ambition you carry into your 21st year.',
  'How safe and understood my heart feels whenever I’m talking to you.',
  'The little details you remember that nobody else ever notices.',
  'Your warmth that feels like morning sunlight after a long winter night.',
  'Every inside joke only the two of us will ever understand.',
  'How you inspire me to become kinder, calmer, and better every single day.',
  'The magic of December 6, 2005 — the day heaven sent an angel down.',
  'Your honesty, your softness, and the beautiful heart behind every word.',
  'Because loving you feels as natural as breathing.',
  'For all the tomorrows, adventures, and birthdays still waiting for us at 21 and beyond.'
];

const KAVITHAI_COLLECTION = {
  birthday: [
    {
      tamil: 'குறிஞ்சி பூ மலர்வதை காண\nவருடங்கள் காத்திருக்க தேவையில்லை...\nவருடந்தோறும் உன் பிறந்தநாள் வருவதினால்!\nஇனிய பிறந்தநாள் வாழ்த்துகள் என் தேவதையே!',
      translit: 'Kurinji poo malarvathai kaana\nVarudangal kaathirukka thevaiyillai...\nVarudanthorum un pirandhanaal varuvathinaal!\nIniya pirandhanaal vaazhthugal en devathaiye!',
      meaning: 'We don’t need to wait twelve years to see the rare Kurinji flower bloom—because your birthday arrives every year! Happy birthday, my angel.'
    },
    {
      tamil: 'பூவினம் சேராத பூவொன்று பூமியில் பூத்த நாள் இன்று!\nவானம் சேராத நிலவொன்று மண்ணில் உதித்த நாள் இன்று!\nஎன் உயிரின் மேலானவளுக்கு இனிய பிறந்தநாள் நல்வாழ்த்துகள்!',
      translit: 'Poovinam seraadha poovondru boomiyil pootha naal indru!\nVaanam seraadha nilavondru mannil udhitha naal indru!\nEn uyirin melaanavalukku iniya pirandhanaal nalvaazhthugal!',
      meaning: 'Today is the day a flower belonging to no earthly garden bloomed! Today is the day a moon belonging to no sky descended to earth! Happy birthday to the one more precious than my soul.'
    },
    {
      tamil: 'உன்னுடைய பிறந்த நாளாகி போனதால்...\nஇந்த நாள் எனக்கும் ஒரு ஸ்பெஷல் நாளாகி போனது!\nபிறந்தநாள் வாழ்த்துகள் என் அன்பே!',
      translit: 'Unnudaiya pirandha naalaagi ponadhaal...\nIndha naal enakkum oru special naalaagi ponadhu!\nPirandhanaal vaazhthugal en anbe!',
      meaning: 'Because this day became your birthday, it naturally became the most special day of my life too! Happy birthday, my love.'
    }
  ],
  love: [
    {
      tamil: 'வானத்தை சுற்றும் சூரியனாக\nநான் இருக்க விரும்பவில்லை,\nஉன்னை மட்டும் சுற்றும் நிலவாக\nஇருக்க விரும்புகிறேன்!',
      translit: 'Vaanathai sutrum sooriyanaaga\nNaan irukka virumbavillai,\nUnnai mattum sutrum nilavaaga\nIrukka virumbugiren!',
      meaning: 'I don’t wish to be the sun that worlds revolve around; I only wish to be the moon that revolves around you.'
    },
    {
      tamil: 'என் உயிரோடு இருப்பது எல்லோருக்கும் தெரியும்...\nஆனால், என் உயிரே உன்னோடு இருப்பது\nஉன்னைத் தவிர யாருக்கும் தெரியாது!',
      translit: 'En uyirodu iruppadhu ellorukkum theriyum...\nAanaal, en uyire unnodu iruppadhu\nUnnai thavira yaarukkum theriyaadhu!',
      meaning: 'Everyone knows that I am alive... but nobody except you knows that my very soul lives with you.'
    },
    {
      tamil: 'உன் சிரிப்பு என் நாளை அழகாக்குகிறது,\nஉன் அன்பு என் வாழ்வை பலப்படுத்துகிறது...\nஎன் கனவுகளின் கதாநாயகிக்கு\nஇனிய பிறந்தநாள் வாழ்த்துகள்!',
      translit: 'Un sirippu en naalai azhagaakkugiradhu,\nUn anbu en vaazhvai balappaduthugiradhu...\nEn kanavugalin kadhaanayagikku\nIniya pirandhanaal vaazhthugal!',
      meaning: 'Your smile makes my day beautiful, and your love gives strength to my life... Happy birthday to the leading lady of all my dreams!'
    }
  ],
  kural: [
    {
      tamil: 'உடம்பொடு உயிரிடை என்னமற்று அன்ன\nமடந்தையொடு எம்மிடை நட்பு.\n— திருக்குறள் (1122)',
      translit: 'Udambodu uyiridai ennamatru anna\nMadandhaiyodu emmidai natpu.\n— Thirukkural (1122)',
      meaning: 'Just as the soul and body share an inseparable bond, such is the timeless bond of love between me and my angel.'
    },
    {
      tamil: 'கண்ணொடு கண்ணிணை நோக்கொக்கின் வாய்ச்சொற்கள்\nஎன்ன பயனும் இல.\n— திருக்குறள் (1100)',
      translit: 'Kannodu kanninai nokkokkin vaichorkal\nEnna payanum ila.\n— Thirukkural (1100)',
      meaning: 'When two hearts speak through a single loving glance, spoken words are hardly needed at all.'
    },
    {
      tamil: 'மலரினும் மெல்லிது காமம் சிலர்அதன்\nசெவ்வி தலைப்படு வார்.\n— திருக்குறள் (1289)',
      translit: 'Malarinum mellidhu kaamam silaradhan\nSevvi thalaippadu vaar.\n— Thirukkural (1289)',
      meaning: 'True love is more delicate than the softest blossom—and only those who cherish it gently know its rare beauty.'
    }
  ]
};

// ==========================================================================
// 1. State & Accessibility Helpers
// ==========================================================================

const state = {
  motionReduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  motionUserPaused: false,
  previewMidnight: false,
  musicPlaying: false,
  bgSongDesired: false,
  bgSongDucked: false,
  albumIndex: 0,
  albumSlideIndex: 0,
  albumSlideTimer: null,
  albumMovieMode: false,
  litStars: new Set(),
  currentCategory: 'birthday',
  currentVerseIndex: 0,
  candlesLit: [true, true, true, true, true, true, true],
  wishes: [],
  micStream: null,
  micAnalyser: null,
  micActive: false,
  personalization: {
    sender: 'Your Forever Person',
    note: '',
    gift: ''
  }
};

function isMotionPaused() {
  return state.motionReduced || state.motionUserPaused;
}

function announce(text) {
  const region = document.getElementById('status-announcer');
  if (!region) return;
  region.textContent = '';
  requestAnimationFrame(() => {
    region.textContent = text;
  });
}

// ==========================================================================
// 2. Top-Layer <dialog> Support & Fallbacks (Modern Web Guidance)
// ==========================================================================

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 600))
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function setupDialogs() {
  const dialogs = document.querySelectorAll('dialog.celestial-dialog');

  // Safari fallback for closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dlg of dialogs) {
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dlg);
      });
      dlg.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dlg)) {
          closeTopLayer(dlg);
        }
      });
    }
  }

  for (const dlg of dialogs) {
    dlg.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeTopLayer(dlg);
    });
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
    });
  }

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-dialog');
      const dlg = document.getElementById(targetId);
      if (dlg) closeTopLayer(dlg);
    });
  });
}

// ==========================================================================
// 3. Cosmos Canvas (Stars, Fireworks, Hearts, Sky Lanterns)
// ==========================================================================

const cosmos = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  stars: [],
  particles: [],
  lanterns: [],
  rafId: null
};

function initCosmos() {
  cosmos.canvas = document.getElementById('cosmos-canvas');
  if (!cosmos.canvas) return;
  cosmos.ctx = cosmos.canvas.getContext('2d');

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cosmos.width = window.innerWidth;
    cosmos.height = window.innerHeight;
    cosmos.canvas.width = Math.floor(cosmos.width * dpr);
    cosmos.canvas.height = Math.floor(cosmos.height * dpr);
    cosmos.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cosmos.stars = Array.from({ length: 95 }, () => ({
      x: Math.random() * cosmos.width,
      y: Math.random() * cosmos.height,
      r: Math.random() * 1.7 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.004,
      tint: Math.random() > 0.78 ? '#ffd89b' : Math.random() > 0.55 ? '#ffb5cc' : '#ffffff'
    }));
  };

  resize();
  window.addEventListener('resize', resize);

  const renderFrame = (time) => {
    const ctx = cosmos.ctx;
    ctx.clearRect(0, 0, cosmos.width, cosmos.height);

    // Draw twinkling stars
    for (const s of cosmos.stars) {
      const alpha = isMotionPaused()
        ? 0.65
        : 0.35 + 0.55 * Math.abs(Math.sin(time * 0.001 * s.speed * 60 + s.phase));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw floating sky lanterns
    for (let i = cosmos.lanterns.length - 1; i >= 0; i--) {
      const l = cosmos.lanterns[i];
      if (!isMotionPaused()) {
        l.y -= l.vy;
        l.x += Math.sin(time * 0.001 + l.sway) * 0.35;
      }
      ctx.save();
      ctx.globalAlpha = l.alpha;
      const grad = ctx.createRadialGradient(l.x, l.y, 2, l.x, l.y, 26);
      grad.addColorStop(0, '#fff7d6');
      grad.addColorStop(0.45, '#f4a261');
      grad.addColorStop(1, 'rgba(255, 122, 162, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(l.x, l.y, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffe2a3';
      ctx.beginPath();
      ctx.roundRect(l.x - 7, l.y - 10, 14, 18, 4);
      ctx.fill();
      ctx.restore();

      if (l.y < -60) {
        cosmos.lanterns.splice(i, 1);
      }
    }

    // Draw celebratory particles
    for (let i = cosmos.particles.length - 1; i >= 0; i--) {
      const p = cosmos.particles[i];
      if (!isMotionPaused()) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.alpha -= p.decay;
      } else {
        p.alpha -= 0.025;
      }
      if (p.alpha <= 0) {
        cosmos.particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      if (p.kind === 'heart') {
        ctx.font = `${p.size * 3.4}px serif`;
        ctx.fillText('❤', p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    cosmos.rafId = requestAnimationFrame(renderFrame);
  };

  cosmos.rafId = requestAnimationFrame(renderFrame);

  // Click anywhere (non-interactive surface) to scatter gentle hearts & sparkles
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, input, textarea, dialog, canvas.scratch-canvas')) return;
    if (isMotionPaused()) return;
    spawnBurst(e.clientX, e.clientY, 12, 'heart');
  });
}

function spawnBurst(x, y, count = 24, kind = 'spark') {
  if (isMotionPaused()) return;
  const palette = ['#f4c977', '#ff7aa2', '#ffe2a3', '#ffb5cc', '#c7a4ff'];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = Math.random() * 4.2 + 1.5;
    cosmos.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      gravity: 0.06,
      decay: 0.015 + Math.random() * 0.01,
      alpha: 1,
      size: Math.random() * 2.5 + 1.8,
      color: palette[i % palette.length],
      kind: kind === 'heart' && i % 2 === 0 ? 'heart' : 'spark'
    });
  }
}

function launchFireworksShow(bursts = 5) {
  if (isMotionPaused()) return;
  for (let b = 0; b < bursts; b++) {
    setTimeout(() => {
      const rx = window.innerWidth * (0.2 + Math.random() * 0.6);
      const ry = window.innerHeight * (0.18 + Math.random() * 0.35);
      spawnBurst(rx, ry, 34, 'spark');
    }, b * 260);
  }
}

function launchSkyLantern() {
  if (isMotionPaused()) return;
  cosmos.lanterns.push({
    x: window.innerWidth * (0.25 + Math.random() * 0.5),
    y: window.innerHeight + 20,
    vy: 0.75 + Math.random() * 0.45,
    sway: Math.random() * 10,
    alpha: 0.92
  });
}

// ==========================================================================
// 4. Web Audio Music Box Synth (No external MP3 dependencies!)
// ==========================================================================

const musicBox = {
  ctx: null,
  timer: null,
  step: 0,
  // [freqHz, beats, optionalChordNotes[], optionalLyric]
  melody: [
    // Phrase 1: Happy Birthday to You
    [392.0, 0.75, [130.81, 261.63, 329.63], '🎶 Happy Birthday to You… 🎶'],
    [392.0, 0.25],
    [440.0, 1.0],
    [392.0, 1.0],
    [523.25, 1.0],
    [493.88, 2.0, [196.0, 246.94, 293.66]],

    // Phrase 2: Happy Birthday to You
    [392.0, 0.75, [196.0, 246.94, 349.23], '🎶 Happy Birthday to You… ✨'],
    [392.0, 0.25],
    [440.0, 1.0],
    [392.0, 1.0],
    [587.33, 1.0],
    [523.25, 2.0, [130.81, 261.63, 329.63]],

    // Phrase 3: Happy Birthday Dear Kaviya
    [392.0, 0.75, [130.81, 261.63, 329.63], '🎶 Happy Birthday, Dear Angel Kaviya! 👑'],
    [392.0, 0.25],
    [783.99, 1.0],
    [659.25, 1.0],
    [523.25, 1.0, [174.61, 220.0, 261.63]],
    [493.88, 1.0],
    [440.0, 2.0],

    // Phrase 4: Happy 21st Birthday to You
    [698.46, 0.75, [174.61, 220.0, 349.23], '🎶 Happy 21st Birthday to You! • இனிய பிறந்தநாள் வாழ்த்துகள்! 💖'],
    [698.46, 0.25],
    [659.25, 1.0, [130.81, 261.63, 329.63]],
    [523.25, 1.0],
    [587.33, 1.0, [196.0, 246.94, 293.66]],
    [523.25, 2.6, [130.81, 261.63, 329.63, 392.0]]
  ]
};

function ensureAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!musicBox.ctx) musicBox.ctx = new AudioCtx();
  if (musicBox.ctx.state === 'suspended') {
    musicBox.ctx.resume().catch(() => {});
  }
  return musicBox.ctx;
}

function playMusicBoxNote(freq, durationSec) {
  if (!musicBox.ctx) return;
  const now = musicBox.ctx.currentTime;
  const osc = musicBox.ctx.createOscillator();
  const shimmer = musicBox.ctx.createOscillator();
  const overtone = musicBox.ctx.createOscillator();
  const gain = musicBox.ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  shimmer.type = 'sine';
  shimmer.frequency.setValueAtTime(freq * 1.003, now);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);

  const ringTime = Math.max(0.55, durationSec * 1.25);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + ringTime);

  const shimmerGain = musicBox.ctx.createGain();
  shimmerGain.gain.setValueAtTime(0.05, now);
  shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + ringTime);

  const overtoneGain = musicBox.ctx.createGain();
  overtoneGain.gain.setValueAtTime(0.024, now);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

  osc.connect(gain);
  shimmer.connect(shimmerGain);
  shimmerGain.connect(gain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(musicBox.ctx.destination);

  osc.start(now);
  shimmer.start(now);
  overtone.start(now);
  osc.stop(now + ringTime + 0.05);
  shimmer.stop(now + ringTime + 0.05);
  overtone.stop(now + 0.45);
}

function playHarmonyChord(chordFreqs, durationSec = 1.6) {
  if (!musicBox.ctx || !chordFreqs?.length) return;
  const now = musicBox.ctx.currentTime;
  chordFreqs.forEach((f) => {
    const osc = musicBox.ctx.createOscillator();
    const g = musicBox.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.028, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(g);
    g.connect(musicBox.ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  });
}

function playCelebrationFanfare() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const arpeggio = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  arpeggio.forEach((freq, i) => {
    setTimeout(() => playMusicBoxNote(freq, 0.7), i * 85);
  });
}

function updateMusicButtonUI(isPlaying) {
  const btn = document.getElementById('music-toggle-btn');
  if (!btn) return;
  btn.querySelector('.icon-glyph').textContent = isPlaying ? '🔊' : '🎵';
  btn.querySelector('.btn-label').textContent = isPlaying ? 'Pause Music' : 'Play Music';
  btn.setAttribute('aria-label', isPlaying ? 'Pause birthday music box' : 'Play birthday music box');
}

function getBgSongEl() {
  return document.getElementById('bg-song-audio');
}

async function startBackgroundSong() {
  // Background auto-play disabled; Kannaana Kanne plays inside Chapter 3 of Our Love Album.
}

function pauseBackgroundSong({ userRequested = false } = {}) {
  const audio = getBgSongEl();
  if (audio && !audio.paused) audio.pause();
  if (userRequested) {
    state.bgSongDesired = false;
    state.bgSongDucked = false;
  }
}

function duckBackgroundSong() {
  const audio = getBgSongEl();
  if (audio && !audio.paused) {
    state.bgSongDucked = true;
    audio.pause();
  }
}

function restoreBackgroundSong() {
  // No global background song to restore
}

function scheduleNextMusicNote() {
  if (!state.musicPlaying) return;
  const entry = musicBox.melody[musicBox.step % musicBox.melody.length];
  const [freq, beats, chordFreqs, lyric] = entry;
  const ms = beats * 430;
  playMusicBoxNote(freq, ms / 1000);
  if (chordFreqs) {
    playHarmonyChord(chordFreqs, Math.max(1.3, (ms / 1000) * 1.8));
  }
  if (lyric) {
    const lyricEl = document.getElementById('song-lyric-line');
    if (lyricEl) lyricEl.textContent = lyric;
  }
  musicBox.step += 1;
  musicBox.timer = setTimeout(scheduleNextMusicNote, ms);
}

function startBirthdaySong({ restart = false, withFanfare = false } = {}) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  clearTimeout(musicBox.timer);
  if (restart) musicBox.step = 0;
  state.musicPlaying = true;
  updateMusicButtonUI(true);

  if (withFanfare) {
    playCelebrationFanfare();
    musicBox.timer = setTimeout(scheduleNextMusicNote, 520);
  } else {
    scheduleNextMusicNote();
  }
}

function stopBirthdaySong() {
  state.musicPlaying = false;
  clearTimeout(musicBox.timer);
  updateMusicButtonUI(false);
}

function toggleMusic() {
  if (state.musicPlaying) {
    stopBirthdaySong();
    announce('Birthday music paused.');
  } else {
    startBirthdaySong({ restart: false, withFanfare: false });
    announce('Playing Happy Birthday music box.');
  }
}

// ==========================================================================
// 5. Temporal Countdown & Life Milestones (Modern Web Guidance)
// ==========================================================================

async function ensureTemporal() {
  if (typeof Temporal !== 'undefined') return true;
  try {
    const module = await import('https://esm.sh/temporal-polyfill@0.2.5');
    globalThis.Temporal = module.Temporal;
    return true;
  } catch {
    return false;
  }
}

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

function setCelebrationModeUI(isBirthdayActive) {
  const badgeText = document.getElementById('mode-badge-text');
  const kickerText = document.getElementById('hero-kicker-text');
  const previewBtnText = document.getElementById('preview-btn-text');
  const caption = document.getElementById('countdown-caption');

  if (isBirthdayActive || state.previewMidnight) {
    badgeText.textContent = state.previewMidnight && !isBirthdayActive
      ? 'Midnight Celebration Preview ✨ • Happy 21st!'
      : 'Happy 21st Birthday Today! • Dec 6, 2026';
    kickerText.textContent = 'Happy 21st Birthday,';
    if (previewBtnText) {
      previewBtnText.textContent = state.previewMidnight
        ? 'Back to Advance Countdown'
        : 'Celebration Fireworks';
    }
    if (caption && isBirthdayActive) {
      caption.textContent = 'The midnight bell has rung — welcome to your luminous 21st year, Kaviya!';
    }
  } else {
    badgeText.textContent = 'Advance Birthday Countdown • Dec 6, 2026';
    kickerText.textContent = 'Advance Happy 21st Birthday,';
    if (previewBtnText) previewBtnText.textContent = 'Preview Midnight Fireworks';
  }
}

async function initTemporalCountdown() {
  const hasTemporal = await ensureTemporal();

  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  const aliveEl = document.getElementById('days-alive-text');

  const updateTick = () => {
    if (hasTemporal && typeof Temporal !== 'undefined') {
      const now = Temporal.Now.zonedDateTimeISO(TARGET_TZ);
      const target = Temporal.PlainDate.from(BIRTHDAY_21_DATE_STR)
        .toPlainDateTime(MIDNIGHT_TIME_STR)
        .toZonedDateTime(TARGET_TZ);
      const birth = Temporal.PlainDate.from(BIRTH_DATE_STR)
        .toPlainDateTime(MIDNIGHT_TIME_STR)
        .toZonedDateTime(TARGET_TZ);

      const remaining = now.until(target, { largestUnit: 'day', smallestUnit: 'second' });
      const alive = now.since(birth, { largestUnit: 'day', smallestUnit: 'day' });

      if (remaining.sign <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        setCelebrationModeUI(true);
      } else {
        daysEl.textContent = pad2(remaining.days);
        hoursEl.textContent = pad2(remaining.hours);
        minsEl.textContent = pad2(remaining.minutes);
        secsEl.textContent = pad2(remaining.seconds);
        setCelebrationModeUI(false);
      }

      if (typeof Intl.DurationFormat === 'function') {
        const fmt = new Intl.DurationFormat('en-IN', { style: 'long' });
        aliveEl.textContent = `${fmt.format(alive)} of light ✨`;
      } else {
        aliveEl.textContent = `${alive.days.toLocaleString()} days of light ✨`;
      }
      return;
    }

    // Offline fallback only when Temporal CDN cannot be reached
    const nowMs = Date.now();
    const targetMs = Date.parse('2026-12-06T00:00:00+05:30');
    const birthMs = Date.parse('2005-12-06T00:00:00+05:30');
    const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
    const daysAlive = Math.floor((nowMs - birthMs) / 86400000);

    daysEl.textContent = pad2(diffSec / 86400);
    hoursEl.textContent = pad2((diffSec % 86400) / 3600);
    minsEl.textContent = pad2((diffSec % 3600) / 60);
    secsEl.textContent = pad2(diffSec % 60);
    aliveEl.textContent = `${daysAlive.toLocaleString()} days of light ✨`;
    setCelebrationModeUI(diffSec <= 0);
  };

  updateTick();
  setInterval(updateTick, 1000);
}

// ==========================================================================
// 6. 21 Stars Constellation Deck
// ==========================================================================

function renderStarsGrid() {
  const grid = document.getElementById('stars-grid');
  const progress = document.getElementById('stars-progress-text');
  if (!grid) return;

  grid.innerHTML = '';
  REASONS_21.forEach((reason, index) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    const isLit = state.litStars.has(index);
    btn.className = `star-card-btn${isLit ? ' is-lit' : ''}`;
    btn.setAttribute('aria-pressed', String(isLit));
    btn.innerHTML = `
      <span class="star-card-head">
        <span>Star #${index + 1}</span>
        <span aria-hidden="true">${isLit ? '✦' : '✧'}</span>
      </span>
      <span class="star-card-text">${isLit ? reason : 'Tap to light this star for Kaviya'}</span>
    `;
    btn.addEventListener('click', (e) => {
      if (state.litStars.has(index)) {
        state.litStars.delete(index);
      } else {
        state.litStars.add(index);
        const rect = btn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16, 'spark');
      }
      renderStarsGrid();
      if (state.litStars.size === REASONS_21.length) {
        launchFireworksShow(4);
        announce('All 21 stars in Kaviya’s sky are illuminated!');
      }
    });
    li.appendChild(btn);
    grid.appendChild(li);
  });

  if (progress) {
    progress.textContent = `${state.litStars.size} of ${REASONS_21.length} stars lit`;
  }
}

// ==========================================================================
// 7. Tamil Kavithai Sanctuary
// ==========================================================================

function renderKavithai() {
  const list = KAVITHAI_COLLECTION[state.currentCategory];
  const item = list[state.currentVerseIndex % list.length];
  const tamilEl = document.getElementById('kavithai-tamil');
  const translitEl = document.getElementById('kavithai-translit');
  const meaningEl = document.getElementById('kavithai-meaning');
  const counterEl = document.getElementById('kavithai-counter');
  const stageEl = document.getElementById('kavithai-stage');

  tamilEl.textContent = item.tamil;
  translitEl.textContent = item.translit;
  meaningEl.textContent = `“${item.meaning}”`;
  counterEl.textContent = `Verse ${(state.currentVerseIndex % list.length) + 1} of ${list.length}`;

  const activeTab = document.querySelector(`.tab-btn[data-category="${state.currentCategory}"]`);
  if (stageEl && activeTab) {
    stageEl.setAttribute('aria-labelledby', activeTab.id);
  }
}

function setupKavithaiTabs() {
  const tabs = Array.from(document.querySelectorAll('.tab-btn[role="tab"]'));

  const selectTab = (tab) => {
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.classList.toggle('is-active', active);
    });
    state.currentCategory = tab.dataset.category;
    state.currentVerseIndex = 0;
    renderKavithai();
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        selectTab(next);
      } else if (e.key === 'ArrowLeft') {
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        prev.focus();
        selectTab(prev);
      }
    });
  });

  document.getElementById('prev-kavithai-btn')?.addEventListener('click', () => {
    const len = KAVITHAI_COLLECTION[state.currentCategory].length;
    state.currentVerseIndex = (state.currentVerseIndex - 1 + len) % len;
    renderKavithai();
  });

  document.getElementById('next-kavithai-btn')?.addEventListener('click', () => {
    const len = KAVITHAI_COLLECTION[state.currentCategory].length;
    state.currentVerseIndex = (state.currentVerseIndex + 1) % len;
    renderKavithai();
  });

  document.getElementById('copy-kavithai-btn')?.addEventListener('click', async () => {
    const item = KAVITHAI_COLLECTION[state.currentCategory][state.currentVerseIndex];
    const text = `${item.tamil}\n\n${item.meaning}`;
    const btn = document.getElementById('copy-kavithai-btn');
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied! ✨';
      announce('Tamil Kavithai copied to clipboard.');
      setTimeout(() => {
        btn.textContent = 'Copy Quote 📋';
      }, 2000);
    } catch {
      btn.textContent = 'Select & Copy';
    }
  });
}

// ==========================================================================
// 8. Interactive Cake Candles & Mic Blow Detector + Sky Lantern Wishes
// ==========================================================================

function renderCandles() {
  const row = document.getElementById('candles-row');
  const badge = document.getElementById('candles-remaining-badge');
  const banner = document.getElementById('wish-unlocked-banner');
  const relightBtn = document.getElementById('relight-candles-btn');
  if (!row) return;

  row.innerHTML = '';
  const litCount = state.candlesLit.filter(Boolean).length;

  state.candlesLit.forEach((isLit, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'candle-btn';
    btn.dataset.lit = String(isLit);
    btn.setAttribute('aria-label', `Candle ${index + 1}, ${isLit ? 'lit — tap to blow out' : 'blown out'}`);
    btn.innerHTML = `
      <span class="candle-smoke" aria-hidden="true"></span>
      <span class="candle-flame" aria-hidden="true"></span>
      <span class="candle-wick" aria-hidden="true"></span>
      <span class="candle-stick" aria-hidden="true"></span>
    `;
    btn.addEventListener('click', () => extinguishCandle(index));
    row.appendChild(btn);
  });

  badge.textContent = `${litCount} of ${state.candlesLit.length} candles glowing`;
  const allOut = litCount === 0;
  banner.hidden = !allOut;
  relightBtn.hidden = !allOut;
}

function triggerGrandBirthdayFinale() {
  stopMicBlow();
  startBirthdaySong({ restart: true, withFanfare: true });
  launchFireworksShow(7);
  for (let i = 0; i < 4; i++) {
    setTimeout(() => launchSkyLantern(), i * 320);
  }
  const cakeEl = document.querySelector('.cake-stage');
  if (cakeEl) {
    const rect = cakeEl.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + 40, 32, 'heart');
  }
  announce('Happy 21st Birthday Kaviya! Playing your birthday song and fireworks!');
}

function extinguishCandle(index) {
  if (!state.candlesLit[index]) return;
  state.candlesLit[index] = false;
  renderCandles();
  if (state.candlesLit.every((v) => !v)) {
    triggerGrandBirthdayFinale();
  }
}

function stopMicBlow() {
  state.micActive = false;
  if (state.micStream) {
    state.micStream.getTracks().forEach((t) => t.stop());
    state.micStream = null;
  }
  const btn = document.getElementById('mic-blow-btn');
  if (btn) btn.textContent = 'Use Microphone to Blow 🎤';
}

async function startMicBlow() {
  const feedback = document.getElementById('mic-feedback');
  if (state.micActive) {
    stopMicBlow();
    feedback.textContent = 'Microphone paused.';
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia) {
    feedback.textContent = 'Microphone blow isn’t supported in this browser — tap the candles or press Blow All!';
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.micStream = stream;
    state.micActive = true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    document.getElementById('mic-blow-btn').textContent = 'Listening… Blow Gently 🌬️';
    feedback.textContent = 'Blow gently toward your microphone to put out the flames!';

    let lastExtinguish = 0;
    const sample = () => {
      if (!state.micActive) {
        ctx.close().catch(() => {});
        return;
      }
      analyser.getByteFrequencyData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += data[i];
      const avg = sum / data.length;

      const now = performance.now();
      if (avg > 42 && now - lastExtinguish > 280) {
        const nextLit = state.candlesLit.findIndex(Boolean);
        if (nextLit !== -1) {
          lastExtinguish = now;
          extinguishCandle(nextLit);
        }
      }
      if (state.micActive) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  } catch {
    feedback.textContent = 'Microphone permission wasn’t granted — tap each candle or click “Blow All Candles”!';
  }
}

function wrapCanvasText(ctx, text, cx, startY, maxWidth, lineHeight) {
  const words = text.split(/\s+/);
  let line = '';
  let y = startY;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, cx, y);
      line = word;
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, cx, y);
    y += lineHeight;
  }
  return y;
}

async function renderKeepsakeCard() {
  const canvas = document.getElementById('keepsake-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Deep midnight gradient background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0a0714');
  bg.addColorStop(0.55, '#190f2e');
  bg.addColorStop(1, '#090612');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Ambient stars
  for (let i = 0; i < 85; i++) {
    ctx.fillStyle = i % 3 === 0 ? 'rgba(244, 201, 119, 0.65)' : 'rgba(255, 255, 255, 0.55)';
    const sx = ((i * 197) % (w - 80)) + 40;
    const sy = ((i * 313) % (h - 80)) + 40;
    const sr = (i % 3) + 0.8;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Double gold frame
  ctx.strokeStyle = 'rgba(244, 201, 119, 0.72)';
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, w - 64, h - 64);
  ctx.strokeStyle = 'rgba(255, 181, 204, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(46, 46, w - 92, h - 92);

  // Header label
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f4c977';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CELESTIAL 21ST BIRTHDAY KEEPSAKE', w / 2, 102);

  // Birth Moon Image
  const moonX = w / 2;
  const moonY = 300;
  const moonR = 148;
  try {
    const img = new Image();
    img.src = 'assets/birth-moon.jpg';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });
    ctx.save();
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, moonX - moonR, moonY - moonR, moonR * 2, moonR * 2);
    ctx.restore();
  } catch {
    ctx.fillStyle = '#25173d';
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moon orbit ring
  ctx.strokeStyle = 'rgba(244, 201, 119, 0.58)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR + 10, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffb5cc';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('The Moon on the Night She Was Born • 06 Dec 2005', w / 2, 488);

  // Name Title
  ctx.fillStyle = '#fdf7f0';
  ctx.font = '700 66px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('My Angel Kaviya', w / 2, 572);

  ctx.fillStyle = '#f4c977';
  ctx.font = '600 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('06 • 12 • 2005   ✦   Turning 21   ✦   06 • 12 • 2026', w / 2, 618);

  // Tamil Kurinji quote
  ctx.fillStyle = '#ffe2a3';
  ctx.font = '600 21px "Noto Serif Tamil", serif';
  const afterQuoteY = wrapCanvasText(
    ctx,
    '“குறிஞ்சி பூ மலர்வதை காண வருடங்கள் காத்திருக்க தேவையில்லை... வருடந்தோறும் உன் பிறந்தநாள் வருவதினால்!”',
    w / 2,
    692,
    w - 140,
    34
  );

  // Latest wish or romantic blessing
  const wishText = state.wishes.length > 0
    ? `21st Birthday Wish: “${state.wishes[state.wishes.length - 1]}”`
    : '“May your 21st year shine as gently and brightly as the winter moon that welcomed you.”';
  ctx.fillStyle = '#dfd2e6';
  ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
  const nextY = wrapCanvasText(ctx, wishText, w / 2, Math.max(815, afterQuoteY + 26), w - 160, 34);

  // Signature
  ctx.fillStyle = '#ffb5cc';
  ctx.font = '600 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`Forever yours, ${state.personalization.sender} ❤️`, w / 2, Math.min(1025, nextY + 54));
}

function setupCakeAndWishes() {
  renderCandles();

  document.getElementById('mic-blow-btn')?.addEventListener('click', startMicBlow);

  document.getElementById('blow-all-btn')?.addEventListener('click', () => {
    if (state.candlesLit.every((v) => !v)) {
      triggerGrandBirthdayFinale();
      return;
    }
    state.candlesLit = state.candlesLit.map(() => false);
    renderCandles();
    triggerGrandBirthdayFinale();
  });

  document.getElementById('replay-finale-btn')?.addEventListener('click', () => {
    triggerGrandBirthdayFinale();
  });

  document.getElementById('relight-candles-btn')?.addEventListener('click', () => {
    state.candlesLit = state.candlesLit.map(() => true);
    renderCandles();
  });

  const wishDialog = document.getElementById('wish-dialog');
  document.getElementById('open-wish-dialog-btn')?.addEventListener('click', () => {
    wishDialog.showModal();
  });

  const keepsakeDialog = document.getElementById('keepsake-dialog');
  document.getElementById('open-keepsake-btn')?.addEventListener('click', async () => {
    await renderKeepsakeCard();
    keepsakeDialog.showModal();
  });

  document.getElementById('download-keepsake-btn')?.addEventListener('click', () => {
    const canvas = document.getElementById('keepsake-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'Kaviya-21st-Birthday-Keepsake.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    announce('Keepsake card PNG downloaded.');
  });

  document.getElementById('wish-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('wish-input');
    const val = input.value.trim();
    if (!val) return;
    state.wishes.push(val);
    input.value = '';
    closeTopLayer(wishDialog);
    launchSkyLantern();
    launchSkyLantern();
    launchFireworksShow(3);

    const wall = document.getElementById('lantern-wishes-wall');
    const list = document.getElementById('wishes-list');
    wall.hidden = false;
    const li = document.createElement('li');
    li.textContent = `🏮 ${val}`;
    list.appendChild(li);
    announce('Your sky lantern wish has been launched into the night sky!');
  });
}

// ==========================================================================
// 9. Playful Question & Scratch-Off Canvas Cards
// ==========================================================================

function setupPlayfulAndScratch() {
  const noBtn = document.getElementById('dodging-no-btn');
  const yesBtn = document.getElementById('yes-forever-btn');
  const actions = document.getElementById('playful-actions');
  const response = document.getElementById('playful-response');

  let dodgeCount = 0;
  const dodgeButton = () => {
    if (isMotionPaused()) return;
    dodgeCount += 1;
    const maxShiftX = Math.min(140, Math.max(50, actions.clientWidth / 4));
    const dx = (Math.random() > 0.5 ? 1 : -1) * (40 + Math.random() * maxShiftX);
    const dy = (Math.random() - 0.5) * 34;
    noBtn.style.transform = `translate(${dx}px, ${dy}px)`;
    if (dodgeCount >= 3) {
      noBtn.textContent = 'Okay fine, Yes! 💖';
    }
  };

  noBtn?.addEventListener('pointerenter', dodgeButton);
  noBtn?.addEventListener('click', () => {
    response.hidden = false;
    response.textContent = 'Nice try — that button secretly means Yes! Keep shining, Kaviya 💖';
    launchFireworksShow(3);
  });

  yesBtn?.addEventListener('click', () => {
    noBtn.style.transform = '';
    response.hidden = false;
    response.textContent = 'That smile is my favorite sight in the world. Now scratch your 3 golden cards below! ✨';
    const rect = yesBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26, 'heart');
  });

  // Scratch Cards
  document.querySelectorAll('.scratch-canvas').forEach((canvas, idx) => {
    const ctx = canvas.getContext('2d');
    const drawFoil = () => {
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, '#c89b4b');
      grad.addColorStop(0.5, '#f6d88c');
      grad.addColorStop(1, '#b98336');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(22, 12, 34, 0.78)';
      ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`✦ Scratch Surprise #${idx + 1} ✦`, canvas.width / 2, canvas.height / 2 - 6);
      ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Drag across the gold foil', canvas.width / 2, canvas.height / 2 + 20);
    };
    drawFoil();

    let scratching = false;
    let strokes = 0;

    const scratchAt = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
      strokes += 1;
      if (strokes > 28 && !canvas.classList.contains('is-revealed')) {
        revealScratchCard(idx);
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (scratching) scratchAt(e);
    });
    canvas.addEventListener('pointerup', () => {
      scratching = false;
    });
  });

  document.querySelectorAll('.scratch-reveal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.scratchTarget);
      revealScratchCard(idx);
    });
  });
}

function revealScratchCard(index) {
  const card = document.querySelector(`.scratch-card[data-card-index="${index}"]`);
  const canvas = card?.querySelector('.scratch-canvas');
  const btn = document.querySelector(`.scratch-reveal-btn[data-scratch-target="${index}"]`);
  if (!canvas || canvas.classList.contains('is-revealed')) return;
  canvas.classList.add('is-revealed');
  if (btn) {
    btn.textContent = `Surprise #${index + 1} Unwrapped ✨`;
    btn.disabled = true;
  }
  const rect = card.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24, 'spark');
  announce(`Surprise card ${index + 1} revealed!`);
}

// ==========================================================================
// 10. Personalization (URL Hash + LocalStorage)
// ==========================================================================

function applyPersonalization(cfg) {
  state.personalization = {
    sender: cfg.sender?.trim() || 'Your Forever Person',
    note: cfg.note?.trim() || '',
    gift: cfg.gift?.trim() || ''
  };

  document.getElementById('footer-sender-name').textContent = state.personalization.sender;
  document.getElementById('letter-sender-signature').textContent = `Forever yours, ${state.personalization.sender} ❤️`;

  if (state.personalization.note) {
    document.getElementById('custom-letter-paragraph').textContent = state.personalization.note;
  }
  if (state.personalization.gift) {
    document.getElementById('custom-gift-note').textContent = state.personalization.gift;
  }
}

function encodeConfig(cfg) {
  const json = JSON.stringify(cfg);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

function decodeConfig(b64) {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function setupPersonalization() {
  // Load from URL hash first, then localStorage
  try {
    if (window.location.hash.startsWith('#cfg=')) {
      const parsed = decodeConfig(decodeURIComponent(window.location.hash.slice(5)));
      applyPersonalization(parsed);
    } else {
      const saved = localStorage.getItem('kaviya-bday-cfg');
      if (saved) applyPersonalization(JSON.parse(saved));
    }
  } catch {
    // Ignore malformed hash
  }

  const dlg = document.getElementById('personalize-dialog');
  const senderInput = document.getElementById('sender-name-input');
  const noteInput = document.getElementById('custom-note-input');
  const giftInput = document.getElementById('custom-gift-input');
  const shareBox = document.getElementById('share-link-box');
  const shareOutput = document.getElementById('share-url-output');

  document.getElementById('personalize-open-btn')?.addEventListener('click', () => {
    senderInput.value = state.personalization.sender === 'Your Forever Person' ? '' : state.personalization.sender;
    noteInput.value = state.personalization.note;
    giftInput.value = state.personalization.gift;
    dlg.showModal();
  });

  document.getElementById('personalize-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const next = {
      sender: senderInput.value.trim(),
      note: noteInput.value.trim(),
      gift: giftInput.value.trim()
    };
    applyPersonalization(next);
    try {
      localStorage.setItem('kaviya-bday-cfg', JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    const encoded = encodeURIComponent(encodeConfig(next));
    const url = `${window.location.origin}${window.location.pathname}#cfg=${encoded}`;
    window.history.replaceState(null, '', `#cfg=${encoded}`);
    shareBox.hidden = false;
    shareOutput.value = url;
    announce('Personalization saved and shareable link generated.');
  });

  document.getElementById('copy-share-url-btn')?.addEventListener('click', async () => {
    const btn = document.getElementById('copy-share-url-btn');
    try {
      await navigator.clipboard.writeText(shareOutput.value);
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    } catch {
      shareOutput.select();
    }
  });

  document.getElementById('reset-personalize-btn')?.addEventListener('click', () => {
    localStorage.removeItem('kaviya-bday-cfg');
    window.history.replaceState(null, '', window.location.pathname);
    window.location.reload();
  });
}

// ==========================================================================
// 11. Scroll Reveal Fallback (Modern Web Guidance)
// ==========================================================================

function setupScrollRevealFallback() {
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const targets = document.querySelectorAll('.reveal-on-scroll');
    targets.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => observer.observe(el));
  }
}

// ==========================================================================
// 11B. 6-Chapter Multi-Media Video & Photo Love Album
// ==========================================================================

const DEFAULT_ALBUM_CHAPTERS = [
  {
    kicker: 'Chapter 1 • Video & Voice',
    title: 'Chapter 1 — Where Our Story Glows',
    desc: 'A dreamy visual memory paired with my personal recording for you.',
    audioSrc: 'assets/media/ch1-audio.mp3',
    audioLabel: 'rec-1 (Background Track)',
    visuals: [
      { type: 'video', src: 'assets/media/ch1-vis1.mp4', caption: 'Our story glowing in starlight' }
    ]
  },
  {
    kicker: 'Chapter 2 • Video & Recording',
    title: 'Chapter 2 — Heartbeats & Feelings',
    desc: 'Moments that replay in my heart, told in my own voice.',
    audioSrc: 'assets/media/ch2-audio.wav',
    audioLabel: 'Recording (Background Track)',
    visuals: [
      { type: 'video', src: 'assets/media/ch2-vis1.mp4', caption: 'Every beat belongs to you' }
    ]
  },
  {
    kicker: 'Chapter 3 • Photos & Song',
    title: 'Chapter 3 — Kannaana Kanne',
    desc: 'Tamil Kavithai and memories dedicated to you while Kannaana Kanne plays in the background.',
    audioSrc: 'assets/media/ch3-audio.mp3',
    audioLabel: 'Kannaana Kanne (Background Song)',
    visuals: [
      {
        type: 'image',
        src: 'assets/media/ch3-vis1.png',
        width: 2400,
        height: 1792,
        alt: 'Romantic portrait paired with golden Tamil love poetry Kavithai',
        caption: '“உன் விழி பார்த்த நொடி முதல், என் இதயத்தின் துடிப்பு உன் பேரை மட்டுமே சொல்கிறது...”'
      },
      {
        type: 'image',
        src: 'assets/media/chapter-3-photo.jpg',
        width: 1086,
        height: 1448,
        alt: 'Portrait in traditional white shirt and veshti dedicated to Kaviya',
        caption: '“கண்ணான கண்ணே... நீ என் உலகத்தின் அழகு!”'
      }
    ]
  },
  {
    kicker: 'Chapter 4 • Video Story',
    title: 'Chapter 4 — Love Explanation',
    desc: 'Putting into words why my heart chose only you, Kaviya.',
    audioSrc: '',
    audioLabel: '',
    visuals: [
      { type: 'video', src: 'assets/media/ch4-vis1.mp4', hasOwnAudio: true }
    ]
  },
  {
    kicker: 'Chapter 5 • Video Story',
    title: 'Chapter 5 — How I See Her',
    desc: 'Through my eyes, you are grace, light, and everything beautiful.',
    audioSrc: '',
    audioLabel: '',
    visuals: [
      { type: 'video', src: 'assets/media/ch5-vis1.mp4', hasOwnAudio: true }
    ]
  },
  {
    kicker: 'Chapter 6 • Video Story',
    title: 'Chapter 6 — Forever With You',
    desc: 'Our sixth chapter unfolding in my own voice and feelings for you.',
    audioSrc: '',
    audioLabel: '',
    visuals: [
      { type: 'video', src: 'assets/media/ch6-vis1.mp4', hasOwnAudio: true }
    ]
  }
];

let albumChapters = DEFAULT_ALBUM_CHAPTERS;

function getChapterIconLabel(ch) {
  const hasPhoto = ch.visuals.some((v) => v.type === 'image');
  const hasVideo = ch.visuals.some((v) => v.type === 'video');
  if (hasPhoto && hasVideo) return `🎬📸 ${ch.visuals.length} Items + Song`;
  if (hasPhoto) return `📸 ${ch.visuals.length} Photo${ch.visuals.length > 1 ? 's' : ''} + Song`;
  return ch.audioSrc ? '🎬 Video + Song' : '🎬 Full Video';
}

function renderAlbumThumbnails() {
  const scroller = document.getElementById('album-scroller');
  if (!scroller) return;
  scroller.innerHTML = '';

  albumChapters.forEach((ch, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    const isActive = idx === state.albumIndex;
    btn.className = `album-thumb-btn${isActive ? ' is-active' : ''}`;
    btn.setAttribute('aria-current', isActive ? 'true' : 'false');
    btn.innerHTML = `
      <span class="album-thumb-kicker">${ch.kicker}</span>
      <span class="album-thumb-title">${ch.title.replace(/^Chapter \d+ — /, '')}</span>
      <span class="album-thumb-meta">${getChapterIconLabel(ch)}</span>
    `;
    btn.addEventListener('click', () => {
      loadAlbumChapter(idx, { autoplay: true });
    });
    li.appendChild(btn);
    scroller.appendChild(li);
  });
}

function clearSlideTimer() {
  if (state.albumSlideTimer) {
    clearTimeout(state.albumSlideTimer);
    state.albumSlideTimer = null;
  }
}

function scheduleImageSlideAdvance() {
  clearSlideTimer();
  const ch = albumChapters[state.albumIndex];
  if (!ch || ch.visuals.length <= 1) return;
  const visual = ch.visuals[state.albumSlideIndex];
  const audio = document.getElementById('album-audio');
  if (visual?.type === 'image' && (state.albumMovieMode || (audio && !audio.paused))) {
    state.albumSlideTimer = setTimeout(() => {
      loadAlbumSlide((state.albumSlideIndex + 1) % ch.visuals.length, { autoplayVisual: true });
    }, 6000);
  }
}

function loadAlbumSlide(slideIdx, { autoplayVisual = false } = {}) {
  clearSlideTimer();
  const ch = albumChapters[state.albumIndex];
  if (!ch || !ch.visuals.length) return;
  const totalSlides = ch.visuals.length;
  state.albumSlideIndex = ((slideIdx % totalSlides) + totalSlides) % totalSlides;
  const visual = ch.visuals[state.albumSlideIndex];

  const video = document.getElementById('album-video');
  const photoFig = document.getElementById('album-photo-figure');
  const photoImg = document.getElementById('album-photo-img');
  const photoCaption = document.getElementById('album-photo-caption');
  const slideControls = document.getElementById('album-slide-controls');
  const slideBadge = document.getElementById('album-slide-badge');

  slideControls.hidden = totalSlides <= 1;
  if (slideBadge) slideBadge.textContent = `Visual ${state.albumSlideIndex + 1} of ${totalSlides}`;

  video.pause();

  if (visual.type === 'image') {
    video.hidden = true;
    video.removeAttribute('src');
    photoFig.hidden = false;
    photoImg.src = visual.src;
    photoImg.alt = visual.alt || ch.title;
    if (visual.width) photoImg.width = visual.width;
    if (visual.height) photoImg.height = visual.height;
    photoCaption.textContent = visual.caption || ch.desc;
    if (autoplayVisual) scheduleImageSlideAdvance();
  } else {
    photoFig.hidden = true;
    video.hidden = false;
    const usesBgAudio = Boolean(ch.audioSrc) && !visual.hasOwnAudio;
    video.muted = usesBgAudio;
    video.loop = usesBgAudio && totalSlides === 1;
    video.controls = !usesBgAudio;
    video.src = visual.src;
    video.load();
    if (autoplayVisual) {
      video.play().catch(() => {});
    }
  }
}

function loadAlbumChapter(index, { autoplay = false } = {}) {
  clearSlideTimer();
  const total = albumChapters.length;
  state.albumIndex = ((index % total) + total) % total;
  state.albumSlideIndex = 0;
  const ch = albumChapters[state.albumIndex];

  const badge = document.getElementById('album-chapter-badge');
  const titleEl = document.getElementById('album-chapter-title');
  const descEl = document.getElementById('album-chapter-desc');
  const audioWrap = document.getElementById('album-audio-wrap');
  const audio = document.getElementById('album-audio');
  const audioLabel = document.getElementById('album-audio-title');

  badge.textContent = `Chapter ${state.albumIndex + 1} of ${total}`;
  titleEl.textContent = ch.title;
  descEl.textContent = ch.desc;

  audio.pause();
  loadAlbumSlide(0, { autoplayVisual: autoplay });

  if (ch.audioSrc) {
    audioWrap.hidden = false;
    audioLabel.textContent = ch.audioLabel || 'Chapter Song';
    audio.src = ch.audioSrc;
    audio.load();
    if (autoplay) {
      duckBackgroundSong();
      audio.play().then(() => scheduleImageSlideAdvance()).catch(() => {});
    }
  } else {
    audioWrap.hidden = true;
    audio.removeAttribute('src');
    if (autoplay) {
      duckBackgroundSong();
    }
  }

  renderAlbumThumbnails();
  const activeCard = document.querySelectorAll('#album-scroller > li')[state.albumIndex];
  activeCard?.scrollIntoView({ behavior: isMotionPaused() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
}

function setupAlbumCarouselFallback() {
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const scroller = document.getElementById('album-scroller');
    if (!scroller) return;
    const entries = scroller.querySelectorAll('li');
    const animations = new Map();
    entries.forEach((entry) => {
      const anim = entry.animate(
        { scale: ['0.92', '1', '0.92'], opacity: [0.75, 1, 0.75] },
        { duration: 1, fill: 'both' }
      );
      anim.pause();
      animations.set(entry, anim);
    });
    const tick = () => {
      const rect = scroller.getBoundingClientRect();
      entries.forEach((entry) => {
        const anim = animations.get(entry);
        if (!anim) return;
        const r = entry.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (r.left + r.width / 2 - rect.left) / rect.width));
        anim.currentTime = progress;
      });
    };
    scroller.addEventListener('scroll', tick);
    tick();
  }
}

async function setupLoveAlbum() {
  const video = document.getElementById('album-video');
  const audio = document.getElementById('album-audio');
  const movieBtn = document.getElementById('play-album-movie-btn');
  const movieLabel = document.getElementById('play-album-movie-label');
  if (!video || !audio) return;

  try {
    const resp = await fetch('album-manifest.json', { cache: 'no-store' });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data?.chapters) && data.chapters.length > 0) {
        albumChapters = data.chapters;
      }
    }
  } catch {
    // Fallback to DEFAULT_ALBUM_CHAPTERS
  }

  loadAlbumChapter(0, { autoplay: false });
  setupAlbumCarouselFallback();

  const updateMovieBtn = () => {
    if (movieLabel) {
      movieLabel.textContent = state.albumMovieMode ? 'Pause Album Movie ⏸' : 'Play Full Album Movie ▶';
    }
  };

  // Sync visual slideshow/video with chapter audio play/pause + duck background song
  audio.addEventListener('play', () => {
    stopBirthdaySong();
    duckBackgroundSong();
    const ch = albumChapters[state.albumIndex];
    const visual = ch?.visuals[state.albumSlideIndex];
    if (visual?.type === 'video' && !visual.hasOwnAudio && video.paused) {
      video.play().catch(() => {});
    }
    scheduleImageSlideAdvance();
  });

  audio.addEventListener('pause', () => {
    clearSlideTimer();
    const ch = albumChapters[state.albumIndex];
    const visual = ch?.visuals[state.albumSlideIndex];
    if (visual?.type === 'video' && !visual.hasOwnAudio && !video.paused) {
      video.pause();
    }
    if (!audio.ended && !state.albumMovieMode) {
      restoreBackgroundSong();
    }
  });

  video.addEventListener('play', () => {
    const ch = albumChapters[state.albumIndex];
    const visual = ch?.visuals[state.albumSlideIndex];
    if (!ch?.audioSrc || visual?.hasOwnAudio) {
      stopBirthdaySong();
      duckBackgroundSong();
    }
  });

  video.addEventListener('pause', () => {
    const ch = albumChapters[state.albumIndex];
    const visual = ch?.visuals[state.albumSlideIndex];
    if ((!ch?.audioSrc || visual?.hasOwnAudio) && !video.ended && !state.albumMovieMode) {
      restoreBackgroundSong();
    }
  });

  const advanceIfMovieMode = () => {
    clearSlideTimer();
    if (!state.albumMovieMode) {
      restoreBackgroundSong();
      return;
    }
    if (state.albumIndex < albumChapters.length - 1) {
      loadAlbumChapter(state.albumIndex + 1, { autoplay: true });
    } else {
      state.albumMovieMode = false;
      updateMovieBtn();
      restoreBackgroundSong();
      launchFireworksShow(4);
      announce(`All ${albumChapters.length} love album chapters finished!`);
    }
  };

  audio.addEventListener('ended', advanceIfMovieMode);

  video.addEventListener('ended', () => {
    const ch = albumChapters[state.albumIndex];
    if (!ch) return;
    const visual = ch.visuals[state.albumSlideIndex];
    if (ch.audioSrc && !visual?.hasOwnAudio) {
      // Advance through multiple visuals in the same chapter while song plays
      if (ch.visuals.length > 1) {
        loadAlbumSlide((state.albumSlideIndex + 1) % ch.visuals.length, { autoplayVisual: true });
      }
      return;
    }
    // Spoken/audio-bearing video finished: advance slide within chapter or move to next chapter
    if (state.albumSlideIndex < ch.visuals.length - 1) {
      loadAlbumSlide(state.albumSlideIndex + 1, { autoplayVisual: true });
    } else {
      advanceIfMovieMode();
    }
  });

  movieBtn?.addEventListener('click', () => {
    if (state.albumMovieMode) {
      state.albumMovieMode = false;
      clearSlideTimer();
      video.pause();
      audio.pause();
      updateMovieBtn();
      restoreBackgroundSong();
    } else {
      state.albumMovieMode = true;
      updateMovieBtn();
      loadAlbumChapter(state.albumIndex, { autoplay: true });
      announce(`Playing full ${albumChapters.length}-chapter Love Album movie.`);
    }
  });

  document.getElementById('album-prev-btn')?.addEventListener('click', () => {
    loadAlbumChapter(state.albumIndex - 1, { autoplay: state.albumMovieMode });
  });

  document.getElementById('album-next-btn')?.addEventListener('click', () => {
    loadAlbumChapter(state.albumIndex + 1, { autoplay: state.albumMovieMode });
  });

  document.getElementById('album-slide-prev-btn')?.addEventListener('click', () => {
    const ch = albumChapters[state.albumIndex];
    const shouldPlay = state.albumMovieMode || !audio.paused || !video.paused;
    loadAlbumSlide(state.albumSlideIndex - 1, { autoplayVisual: shouldPlay });
  });

  document.getElementById('album-slide-next-btn')?.addEventListener('click', () => {
    const ch = albumChapters[state.albumIndex];
    const shouldPlay = state.albumMovieMode || !audio.paused || !video.paused;
    loadAlbumSlide(state.albumSlideIndex + 1, { autoplayVisual: shouldPlay });
  });
}

// ==========================================================================
// 11C. Surprise 1 — Connect Kaviya's Heart Constellation Mini-Game
// ==========================================================================

const HEART_STARS = [
  { x: 300, y: 128, label: 'Star 1 — Center' },
  { x: 215, y: 68, label: 'Star 2 — Top Left' },
  { x: 118, y: 120, label: 'Star 3 — Left Wing' },
  { x: 145, y: 230, label: 'Star 4 — Lower Left' },
  { x: 300, y: 342, label: 'Star 5 — Heart Tip' },
  { x: 455, y: 230, label: 'Star 6 — Lower Right' },
  { x: 482, y: 120, label: 'Star 7 — Right Wing' },
  { x: 385, y: 68, label: 'Star 8 — Top Right' }
];

const CONSTELLATION_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

function setupHeartConstellationGame() {
  const board = document.getElementById('heart-sky-board');
  const linesGroup = document.getElementById('heart-sky-lines');
  const statusEl = document.getElementById('constellation-game-status');
  const rewardEl = document.getElementById('heart-constellation-reward');
  if (!board || !linesGroup) return;

  let connectedCount = 0;
  let traceTimer = null;

  const drawSegment = (fromIdx, toIdx) => {
    const a = HEART_STARS[fromIdx];
    const b = HEART_STARS[toIdx];
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', String(a.x));
    line.setAttribute('y1', String(a.y));
    line.setAttribute('x2', String(b.x));
    line.setAttribute('y2', String(b.y));
    line.setAttribute('class', 'constellation-line');
    linesGroup.appendChild(line);
  };

  const renderSkyState = () => {
    board.querySelectorAll('.sky-star-node').forEach((node, idx) => {
      node.classList.toggle('is-connected', idx < connectedCount);
      node.classList.toggle('is-next', idx === connectedCount && connectedCount < HEART_STARS.length);
    });
    if (connectedCount >= HEART_STARS.length) {
      statusEl.textContent = 'Heart Constellation Complete! 💖 (8 of 8 connected)';
      rewardEl.hidden = false;
    } else {
      statusEl.textContent = `Next star to tap: #${connectedCount + 1} of ${HEART_STARS.length}`;
      rewardEl.hidden = true;
    }
  };

  const connectNextStar = (idx, { withSound = true } = {}) => {
    if (idx !== connectedCount) return;
    if (connectedCount > 0) {
      drawSegment(connectedCount - 1, connectedCount);
    }
    connectedCount += 1;

    if (withSound) {
      ensureAudioContext();
      playMusicBoxNote(CONSTELLATION_NOTES[idx % CONSTELLATION_NOTES.length], 0.55);
    }

    const starBtn = board.querySelectorAll('.sky-star-node')[idx];
    if (starBtn) {
      const rect = starBtn.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 14, 'spark');
    }

    if (connectedCount === HEART_STARS.length) {
      // Close the heart back to Star 1
      drawSegment(HEART_STARS.length - 1, 0);
      launchFireworksShow(4);
      const boardRect = board.getBoundingClientRect();
      spawnBurst(boardRect.left + boardRect.width / 2, boardRect.top + boardRect.height / 2, 28, 'heart');
      announce('Heart constellation complete! Even the stars write Kaviya.');
    }
    renderSkyState();
  };

  // Create accessible star buttons
  HEART_STARS.forEach((pt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sky-star-node';
    btn.style.setProperty('--x', `${(pt.x / 600) * 100}%`);
    btn.style.setProperty('--y', `${(pt.y / 400) * 100}%`);
    btn.textContent = String(idx + 1);
    btn.setAttribute('aria-label', pt.label);
    btn.addEventListener('click', () => connectNextStar(idx, { withSound: true }));
    board.appendChild(btn);
  });

  renderSkyState();

  const resetGame = () => {
    clearInterval(traceTimer);
    traceTimer = null;
    connectedCount = 0;
    linesGroup.innerHTML = '';
    renderSkyState();
  };

  document.getElementById('reset-heart-game-btn')?.addEventListener('click', resetGame);

  document.getElementById('auto-trace-heart-btn')?.addEventListener('click', () => {
    resetGame();
    if (isMotionPaused()) {
      for (let i = 0; i < HEART_STARS.length; i++) {
        connectNextStar(i, { withSound: i === HEART_STARS.length - 1 });
      }
      return;
    }
    traceTimer = setInterval(() => {
      if (connectedCount >= HEART_STARS.length) {
        clearInterval(traceTimer);
        traceTimer = null;
        return;
      }
      connectNextStar(connectedCount, { withSound: true });
    }, 260);
  });
}

// ==========================================================================
// 11D. Surprise 2 — Open-When Secret Envelopes Vault
// ==========================================================================

const OPEN_WHEN_LETTERS = [
  {
    icon: '🥺',
    prompt: 'Open when… you miss me',
    tamil: '“நீ என் அருகில் இல்லாத நொடியிலும், என் இதயத் துடிப்பில் உன் பெயர் ஒலித்துக் கொண்டே இருக்கிறது.”',
    body: 'Close your eyes for three quiet seconds, take a deep breath, and remember that distance is only numbers on a map. Wherever you are, my thoughts are wrapped right around you — and I’m counting the moments until I see your smile again.'
  },
  {
    icon: '🌧️',
    prompt: 'Open when… life feels heavy',
    tamil: '“மேகங்கள் சூழ்ந்தாலும் சூரியன் மறைவதில்லை; உன் புன்னகையும் ஒருபோதும் தோற்பதில்லை.”',
    body: 'On days when everything feels too loud or exhausting, you don’t have to carry the world by yourself. Rest your tired shoulders, let me listen, and remember how many storms you have already walked through with grace.'
  },
  {
    icon: '🌙',
    prompt: 'Open when… you can’t sleep at night',
    tamil: '“டிசம்பர் 6 நிலவைப் போல, உன் இரவுகளும் அமைதியாய் ஒளிரட்டும் என் தேவதையே!”',
    body: 'Look up at the night sky — the very same moon that watched over you on December 6, 2005 is keeping watch over you tonight. Let every worry drift away like a floating sky lantern, and fall asleep knowing how deeply you are cherished.'
  },
  {
    icon: '😊',
    prompt: 'Open when… you want an instant smile',
    tamil: '“நீ கோபப்படும் போதும் அழகு, சிரிக்கும் போதும் அழகு — உலகின் அழகிய கவிதை நீயடி!”',
    body: 'Friendly reminder: you are effortlessly adorable, ridiculously special, and the reason someone smiles at their phone screen like an idiot every single day. Yes, you — my sweet Kaviya!'
  },
  {
    icon: '🎂',
    prompt: 'Open when… it’s December 6th Midnight',
    tamil: '“இருபத்தி ஒன்றாம் வயதில் அடி எடுத்து வைக்கும் என் உயிர்க் காவியாவிற்கு இனிய பிறந்தநாள் வாழ்த்துகள்!”',
    body: 'Welcome to 21, my angel! May this new year bring you fearless dreams, gentle mornings, endless laughter, and every single joy your kind heart deserves. Thank you for letting me walk beside you into 21 and beyond.'
  }
];

function setupOpenWhenEnvelopes() {
  const grid = document.getElementById('open-when-grid');
  const badge = document.getElementById('envelopes-progress-badge');
  const allNote = document.getElementById('all-envelopes-unlocked-note');
  const dlg = document.getElementById('open-when-dialog');
  if (!grid || !dlg) return;

  const opened = new Set();

  const renderGrid = () => {
    grid.innerHTML = '';
    OPEN_WHEN_LETTERS.forEach((item, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      const isOpened = opened.has(idx);
      btn.className = `open-when-btn${isOpened ? ' is-opened' : ''}`;
      btn.innerHTML = `
        <span class="envelope-badge-row">
          <span>Envelope #${idx + 1}</span>
          <span>${isOpened ? 'Opened 💌' : `Sealed ${item.icon}`}</span>
        </span>
        <span class="envelope-prompt">${item.prompt}</span>
      `;
      btn.addEventListener('click', () => {
        opened.add(idx);
        document.getElementById('open-when-dialog-eyebrow').textContent = `Secret Envelope #${idx + 1}`;
        document.getElementById('open-when-dialog-title').textContent = item.prompt;
        document.getElementById('open-when-tamil').textContent = item.tamil;
        document.getElementById('open-when-body').textContent = item.body;
        document.getElementById('open-when-signoff').textContent = `Always yours, ${state.personalization.sender} ❤️`;
        dlg.showModal();
        renderGrid();
        if (opened.size === OPEN_WHEN_LETTERS.length) {
          allNote.hidden = false;
          launchFireworksShow(3);
          announce('All 5 secret Open When envelopes unlocked!');
        }
      });
      li.appendChild(btn);
      grid.appendChild(li);
    });

    if (badge) {
      badge.textContent = `${opened.size} of ${OPEN_WHEN_LETTERS.length} opened`;
    }
  };

  renderGrid();
}

// ==========================================================================
// 11E. Surprise 3 — Kaviya's Jar of Love Whispers
// ==========================================================================

const LOVE_WHISPERS = [
  { tamil: '“உன் ஒரு புன்னகை போதும், என் உலகமே ஒளிரும்!”', english: 'One smile from you is enough to light up my entire universe.' },
  { tamil: '“என் தேவதை காவியா — நீ என் வாழ்வின் மிக அழகான வரம்.”', english: 'My angel Kaviya — you are the most precious blessing in my life.' },
  { tamil: '“நீ பேசும் ஒவ்வொரு வார்த்தையும் எனக்கு ஒரு இனிய சங்கீதம்.”', english: 'Every single word you speak sounds like my favorite song.' },
  { tamil: '“ஆயிரம் நட்சத்திரங்கள் இருந்தாலும், என் வானத்தின் ஒரே நிலவு நீதான்.”', english: 'Even among a thousand stars, you are the one moon in my sky.' },
  { tamil: '“உன் கை கோர்த்து நடக்கும் தூரம் தான் என் சொர்க்கம்.”', english: 'Wherever we walk hand in hand is my definition of heaven.' },
  { tamil: '“செல்லம், நீ சிரிக்கும் போது காலம் கூட நின்று ரசிக்கும்!”', english: 'Darling, even time pauses to admire you when you laugh.' },
  { tamil: '“உன் கண்ணில் தெரியும் அன்பை விட உலகில் பெரிய செல்வம் எதுவுமில்லை.”', english: 'There is no wealth greater in this world than the love in your eyes.' },
  { tamil: '“நான் தேடிய அமைதி உன் குரலில் மட்டுமே இருக்கிறது.”', english: 'The peace I searched everywhere for lives softly inside your voice.' },
  { tamil: '“என் உயிரின் பாதி நீ, என் உயிரின் மீதியும் நீயே!”', english: 'You are half of my soul — and truthfully, the other half belongs to you too.' },
  { tamil: '“எத்தனை பிறந்தநாள் வந்தாலும், உன் முதல் வாழ்த்து என்னுடையதாகவே இருக்கட்டும்!”', english: 'No matter how many birthdays pass, let my wish always reach your heart first.' },
  { tamil: '“நீ இல்லாத நிமிடம் கூட என் நினைவில் உன்னைத் தான் தேடுகிறது.”', english: 'Even in the briefest moment apart, my heart still looks for you.' },
  { tamil: '“உன் பெயரே ஒரு காவியம்; உன் வாழ்க்கையும் ஒரு அழகான காவியமாக அமையட்டும்!”', english: 'Your very name means an epic poem — may your life be the loveliest poem ever written.' },
  { tamil: '“மழை நாளில் ஒரு கதகதப்பான தேநீர் போல, உன் அன்பு என்னை அணைக்கிறது.”', english: 'Like warm tea on a rainy evening, your love wraps around me gently.' },
  { tamil: '“உன் கனவுகள் அனைத்தும் நனவாக நான் எப்போதும் துணை நிற்பேன்.”', english: 'I will always stand right beside you cheering until every dream of yours comes true.' },
  { tamil: '“என் இதயத்தின் நிரந்தர முகவரி — காவியா!”', english: 'My heart has only one permanent address — Kaviya.' },
  { tamil: '“06/12/2005 அன்று பூத்த மலரே, என்றும் இதே அழகோடு மணம் வீசு!”', english: 'Little flower who bloomed on 06/12/2005, keep spreading your gentle fragrance forever.' }
];

function setupWhisperJar() {
  const jarBtn = document.getElementById('draw-whisper-btn');
  const nextBtn = document.getElementById('next-whisper-btn');
  const saveBtn = document.getElementById('save-whisper-btn');
  const tamilEl = document.getElementById('whisper-tamil-text');
  const englishEl = document.getElementById('whisper-english-text');
  const counterEl = document.getElementById('whisper-counter-text');
  const savedWrap = document.getElementById('saved-whispers-wrap');
  const savedList = document.getElementById('saved-whispers-list');
  if (!jarBtn || !tamilEl || !englishEl) return;

  let currentIdx = 0;
  const savedSet = new Set();

  const drawNextWhisper = (sourceEl) => {
    currentIdx = (currentIdx + 1) % LOVE_WHISPERS.length;
    const item = LOVE_WHISPERS[currentIdx];
    tamilEl.textContent = item.tamil;
    englishEl.textContent = item.english;
    counterEl.textContent = `Whisper ${currentIdx + 1} of ${LOVE_WHISPERS.length}`;

    ensureAudioContext();
    playMusicBoxNote(880 + (currentIdx % 4) * 110, 0.45);
    if (sourceEl) {
      const rect = sourceEl.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16, 'heart');
    }
  };

  jarBtn.addEventListener('click', () => drawNextWhisper(jarBtn));
  nextBtn?.addEventListener('click', () => drawNextWhisper(jarBtn));

  saveBtn?.addEventListener('click', () => {
    const item = LOVE_WHISPERS[currentIdx];
    if (savedSet.has(currentIdx)) {
      announce('This whisper is already saved in your favorites.');
      return;
    }
    savedSet.add(currentIdx);
    savedWrap.hidden = false;
    const li = document.createElement('li');
    li.textContent = `✨ ${item.english}`;
    savedList.appendChild(li);
    announce('Saved whisper to your favorites!');
  });
}

// ==========================================================================
// 12. Bootstrapping & Global Event Wiring
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initCosmos();
  setupDialogs();
  initTemporalCountdown();
  renderStarsGrid();
  setupHeartConstellationGame();
  setupKavithaiTabs();
  renderKavithai();
  setupCakeAndWishes();
  setupOpenWhenEnvelopes();
  setupWhisperJar();
  setupLoveAlbum();
  setupPlayfulAndScratch();
  setupPersonalization();
  setupScrollRevealFallback();

  // Opening Screen Video Entrance (plays Part 1 -> Part 2 -> Part 3 with sound, then enters website)
  const INTRO_VIDEOS = [
    'assets/media/open-screen.mp4',
    'assets/media/open-screen-2.mp4',
    'assets/media/open-screen-3.mp4'
  ];
  let introIndex = 0;

  const envelopeStage = document.getElementById('envelope-intro');
  const introVideo = document.getElementById('intro-video');
  const introSoundBtn = document.getElementById('intro-sound-btn');
  const introTapPlayBtn = document.getElementById('intro-tap-play-btn');
  const introPartBadge = document.getElementById('intro-part-badge');
  const introNextPartBtn = document.getElementById('intro-next-part-btn');
  const introNextPartLabel = document.getElementById('intro-next-part-label');

  const syncIntroSoundBtn = () => {
    if (!introSoundBtn || !introVideo) return;
    introSoundBtn.innerHTML = introVideo.muted
      ? '<span>Unmute Intro</span><span aria-hidden="true">🔊</span>'
      : '<span>Mute Intro</span><span aria-hidden="true">🔇</span>';
  };

  const syncIntroPartUI = () => {
    if (introPartBadge) {
      introPartBadge.textContent = `Opening Surprise • Part ${introIndex + 1} of ${INTRO_VIDEOS.length}`;
    }
    if (introNextPartBtn) {
      const isLast = introIndex >= INTRO_VIDEOS.length - 1;
      introNextPartBtn.hidden = isLast;
      if (!isLast && introNextPartLabel) {
        introNextPartLabel.textContent = `Watch Part ${introIndex + 2} →`;
      }
    }
  };

  const playIntroWithSound = async ({ preserveMuteState = false } = {}) => {
    if (!introVideo) return;
    if (!preserveMuteState) introVideo.muted = false;
    syncIntroSoundBtn();
    syncIntroPartUI();
    try {
      await introVideo.play();
      if (introTapPlayBtn) introTapPlayBtn.hidden = true;
    } catch {
      // Browser blocked unmuted autoplay until first tap — show Play With Sound button
      if (introTapPlayBtn) introTapPlayBtn.hidden = false;
    }
  };

  const loadIntroPart = (idx, { autoplay = true, preserveMuteState = true } = {}) => {
    introIndex = idx;
    syncIntroPartUI();
    if (!introVideo) return;
    introVideo.src = INTRO_VIDEOS[introIndex];
    introVideo.load();
    if (autoplay) {
      playIntroWithSound({ preserveMuteState });
    }
  };

  syncIntroPartUI();
  playIntroWithSound();

  introTapPlayBtn?.addEventListener('click', () => {
    playIntroWithSound();
  });

  const enterWebsiteFromIntro = () => {
    if (envelopeStage.classList.contains('is-dismissed')) return;
    envelopeStage.classList.add('is-dismissed');
    envelopeStage.setAttribute('inert', '');
    if (introVideo && !introVideo.paused) introVideo.pause();
    document.querySelectorAll('header[inert], main[inert], footer[inert]').forEach((el) => {
      el.removeAttribute('inert');
    });
    launchFireworksShow(4);
    announce('Welcome to your 21st birthday surprise, Kaviya!');
    document.getElementById('main-content')?.focus();
  };

  introNextPartBtn?.addEventListener('click', () => {
    if (introIndex < INTRO_VIDEOS.length - 1) {
      loadIntroPart(introIndex + 1, { autoplay: true, preserveMuteState: true });
    }
  });

  document.getElementById('open-surprise-btn')?.addEventListener('click', () => {
    enterWebsiteFromIntro();
  });

  introSoundBtn?.addEventListener('click', () => {
    if (!introVideo) return;
    introVideo.muted = !introVideo.muted;
    if (introVideo.paused) introVideo.play().catch(() => {});
    if (introTapPlayBtn) introTapPlayBtn.hidden = true;
    syncIntroSoundBtn();
  });

  introVideo?.addEventListener('play', () => {
    if (introTapPlayBtn) introTapPlayBtn.hidden = true;
    syncIntroSoundBtn();
  });

  introVideo?.addEventListener('ended', () => {
    if (introIndex < INTRO_VIDEOS.length - 1) {
      loadIntroPart(introIndex + 1, { autoplay: true, preserveMuteState: true });
      announce(`Playing Opening Surprise Part ${introIndex + 1}.`);
    } else {
      enterWebsiteFromIntro();
    }
  });

  document.getElementById('replay-intro-btn')?.addEventListener('click', () => {
    stopBirthdaySong();
    envelopeStage.removeAttribute('inert');
    envelopeStage.classList.remove('is-dismissed');
    loadIntroPart(0, { autoplay: true, preserveMuteState: false });
  });

  // Love letter dialog
  const letterDialog = document.getElementById('letter-dialog');
  document.getElementById('open-letter-btn')?.addEventListener('click', () => {
    letterDialog.showModal();
  });

  // Birth moon shimmer button
  document.getElementById('moonbeam-burst-btn')?.addEventListener('click', () => {
    const img = document.querySelector('.birth-moon-img');
    if (img) {
      const rect = img.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 32, 'spark');
    } else {
      launchFireworksShow(2);
    }
    announce('Silver moonbeams scattered for December 6, 2005!');
  });

  // Advance / Midnight Preview toggle
  document.getElementById('preview-midnight-btn')?.addEventListener('click', () => {
    state.previewMidnight = !state.previewMidnight;
    setCelebrationModeUI(false);
    launchFireworksShow(6);
    launchSkyLantern();
    announce(state.previewMidnight ? 'Midnight celebration preview enabled.' : 'Switched back to advance countdown mode.');
  });

  // 21 Stars batch controls
  document.getElementById('reveal-next-star-btn')?.addEventListener('click', () => {
    const nextIdx = REASONS_21.findIndex((_, i) => !state.litStars.has(i));
    if (nextIdx !== -1) {
      state.litStars.add(nextIdx);
      renderStarsGrid();
      if (state.litStars.size === REASONS_21.length) launchFireworksShow(4);
    }
  });

  document.getElementById('reveal-all-stars-btn')?.addEventListener('click', () => {
    REASONS_21.forEach((_, i) => state.litStars.add(i));
    renderStarsGrid();
    launchFireworksShow(4);
  });

  // Music toggle
  document.getElementById('music-toggle-btn')?.addEventListener('click', toggleMusic);

  // Motion toggle (Notice: label swaps Pause/Play so no aria-pressed per Motion guide)
  const motionBtn = document.getElementById('motion-toggle-btn');
  motionBtn?.addEventListener('click', () => {
    state.motionUserPaused = !state.motionUserPaused;
    document.body.classList.toggle('motion-paused', state.motionUserPaused);
    motionBtn.querySelector('.icon-glyph').textContent = state.motionUserPaused ? '▶' : '⏸';
    motionBtn.querySelector('.btn-label').textContent = state.motionUserPaused ? 'Play Motion' : 'Pause Motion';
    motionBtn.setAttribute(
      'aria-label',
      state.motionUserPaused ? 'Play background animations' : 'Pause background animations'
    );
    announce(state.motionUserPaused ? 'Background animations paused.' : 'Background animations playing.');
  });
});
