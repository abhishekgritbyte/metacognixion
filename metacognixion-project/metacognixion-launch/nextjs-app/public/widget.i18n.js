// =============================================================================
// FILE: public/widget.i18n.js
// MetaCognixion Atlas Widget - MULTILINGUAL VERSION
// Supports: EN, ES, FR, DE, PT, ZH, JA, AR (RTL)
// =============================================================================

(function() {
  'use strict';

  // ---------------------------------------------------------------------------
  // TRANSLATIONS
  // ---------------------------------------------------------------------------
  
  const translations = {
    en: {
      title: 'Atlas',
      subtitle: 'AI Assistant',
      online: 'Online',
      typing: 'Atlas is typing...',
      placeholder: 'Type your message...',
      send: 'Send',
      welcome: "Hello! I'm Atlas from MetaCognixion. How can I help you today?",
      emergency: '🚨 Emergency Takeover',
      newProject: '🚀 New Project',
      government: '🏛️ Government',
      connectionError: 'Connection issue. Please check your internet and try again.',
      generalError: 'I apologize, but I encountered an issue. Please try again.',
      availableSlots: 'Here are the next available times:',
      bookingConfirm: 'Great choice! To confirm your booking, please provide your email address.',
    },
    es: {
      title: 'Atlas',
      subtitle: 'Asistente IA',
      online: 'En línea',
      typing: 'Atlas está escribiendo...',
      placeholder: 'Escribe tu mensaje...',
      send: 'Enviar',
      welcome: '¡Hola! Soy Atlas de MetaCognixion. ¿Cómo puedo ayudarte hoy?',
      emergency: '🚨 Rescate de Emergencia',
      newProject: '🚀 Nuevo Proyecto',
      government: '🏛️ Gobierno',
      connectionError: 'Problema de conexión. Verifica tu internet e intenta de nuevo.',
      generalError: 'Me disculpo, encontré un problema. Por favor intenta de nuevo.',
      availableSlots: 'Estos son los próximos horarios disponibles:',
      bookingConfirm: '¡Excelente! Para confirmar, proporciona tu correo electrónico.',
    },
    fr: {
      title: 'Atlas',
      subtitle: 'Assistant IA',
      online: 'En ligne',
      typing: 'Atlas écrit...',
      placeholder: 'Tapez votre message...',
      send: 'Envoyer',
      welcome: 'Bonjour ! Je suis Atlas de MetaCognixion. Comment puis-je vous aider ?',
      emergency: '🚨 Reprise d\'Urgence',
      newProject: '🚀 Nouveau Projet',
      government: '🏛️ Gouvernement',
      connectionError: 'Problème de connexion. Vérifiez votre internet et réessayez.',
      generalError: 'Je m\'excuse, j\'ai rencontré un problème. Veuillez réessayer.',
      availableSlots: 'Voici les prochains créneaux disponibles :',
      bookingConfirm: 'Excellent choix ! Veuillez fournir votre e-mail pour confirmer.',
    },
    de: {
      title: 'Atlas',
      subtitle: 'KI-Assistent',
      online: 'Online',
      typing: 'Atlas tippt...',
      placeholder: 'Nachricht eingeben...',
      send: 'Senden',
      welcome: 'Hallo! Ich bin Atlas von MetaCognixion. Wie kann ich Ihnen helfen?',
      emergency: '🚨 Notfall-Übernahme',
      newProject: '🚀 Neues Projekt',
      government: '🏛️ Regierung',
      connectionError: 'Verbindungsproblem. Bitte überprüfen Sie Ihre Internetverbindung.',
      generalError: 'Entschuldigung, es ist ein Problem aufgetreten. Bitte versuchen Sie es erneut.',
      availableSlots: 'Hier sind die nächsten verfügbaren Zeiten:',
      bookingConfirm: 'Ausgezeichnet! Bitte geben Sie Ihre E-Mail-Adresse an.',
    },
    pt: {
      title: 'Atlas',
      subtitle: 'Assistente IA',
      online: 'Online',
      typing: 'Atlas está digitando...',
      placeholder: 'Digite sua mensagem...',
      send: 'Enviar',
      welcome: 'Olá! Sou Atlas da MetaCognixion. Como posso ajudá-lo?',
      emergency: '🚨 Resgate de Emergência',
      newProject: '🚀 Novo Projeto',
      government: '🏛️ Governo',
      connectionError: 'Problema de conexão. Verifique sua internet e tente novamente.',
      generalError: 'Desculpe, encontrei um problema. Por favor, tente novamente.',
      availableSlots: 'Aqui estão os próximos horários disponíveis:',
      bookingConfirm: 'Ótima escolha! Forneça seu e-mail para confirmar.',
    },
    zh: {
      title: 'Atlas',
      subtitle: 'AI助手',
      online: '在线',
      typing: 'Atlas正在输入...',
      placeholder: '输入您的消息...',
      send: '发送',
      welcome: '您好！我是MetaCognixion的Atlas。今天我能为您提供什么帮助？',
      emergency: '🚨 紧急接管',
      newProject: '🚀 新项目',
      government: '🏛️ 政府',
      connectionError: '连接问题。请检查您的网络并重试。',
      generalError: '抱歉，我遇到了问题。请重试。',
      availableSlots: '以下是可用的时间段：',
      bookingConfirm: '很好的选择！请提供您的电子邮件以确认。',
    },
    ja: {
      title: 'Atlas',
      subtitle: 'AIアシスタント',
      online: 'オンライン',
      typing: 'Atlasが入力中...',
      placeholder: 'メッセージを入力...',
      send: '送信',
      welcome: 'こんにちは！MetaCognixionのAtlasです。本日はどのようなご用件でしょうか？',
      emergency: '🚨 緊急対応',
      newProject: '🚀 新規プロジェクト',
      government: '🏛️ 政府機関',
      connectionError: '接続に問題があります。インターネットを確認してお試しください。',
      generalError: '申し訳ございませんが、問題が発生しました。もう一度お試しください。',
      availableSlots: '次の利用可能な時間帯です：',
      bookingConfirm: '素晴らしい選択です！メールアドレスをお知らせください。',
    },
    ar: {
      title: 'أطلس',
      subtitle: 'مساعد ذكي',
      online: 'متصل',
      typing: 'أطلس يكتب...',
      placeholder: 'اكتب رسالتك...',
      send: 'إرسال',
      welcome: 'مرحباً! أنا أطلس من MetaCognixion. كيف يمكنني مساعدتك اليوم؟',
      emergency: '🚨 إنقاذ طارئ',
      newProject: '🚀 مشروع جديد',
      government: '🏛️ حكومي',
      connectionError: 'مشكلة في الاتصال. يرجى التحقق من الإنترنت والمحاولة مرة أخرى.',
      generalError: 'أعتذر، واجهت مشكلة. يرجى المحاولة مرة أخرى.',
      availableSlots: 'إليك المواعيد المتاحة القادمة:',
      bookingConfirm: 'اختيار ممتاز! يرجى تقديم بريدك الإلكتروني للتأكيد.',
    },
  };

  const rtlLanguages = ['ar'];
  const langFlags = { en: '🇺🇸', es: '🇪🇸', fr: '🇫🇷', de: '🇩🇪', pt: '🇧🇷', zh: '🇨🇳', ja: '🇯🇵', ar: '🇸🇦' };

  // ---------------------------------------------------------------------------
  // LANGUAGE DETECTION
  // ---------------------------------------------------------------------------
  
  function detectLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang && translations[urlLang]) return urlLang;
    
    const storedLang = localStorage.getItem('mc_widget_lang');
    if (storedLang && translations[storedLang]) return storedLang;
    
    const browserLang = navigator.language.split('-')[0];
    if (translations[browserLang]) return browserLang;
    
    const htmlLang = document.documentElement.lang?.split('-')[0];
    if (htmlLang && translations[htmlLang]) return htmlLang;
    
    return 'en';
  }

  // ---------------------------------------------------------------------------
  // CONFIGURATION
  // ---------------------------------------------------------------------------
  
  let CONFIG = {
    apiBase: window.METACOGNIXION_API_BASE || 'https://atlas.metacognixion.com',
    lang: detectLanguage(),
    primaryColor: '#00c3ff',
    secondaryColor: '#0066ff',
    bgDark: '#030810',
    bgMedium: '#0a1628',
  };

  let t = translations[CONFIG.lang];
  let isRTL = rtlLanguages.includes(CONFIG.lang);

  // ---------------------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------------------
  
  let state = { isOpen: false, sessionId: null, messages: [], isLoading: false, leadType: null };

  // ---------------------------------------------------------------------------
  // STYLES (RTL-AWARE)
  // ---------------------------------------------------------------------------
  
  function injectStyles() {
    const dir = isRTL ? 'rtl' : 'ltr';
    const pos = isRTL ? 'left' : 'right';
    const alignU = isRTL ? 'flex-start' : 'flex-end';
    const alignA = isRTL ? 'flex-end' : 'flex-start';
    const brU = isRTL ? '18px 18px 6px 18px' : '18px 18px 18px 6px';
    const brA = isRTL ? '18px 18px 18px 6px' : '18px 18px 6px 18px';
    
    const css = `
      #mc-widget * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; -webkit-font-smoothing: antialiased; }
      
      #mc-launcher { position: fixed; bottom: calc(24px + env(safe-area-inset-bottom)); ${pos}: 24px; width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, ${CONFIG.primaryColor}, ${CONFIG.secondaryColor}); border: none; cursor: pointer; box-shadow: 0 4px 25px rgba(0, 195, 255, 0.5); z-index: 999998; display: flex; align-items: center; justify-content: center; transition: all 0.3s; animation: mcPulse 3s ease-in-out infinite; }
      @keyframes mcPulse { 0%, 100% { box-shadow: 0 4px 25px rgba(0, 195, 255, 0.5); } 50% { box-shadow: 0 4px 40px rgba(0, 195, 255, 0.7); } }
      #mc-launcher:hover { transform: scale(1.1); }
      #mc-launcher svg { width: 32px; height: 32px; fill: ${CONFIG.bgDark}; }
      
      #mc-modal { position: fixed; bottom: calc(100px + env(safe-area-inset-bottom)); ${pos}: 24px; width: 400px; height: 580px; max-height: calc(100vh - 140px); background: linear-gradient(180deg, ${CONFIG.bgMedium}, ${CONFIG.bgDark}); border-radius: 20px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 195, 255, 0.2); z-index: 999999; display: none; flex-direction: column; overflow: hidden; border: 1px solid rgba(0, 195, 255, 0.3); direction: ${dir}; }
      #mc-modal.open { display: flex; animation: mcSlide 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); }
      @keyframes mcSlide { from { opacity: 0; transform: translateY(30px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
      
      .mc-header { background: ${CONFIG.bgDark}; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(0, 195, 255, 0.2); }
      .mc-hinfo { display: flex; align-items: center; gap: 12px; }
      .mc-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, ${CONFIG.primaryColor}, ${CONFIG.secondaryColor}); display: flex; align-items: center; justify-content: center; font-weight: bold; color: ${CONFIG.bgDark}; font-size: 16px; box-shadow: 0 0 15px rgba(0, 195, 255, 0.5); }
      .mc-htxt h3 { color: #fff; font-size: 15px; font-weight: 700; }
      .mc-htxt span { color: ${CONFIG.primaryColor}; font-size: 12px; display: flex; align-items: center; gap: 6px; }
      .mc-htxt span::before { content: ''; width: 7px; height: 7px; background: #22c55e; border-radius: 50%; animation: mcBlink 2s infinite; }
      @keyframes mcBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      .mc-hbtns { display: flex; gap: 8px; align-items: center; }
      .mc-lang-select { background: rgba(0, 195, 255, 0.1); border: 1px solid rgba(0, 195, 255, 0.3); border-radius: 8px; color: #fff; padding: 6px 10px; font-size: 14px; cursor: pointer; appearance: none; }
      .mc-lang-select:focus { outline: none; border-color: ${CONFIG.primaryColor}; }
      .mc-hbtn { width: 34px; height: 34px; border-radius: 10px; background: rgba(0, 195, 255, 0.1); border: 1px solid rgba(0, 195, 255, 0.2); color: ${CONFIG.primaryColor}; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
      .mc-hbtn:hover { background: rgba(0, 195, 255, 0.2); transform: scale(1.05); }
      
      .mc-msgs { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 14px; -webkit-overflow-scrolling: touch; }
      .mc-msg { max-width: 85%; padding: 12px 16px; font-size: 14px; line-height: 1.5; animation: mcFade 0.3s ease; }
      @keyframes mcFade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      .mc-msg.assistant { background: linear-gradient(135deg, rgba(0, 195, 255, 0.15), rgba(0, 102, 255, 0.1)); color: #e0e0e0; border-radius: ${brA}; align-self: ${alignA}; border: 1px solid rgba(0, 195, 255, 0.2); }
      .mc-msg.user { background: linear-gradient(135deg, ${CONFIG.primaryColor}, ${CONFIG.secondaryColor}); color: ${CONFIG.bgDark}; border-radius: ${brU}; align-self: ${alignU}; font-weight: 500; }
      
      .mc-qr { display: flex; flex-wrap: wrap; gap: 8px; padding: 0 16px 14px; }
      .mc-qrbtn { padding: 10px 18px; background: transparent; border: 1.5px solid ${CONFIG.primaryColor}; border-radius: 22px; color: ${CONFIG.primaryColor}; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
      .mc-qrbtn:hover { background: ${CONFIG.primaryColor}; color: ${CONFIG.bgDark}; transform: translateY(-2px); box-shadow: 0 4px 15px rgba(0, 195, 255, 0.4); }
      
      .mc-input-wrap { padding: 16px; padding-bottom: calc(16px + env(safe-area-inset-bottom)); background: ${CONFIG.bgDark}; border-top: 1px solid rgba(0, 195, 255, 0.2); display: flex; gap: 12px; align-items: center; flex-direction: ${isRTL ? 'row-reverse' : 'row'}; }
      .mc-input { flex: 1; padding: 14px 18px; background: ${CONFIG.bgMedium}; border: 1.5px solid rgba(0, 195, 255, 0.2); border-radius: 25px; color: #fff; font-size: 15px; outline: none; direction: ${dir}; text-align: ${isRTL ? 'right' : 'left'}; }
      .mc-input:focus { border-color: ${CONFIG.primaryColor}; box-shadow: 0 0 15px rgba(0, 195, 255, 0.2); }
      .mc-input::placeholder { color: #666; }
      .mc-send { width: 48px; height: 48px; border-radius: 50%; background: linear-gradient(135deg, ${CONFIG.primaryColor}, ${CONFIG.secondaryColor}); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; box-shadow: 0 4px 15px rgba(0, 195, 255, 0.4); }
      .mc-send:hover { transform: scale(1.08); }
      .mc-send:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
      .mc-send svg { width: 22px; height: 22px; fill: ${CONFIG.bgDark}; transform: ${isRTL ? 'rotate(180deg)' : 'none'}; }
      
      .mc-typing { display: flex; gap: 5px; padding: 14px 18px; background: linear-gradient(135deg, rgba(0, 195, 255, 0.15), rgba(0, 102, 255, 0.1)); border-radius: ${brA}; align-self: ${alignA}; border: 1px solid rgba(0, 195, 255, 0.2); }
      .mc-typing span { width: 8px; height: 8px; background: ${CONFIG.primaryColor}; border-radius: 50%; animation: mcBounce 1.4s infinite; }
      .mc-typing span:nth-child(1) { animation-delay: -0.32s; }
      .mc-typing span:nth-child(2) { animation-delay: -0.16s; }
      @keyframes mcBounce { 0%, 80%, 100% { transform: scale(0); opacity: 0.5; } 40% { transform: scale(1); opacity: 1; } }
      
      .mc-slots { display: flex; flex-direction: column; gap: 8px; margin-top: 12px; }
      .mc-slot { padding: 14px 18px; background: linear-gradient(135deg, rgba(0, 102, 255, 0.1), rgba(0, 195, 255, 0.05)); border: 1.5px solid ${CONFIG.secondaryColor}; border-radius: 12px; color: #fff; font-size: 13px; cursor: pointer; transition: all 0.2s; text-align: ${isRTL ? 'right' : 'left'}; }
      .mc-slot:hover { background: linear-gradient(135deg, ${CONFIG.secondaryColor}, ${CONFIG.primaryColor}); color: ${CONFIG.bgDark}; transform: translateX(${isRTL ? '-5px' : '5px'}); }
      
      @media (max-width: 767px) {
        #mc-launcher { width: 60px; height: 60px; bottom: calc(20px + env(safe-area-inset-bottom)); ${pos}: 20px; }
        #mc-modal { position: fixed; top: 0; left: 0; right: 0; bottom: 0; width: 100%; height: 100%; max-height: none; border-radius: 0; }
        .mc-header { padding: calc(16px + env(safe-area-inset-top)) 16px 16px; }
        .mc-input { font-size: 16px; }
      }
      
      @media (prefers-reduced-motion: reduce) { #mc-launcher, .mc-msg, .mc-qrbtn, .mc-send, #mc-modal { animation: none; transition: none; } }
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
    
    const langOpts = Object.keys(translations).map(l => 
      `<option value="${l}" ${l === CONFIG.lang ? 'selected' : ''}>${langFlags[l]}</option>`
    ).join('');
    
    c.innerHTML = `
      <button id="mc-launcher" aria-label="Open chat">
        <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
      </button>
      <div id="mc-modal" dir="${isRTL ? 'rtl' : 'ltr'}">
        <div class="mc-header">
          <div class="mc-hinfo">
            <div class="mc-avatar">A</div>
            <div class="mc-htxt"><h3>${t.title}</h3><span>${t.online}</span></div>
          </div>
          <div class="mc-hbtns">
            <select class="mc-lang-select" id="mc-lang" title="Language">${langOpts}</select>
            <button class="mc-hbtn" id="mc-close" title="Close">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          </div>
        </div>
        <div class="mc-msgs" id="mc-msgs"></div>
        <div class="mc-qr" id="mc-qr"></div>
        <div class="mc-input-wrap">
          <input type="text" class="mc-input" id="mc-input" placeholder="${t.placeholder}" dir="${isRTL ? 'rtl' : 'ltr'}" autocomplete="off"/>
          <button class="mc-send" id="mc-send" aria-label="${t.send}">
            <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(c);
  }

  // ---------------------------------------------------------------------------
  // MESSAGE HANDLING
  // ---------------------------------------------------------------------------
  
  function genId() { return 'ses_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 12); }
  function getUtm() { const p = new URLSearchParams(window.location.search); return { source: p.get('utm_source'), medium: p.get('utm_medium'), campaign: p.get('utm_campaign') }; }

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
    const tp = document.createElement('div');
    tp.className = 'mc-typing'; tp.id = 'mc-typing';
    tp.innerHTML = '<span></span><span></span><span></span>';
    el.appendChild(tp);
    el.scrollTop = el.scrollHeight;
  }
  function hideTyping() { const tp = document.getElementById('mc-typing'); if (tp) tp.remove(); }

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
      b.textContent = new Date(s.start).toLocaleString(CONFIG.lang, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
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
          userMeta: { page: window.location.pathname, utm: getUtm(), ref: document.referrer, lang: CONFIG.lang },
          device: { type: window.innerWidth < 768 ? 'mobile' : 'desktop', width: window.innerWidth },
          locale: CONFIG.lang,
        }),
      });
      
      const data = await res.json();
      hideTyping();

      if (data.error) { addMsg('assistant', t.generalError); return; }

      addMsg('assistant', data.reply);
      if (data.quickReplies) showQR(data.quickReplies);
      if (data.partialJson) state.leadType = data.partialJson.leadType || state.leadType;
      if (data.recommendedNextStep === 'show_availability') fetchAvail();
      
    } catch (e) {
      console.error('[MetaCognixion] Chat error:', e);
      hideTyping();
      addMsg('assistant', t.connectionError);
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
      if (data.slots?.length) { addMsg('assistant', t.availableSlots); showSlots(data.slots); }
    } catch (e) { console.error('[MetaCognixion] Availability error:', e); }
  }

  function selectSlot(slot) {
    addMsg('user', new Date(slot.start).toLocaleString(CONFIG.lang));
    showTyping();
    setTimeout(() => { hideTyping(); addMsg('assistant', t.bookingConfirm); showQR([]); }, 1000);
  }

  // ---------------------------------------------------------------------------
  // LANGUAGE CHANGE
  // ---------------------------------------------------------------------------
  
  function changeLang(newLang) {
    if (newLang === CONFIG.lang || !translations[newLang]) return;
    localStorage.setItem('mc_widget_lang', newLang);
    
    // Remove current widget
    document.getElementById('mc-widget')?.remove();
    document.getElementById('mc-styles')?.remove();
    
    // Update config
    CONFIG.lang = newLang;
    t = translations[newLang];
    isRTL = rtlLanguages.includes(newLang);
    
    // Reinitialize keeping state
    const savedMsgs = [...state.messages];
    const savedSid = state.sessionId;
    const wasOpen = state.isOpen;
    
    state = { isOpen: false, sessionId: savedSid, messages: [], isLoading: false, leadType: state.leadType };
    
    init();
    
    if (wasOpen || savedMsgs.length) {
      setTimeout(() => {
        toggle();
        savedMsgs.forEach(m => {
          const el = document.getElementById('mc-msgs');
          const div = document.createElement('div');
          div.className = `mc-msg ${m.role}`;
          div.textContent = m.content;
          el.appendChild(div);
        });
        state.messages = savedMsgs;
        document.getElementById('mc-msgs').scrollTop = document.getElementById('mc-msgs').scrollHeight;
      }, 100);
    }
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
        state.sessionId = genId();
        setTimeout(() => {
          addMsg('assistant', t.welcome);
          showQR([
            { id: 'em', label: t.emergency, value: 'I have an urgent project emergency' },
            { id: 'new', label: t.newProject, value: 'I want to discuss a new project' },
            { id: 'gov', label: t.government, value: 'I represent a government agency' },
          ]);
        }, 400);
      }
      
      if (window.innerWidth >= 768) setTimeout(() => document.getElementById('mc-input').focus(), 500);
      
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
    document.getElementById('mc-send').onclick = () => sendMsg(document.getElementById('mc-input').value);
    document.getElementById('mc-input').onkeypress = e => { if (e.key === 'Enter') sendMsg(e.target.value); };
    document.getElementById('mc-lang').onchange = e => changeLang(e.target.value);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && state.isOpen) toggle(); });
    
    console.log(`[MetaCognixion] Atlas Widget v2.1 (${CONFIG.lang}) - Global Execution. American Command.`);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
