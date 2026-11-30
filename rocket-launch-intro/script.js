/**
 * Interactive Cursor Tracking & Rocket Launch Transition Component
 * ================================================================
 * Extractable, standalone component for any web project.
 * Features:
 *   - Mouse-cursor-tracked astronaut head video frame scrubbing
 *   - Tactile 3D "PUSH ME" button with realistic click physics
 *   - Visor drop & lock animation
 *   - Synthesized Web Audio API sound effects (no external audio files required!)
 *   - High-tech SVG rocket launch sequence with thruster plasma & particle sparks
 *   - Hyperdrive warp speed tunnel & white flash transition
 *   - Smooth transition into destination page (or URL redirect)
 */

(() => {
  // ==========================================
  // CONFIGURATION
  // ==========================================
  const CONFIG = {
    // Astronaut video URL (transparent background video of head turning)
    headVideoUrl: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e1b48476-24ab-456a-bb12-13e63bc60973.mp4',

    // Sound FX synthesized live via Web Audio API (set to false if muted)
    enableAudio: true,

    // If you want to redirect to another page/file (e.g. 'dashboard.html' or '/home'), set it here.
    // If null, it reveals the in-page destination section.
    redirectUrl: null
  };

  // ==========================================
  // DOM REFERENCES
  // ==========================================
  const stage = document.getElementById('stage');
  const scene = document.getElementById('scene');
  const clip = document.getElementById('headClip');
  const headClipShell = document.querySelector('.head-clip');
  const helmetShell = document.getElementById('helmetShell');
  const pushButton = document.getElementById('pushButton');
  const transition = document.getElementById('rocketTransition');
  const flash = document.getElementById('hyperdriveFlash');
  const destinationPage = document.getElementById('destinationPage');
  const btnReturn = document.getElementById('btnReturnToLaunch');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  let objectUrl = '';
  let duration = 5.04;
  let targetTime = duration * 0.5;
  let shownTime = targetTime;
  let lastPointerX = window.innerWidth * 0.5;
  let pointerY = window.innerHeight * 0.5;
  let lastMove = performance.now();
  let clipReady = false;
  let hasShownClip = false;
  let firstSeekDone = false;
  let seeking = false;

  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  // ==========================================
  // PURE WEB AUDIO SYNTHESIZER (ZERO ASSETS)
  // ==========================================
  class AudioEngine {
    constructor() {
      this.ctx = null;
    }

    init() {
      if (!this.ctx && CONFIG.enableAudio) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    // Visor Pneumatic Lock & Click
    playVisorLock() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Heavy mechanical click
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(35, now + 0.12);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);

      // Pneumatic pressure hiss
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.25);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3200, now);
      filter.frequency.exponentialRampToValueAtTime(800, now + 0.22);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.2, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + 0.26);
    }

    // Rocket Thrust Roar & Deep Bass Rumble
    playRocketLaunch() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Deep rumble sub-bass oscillator
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = 'sawtooth';
      sub.frequency.setValueAtTime(45, now);
      sub.frequency.exponentialRampToValueAtTime(140, now + 2.2);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(120, now);
      filter.frequency.exponentialRampToValueAtTime(800, now + 2.0);

      subGain.gain.setValueAtTime(0.01, now);
      subGain.gain.linearRampToValueAtTime(0.45, now + 0.8);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

      sub.connect(filter);
      filter.connect(subGain);
      subGain.connect(this.ctx.destination);
      sub.start(now);
      sub.stop(now + 2.6);

      // Rocket thrust noise roar
      const bufferSize = Math.floor(this.ctx.sampleRate * 2.5);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.8;
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(250, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(1600, now + 2.0);
      noiseFilter.Q.value = 1.8;

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.02, now);
      noiseGain.gain.linearRampToValueAtTime(0.35, now + 1.0);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + 2.6);
    }

    // Warp Hyperdrive Frequency Glide
    playWarpSound() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 1.2);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.6);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 1.7);
    }
  }

  const audio = new AudioEngine();

  // ==========================================
  // CURSOR & VIDEO TRACKING ENGINE
  // ==========================================
  function setLoaded() {
    requestAnimationFrame(() => document.body.classList.add('is-loaded'));
  }

  function updatePointer(clientX, clientY) {
    lastPointerX = clientX;
    pointerY = clientY;
    lastMove = performance.now();
    if (!clipReady || reducedMotion) return;

    const rect = scene.getBoundingClientRect();
    const unit = rect.width / 1440;
    const frameX = (clientX - rect.left) / unit;
    // Map horizontal mouse coordinate across the frame into 0-1 video time range
    const mapped = clamp((frameX - 1440 * 0.14) / (1440 * 0.72), 0, 1);
    targetTime = mapped * Math.max(duration - 0.06, 0);
  }

  function showClip() {
    if (!hasShownClip) {
      hasShownClip = true;
      headClipShell.classList.add('is-visible');
    }
  }

  function attachClip(src) {
    clip.src = src;
    clip.muted = true;
    clip.volume = 0;
    clip.addEventListener('loadedmetadata', () => {
      duration = Number.isFinite(clip.duration) && clip.duration > 0 ? clip.duration : duration;
      targetTime = duration * 0.5;
      shownTime = targetTime;
      clipReady = true;
      clip.currentTime = shownTime;
    }, { once: true });

    clip.addEventListener('seeking', () => { seeking = true; });
    clip.addEventListener('seeked', () => {
      seeking = false;
      if (!firstSeekDone) {
        firstSeekDone = true;
        showClip();
      }
    });
    clip.load();
  }

  async function preloadClip() {
    if (reducedMotion) return;
    try {
      const response = await fetch(CONFIG.headVideoUrl, { mode: 'cors', cache: 'force-cache' });
      if (!response.ok) throw new Error(`head clip request failed: ${response.status}`);
      const blob = await response.blob();
      objectUrl = URL.createObjectURL(blob);
      attachClip(objectUrl);
    } catch (error) {
      attachClip(CONFIG.headVideoUrl);
    }
  }

  function tick(now) {
    const isDestinationActive = document.body.classList.contains('destination-active') || document.body.classList.contains('in-launch');

    if (!isDestinationActive && !reducedMotion && clipReady && Number.isFinite(duration)) {
      const idleFor = now - lastMove;
      // Gentle idle autonomous looking around when user is inactive
      const idleAmount = idleFor > 3500 ? Math.sin((idleFor - 3500) / 1600) * duration * 0.32 : 0;
      const desired = idleFor > 3500 ? duration * 0.5 + idleAmount : targetTime;

      targetTime += (desired - targetTime) * 0.06;
      shownTime += (targetTime - shownTime) * 0.14;

      if (!seeking && Math.abs(clip.currentTime - shownTime) > 0.012) {
        clip.currentTime = clamp(shownTime, 0, Math.max(duration - 0.03, 0));
      }
    }

    requestAnimationFrame(tick);
  }

  // ==========================================
  // LAUNCH TO DESTINATION PAGE OR URL
  // ==========================================
  function launchRocket() {
    // 1. Visor closes down over the cadet helmet
    helmetShell.classList.add('is-on');
    pushButton.setAttribute('aria-pressed', 'true');
    pushButton.classList.add('is-pressing');
    setTimeout(() => pushButton.classList.remove('is-pressing'), 350);

    // Audio: Visor pneumatic lock
    audio.playVisorLock();

    // 2. Start rocket sequence & cockpit rumble
    document.body.classList.add('in-launch');
    if (transition) {
      transition.classList.add('is-active');
    }

    // Audio: Rocket thruster roar
    audio.playRocketLaunch();

    // Audio: Warp hyperdrive sound after ignition
    setTimeout(() => {
      audio.playWarpSound();
    }, 1400);

    // 3. Hyperdrive white flash and reveal destination
    setTimeout(() => {
      if (flash) {
        flash.classList.add('is-flashing');
      }

      setTimeout(() => {
        // If a redirect URL is specified, navigate to it!
        if (CONFIG.redirectUrl) {
          window.location.href = CONFIG.redirectUrl;
          return;
        }

        // Otherwise, reveal the in-page destination section
        document.body.classList.remove('in-launch');
        document.body.classList.add('destination-active');

        if (clip) {
          try { clip.pause(); } catch (e) {}
        }
        if (transition) {
          transition.classList.remove('is-active');
        }

        setTimeout(() => {
          if (flash) flash.classList.remove('is-flashing');
        }, 250);
      }, 400);
    }, 2000);
  }

  // Return back to hero screen (for easy testing in demo)
  function returnToHero() {
    if (flash) flash.classList.add('is-flashing');
    audio.playWarpSound();

    setTimeout(() => {
      document.body.classList.remove('destination-active');
      helmetShell.classList.remove('is-on');
      pushButton.setAttribute('aria-pressed', 'false');

      if (clip) {
        try { clip.play().catch(() => {}); } catch (e) {}
      }

      setTimeout(() => {
        if (flash) flash.classList.remove('is-flashing');
      }, 250);
    }, 400);
  }

  // ==========================================
  // EVENT LISTENERS & INITIALIZATION
  // ==========================================
  if (finePointer && !reducedMotion) {
    window.addEventListener('pointermove', (event) => updatePointer(event.clientX, event.clientY), { passive: true });
  }

  if (pushButton) {
    pushButton.addEventListener('click', launchRocket);
  }

  if (btnReturn) {
    btnReturn.addEventListener('click', returnToHero);
  }

  window.addEventListener('pagehide', () => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  });

  // Start engine
  setLoaded();
  preloadClip();
  requestAnimationFrame(tick);
})();
