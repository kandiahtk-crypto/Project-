(() => {
  const tagName = 'ukigt-quote-assistant';
  if (customElements.get(tagName)) return;
  const fields = ['dates', 'pax', 'route', 'luggage', 'email'];
  const recipient = 'info@ukinboundgroundtransport.com';
  const calendarDateFormat = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  });
  const cambridgeBenchmark = {
    url: 'https://heathrowairportcoaches.co.uk/heathrow-to-cambridge-group-transfers/',
    mid: { typical: 730, low: 580, high: 880 },
    large: { typical: 795, low: 640, high: 950 }
  };
  const englishCopy = {
  title:'Get a Coach Quote', welcome:'Welcome to UK Inbound Ground Transport! How can we help with your group’s trip? Ask about coach hire, airport transfers or touring, or tell us what you’re planning and we’ll help you put together a quote request.',
  example:'12 April 2027, 26 passengers, Heathrow T5 to Bath via Windsor, 26 suitcases',
  labels:['Travel dates','Passengers','Pickup and route','Luggage','Work email'],
  ask:['Choose a travel date from the calendar below, or type a month or date range.','How many passengers are travelling, including any tour leader?','Where should we pick up and drop off? Include any stops or return legs.','How many suitcases and cabin bags are you expecting? An estimate is fine.','What work email should our team use to reply?'],
  send:'Send', placeholder:'Tell us about your trip', preview:'Your enquiry', review:'Review the details below. You can edit them before opening your email app.',
  open:'Open email draft', reset:'Start again', emailHint:'Review and send the draft from your email app.', invalid:'Please enter a valid email address.',
  confirm:'Details saved.', editHint:'Update any field below or send the corrected details in the chat.',
  help:'For availability, vehicle size and pricing, our team needs your itinerary and group details.',
  actions:['Europe tours','Pricing','Start a quote','Use an example'], focus:'Close', chat:'Conversation',
  source:'Published price guide', approximate:'An approximate month is enough for a planning estimate. We’ll need the date and flight arrival time for a firm quote.',
  benchmark:(mid, large, pax) => `For a one-way Heathrow to Cambridge transfer for ${pax} passengers, a published price guide shows about £${mid.typical} for a coach with up to 37 seats (£${mid.low}–£${mid.high}). Budget about £800 if you need a larger luggage hold: a full-size coach is typically £${large.typical}. These are market estimates. Our team can confirm coach and luggage capacity and quote once you have your date and flight time.`,
  answers:{
    europe:'We provide private coaches for multi-day tours from the UK into mainland Europe. For a trip starting in mainland Europe, tell us the pickup city so the team can check availability.',
    price:'We price each trip individually. Dates, route, group size, coach requirements and any ferry or Eurotunnel crossings affect the quote.',
    airport:'We can arrange private group transfers at Heathrow and other UK gateways. Share your airport, terminal if known, hotel or onward stops, and luggage requirements.',
    vehicle:'We’ll check the right vehicle for your passenger count and luggage. Include the tour leader and tell us about any large cases or equipment.',
    contact:'You can reach the coach desk at info@ukinboundgroundtransport.com.',
    changes:'You can edit the trip details directly in the enquiry below. If you type a revised passenger count, date or route, I’ll update it when I can identify it.'
  }
  };
  const emailPattern = /[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+/i;
  const month = '(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec)';
  const day = '\\d{1,2}(?:st|nd|rd|th)?';
  const date = new RegExp(
    '(?:\\b' + day + '\\s*(?:[–—-]|to)\\s*' + day + '\\s+' + month + '|\\b' + day + '\\s+' + month + '|' +
    '\\b' + month + '\\s+' + day + ')(?:[ ,]+20\\d{2})?|' +
    '\\b20\\d{2}-\\d{1,2}-\\d{1,2}\\b|\\b\\d{1,2}[/.]\\d{1,2}[/.](?:20\\d{2}|\\d{2})(?!\\d)|' +
    '20\\d{2}年\\s*\\d{1,2}月\\s*\\d{1,2}[日号]|(?:\\b' + month + '\\s+20\\d{2}\\b)|' +
    '\\b(?:early|mid|late)[ -]?' + month + '(?:\\s+20\\d{2})?|' +
    '\\btháng\\s+\\d{1,2}(?:[ /]+20\\d{2})?', 'giu'
  );
  const paxPattern = /(?<!\d)([1-9]\d{0,3})\s*(?:(?:pax|passengers?|people|guests?|adults?|travell?ers?|seats?|khách)(?![\p{L}\p{N}])|人|位)/iu;
  const baggage = /(?:\d{1,4}\s*(?:large\s+|small\s+)?(?:suitcases?|suit\s*cases?|suits\s*cases?|bags?|cases?|pieces of luggage|vali|túi|件(?:托运|手提)?行李)(?:\s+(?:each|per person|per passenger))?|\b(?:one|two)\s+(?:suitcases?|bags?)(?:\s+(?:each|per person))?|\b(?:no|without)\s+(?:checked\s+)?(?:luggage|bags|suitcases)|无行李|không có hành lý)/giu;
  const routePattern = /(?:\b(?:from|route\s*[:：]|pickup\s*[:：])\s*.+|\b[\p{L}][\p{L}\p{N}'’ .-]*\s+(?:to|via|đến|qua)\s+[\p{L}].+|[\p{L}\p{N}][^,.;，。]*\s*(?:→|->)\s*\S.+|(?:从|由).+?(?:到|至).+)/iu;

  const topics = [
    ['price', /\b(?:how much|price[sd]?|pricing|rates?|costs?|budget|fare)\b|giá thuê|giá bao nhiêu|多少钱|费用|价格/iu],
    ['europe', /\b(?:continental|europe(?:an)?|eurotunnel)\b|châu âu|欧洲/iu],
    ['airport', /\b(?:heathrow|gatwick|stansted|luton|airport|terminal)\b|sân bay|机场/iu],
    ['vehicle', /\b(?:vehicles?|fleet|coach sizes?|luggage capacity|seating|seats?)\b|loại xe|đội xe|车型|座位/iu],
    ['contact', /\b(?:contact|phone|telephone|whatsapp|email address)\b|liên hệ|电话|联系/iu],
    ['changes', /\b(?:edit|change|correct|update|amend)\b|chỉnh sửa|修改/iu],
  ];
  const quoteRequest = /\b(?:quote|quotation|book|availability|enquiry|estimate)\b|báo giá|询价|报价/iu;
  const tourQuestion = /[?？]|^(?:do you|can (?:you|we)|is there|what|which|where|how)\b|có thể|可以|能否|吗|是否/iu;
  const undecidedDate = /\b(?:no dates?|don.t have (?:a |any |no )?dates?|dates? (?:unknown|tbc)|no date yet|not sure (?:about|of) (?:the )?dates?)\b|chưa có ngày|日期未定/iu;
  const directCambridgeRoute = /^(?:(?:from|từ|从|由)\s*)?(?:(?:london\s+)?heathrow(?:\s+(?:airport|t[2-5]|terminal\s*[2-5]))*|lhr)\s*(?:to|→|->|đến|到|至)\s*cambridge[.?!。？]*$/iu;
  const resetRequest = /^(?:start again|reset|bắt đầu lại|重新开始)[.!。]?$/iu;

  function extract(message) {
    const details = {};
    const email = message.match(emailPattern)?.[0];
    if (email) details.email = email;
    const passengers = message.match(paxPattern);
    if (passengers) details.pax = passengers[1];
    const correctedCount = message.match(/\b(?:pax|passenger count|group size|passengers)\s*(?:is|to|:|=)\s*([1-9]\d{0,3})(?!\d)/iu);
    if (correctedCount) details.pax = correctedCount[1];
    const dates = message.match(date);
    if (dates) details.dates = dates.join(' – ');
    const luggage = message.match(baggage);
    if (luggage) details.luggage = luggage.join(' + ');
    for (const part of message.split(/[,;，。\n]+/u)) {
      const clean = part.trim()
        .replace(/^(?:how much(?:\s+is it)?\s+for|price for|quote for)\s+(?:a\s+)?/iu, '')
        .replace(emailPattern, '')
        .replace(paxPattern, '')
        .replace(date, '')
        .replace(baggage, '')
        .trim();
      const continuation = details.route && /^(?:via\s|then\s|return\s|qua\s|途经|返回)/iu.test(clean);
      if (continuation || (routePattern.test(clean) && !/^(?:\d|on\s+\d|(?:i|we|you|they)\b|(?:just\s+)?want\b)/iu.test(clean))) {
        details.route = details.route ? details.route + ', ' + clean : clean;
      }
    }
    return details;
  }

  const style = `
    :host { color:#0b1f3a; font:15px/1.45 system-ui,sans-serif }
    *,*::before,*::after { box-sizing:border-box }
    button,input { font:inherit }
    button { cursor:pointer }
    button:focus-visible,input:focus-visible,a:focus-visible { outline:3px solid #a27025; outline-offset:3px }
    [hidden] { display:none!important }
    .launcher { position:fixed; bottom:max(1rem,env(safe-area-inset-bottom)); right:1rem; z-index:10001; padding:.8rem 1.15rem; border:1px solid #d8b875; border-radius:2rem; background:#0b1f3a; color:white; font-weight:700 }
    .panel { position:fixed; z-index:10000; bottom:4.7rem; right:1rem; width:min(29rem,calc(100vw - 2rem)); max-height:min(41rem,calc(100dvh - 5.7rem)); display:flex; flex-direction:column; background:#fff; border:1px solid #e1dcd0; border-radius:1rem; overflow:hidden; box-shadow:0 20px 50px #0b1f3a33 }
    header { display:flex; align-items:center; justify-content:space-between; gap:.65rem; padding:.9rem 1rem; background:#0b1f3a; color:#fff; border-bottom:2px solid #c5a059 }
    header strong { display:block; font-size:.77rem; color:#ebd5a9; font-weight:600 }
    h2,h3,p { margin:0 }
    h2 { font-size:1.2rem }
    h3 { font-size:1rem }
    .close { padding:.35rem; border:1px solid #a49066; border-radius:.3rem; color:#fff; background:transparent; font-size:.76rem }
    .content { overflow:auto; padding:.9rem; background:#f8f6f1; overscroll-behavior:contain }
    .message { width:fit-content; max-width:95%; padding:.55rem .75rem; border-radius:.6rem; margin-bottom:.5rem; background:white; border:1px solid #e3dfd6; white-space:pre-wrap; overflow-wrap:anywhere }
    .user { margin-left:auto; background:#0b1f3a; color:white }
    .chips { display:flex; flex-wrap:wrap; gap:.35rem; margin:.2rem 0 .7rem }
    .chips button,.reset { background:#fff; color:#0b1f3a; border:1px solid #a89060; border-radius:.4rem; padding:.35rem .58rem; font-size:.8rem }
    .message a { color:#17477a; display:block; margin-top:.35rem; font-size:.78rem }
    .review { background:#fff; padding:.75rem; border:1px solid #ded7c8; border-radius:.6rem; margin-top:.65rem }
    .review label { display:block; font-size:.78rem; font-weight:650; margin-top:.4rem }
    .review input { display:block; width:100%; padding:.3rem .45rem; margin-top:.15rem }
    .review input[type=date] { min-height:2.75rem; font-size:1rem; color-scheme:light }
    .review p { font-size:.82rem; margin:.25rem 0 }
    form { display:flex; gap:.4rem; padding:.65rem; border-top:1px solid #e1dcd0 }
    input { color:#0b1f3a; border:1px solid #a9a399; border-radius:.35rem; min-width:0 }
    .chat-input { flex:1; padding:.55rem; font-size:16px }
    .primary { display:inline-block; padding:.48rem .65rem; border:0; border-radius:.35rem; background:#0b1f3a; color:#fff; text-decoration:none; font-weight:700; white-space:nowrap }
    .review .primary,.reset { margin-top:.6rem }
    .error { color:#952121 }
    @media(max-width:420px){ header { padding:.65rem } }
  `;
  customElements.define(tagName, class extends HTMLElement {
    constructor() {
      super();
      this.details = {};
      this.started = false;
      this.pricingRequested = false;
      this.lastEstimate = '';
      this.returnTrip = false;
      this.root = this.attachShadow({mode:'open'});
      // This template contains only static markup. Visitor text is rendered as plain text.
      this.root.innerHTML = `<style>${style}</style>
        <button class="launcher" type="button" aria-expanded="false" aria-controls="quote-panel"></button>
        <section class="panel" id="quote-panel" aria-labelledby="quote-title" hidden>
          <header><div><strong>UK Inbound Ground Transport</strong><h2 id="quote-title"></h2></div>
          <button type="button" class="close">×</button></header>
          <div class="content">
            <div class="messages" role="log" aria-live="polite" aria-relevant="additions"></div>
            <div class="chips"></div>
            <section class="review" hidden><h3></h3><p></p><div class="fields"></div><a class="primary"></a> <button class="reset" type="button"></button><p class="status" role="status"></p></section>
          </div>
          <form><input class="chat-input" maxlength="900" autocomplete="off" dir="auto"><button class="primary send" type="submit"></button></form>
        </section>`;
      this.panel = this.root.querySelector('.panel');
      this.launcher = this.root.querySelector('.launcher');
      this.input = this.root.querySelector('.chat-input');
      this.messages = this.root.querySelector('.messages');
      this.review = this.root.querySelector('.review');
      this.status = this.root.querySelector('.status');
      this.openDraft = this.review.querySelector('a');
      this.controls = new Map();
      for (const field of fields) {
        const label = document.createElement('label');
        const caption = document.createElement('span');
        const input = document.createElement('input');
        input.type = field === 'email' ? 'email' : 'text';
        input.maxLength = field === 'email' ? 254 : 900;
        input.dir = 'auto';
        input.addEventListener('input', () => {
          this.details[field] = input.value.trim();
          if (field === 'dates') this.syncCalendar();
          this.refreshDraft();
        });
        label.append(caption, input);
        this.controls.set(field, {caption,input});
        this.review.querySelector('.fields').append(label);
        if (field === 'dates') {
          input.placeholder = 'Date range or approximate month';
          const calendarLabel = document.createElement('label');
          calendarLabel.textContent = 'Choose an exact date';
          this.calendar = document.createElement('input');
          this.calendar.type = 'date';
          this.calendar.max = '9999-12-31';
          this.calendar.addEventListener('change', () => this.chooseDate());
          calendarLabel.append(this.calendar);
          this.review.querySelector('.fields').append(calendarLabel);
        }
      }
      this.launcher.addEventListener('click', () => this.toggle(this.panel.hidden));
      this.root.querySelector('.close').addEventListener('click', () => this.toggle(false));
      this.root.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !this.panel.hidden) this.toggle(false);
      });
      this.root.querySelector('form').addEventListener('submit', event => {
        event.preventDefault();
        const message = this.input.value.trim();
        if (!message) return;
        this.input.value = '';
        this.handle(message);
      });
      this.root.querySelector('.reset').addEventListener('click', () => this.reset());
      this.openDraft.addEventListener('click', event => {
        const missing = this.missing();
        if (missing) {
          event.preventDefault();
          this.status.textContent = missing === 'email' ? this.copy.invalid : this.copy.ask[fields.indexOf(missing)];
          this.controls.get(missing).input.focus();
        }
      });
      this.sync();
    }
    get copy() { return englishCopy; }
    toggle(open) {
      this.panel.hidden = !open;
      this.launcher.setAttribute('aria-expanded', String(open));
      (open ? this.input : this.launcher).focus();
    }
    say(message, user = false, source) {
      const line = document.createElement('p');
      line.className = user ? 'message user' : 'message';
      line.textContent = message;
      if (source) {
        const link = document.createElement('a');
        link.href = source;
        link.textContent = this.copy.source;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        line.append(link);
      }
      this.messages.append(line);
      const scroll = this.root.querySelector('.content');
      scroll.scrollTop = line.offsetTop;
    }
    missing() {
      return fields.find(field => !this.details[field] ||
        (field === 'email' && this.details.email.match(emailPattern)?.[0] !== this.details.email));
    }
    sync() {
      const copy = this.copy;
      this.panel.lang = 'en';
      this.launcher.lang = 'en';
      this.launcher.textContent = copy.title;
      this.root.querySelector('h2').textContent = copy.title;
      this.root.querySelector('.close').setAttribute('aria-label', copy.focus);
      this.messages.setAttribute('aria-label', copy.chat);
      this.input.placeholder = copy.placeholder;
      this.input.setAttribute('aria-label', copy.placeholder);
      this.root.querySelector('.send').textContent = copy.send;
      this.review.querySelector('h3').textContent = copy.preview;
      this.review.querySelector('p').textContent = copy.review;
      this.openDraft.textContent = copy.open;
      this.root.querySelector('.reset').textContent = copy.reset;
      this.root.querySelector('.chips').replaceChildren(...copy.actions.map((action, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = action;
        button.addEventListener('click', () => {
          if (index === 0) this.answer('europe');
          if (index === 1) this.answer('price');
          if (index === 2) this.promptForQuote();
          if (index === 3) this.handle(copy.example);
          this.input.focus();
        });
        return button;
      }));
      if (!this.started) {
        this.messages.replaceChildren();
        this.say(copy.welcome);
      }
      this.updateReview();
    }
    reset() {
      this.started = false;
      this.pricingRequested = false;
      this.lastEstimate = '';
      this.returnTrip = false;
      this.details = {};
      this.messages.replaceChildren();
      this.sync();
      this.input.focus();
    }
    promptForQuote() {
      this.started = true;
      this.updateReview();
      const missing = this.missing();
      this.say(missing ? this.copy.ask[fields.indexOf(missing)] : this.copy.editHint);
      if (missing === 'dates') this.calendar.scrollIntoView({block:'nearest'});
    }
    chooseDate() {
      const expectedDate = this.missing() === 'dates';
      const selected = this.calendar.value;
      const previousSelection = this.calendarSelection;
      this.calendarSelection = selected;
      if (selected) {
        this.details.dates = calendarDateFormat.format(new Date(selected + 'T00:00:00Z'));
      } else if (previousSelection && (this.details.dates === previousSelection ||
          this.details.dates === calendarDateFormat.format(new Date(previousSelection + 'T00:00:00Z')))) {
        delete this.details.dates;
      }
      if (expectedDate && selected) this.promptForQuote();
      else this.updateReview();
    }
    syncCalendar() {
      const dates = this.details.dates || '';
      if (/^\d{4}-\d{2}-\d{2}$/.test(dates)) {
        this.calendar.value = dates;
      } else if (!this.calendarSelection || dates !== calendarDateFormat.format(
          new Date(this.calendarSelection + 'T00:00:00Z'))) {
        this.calendar.value = '';
      }
      this.calendarSelection = this.calendar.value;
    }
    showEstimate(force = false) {
      const {route, pax} = this.details;
      const count = Number(pax);
      if (!this.pricingRequested || this.returnTrip || !route || !directCambridgeRoute.test(route) || !Number.isInteger(count) || count < 25 || count > 37) return false;
      const estimateKey = String(count);
      if (force || this.lastEstimate !== estimateKey) {
        const {mid, large, url} = cambridgeBenchmark;
        this.say(this.copy.benchmark(mid, large, count), false, url);
        this.lastEstimate = estimateKey;
      }
      this.updateReview();
      return true;
    }
    answer(topic) {
      if (topic === 'price') {
        this.pricingRequested = true;
        if (this.showEstimate(true)) return;
      }
      this.say(this.copy.answers[topic]);
      if (['price', 'europe', 'airport', 'vehicle'].includes(topic)) this.promptForQuote();
    }
    handle(message) {
      if (resetRequest.test(message)) {
        this.reset();
        return;
      }
      this.say(message, true);
      if (/\b(?:return trip|return transfer|round[- ]trip|and return|both ways|two ways)\b|khứ hồi|往返/iu.test(message)) this.returnTrip = true;
      if (/\b(?:one[- ]way(?: only)?|no return)\b|một chiều|单程/iu.test(message)) this.returnTrip = false;
      const next = this.missing();
      const extracted = extract(message);
      const hasDetails = Object.keys(extracted).length > 0;
      const topic = topics.find(([, pattern]) => pattern.test(message))?.[0];
      const isQuestion = tourQuestion.test(message);
      const wantsQuote = quoteRequest.test(message);

      if (hasDetails) {
        Object.assign(this.details, extracted);
        this.started = true;
      }
      if (topic && (isQuestion || topic === 'price' || !hasDetails && (!this.started || next !== 'route'))) {
        this.answer(topic);
        return;
      }
      if ((hasDetails || undecidedDate.test(message)) && this.showEstimate()) {
        if (extracted.dates || undecidedDate.test(message)) this.say(this.copy.approximate);
        if (!this.missing()) this.say(this.copy.editHint);
        return;
      }
      if (wantsQuote) {
        this.promptForQuote();
        return;
      }
      if (!hasDetails && !isQuestion) {
        if ((!this.started || next === 'pax') && /^[1-9]\d{0,3}$/.test(message)) {
          this.details.pax = message;
          this.started = true;
        } else if (this.started && ['dates','route','luggage'].includes(next) && message.length <= 500 &&
            !(next === 'dates' && undecidedDate.test(message))) {
          this.details[next] = message;
        }
      }
      if (this.started) this.promptForQuote();
      else this.say(this.copy.help);
    }
    updateReview() {
      this.review.hidden = !this.started;
      fields.forEach((field, index) => {
        const {caption,input} = this.controls.get(field);
        caption.textContent = this.copy.labels[index];
        input.value = this.details[field] || '';
      });
      this.syncCalendar();
      this.refreshDraft();
    }
    refreshDraft() {
      const missing = this.missing();
      const params = fields.map((field, index) => englishCopy.labels[index] + ': ' + (this.details[field] || '')).join('\n');
      const body = 'Hello UK Inbound Ground Transport,\n\nPlease quote for the following coach programme.\n\n' + params + '\n\nThank you.';
      this.openDraft.hidden = Boolean(missing);
      this.openDraft.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent('Coach quotation enquiry') + '&body=' + encodeURIComponent(body);
      this.status.textContent = missing ? '' : this.copy.emailHint;
    }
  });
  document.body.append(document.createElement(tagName));
})();
