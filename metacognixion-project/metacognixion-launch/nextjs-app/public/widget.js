// =============================================================================
// FILE: public/widget.js
// MetaCognixion Atlas Widget - Embeddable Chat for Webflow
// Version: 1.0.0
// =============================================================================

(function() {
  'use strict';

  const CONFIG = {
    apiBase: window.METACOGNIXION_API_BASE || 'https://atlas.metacognixion.com',
    primaryColor: '#00ff88',
    secondaryColor: '#00d4ff',
    accentColor: '#ff00ff',
    darkBg: '#0a0e14',
    darkerBg: '#030508',
  };

  let state = {
    isOpen: false,
    sessionId: null,
    messages: [],
    isLoading: false,
    leadType: null,
    extractedData: {},
    availableSlots: [],
  };

  function generateSessionId() {
    return 'ses_' + Math.random().toString(36).substr(2, 16);
  }

  function getUtmParams() {
    const params = new URLSearchParams(window.location.search);
    return { source: params.get('utm_source'), medium: params.get('utm_medium'), campaign: params.get('utm_campaign') };
  }

  function injectStyles() {
    const css = `
      #mc-widget *{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',Tahoma,sans-serif}
      #mc-launcher{position:fixed;bottom:24px;right:24px;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,${CONFIG.primaryColor},${CONFIG.secondaryColor});border:none;cursor:pointer;box-shadow:0 4px 20px rgba(0,255,136,0.4);z-index:999998;display:flex;align-items:center;justify-content:center;transition:all .3s}
      #mc-launcher:hover{transform:scale(1.1);box-shadow:0 6px 30px rgba(0,255,136,0.6)}
      #mc-launcher svg{width:32px;height:32px;fill:${CONFIG.darkerBg}}
      #mc-modal{position:fixed;bottom:100px;right:24px;width:380px;height:560px;max-height:calc(100vh - 140px);background:${CONFIG.darkBg};border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,0.5);z-index:999999;display:none;flex-direction:column;overflow:hidden;border:1px solid rgba(0,255,136,0.2)}
      #mc-modal.open{display:flex;animation:mcSlide .3s ease}
      @keyframes mcSlide{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      .mc-header{background:linear-gradient(135deg,${CONFIG.darkerBg},${CONFIG.darkBg});padding:14px 18px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(0,255,136,0.1)}
      .mc-hinfo{display:flex;align-items:center;gap:10px}
      .mc-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,${CONFIG.primaryColor},${CONFIG.secondaryColor});display:flex;align-items:center;justify-content:center;font-weight:bold;color:${CONFIG.darkerBg};font-size:14px}
      .mc-htxt h3{color:#fff;font-size:13px;font-weight:600}
      .mc-htxt span{color:${CONFIG.primaryColor};font-size:11px}
      .mc-hbtns{display:flex;gap:6px}
      .mc-hbtn{width:28px;height:28px;border-radius:6px;background:transparent;border:1px solid rgba(255,255,255,0.1);color:#888;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}
      .mc-hbtn:hover{background:rgba(255,255,255,0.1);color:#fff}
      .mc-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px}
      .mc-msg{max-width:85%;padding:10px 14px;border-radius:14px;font-size:13px;line-height:1.5;animation:mcFade .3s ease}
      @keyframes mcFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
      .mc-msg.assistant{background:rgba(0,255,136,0.1);color:#e0e0e0;border-bottom-left-radius:4px;align-self:flex-start}
      .mc-msg.user{background:linear-gradient(135deg,${CONFIG.primaryColor},${CONFIG.secondaryColor});color:${CONFIG.darkerBg};border-bottom-right-radius:4px;align-self:flex-end}
      .mc-qr{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 12px}
      .mc-qrbtn{padding:7px 14px;background:transparent;border:1px solid ${CONFIG.primaryColor};border-radius:18px;color:${CONFIG.primaryColor};font-size:12px;cursor:pointer;transition:all .2s}
      .mc-qrbtn:hover{background:${CONFIG.primaryColor};color:${CONFIG.darkerBg}}
      .mc-input-wrap{padding:14px 16px;background:${CONFIG.darkerBg};border-top:1px solid rgba(0,255,136,0.1);display:flex;gap:10px;align-items:center}
      .mc-input{flex:1;padding:10px 14px;background:${CONFIG.darkBg};border:1px solid rgba(255,255,255,0.1);border-radius:20px;color:#fff;font-size:13px;outline:none;transition:border .2s}
      .mc-input:focus{border-color:${CONFIG.primaryColor}}
      .mc-input::placeholder{color:#666}
      .mc-send{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,${CONFIG.primaryColor},${CONFIG.secondaryColor});border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}
      .mc-send:hover{transform:scale(1.05)}
      .mc-send:disabled{opacity:0.5;cursor:not-allowed}
      .mc-send svg{width:18px;height:18px;fill:${CONFIG.darkerBg}}
      .mc-typing{display:flex;gap:4px;padding:10px 14px;background:rgba(0,255,136,0.1);border-radius:14px;border-bottom-left-radius:4px;align-self:flex-start}
      .mc-typing span{width:6px;height:6px;background:${CONFIG.primaryColor};border-radius:50%;animation:mcBounce 1.4s infinite}
      .mc-typing span:nth-child(1){animation-delay:-0.32s}
      .mc-typing span:nth-child(2){animation-delay:-0.16s}
      @keyframes mcBounce{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}
      .mc-slots{display:flex;flex-direction:column;gap:6px;margin-top:10px}
      .mc-slot{padding:10px 14px;background:rgba(0,212,255,0.1);border:1px solid ${CONFIG.secondaryColor};border-radius:8px;color:#fff;font-size:12px;cursor:pointer;transition:all .2s;text-align:left}
      .mc-slot:hover{background:${CONFIG.secondaryColor};color:${CONFIG.darkerBg}}
      @media(max-width:480px){#mc-modal{width:calc(100vw - 20px);right:10px;bottom:80px;height:calc(100vh - 100px)}#mc-launcher{bottom:16px;right:16px}}
    `;
    const el = document.createElement('style');
    el.id = 'mc-styles';
    el.textContent = css;
    document.head.appendChild(el);
  }

  function createWidget() {
    const c = document.createElement('div');
    c.id = 'mc-widget';
    c.innerHTML = `
      <button id="mc-launcher" aria-label="Open chat"><svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg></button>
      <div id="mc-modal">
        <div class="mc-header">
          <div class="mc-hinfo"><div class="mc-avatar">A</div><div class="mc-htxt"><h3>Atlas</h3><span>● Online</span></div></div>
          <div class="mc-hbtns">
            <button class="mc-hbtn" id="mc-call" title="Call"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg></button>
            <button class="mc-hbtn" id="mc-close" title="Close"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>
          </div>
        </div>
        <div class="mc-msgs" id="mc-msgs"></div>
        <div class="mc-qr" id="mc-qr"></div>
        <div class="mc-input-wrap">
          <input type="text" class="mc-input" id="mc-input" placeholder="Type your message..."/>
          <button class="mc-send" id="mc-send"><svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></button>
        </div>
      </div>
    `;
    document.body.appendChild(c);
  }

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

  async function sendMsg(content) {
    if (!content?.trim() || state.isLoading) return;
    addMsg('user', content);
    document.getElementById('mc-input').value = '';
    document.getElementById('mc-qr').innerHTML = '';
    state.isLoading = true;
    showTyping();

    try {
      const res = await fetch(`${CONFIG.apiBase}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: state.sessionId,
          messages: state.messages,
          userMeta: { page: window.location.pathname, utm: getUtmParams(), ref: document.referrer },
          device: { type: window.innerWidth < 768 ? 'mobile' : 'desktop' },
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
      console.error('Chat error:', e);
      hideTyping();
      addMsg('assistant', 'Connection issue. Please try again.');
    } finally {
      state.isLoading = false;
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
      console.error('Availability error:', e);
    }
  }

  async function selectSlot(slot) {
    addMsg('user', `I'd like to book: ${new Date(slot.start).toLocaleString()}`);
    showTyping();
    setTimeout(() => {
      hideTyping();
      addMsg('assistant', 'Great choice! To confirm your booking, please provide your email address.');
      showQR([]);
    }, 1000);
  }

  async function startVoice() {
    addMsg('assistant', 'Voice calls coming soon! For immediate assistance, please call us at (888) 555-META.');
  }

  function toggle() {
    state.isOpen = !state.isOpen;
    const modal = document.getElementById('mc-modal');
    if (state.isOpen) {
      modal.classList.add('open');
      if (!state.messages.length) {
        state.sessionId = generateSessionId();
        setTimeout(() => {
          addMsg('assistant', "Hello! I'm Atlas from MetaCognixion. How can I help you today?");
          showQR([
            { id: 'em', label: '🚨 Emergency Takeover', value: 'I have an urgent project emergency' },
            { id: 'new', label: '🚀 New Project', value: 'I want to discuss a new project' },
            { id: 'gov', label: '🏛️ Government', value: 'I represent a government agency' },
          ]);
        }, 500);
      }
    } else {
      modal.classList.remove('open');
    }
  }

  function init() {
    injectStyles();
    createWidget();
    document.getElementById('mc-launcher').onclick = toggle;
    document.getElementById('mc-close').onclick = toggle;
    document.getElementById('mc-call').onclick = startVoice;
    document.getElementById('mc-send').onclick = () => sendMsg(document.getElementById('mc-input').value);
    document.getElementById('mc-input').onkeypress = e => { if (e.key === 'Enter') sendMsg(e.target.value); };
    console.log('MetaCognixion Atlas Widget v1.0 initialized');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
