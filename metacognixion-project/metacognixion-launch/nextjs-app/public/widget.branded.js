// =============================================================================
// FILE: public/widget.branded.js
// MetaCognixion Atlas Widget - BRANDED VERSION
// "Global Execution. American Command."
// =============================================================================

(function() {
  'use strict';

  // ---------------------------------------------------------------------------
  // BRAND CONFIGURATION
  // ---------------------------------------------------------------------------
  
  const BRAND = {
    name: 'MetaCognixion',
    tagline: 'Global Execution. American Command.',
    agentName: 'Atlas',
    
    // Colors from logo
    colors: {
      primary: '#00c3ff',      // Cyan glow
      primaryGlow: '#00d4ff',
      secondary: '#0066ff',    // Blue accent
      accentRed: '#dc2626',    // Flag red
      accentBlue: '#1e3a8a',   // Flag blue
      bgDark: '#030810',
      bgMedium: '#0a1628',
      bgLight: '#152238',
      text: '#e0e0e0',
      textMuted: '#6b7280',
    },
  };

  const CONFIG = {
    apiBase: window.METACOGNIXION_API_BASE || 'https://atlas.metacognixion.com',
    ...BRAND.colors,
    version: '2.1.0',
  };

  // ---------------------------------------------------------------------------
  // DEVICE DETECTION
  // ---------------------------------------------------------------------------
  
  const device = {
    isMobile: /iPhone|iPad|iPod|Android/i.test(navigator.userAgent),
    isTablet: /iPad|Android/i.test(navigator.userAgent) && !/Mobile/i.test(navigator.userAgent),
    isTouchDevice: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    screenWidth: window.innerWidth,
  };

  // ---------------------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------------------
  
  let state = {
    isOpen: false,
    sessionId: null,
    messages: [],
    isLoading: false,
    leadType: null,
    extractedData: {},
  };

  // ---------------------------------------------------------------------------
  // BRANDED STYLES
  // ---------------------------------------------------------------------------
  
  function injectStyles() {
    const css = `
      :root {
        --mc-primary: ${CONFIG.primary};
        --mc-glow: ${CONFIG.primaryGlow};
        --mc-secondary: ${CONFIG.secondary};
        --mc-red: ${CONFIG.accentRed};
        --mc-blue: ${CONFIG.accentBlue};
        --mc-bg-dark: ${CONFIG.bgDark};
        --mc-bg-medium: ${CONFIG.bgMedium};
        --mc-bg-light: ${CONFIG.bgLight};
        --mc-safe-bottom: env(safe-area-inset-bottom, 0px);
      }

      #mc-widget * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        -webkit-font-smoothing: antialiased;
      }

      /* Launcher - Neural Globe Style */
      #mc-launcher {
        position: fixed;
        bottom: calc(24px + var(--mc-safe-bottom));
        right: 24px;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--mc-bg-medium), var(--mc-bg-dark));
        border: 2px solid var(--mc-primary);
        cursor: pointer;
        box-shadow: 0 0 30px rgba(0, 195, 255, 0.4), inset 0 0 20px rgba(0, 195, 255, 0.1);
        z-index: 999998;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        -webkit-tap-highlight-color: transparent;
        animation: mc-pulse 3s ease-in-out infinite;
      }

      @keyframes mc-pulse {
        0%, 100% { box-shadow: 0 0 30px rgba(0, 195, 255, 0.4), inset 0 0 20px rgba(0, 195, 255, 0.1); }
        50% { box-shadow: 0 0 50px rgba(0, 195, 255, 0.6), inset 0 0 30px rgba(0, 195, 255, 0.2); }
      }

      #mc-launcher:hover {
        transform: scale(1.1);
        box-shadow: 0 0 50px rgba(0, 195, 255, 0.7);
      }

      #mc-launcher svg {
        width: 36px;
        height: 36px;
      }

      /* Modal */
      #mc-modal {
        position: fixed;
        bottom: calc(100px + var(--mc-safe-bottom));
        right: 24px;
        width: 400px;
        height: 580px;
        max-height: calc(100vh - 140px);
        background: linear-gradient(180deg, var(--mc-bg-medium) 0%, var(--mc-bg-dark) 100%);
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 195, 255, 0.2);
        z-index: 999999;
        display: none;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid rgba(0, 195, 255, 0.3);
      }

      #mc-modal.open {
        display: flex;
        animation: mc-slide 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      @keyframes mc-slide {
        from { opacity: 0; transform: translateY(30px) scale(0.95); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      /* Header with branding */
      .mc-header {
        background: linear-gradient(135deg, var(--mc-bg-dark) 0%, var(--mc-bg-medium) 100%);
        padding: 16px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(0, 195, 255, 0.2);
      }

      .mc-hinfo {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .mc-logo {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--mc-primary), var(--mc-secondary));
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 20px rgba(0, 195, 255, 0.5);
        position: relative;
      }

      .mc-logo::after {
        content: '';
        position: absolute;
        bottom: -2px;
        left: 50%;
        transform: translateX(-50%);
        width: 30px;
        height: 6px;
        background: linear-gradient(90deg, var(--mc-red), #fff, var(--mc-blue));
        border-radius: 3px;
      }

      .mc-logo svg {
        width: 24px;
        height: 24px;
        fill: var(--mc-bg-dark);
      }

      .mc-htxt h3 {
        color: #fff;
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.5px;
      }

      .mc-htxt span {
        display: flex;
        align-items: center;
        gap: 6px;
        color: var(--mc-primary);
        font-size: 11px;
        font-weight: 500;
      }

      .mc-htxt span::before {
        content: '';
        width: 6px;
        height: 6px;
        background: #22c55e;
        border-radius: 50%;
        animation: mc-blink 2s infinite;
      }

      @keyframes mc-blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.4; }
      }

      .mc-hbtns {
        display: flex;
        gap: 8px;
      }

      .mc-hbtn {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        background: rgba(0, 195, 255, 0.1);
        border: 1px solid rgba(0, 195, 255, 0.2);
        color: var(--mc-primary);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
      }

      .mc-hbtn:hover {
        background: rgba(0, 195, 255, 0.2);
        transform: scale(1.05);
      }

      /* Messages */
      .mc-msgs {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        -webkit-overflow-scrolling: touch;
      }

      .mc-msg {
        max-width: 85%;
        padding: 12px 16px;
        border-radius: 18px;
        font-size: 14px;
        line-height: 1.5;
        animation: mc-fade 0.3s ease;
      }

      @keyframes mc-fade {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .mc-msg.assistant {
        background: linear-gradient(135deg, rgba(0, 195, 255, 0.15), rgba(0, 102, 255, 0.1));
        color: ${CONFIG.text};
        border-bottom-left-radius: 6px;
        align-self: flex-start;
        border: 1px solid rgba(0, 195, 255, 0.2);
      }

      .mc-msg.user {
        background: linear-gradient(135deg, var(--mc-primary), var(--mc-secondary));
        color: ${CONFIG.bgDark};
        border-bottom-right-radius: 6px;
        align-self: flex-end;
        font-weight: 500;
      }

      /* Quick Replies */
      .mc-qr {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 0 16px 14px;
      }

      .mc-qrbtn {
        padding: 10px 18px;
        background: transparent;
        border: 1.5px solid var(--mc-primary);
        border-radius: 22px;
        color: var(--mc-primary);
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
      }

      .mc-qrbtn:hover {
        background: var(--mc-primary);
        color: var(--mc-bg-dark);
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(0, 195, 255, 0.4);
      }

      /* Input */
      .mc-input-wrap {
        padding: 16px;
        padding-bottom: calc(16px + var(--mc-safe-bottom));
        background: var(--mc-bg-dark);
        border-top: 1px solid rgba(0, 195, 255, 0.2);
        display: flex;
        gap: 12px;
        align-items: center;
      }

      .mc-input {
        flex: 1;
        padding: 14px 18px;
        background: var(--mc-bg-medium);
        border: 1.5px solid rgba(0, 195, 255, 0.2);
        border-radius: 25px;
        color: #fff;
        font-size: 15px;
        outline: none;
        transition: all 0.2s;
      }

      .mc-input:focus {
        border-color: var(--mc-primary);
        box-shadow: 0 0 15px rgba(0, 195, 255, 0.2);
      }

      .mc-input::placeholder {
        color: ${CONFIG.textMuted};
      }

      .mc-send {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--mc-primary), var(--mc-secondary));
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
        box-shadow: 0 4px 15px rgba(0, 195, 255, 0.4);
      }

      .mc-send:hover {
        transform: scale(1.08);
        box-shadow: 0 6px 25px rgba(0, 195, 255, 0.5);
      }

      .mc-send:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
      }

      .mc-send svg {
        width: 22px;
        height: 22px;
        fill: var(--mc-bg-dark);
      }

      /* Typing indicator */
      .mc-typing {
        display: flex;
        gap: 5px;
        padding: 14px 18px;
        background: linear-gradient(135deg, rgba(0, 195, 255, 0.15), rgba(0, 102, 255, 0.1));
        border-radius: 18px;
        border-bottom-left-radius: 6px;
        align-self: flex-start;
        border: 1px solid rgba(0, 195, 255, 0.2);
      }

      .mc-typing span {
        width: 8px;
        height: 8px;
        background: var(--mc-primary);
        border-radius: 50%;
        animation: mc-bounce 1.4s infinite;
      }

      .mc-typing span:nth-child(1) { animation-delay: -0.32s; }
      .mc-typing span:nth-child(2) { animation-delay: -0.16s; }

      @keyframes mc-bounce {
        0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
        40% { transform: scale(1); opacity: 1; }
      }

      /* Time slots */
      .mc-slots {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 12px;
      }

      .mc-slot {
        padding: 14px 18px;
        background: linear-gradient(135deg, rgba(0, 102, 255, 0.1), rgba(0, 195, 255, 0.05));
        border: 1.5px solid var(--mc-secondary);
        border-radius: 12px;
        color: #fff;
        font-size: 13px;
        cursor: pointer;
        transition: all 0.2s;
        text-align: left;
      }

      .mc-slot:hover {
        background: linear-gradient(135deg, var(--mc-secondary), var(--mc-primary));
        color: var(--mc-bg-dark);
        transform: translateX(5px);
      }

      /* Mobile styles */
      @media (max-width: 767px) {
        #mc-launcher {
          width: 60px;
          height: 60px;
          bottom: calc(20px + var(--mc-safe-bottom));
          right: 20px;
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
        }

        .mc-header {
          padding: calc(16px + env(safe-area-inset-top)) 16px 16px;
        }

        .mc-input {
          font-size: 16px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        #mc-launcher, .mc-msg, .mc-qrbtn, .mc-send { animation: none; transition: none; }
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
    
    // Neural globe SVG for launcher
    const globeSVG = `
      <svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id="mcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00d4ff"/>
            <stop offset="100%" stop-color="#0066ff"/>
          </linearGradient>
          <filter id="mcGlow">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <ellipse cx="50" cy="50" rx="35" ry="35" fill="none" stroke="url(#mcGrad)" stroke-width="2" opacity="0.6"/>
        <ellipse cx="50" cy="50" rx="35" ry="15" fill="none" stroke="url(#mcGrad)" stroke-width="2" filter="url(#mcGlow)" transform="rotate(-30 50 50)"/>
        <ellipse cx="50" cy="50" rx="35" ry="15" fill="none" stroke="url(#mcGrad)" stroke-width="2" filter="url(#mcGlow)" transform="rotate(30 50 50)"/>
        <ellipse cx="50" cy="50" rx="35" ry="15" fill="none" stroke="url(#mcGrad)" stroke-width="2" filter="url(#mcGlow)" transform="rotate(90 50 50)"/>
        <circle cx="50" cy="15" r="4" fill="#fff" filter="url(#mcGlow)"/>
        <circle cx="50" cy="85" r="4" fill="#fff" filter="url(#mcGlow)"/>
        <circle cx="15" cy="50" r="4" fill="#fff" filter="url(#mcGlow)"/>
        <circle cx="85" cy="50" r="4" fill="#fff" filter="url(#mcGlow)"/>
        <circle cx="50" cy="50" r="5" fill="#fff" filter="url(#mcGlow)"/>
        <path d="M 20 80 Q 50 70 80 80" fill="none" stroke="#dc2626" stroke-width="3" opacity="0.9"/>
        <path d="M 20 85 Q 50 75 80 85" fill="none" stroke="#fff" stroke-width="2"/>
        <path d="M 20 90 Q 50 80 80 90" fill="none" stroke="#1e3a8a" stroke-width="3" opacity="0.9"/>
      </svg>
    `;
    
    c.innerHTML = `
      <button id="mc-launcher" aria-label="Open ${BRAND.agentName} AI assistant">${globeSVG}</button>
      <div id="mc-modal" role="dialog" aria-label="${BRAND.agentName} AI Chat">
        <div class="mc-header">
          <div class="mc-hinfo">
            <div class="mc-logo">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            </div>
            <div class="mc-htxt">
              <h3>${BRAND.agentName}</h3>
              <span>Online — Ready to help</span>
            </div>
          </div>
          <div class="mc-hbtns">
            <button class="mc-hbtn" id="mc-call" title="Voice call">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            </button>
            <button class="mc-hbtn" id="mc-close" title="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          </div>
        </div>
        <div class="mc-msgs" id="mc-msgs"></div>
        <div class="mc-qr" id="mc-qr"></div>
        <div class="mc-input-wrap">
          <input type="text" class="mc-input" id="mc-input" placeholder="Type your message..." autocomplete="off"/>
          <button class="mc-send" id="mc-send">
            <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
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
    return 'mcx_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 12);
  }

  function getUtmParams() {
    const params = new URLSearchParams(window.location.search);
    return { source: params.get('utm_source'), medium: params.get('utm_medium'), campaign: params.get('utm_campaign') };
  }

  // ---------------------------------------------------------------------------
  // MESSAGE HANDLING
  // ---------------------------------------------------------------------------
  
  function addMsg(role, content) {
    const el = document.getElementById('mc-msgs');
    const m = document.createElement('div');
    m.className = `mc-msg ${role}`;
    m.textContent = content;
    el.appendChild(m);
    el.scrollTop = el.scrollHeight;
    state.messages.push({ role, content, timestamp: new Date().toISOString() });
  }

  function showTyping() {
    const el = document.getElementById('mc-msgs');
    const t = document.createElement('div');
    t.className = 'mc-typing';
    t.id = 'mc-typing';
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
    replies.forEach(r => {
      const b = document.createElement('button');
      b.className = 'mc-qrbtn';
      b.textContent = r.label;
      b.onclick = () => sendMsg(r.value);
      c.appendChild(b);
    });
  }

  function showSlots(slots) {
    const el = document.getElementById('mc-msgs');
    const sc = document.createElement('div');
    sc.className = 'mc-slots';
    slots.slice(0, 4).forEach(s => {
      const b = document.createElement('button');
      b.className = 'mc-slot';
      const d = new Date(s.start);
      b.textContent = d.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }) + ' EST';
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
          userMeta: { page: window.location.pathname, utm: getUtmParams(), ref: document.referrer },
          device: { type: device.isMobile ? 'mobile' : 'desktop', width: device.screenWidth },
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
      if (data.recommendedNextStep === 'show_availability') fetchAvail();
      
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
      const mt = state.leadType === 'emergency' ? 'emergency_takeover' : state.leadType === 'government' ? 'gov_briefing' : 'discovery';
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
    addMsg('user', `I'd like to book: ${new Date(slot.start).toLocaleString()}`);
    showTyping();
    setTimeout(() => {
      hideTyping();
      addMsg('assistant', 'Excellent choice! To confirm your booking, please share your email address.');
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
      launcher.style.display = 'none';
      
      if (!state.messages.length) {
        state.sessionId = generateSessionId();
        setTimeout(() => {
          addMsg('assistant', `Welcome to ${BRAND.name}. I'm ${BRAND.agentName}, your AI assistant. How can I help you today?`);
          showQR([
            { id: 'em', label: '🚨 Emergency Takeover', value: 'I have an urgent project emergency that needs immediate attention' },
            { id: 'new', label: '🚀 New Project', value: 'I want to discuss a new software development project' },
            { id: 'gov', label: '🏛️ Government', value: 'I represent a government agency interested in your services' },
          ]);
        }, 400);
      }
      
      if (!device.isMobile) {
        setTimeout(() => document.getElementById('mc-input').focus(), 500);
      }
      
    } else {
      modal.classList.remove('open');
      launcher.style.display = 'flex';
    }
  }

  // ---------------------------------------------------------------------------
  // INITIALIZATION
  // ---------------------------------------------------------------------------
  
  function init() {
    injectStyles();
    createWidget();
    
    document.getElementById('mc-launcher').onclick = toggle;
    document.getElementById('mc-close').onclick = toggle;
    document.getElementById('mc-call').onclick = () => addMsg('assistant', 'Voice calls coming soon! For immediate assistance, please call us at (888) 555-META.');
    document.getElementById('mc-send').onclick = () => sendMsg(document.getElementById('mc-input').value);
    document.getElementById('mc-input').onkeypress = e => { if (e.key === 'Enter') sendMsg(e.target.value); };
    
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.isOpen) toggle();
    });
    
    console.log(`[${BRAND.name}] ${BRAND.agentName} Widget v${CONFIG.version} initialized`);
    console.log(`[${BRAND.name}] ${BRAND.tagline}`);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
