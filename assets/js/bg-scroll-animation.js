/**
 * AL-TAIBA INTERNATIONAL TOURS & TRAVELS
 * High-Performance 3D Sacred Architecture Engine (Desktop & Mobile)
 * Supports:
 * - Pinned Multi-Stage Scroll Scrubbing (240 Frames)
 * - Mobile Touch Swipe Direct 3D Rotation
 * - Ambient Idle Gentle Breathing / Motion
 * - Fast Tiered Asset Preloading for Instant Mobile 3D Display
 */

(function () {
  'use strict';

  const FRAME_COUNT = 240;
  const canvas = document.getElementById('hero3DCanvas') || document.getElementById('bgAnimationCanvas');
  const heroSection = document.getElementById('hero');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  const images = new Array(FRAME_COUNT);
  let loadedCount = 0;
  let targetFrame = 1;
  let currentFrame = 1;
  let isRunning = false;
  let lastRenderedIndex = -1;

  // Touch scrubbing state
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartFrame = 1;
  let isTouchDragging = false;

  // Idle floating ambient animation
  let isIdleActive = true;
  let idlePhase = 0;
  let userInteractionTimer = null;

  const getFramePath = index => {
    const padded = index.toString().padStart(5, '0');
    return `/scroll-animation/frames/frame_${padded}.png`;
  };

  // HiDPI Canvas Resizing with object-fit: cover calculation
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = canvas.clientWidth || window.innerWidth;
    const displayHeight = canvas.clientHeight || window.innerHeight;

    canvas.width = Math.round(displayWidth * dpr);
    canvas.height = Math.round(displayHeight * dpr);

    renderFrame(true);
  }

  // Draw frame centered and cropped to cover the screen
  function drawImageScaled(img) {
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cWidth = canvas.width;
    const cHeight = canvas.height;
    const iWidth = img.naturalWidth || 1280;
    const iHeight = img.naturalHeight || 720;

    const hRatio = cWidth / iWidth;
    const vRatio = cHeight / iHeight;
    const ratio = Math.max(hRatio, vRatio);

    const renderWidth = iWidth * ratio;
    const renderHeight = iHeight * ratio;
    const offsetX = (cWidth - renderWidth) / 2;
    const offsetY = (cHeight - renderHeight) / 2;

    ctx.clearRect(0, 0, cWidth, cHeight);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(
      img,
      0, 0, iWidth, iHeight,
      Math.round(offsetX), Math.round(offsetY),
      Math.round(renderWidth), Math.round(renderHeight)
    );
  }

  function renderFrame(force = false) {
    const frameIdx = Math.max(1, Math.min(FRAME_COUNT, Math.round(currentFrame)));
    if (!force && frameIdx === lastRenderedIndex) return;

    const img = images[frameIdx - 1];
    if (img && img.complete && img.naturalWidth > 0) {
      drawImageScaled(img);
      lastRenderedIndex = frameIdx;
    } else {
      // Find closest loaded frame to avoid blank flash
      for (let delta = 1; delta <= FRAME_COUNT; delta++) {
        const prev = images[frameIdx - 1 - delta];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          drawImageScaled(prev);
          break;
        }
        const next = images[frameIdx - 1 + delta];
        if (next && next.complete && next.naturalWidth > 0) {
          drawImageScaled(next);
          break;
        }
      }
    }
  }

  // Smooth lerp animation loop for professional 3D feel
  function animate() {
    const diff = targetFrame - currentFrame;

    if (Math.abs(diff) > 0.001) {
      currentFrame += diff * 0.16; // Smooth interpolation factor
      renderFrame();
      requestAnimationFrame(animate);
    } else {
      currentFrame = targetFrame;
      renderFrame();
      isRunning = false;
    }
  }

  function triggerAnimation() {
    if (!isRunning) {
      isRunning = true;
      requestAnimationFrame(animate);
    }
  }

  function pauseIdle() {
    isIdleActive = false;
    clearTimeout(userInteractionTimer);
    userInteractionTimer = setTimeout(() => {
      isIdleActive = true;
    }, 3500);
  }

  // Calculate target frame from hero scroll position
  function onScroll() {
    if (!heroSection) return;
    pauseIdle();

    if (window.innerWidth <= 1024) {
      // Natural fluid scroll on mobile devices without trapping or stage fading
      heroSection.classList.remove('hero-stage-2');
      return;
    }

    const rect = heroSection.getBoundingClientRect();
    const heroTop = window.pageYOffset + rect.top;
    const heroHeight = heroSection.offsetHeight;
    const windowHeight = window.innerHeight;
    const scrollDistance = heroHeight - windowHeight;

    let progress = 0;
    if (scrollDistance > 0) {
      const currentScroll = window.pageYOffset - heroTop;
      progress = Math.max(0, Math.min(1, currentScroll / scrollDistance));
    } else {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      progress = maxScroll > 0 ? Math.max(0, Math.min(1, window.pageYOffset / maxScroll)) : 0;
    }

    // Toggle Stage 2 class for mobile dual-stage card transition
    if (progress > 0.35) {
      heroSection.classList.add('hero-stage-2');
    } else {
      heroSection.classList.remove('hero-stage-2');
    }

    targetFrame = 1 + progress * (FRAME_COUNT - 1);
    triggerAnimation();
  }

  // Ambient idle breathing loop (runs when not scrolling or dragging)
  function idleLoop() {
    if (isIdleActive && !isTouchDragging && (!heroSection || window.pageYOffset < 150)) {
      idlePhase += 0.02;
      const wave = Math.sin(idlePhase) * 6; // Subtle 6-frame gentle breathing
      targetFrame = Math.max(1, Math.min(FRAME_COUNT, 1 + wave));
      triggerAnimation();
    }
    requestAnimationFrame(idleLoop);
  }

  // Touch Swipe Scrubbing Support on Mobile
  function initTouchScrubbing() {
    if (!heroSection) return;

    heroSection.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartFrame = currentFrame;
        isTouchDragging = true;
        pauseIdle();
      }
    }, { passive: true });

    heroSection.addEventListener('touchmove', (e) => {
      if (!isTouchDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - touchStartX;
      const deltaY = e.touches[0].clientY - touchStartY;

      // If user is predominantly swiping horizontally, rotate 3D directly
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 8) {
        pauseIdle();
        const frameShift = (deltaX / window.innerWidth) * 120;
        targetFrame = Math.max(1, Math.min(FRAME_COUNT, touchStartFrame - frameShift));
        triggerAnimation();
      }
    }, { passive: true });

    heroSection.addEventListener('touchend', () => {
      isTouchDragging = false;
    }, { passive: true });
  }

  // Tiered Asset Preloading Strategy for Instant Mobile Performance
  function preloadAllFrames() {
    // 1. Instant Batch: First 25 frames
    for (let i = 1; i <= Math.min(25, FRAME_COUNT); i++) {
      loadImage(i, i === 1);
    }

    // 2. Keyframes across whole sequence (every 5th frame)
    setTimeout(() => {
      for (let i = 30; i <= FRAME_COUNT; i += 5) {
        if (!images[i - 1]) loadImage(i);
      }

      // 3. Fill in remaining frames
      setTimeout(() => {
        for (let i = 2; i <= FRAME_COUNT; i++) {
          if (!images[i - 1]) loadImage(i);
        }
      }, 400);
    }, 150);

    function loadImage(frameIndex, isFirst = false) {
      if (images[frameIndex - 1]) return;
      const img = new Image();
      img.src = getFramePath(frameIndex);
      images[frameIndex - 1] = img;

      img.onload = () => {
        loadedCount++;
        if (isFirst || lastRenderedIndex === -1 || lastRenderedIndex === 1) {
          renderFrame(true);
        }
      };
    }
  }

  // Event Listeners
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('orientationchange', resizeCanvas, { passive: true });

  // Initialize
  resizeCanvas();
  preloadAllFrames();
  initTouchScrubbing();
  onScroll();
  requestAnimationFrame(idleLoop);
})();
