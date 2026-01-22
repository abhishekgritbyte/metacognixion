// =============================================================================
// FILE: public/widget.js
// MetaCognixion Atlas Widget - FULLY DEVICE OPTIMIZED
// Supports: Desktop, Tablet, Mobile, PWA, Touch, Accessibility
// Version: 2.0.0
// =============================================================================

(function() {
  'use strict';

  // ---------------------------------------------------------------------------
  // CONFIGURATION
  // ---------------------------------------------------------------------------
  
  const CONFIG = {
    apiBase: window.METACOGNIXION_API_BASE || 'https://atlas.metacognixion.com',
    primaryColor: '#00ff88',
    secondaryColor: '#00d4ff',
    accentColor: '#ff00ff',
    darkBg: '#0a0e14',
    darkerBg: '#030508',
    version: '2.0.0',
  };

  // ---------------------------------------------------------------------------
  // DEVICE DETECTION
  // ---------------------------------------------------------------------------
  
  const device = {
    isMobile: /iPhone|iPad|iPod|Android/i.test(navigator.userAgent),
    isTablet: /iPad|Android/i.test(navigator.userAgent) && !/Mobile/i.test(navigator.userAgent),
    isIOS: /iPhone|iPad|iPod/i.test(navigator.userAgent),
    isAndroid: /Android/i.test(navigator.userAgent),
    isTouchDevice: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
    isPWA: window.matchMedia('(display-mode: standalone)').matches,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    prefersDark: window.matchMedia('(prefers-color-scheme: dark)').matches,
    screenWidth: window.innerWidth,
    screenHeight: window.innerHeight,
    pixelRatio: window.devicePixelRatio || 1,
    isLandscape: window.innerWidth > window.innerHeight,
    hasNotch: (function() {
      const safeAreaTop = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sat') || '0');
      return safeAreaTop > 20;
    })(),
  };

  function getDeviceType() {
    if (device.screenWidth < 480) return 'mobile-small';
    if (device.screenWidth < 768) return 'mobile';
    if (device.screenWidth < 1024) return 'tablet';
    if (device.screenWidth < 1440) return 'desktop';
    return 'desktop-large';
  }

  // ---------------------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------------------
  
  let state = {
    isOpen: false,
    isMinimized: false,
    isFullscreen: false,
    sessionId: null,
    messages: [],
    isLoading: false,
    leadType: null,
    extractedData: {},
    availableSlots: [],
    inputFocused: false,
    keyboardOpen: false,
    lastActivity: Date.now(),
  };

  // ---------------------------------------------------------------------------
  // RESPONSIVE STYLES
  // ---------------------------------------------------------------------------
  
  function injectStyles() {
    const animation = device.prefersReducedMotion ? 'none' : 'mcSlide .3s ease';
    
    const css = `
      /* CSS Variables for theming */
      :root {
        --mc-primary: ${CONFIG.primaryColor};
        --mc-secondary: ${CONFIG.secondaryColor};
        --mc-accent: ${CONFIG.accentColor};
        --mc-bg-dark: ${CONFIG.darkBg};
        --mc-bg-darker: ${CONFIG.darkerBg};
        --mc-safe-area-top: env(safe-area-inset-top, 0px);
        --mc-safe-area-bottom: env(safe-area-inset-bottom, 0px);
        --mc-safe-area-left: env(safe-area-inset-left, 0px);
        --mc-safe-area-right: env(safe-area-inset-right, 0px);
      }

      /* Reset */
      #mc-widget * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      /* Launcher Button */
      #mc-launcher {
        position: fixed;
        bottom: calc(24px + var(--mc-safe-area-bottom));
        right: calc(24px + var(--mc-safe-area-right));
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--mc-primary), var(--mc-secondary));
        border: none;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(0, 255, 136, 0.4);
        z-index: 999998;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        -webkit-tap-highlight-color: transparent;
        touch-action: manipulation;
      }

      #mc-launcher:hover, #mc-launcher:focus {
        transform: scale(1.1);
        box-shadow: 0 6px 30px rgba(0, 255, 136, 0.6);
        outline: none;
      }

      #mc-launcher:active {
        transform: scale(0.95);
      }

      #mc-launcher svg {
        width: 32px;
        height: 32px;
        fill: var(--mc-bg-darker);
      }

      #mc-launcher.has-unread::after {
        content: '';
        position: absolute;
        top: 4px;
        right: 4px;
        width: 12px;
        height: 12px;
        background: #ff4444;
        border-radius: 50%;
        border: 2px solid var(--mc-bg-dark);
      }

      /* Modal Container - Desktop */
      #mc-modal {
        position: fixed;
        bottom: calc(100px + var(--mc-safe-area-bottom));
        right: calc(24px + var(--mc-safe-area-right));
        width: 380px;
        height: 560px;
        max-height: calc(100vh - 140px - var(--mc-safe-area-top) - var(--mc-safe-area-bottom));
        background: var(--mc-bg-dark);
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        z-index: 999999;
        display: none;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid rgba(0, 255, 136, 0.2);
        transform-origin: bottom right;
      }

      #mc-modal.open {
        display: flex;
        animation: ${animation};
      }

      @keyframes mcSlide {
        from { opacity: 0; transform: translateY(20px) scale(0.95); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      /* Fullscreen mode */
      #mc-modal.fullscreen {
        top: var(--mc-safe-area-top);
        left: 0;
        right: 0;
        bottom: 0;
        width: 100%;
        height: calc(100% - var(--mc-safe-area-top));
        max-height: none;
        border-radius: 0;
      }

      /* Header */
      .mc-header {
        background: linear-gradient(135deg, var(--mc-bg-darker), var(--mc-bg-dark));
        padding: 14px 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(0, 255, 136, 0.1);
        flex-shrink: 0;
      }

      .mc-hinfo {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .mc-avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--mc-primary), var(--mc-secondary));
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: var(--mc-bg-darker);
        font-size: 14px;
        flex-shrink: 0;
      }

      .mc-htxt h3 {
        color: #fff;
        font-size: 14px;
        font-weight: 600;
      }

      .mc-htxt span {
        color: var(--mc-primary);
        font-size: 12px;
      }

      .mc-hbtns {
        display: flex;
        gap: 8px;
      }

      .mc-hbtn {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #888;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
        -webkit-tap-highlight-color: transparent;
      }

      .mc-hbtn:hover, .mc-hbtn:focus {
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
        outline: none;
      }

      /* Messages Container */
      .mc-msgs {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        -webkit-overflow-scrolling: touch;
        overscroll-behavior: contain;
      }

      /* Message Bubble */
      .mc-msg {
        max-width: 85%;
        padding: 12px 16px;
        border-radius: 16px;
        font-size: 14px;
        line-height: 1.5;
        word-wrap: break-word;
        animation: mcFade 0.3s ease;
      }

      @keyframes mcFade {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .mc-msg.assistant {
        background: rgba(0, 255, 136, 0.1);
        color: #e0e0e0;
        border-bottom-left-radius: 4px;
        align-self: flex-start;
      }

      .mc-msg.user {
        background: linear-gradient(135deg, var(--mc-primary), var(--mc-secondary));
        color: var(--mc-bg-darker);
        border-bottom-right-radius: 4px;
        align-self: flex-end;
      }

      /* Quick Replies */
      .mc-qr {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 0 16px 12px;
        flex-shrink: 0;
      }

      .mc-qrbtn {
        padding: 10px 16px;
        background: transparent;
        border: 1px solid var(--mc-primary);
        border-radius: 20px;
        color: var(--mc-primary);
        font-size: 13px;
        cursor: pointer;
        transition: all 0.2s;
        -webkit-tap-highlight-color: transparent;
        touch-action: manipulation;
        white-space: nowrap;
      }

      .mc-qrbtn:hover, .mc-qrbtn:focus {
        background: var(--mc-primary);
        color: var(--mc-bg-darker);
        outline: none;
      }

      .mc-qrbtn:active {
        transform: scale(0.95);
      }

      /* Input Area */
      .mc-input-wrap {
        padding: 14px 16px;
        padding-bottom: calc(14px + var(--mc-safe-area-bottom));
        background: var(--mc-bg-darker);
        border-top: 1px solid rgba(0, 255, 136, 0.1);
        display: flex;
        gap: 10px;
        align-items: center;
        flex-shrink: 0;
      }

      #mc-modal.fullscreen .mc-input-wrap {
        padding-bottom: calc(14px + var(--mc-safe-area-bottom));
      }

      .mc-input {
        flex: 1;
        padding: 12px 16px;
        background: var(--mc-bg-dark);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 24px;
        color: #fff;
        font-size: 15px;
        outline: none;
        transition: border 0.2s;
        -webkit-appearance: none;
        appearance: none;
      }

      .mc-input:focus {
        border-color: var(--mc-primary);
      }

      .mc-input::placeholder {
        color: #666;
      }

      .mc-send {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--mc-primary), var(--mc-secondary));
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
        flex-shrink: 0;
        -webkit-tap-highlight-color: transparent;
      }

      .mc-send:hover, .mc-send:focus {
        transform: scale(1.05);
        outline: none;
      }

      .mc-send:active {
        transform: scale(0.95);
      }

      .mc-send:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
      }

      .mc-send svg {
        width: 20px;
        height: 20px;
        fill: var(--mc-bg-darker);
      }

      /* Typing Indicator */
      .mc-typing {
        display: flex;
        gap: 4px;
        padding: 12px 16px;
        background: rgba(0, 255, 136, 0.1);
        border-radius: 16px;
        border-bottom-left-radius: 4px;
        align-self: flex-start;
      }

      .mc-typing span {
        width: 8px;
        height: 8px;
        background: var(--mc-primary);
        border-radius: 50%;
        animation: mcBounce 1.4s infinite;
      }

      .mc-typing span:nth-child(1) { animation-delay: -0.32s; }
      .mc-typing span:nth-child(2) { animation-delay: -0.16s; }

      @keyframes mcBounce {
        0%, 80%, 100% { transform: scale(0); }
        40% { transform: scale(1); }
      }

      /* Time Slots */
      .mc-slots {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 10px;
      }

      .mc-slot {
        padding: 12px 16px;
        background: rgba(0, 212, 255, 0.1);
        border: 1px solid var(--mc-secondary);
        border-radius: 10px;
        color: #fff;
        font-size: 13px;
        cursor: pointer;
        transition: all 0.2s;
        text-align: left;
        -webkit-tap-highlight-color: transparent;
      }

      .mc-slot:hover, .mc-slot:focus {
        background: var(--mc-secondary);
        color: var(--mc-bg-darker);
        outline: none;
      }

      /* ========================================== */
      /* TABLET STYLES (768px - 1023px)            */
      /* ========================================== */
      @media (min-width: 768px) and (max-width: 1023px) {
        #mc-modal {
          width: 420px;
          height: 600px;
        }

        #mc-launcher {
          width: 72px;
          height: 72px;
        }

        #mc-launcher svg {
          width: 36px;
          height: 36px;
        }
      }

      /* ========================================== */
      /* MOBILE STYLES (< 768px)                   */
      /* ========================================== */
      @media (max-width: 767px) {
        #mc-launcher {
          bottom: calc(20px + var(--mc-safe-area-bottom));
          right: calc(20px + var(--mc-safe-area-right));
          width: 60px;
          height: 60px;
        }

        #mc-launcher svg {
          width: 28px;
          height: 28px;
        }

        #mc-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          max-height: none;
          border-radius: 0;
          transform-origin: bottom center;
        }

        #mc-modal.open {
          animation: mcSlideUp 0.3s ease;
        }

        @keyframes mcSlideUp {
          from { opacity: 0; transform: translateY(100%); }
          to { opacity: 1; transform: translateY(0); }
        }

        .mc-header {
          padding: calc(14px + var(--mc-safe-area-top)) 16px 14px;
        }

        .mc-msgs {
          padding: 12px;
        }

        .mc-msg {
          max-width: 90%;
          padding: 10px 14px;
          font-size: 15px;
        }

        .mc-qr {
          padding: 0 12px 10px;
          gap: 6px;
        }

        .mc-qrbtn {
          padding: 8px 14px;
          font-size: 14px;
        }

        .mc-input-wrap {
          padding: 12px;
          padding-bottom: calc(12px + var(--mc-safe-area-bottom));
        }

        .mc-input {
          padding: 14px 18px;
          font-size: 16px; /* Prevents zoom on iOS */
        }

        .mc-send {
          width: 48px;
          height: 48px;
        }
      }

      /* ========================================== */
      /* SMALL MOBILE STYLES (< 375px)             */
      /* ========================================== */
      @media (max-width: 374px) {
        #mc-launcher {
          width: 56px;
          height: 56px;
          bottom: calc(16px + var(--mc-safe-area-bottom));
          right: calc(16px + var(--mc-safe-area-right));
        }

        .mc-msg {
          font-size: 14px;
        }

        .mc-qrbtn {
          font-size: 13px;
          padding: 8px 12px;
        }
      }

      /* ========================================== */
      /* LANDSCAPE MODE                            */
      /* ========================================== */
      @media (max-height: 500px) and (orientation: landscape) {
        #mc-modal {
          height: 100%;
          max-height: none;
        }

        .mc-msgs {
          max-height: calc(100vh - 140px - var(--mc-safe-area-top) - var(--mc-safe-area-bottom));
        }
      }

      /* ========================================== */
      /* PWA / STANDALONE MODE                     */
      /* ========================================== */
      @media (display-mode: standalone) {
        #mc-launcher {
          bottom: calc(24px + var(--mc-safe-area-bottom));
        }

        .mc-input-wrap {
          padding-bottom: calc(16px + var(--mc-safe-area-bottom));
        }
      }

      /* ========================================== */
      /* KEYBOARD OPEN (Mobile)                    */
      /* ========================================== */
      #mc-modal.keyboard-open .mc-qr {
        display: none;
      }

      #mc-modal.keyboard-open .mc-msgs {
        max-height: 40vh;
      }

      /* ========================================== */
      /* HIGH CONTRAST / ACCESSIBILITY             */
      /* ========================================== */
      @media (prefers-contrast: high) {
        .mc-msg.assistant {
          background: #000;
          border: 2px solid var(--mc-primary);
        }

        .mc-msg.user {
          background: var(--mc-primary);
          color: #000;
        }

        .mc-qrbtn {
          border-width: 2px;
        }
      }

      /* ========================================== */
      /* REDUCED MOTION                            */
      /* ========================================== */
      @media (prefers-reduced-motion: reduce) {
        #mc-modal.open,
        .mc-msg,
        #mc-launcher,
        .mc-qrbtn,
        .mc-send,
        .mc-hbtn {
          animation: none;
          transition: none;
        }
      }

      /* ========================================== */
      /* FOCUS VISIBLE                             */
      /* ========================================== */
      #mc-launcher:focus-visible,
      .mc-hbtn:focus-visible,
      .mc-qrbtn:focus-visible,
      .mc-send:focus-visible,
      .mc-slot:focus-visible {
        outline: 3px solid var(--mc-primary);
        outline-offset: 2px;
      }

      /* ========================================== */
      /* PRINT STYLES                              */
      /* ========================================== */
      @media print {
        #mc-widget {
          display: none !important;
        }
      }
    `;

    const el = document.createElement('style');
    el.id = 'mc-styles';
    el.textContent = css;
    document.head.appendChild(el);
  }

  // ---------------------------------------------------------------------------
  // WIDGET CREATION
  // ---------------------------------------------------------------------------
  
  function createWidget() {
    const c = document.createElement('div');
    c.id = 'mc-widget';
    c.setAttribute('role', 'complementary');
    c.setAttribute('aria-label', 'Chat assistant');
    
    c.innerHTML = `
      <button id="mc-launcher" aria-label="Open chat assistant" aria-expanded="false" aria-controls="mc-modal">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
      </button>
      <div id="mc-modal" role="dialog" aria-labelledby="mc-title" aria-describedby="mc-desc">
        <div class="mc-header">
          <div class="mc-hinfo">
            <div class="mc-avatar" aria-hidden="true">A</div>
            <div class="mc-htxt">
              <h3 id="mc-title">Atlas</h3>
              <span id="mc-desc">● Online</span>
            </div>
          </div>
          <div class="mc-hbtns">
            <button class="mc-hbtn" id="mc-call" title="Call" aria-label="Start voice call">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            </button>
            ${device.isMobile ? `
            <button class="mc-hbtn" id="mc-fullscreen" title="Fullscreen" aria-label="Toggle fullscreen">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
            </button>
            ` : ''}
            <button class="mc-hbtn" id="mc-close" title="Close" aria-label="Close chat">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          </div>
        </div>
        <div class="mc-msgs" id="mc-msgs" role="log" aria-live="polite" aria-label="Chat messages"></div>
        <div class="mc-qr" id="mc-qr" role="group" aria-label="Quick reply options"></div>
        <div class="mc-input-wrap">
          <input type="text" class="mc-input" id="mc-input" placeholder="Type your message..." aria-label="Type your message" autocomplete="off" autocorrect="on" autocapitalize="sentences"/>
          <button class="mc-send" id="mc-send" aria-label="Send message">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(c);
  }

  // ---------------------------------------------------------------------------
  // UTILITY FUNCTIONS
  // ---------------------------------------------------------------------------
  
  function generateSessionId() {
    return 'ses_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 12);
  }

  function getUtmParams() {
    const params = new URLSearchParams(window.location.search);
    return {
      source: params.get('utm_source'),
      medium: params.get('utm_medium'),
      campaign: params.get('utm_campaign'),
      content: params.get('utm_content'),
      term: params.get('utm_term'),
    };
  }

  function getDeviceInfo() {
    return {
      type: getDeviceType(),
      isMobile: device.isMobile,
      isTablet: device.isTablet,
      isTouchDevice: device.isTouchDevice,
      screenWidth: window.innerWidth,
      screenHeight: window.innerHeight,
      pixelRatio: device.pixelRatio,
      orientation: device.isLandscape ? 'landscape' : 'portrait',
      platform: navigator.platform,
      language: navigator.language,
    };
  }

  // ---------------------------------------------------------------------------
  // MESSAGE HANDLING
  // ---------------------------------------------------------------------------
  
  function addMsg(role, content) {
    const el = document.getElementById('mc-msgs');
    const m = document.createElement('div');
    m.className = `mc-msg ${role}`;
    m.textContent = content;
    m.setAttribute('role', 'article');
    el.appendChild(m);
    el.scrollTop = el.scrollHeight;
    state.messages.push({ role, content, timestamp: new Date().toISOString() });
    state.lastActivity = Date.now();
  }

  function showTyping() {
    const el = document.getElementById('mc-msgs');
    const t = document.createElement('div');
    t.className = 'mc-typing';
    t.id = 'mc-typing';
    t.setAttribute('aria-label', 'Atlas is typing');
    t.innerHTML = '<span></span><span></span><span></span>';
    el.appendChild(t);
    el.scrollTop = el.scrollHeight;
  }

  function hideTyping() {
    const t = document.getElementById('mc-typing');
    if (t) t.remove();
  }

  function showQR(replies) {
    const c = document.getElementById('mc-qr');
    c.innerHTML = '';
    if (!replies?.length) return;
    
    replies.forEach((r, i) => {
      const b = document.createElement('button');
      b.className = 'mc-qrbtn';
      b.textContent = r.label;
      b.setAttribute('aria-label', `Quick reply: ${r.label}`);
      b.onclick = () => sendMsg(r.value);
      b.onkeypress = (e) => { if (e.key === 'Enter') sendMsg(r.value); };
      c.appendChild(b);
    });
  }

  function showSlots(slots) {
    const el = document.getElementById('mc-msgs');
    const sc = document.createElement('div');
    sc.className = 'mc-slots';
    sc.setAttribute('role', 'group');
    sc.setAttribute('aria-label', 'Available time slots');
    
    slots.slice(0, 4).forEach(s => {
      const b = document.createElement('button');
      b.className = 'mc-slot';
      const d = new Date(s.start);
      const formatted = d.toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }) + ' EST';
      b.textContent = formatted;
      b.setAttribute('aria-label', `Book appointment for ${formatted}`);
      b.onclick = () => selectSlot(s);
      sc.appendChild(b);
    });
    
    el.appendChild(sc);
    el.scrollTop = el.scrollHeight;
  }

  // ---------------------------------------------------------------------------
  // API COMMUNICATION
  // ---------------------------------------------------------------------------
  
  async function sendMsg(content) {
    if (!content?.trim() || state.isLoading) return;
    
    addMsg('user', content);
    document.getElementById('mc-input').value = '';
    document.getElementById('mc-qr').innerHTML = '';
    state.isLoading = true;
    document.getElementById('mc-send').disabled = true;
    showTyping();

    try {
      const res = await fetch(`${CONFIG.apiBase}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: state.sessionId,
          messages: state.messages,
          userMeta: {
            page: window.location.pathname,
            utm: getUtmParams(),
            ref: document.referrer,
            url: window.location.href,
          },
          device: getDeviceInfo(),
        }),
      });
      
      const data = await res.json();
      hideTyping();

      if (data.error) {
        addMsg('assistant', 'I apologize, but I encountered an issue. Please try again.');
        return;
      }

      addMsg('assistant', data.reply);
      if (data.quickReplies) showQR(data.quickReplies);
      
      if (data.partialJson) {
        state.extractedData = { ...state.extractedData, ...data.partialJson };
        state.leadType = data.partialJson.leadType || state.leadType;
      }
      
      if (data.recommendedNextStep === 'show_availability') {
        fetchAvail();
      }
      
    } catch (e) {
      console.error('[MetaCognixion] Chat error:', e);
      hideTyping();
      addMsg('assistant', 'Connection issue. Please check your internet and try again.');
    } finally {
      state.isLoading = false;
      document.getElementById('mc-send').disabled = false;
    }
  }

  async function fetchAvail() {
    try {
      const mt = state.leadType === 'emergency' ? 'emergency_takeover' :
                 state.leadType === 'government' ? 'gov_briefing' : 'discovery';
      const res = await fetch(`${CONFIG.apiBase}/api/availability?meetingType=${mt}&slots=4`);
      const data = await res.json();
      
      if (data.slots?.length) {
        state.availableSlots = data.slots;
        addMsg('assistant', 'Here are the next available times:');
        showSlots(data.slots);
      }
    } catch (e) {
      console.error('[MetaCognixion] Availability error:', e);
    }
  }

  async function selectSlot(slot) {
    const formatted = new Date(slot.start).toLocaleString();
    addMsg('user', `I'd like to book: ${formatted}`);
    showTyping();
    
    setTimeout(() => {
      hideTyping();
      addMsg('assistant', 'Great choice! To confirm your booking, please provide your email address.');
      showQR([]);
    }, 1000);
  }

  // ---------------------------------------------------------------------------
  // WIDGET CONTROLS
  // ---------------------------------------------------------------------------
  
  function toggle() {
    state.isOpen = !state.isOpen;
    const modal = document.getElementById('mc-modal');
    const launcher = document.getElementById('mc-launcher');
    
    if (state.isOpen) {
      modal.classList.add('open');
      launcher.setAttribute('aria-expanded', 'true');
      launcher.setAttribute('aria-label', 'Close chat assistant');
      
      if (!state.messages.length) {
        state.sessionId = generateSessionId();
        setTimeout(() => {
          addMsg('assistant', "Hello! I'm Atlas from MetaCognixion. How can I help you today?");
          showQR([
            { id: 'em', label: '🚨 Emergency Takeover', value: 'I have an urgent project emergency' },
            { id: 'new', label: '🚀 New Project', value: 'I want to discuss a new project' },
            { id: 'gov', label: '🏛️ Government', value: 'I represent a government agency' },
          ]);
        }, 300);
      }
      
      // Focus input on desktop
      if (!device.isMobile) {
        setTimeout(() => document.getElementById('mc-input').focus(), 400);
      }
      
    } else {
      modal.classList.remove('open');
      launcher.setAttribute('aria-expanded', 'false');
      launcher.setAttribute('aria-label', 'Open chat assistant');
    }
  }

  function toggleFullscreen() {
    state.isFullscreen = !state.isFullscreen;
    const modal = document.getElementById('mc-modal');
    modal.classList.toggle('fullscreen', state.isFullscreen);
  }

  // ---------------------------------------------------------------------------
  // EVENT HANDLERS
  // ---------------------------------------------------------------------------
  
  function handleKeyboardVisibility() {
    const modal = document.getElementById('mc-modal');
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    const isKeyboardOpen = viewportHeight < window.innerHeight * 0.75;
    
    if (isKeyboardOpen !== state.keyboardOpen) {
      state.keyboardOpen = isKeyboardOpen;
      modal.classList.toggle('keyboard-open', isKeyboardOpen);
      
      // Scroll to bottom when keyboard opens
      if (isKeyboardOpen) {
        setTimeout(() => {
          const msgs = document.getElementById('mc-msgs');
          msgs.scrollTop = msgs.scrollHeight;
        }, 100);
      }
    }
  }

  function handleResize() {
    device.screenWidth = window.innerWidth;
    device.screenHeight = window.innerHeight;
    device.isLandscape = window.innerWidth > window.innerHeight;
    
    if (device.isMobile) {
      handleKeyboardVisibility();
    }
  }

  // ---------------------------------------------------------------------------
  // INITIALIZATION
  // ---------------------------------------------------------------------------
  
  function init() {
    injectStyles();
    createWidget();
    
    // Core event listeners
    document.getElementById('mc-launcher').onclick = toggle;
    document.getElementById('mc-close').onclick = toggle;
    document.getElementById('mc-call').onclick = () => {
      addMsg('assistant', 'Voice calls coming soon! For immediate assistance, please call us at (888) 555-META.');
    };
    document.getElementById('mc-send').onclick = () => sendMsg(document.getElementById('mc-input').value);
    
    // Input handling
    const input = document.getElementById('mc-input');
    input.onkeypress = e => { if (e.key === 'Enter') sendMsg(e.target.value); };
    input.onfocus = () => {
      state.inputFocused = true;
      if (device.isMobile) {
        setTimeout(handleKeyboardVisibility, 300);
      }
    };
    input.onblur = () => {
      state.inputFocused = false;
    };
    
    // Fullscreen button (mobile only)
    const fsBtn = document.getElementById('mc-fullscreen');
    if (fsBtn) {
      fsBtn.onclick = toggleFullscreen;
    }
    
    // Resize handling
    window.addEventListener('resize', handleResize);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleKeyboardVisibility);
    }
    
    // Close on escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.isOpen) {
        toggle();
      }
    });
    
    // Close on outside click (desktop only)
    if (!device.isMobile) {
      document.addEventListener('click', e => {
        const widget = document.getElementById('mc-widget');
        if (state.isOpen && !widget.contains(e.target)) {
          toggle();
        }
      });
    }
    
    console.log(`[MetaCognixion] Atlas Widget v${CONFIG.version} initialized`);
    console.log(`[MetaCognixion] Device: ${getDeviceType()}, Touch: ${device.isTouchDevice}, PWA: ${device.isPWA}`);
  }

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
