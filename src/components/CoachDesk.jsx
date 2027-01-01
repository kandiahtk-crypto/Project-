"use client";

import { useEffect, useRef } from "react";

const styles = `
    :host {
      color-scheme: light;
      color: #0f2137;
      font: 1rem/1.6 Inter, system-ui, sans-serif;
      --ivory: #faf8f4;
      --white: #fff;
      --navy: #0f2137;
      --muted: #43546a;
      --gold: #785c2d;
      --gold-border: #dfd1b4;
      --gold-tint: #f7f2e8;
      --border: #e6e0d4;
      --serif: "Cormorant Garamond", Georgia, serif;
      --sans: Inter, system-ui, sans-serif;
    }
    *, *::before, *::after { box-sizing: border-box; }
    [hidden] { display: none !important; }
    a { color: inherit; } button, input, textarea { font: inherit; } button { cursor: pointer; }
    :focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: .7rem; }
    .btn-primary, .btn-secondary { display: inline-flex; justify-content: center; align-items: center; min-height: 2.75rem; padding: .55rem 1.1rem; border: 1px solid var(--gold-border); border-radius: 999px; text-align: center; text-decoration: none; font-size: .9rem; font-weight: 650; }
    .btn-primary { color: var(--white); background: var(--navy); border-color: var(--navy); }
    .btn-secondary { color: var(--navy); background: var(--ivory); }
    .btn-primary:hover, .btn-secondary:hover { text-decoration: underline; }
    .launcher { position: fixed; right: max(1rem, env(safe-area-inset-right)); bottom: max(1rem, env(safe-area-inset-bottom)); z-index: 10001; box-shadow: 0 8px 24px #0f213745; }
    .panel { position: fixed; right: 1rem; bottom: 1rem; z-index: 10002; display: flex; flex-direction: column; width: min(27rem, calc(100% - 2rem)); height: min(40rem, calc(100vh - 2rem)); height: min(40rem, calc(100dvh - 2rem)); border: 1px solid var(--gold-border); border-radius: 1.1rem; overflow: hidden; background: var(--white); box-shadow: 0 14px 42px #0f21374a; }
    .panel-header { padding: .75rem; color: var(--white); background: var(--navy); }
    .panel-header h2 { margin: 0; font-size: 1.55rem; }
    .panel-row { display: flex; flex-wrap: wrap; gap: .3rem; justify-content: space-between; align-items: center; }
    .panel-row + .panel-row { margin-top: .55rem; }
    .panel-header button { min-height: 2.75rem; border: 1px solid #ffffff63; border-radius: .55rem; padding: .35rem .55rem; background: transparent; color: inherit; font-size: .875rem; }
    .panel-header button[aria-pressed="true"] { background: var(--white); color: var(--navy); }
    .panel-row [role="group"] { display: flex; gap: .22rem; }
    .live-brief, .quick-replies { padding: .5rem .65rem; border-bottom: 1px solid var(--border); }
    .live-brief { background: var(--gold-tint); font-size: .875rem; }
    .live-brief .btn-secondary { margin-left: .25rem; }
    .chat { min-height: 0; flex: 1; display: flex; flex-direction: column; }
    .message-log { display: flex; flex-direction: column; gap: .6rem; min-height: 0; flex: 1; overflow-y: auto; padding: .75rem; background: #fcfbf8; }
    .message { max-width: 95%; margin: 0; padding: .55rem .8rem; border: 1px solid var(--border); border-left: 3px solid var(--gold); border-radius: .7rem; background: var(--white); font-size: .92rem; overflow-wrap: anywhere; }
    .message p { margin: 0 0 .45rem; }
    .message p:last-child { margin: 0; }
    .message-links { margin: .35rem 0 0; padding-left: 1.2rem; }
    .message-links a { text-underline-offset: .18em; }
    .message.user { align-self: flex-end; color: var(--white); background: var(--navy); border-color: var(--navy); }
    .quick-replies { display: flex; flex: none; gap: 8px; justify-content: flex-start; overflow-x: auto; padding: 4px 16px 6px; scrollbar-width: none; }
    .quick-replies::-webkit-scrollbar { display: none; }
    .quick-replies button { flex-shrink: 0; white-space: nowrap; }
    .quick-replies:focus-within { -webkit-mask-image: none; mask-image: none; }
    .composer { display: flex; gap: .4rem; padding: .65rem; border-top: 1px solid var(--border); }
    .composer input, .rfp input, .rfp textarea { min-width: 0; width: 100%; min-height: 2.75rem; padding: .55rem; border: 1px solid var(--gold-border); border-radius: .55rem; font-size: 1rem; color: var(--navy); }
    .composer input { font-size: 16px; }
    .rfp { min-height: 0; overflow-y: auto; padding: .8rem; }
    .rfp p { margin-top: 0; }
    .rfp label { display: block; margin-top: .5rem; font-size: .875rem; font-weight: 650; }
    .rfp textarea { min-height: 4rem; resize: vertical; }
    .rfp .hero-actions { margin-block: .85rem; }
    .send-status { font-size: .875rem; color: var(--muted); }
    .backdrop { display: none; }
    @media (max-width: 37.5rem) {
      .backdrop {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 10001;
        background: rgba(10, 20, 32, 0.55);
        -webkit-backdrop-filter: blur(6px);
        backdrop-filter: blur(6px);
        touch-action: none;
      }
      .panel {
        right: 0;
        bottom: 0;
        width: 100%;
        height: min(92vh, 720px);
        height: min(92dvh, 720px);
        max-height: calc(100dvh - env(safe-area-inset-top, 0px) - 12px);
        padding-bottom: env(safe-area-inset-bottom, 0px);
        border-radius: 1.1rem 1.1rem 0 0;
      }
      .message-log {
        padding: 14px 14px 12px;
        scroll-padding-top: 12px;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
      }
      .quick-replies:not(:focus-within) {
        -webkit-mask-image: linear-gradient(to right, #000 0%, #000 88%, transparent 100%);
        mask-image: linear-gradient(to right, #000 0%, #000 88%, transparent 100%);
        padding-right: max(16px, 12%);
      }
    }
    @media (max-height: 32rem) { .panel-header button { min-height: 2rem; } }
`;
const markup = `
  <button type="button" id="desk-launcher" class="btn-primary launcher" aria-expanded="false" aria-controls="desk-panel" hidden>Miles</button>
  <div class="backdrop" id="desk-backdrop" aria-hidden="true" hidden></div>
  <aside id="desk-panel" class="panel" role="dialog" aria-labelledby="desk-title" hidden>
    <header class="panel-header">
      <div class="panel-row">
        <h2 id="desk-title">Miles</h2>
        <div>
          <button type="button" id="desk-reset">Reset</button>
          <button type="button" id="desk-close">Close</button>
        </div>
      </div>
      <div class="panel-row">
        <div role="group" aria-label="Language">
          <button type="button" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" data-lang="vi" aria-pressed="false" aria-label="Tiếng Việt">VI</button>
          <button type="button" data-lang="zh" aria-pressed="false" aria-label="简体中文">ZH</button>
        </div>
        <div role="group" aria-label="Miles view">
          <button type="button" id="chat-tab" data-view="chat" aria-controls="desk-chat" aria-pressed="true">Chat</button>
          <button type="button" id="rfp-tab" data-view="rfp" aria-controls="desk-rfp" aria-pressed="false">Quote Brief</button>
        </div>
      </div>
    </header>
    <div class="live-brief" id="live-brief" hidden>
      <span id="brief-summary" aria-live="polite"></span>
      <button type="button" class="btn-secondary" id="build-brief" data-view="rfp">Build brief</button>
    </div>
    <div class="chat" id="desk-chat">
      <div id="message-log" class="message-log" role="log" aria-label="Conversation" tabindex="0"></div>
      <div id="quick-replies" class="quick-replies" aria-label="Quick replies"></div>
      <form class="composer" id="desk-composer">
        <input id="desk-input" type="text" autocomplete="off" maxlength="800" aria-label="Message Miles">
        <button type="submit" class="btn-primary" id="desk-send">Send</button>
      </form>
    </div>
    <form class="rfp" id="desk-rfp" hidden>
      <p id="brief-intro">Review your trade brief before opening your email app.</p>
      <label for="field-company">DMC / Company Name</label><input id="field-company" name="company" autocomplete="organization" maxlength="160">
      <label for="field-email">Trade Email</label><input id="field-email" name="email" type="email" autocomplete="email" maxlength="200">
      <label for="field-dates">Dates / Duration</label><input id="field-dates" name="dates" maxlength="100">
      <label for="field-pax">Passengers</label><input id="field-pax" name="pax" inputmode="numeric" maxlength="20">
      <label for="field-route">Terminals / Itinerary / Pick-up &amp; Drop-off</label><textarea id="field-route" name="route" maxlength="1200"></textarea>
      <label for="field-notes">Notes (luggage, staggered flights, guide, hotel)</label><textarea id="field-notes" name="notes" maxlength="1200"></textarea>
      <div class="hero-actions">
        <button type="submit" class="btn-primary" id="email-brief">Open email draft</button>
        <button type="button" class="btn-secondary" id="copy-brief">Copy brief</button>
      </div>
      <p id="brief-status" class="send-status" role="status"></p>
      <p id="brief-privacy" class="send-status">Your brief is processed in this browser. You choose whether to send it from your email app.</p>
    </form>
  </aside>
`;

export default function CoachDesk() {
  const host = useRef(null);

  useEffect(() => {
    const element = host.current;
    const root = element.shadowRoot || element.attachShadow({ mode: "open" });
    const stylesheet = document.createElement("style");
    stylesheet.textContent = styles;
    const template = document.createElement("template");
    // The template is static. Conversation and enquiry data are inserted as text or field values.
    template.innerHTML = markup;
    root.replaceChildren(stylesheet, template.content.cloneNode(true));
    return initialiseDesk(root);
  }, []);

  return <div ref={host} className="ukigt-home-desk" />;
}

function initialiseDesk(root) {
  const organisation = "UK Inbound Ground Transport";
  const operator = "Evershine Transport Limited";
  const depot = "The Reeves, Snakey Lane, Feltham, TW13 7NB";
  const deskEmail = "info@ukinboundgroundtransport.com";
  const deskPhone = "+44 20 3026 4220";
  const phoneLink = { label: deskPhone, href: "tel:+442030264220" };
  const emailLink = { label: deskEmail, href: `mailto:${deskEmail}` };
  const quoteForm = "/request-a-quote";
  const humanIntent = /\b(?:speak|talk|call|phone|human|person|someone|agent|manager|representative|real|contact|email|whatsapp|office|help desk|tel)\b|nói chuyện|gặp nhân viên|liên hệ|gọi|电话|联系|人工|客服|真人/iu;
  const driversGuide = "https://www.gov.uk/guidance/drivers-hours-passenger-vehicles";
  const sessionKey = "ukigt_coachdesk_autoopened_v1";
  const byId = (id) => root.getElementById(id);
  const buttons = [...root.querySelectorAll("[data-lang]")];
  const panel = byId("desk-panel");
  const backdrop = byId("desk-backdrop");
  const launcher = byId("desk-launcher");
  const heroActions = document.querySelector('main [aria-labelledby="headline"] a[href="#services"]')?.parentElement;
  const mobile = window.matchMedia("(max-width: 767px)");
  let launcherOffset = 0;
  let launcherFrame = 0;

  function positionLauncher() {
    launcherFrame = 0;
    if (launcher.hidden) return;

    let offset = 0;
    if (mobile.matches && heroActions) {
      const actions = heroActions.getBoundingClientRect();
      const button = launcher.getBoundingClientRect();
      const top = button.top + launcherOffset;
      const bottom = button.bottom + launcherOffset;
      const gap = 12;
      if (actions.right > button.left && actions.left < button.right &&
          top < actions.bottom + gap && bottom > actions.top - gap) {
        offset = Math.ceil(bottom - actions.top + gap);
      }
    }
    if (offset !== launcherOffset) {
      launcherOffset = offset;
      launcher.style.transform = offset ? `translateY(-${offset}px)` : "";
    }
  }

  function scheduleLauncherPosition() {
    if (!launcherFrame) launcherFrame = window.requestAnimationFrame(positionLauncher);
  }
  const chat = byId("desk-chat");
  const log = byId("message-log");
  const input = byId("desk-input");
  const form = byId("desk-rfp");
  const fields = [...form.querySelectorAll("input, textarea")];
  const status = byId("brief-status");

  const text = {
    en: {
      welcome: `Hi, my name is Miles. I am your AI assistant. How can I help you today?`,
      prompt: "Ask about fleet, Heathrow transfers or a group itinerary.",
      quick: ["Request a Quote", "Our Fleet (< 2 yrs)", "Heathrow Transfers", "Europe Touring", "Drivers’ Hours"],
      chat: "Chat", rfp: "Quote Brief", build: "Build brief", send: "Send", close: "Close", reset: "Reset",
      intro: "Review your trade brief before opening your email app. Group size, duration and locations from chat can be pre-filled.",
      privacy: "Your brief is processed in this browser. You choose whether to send it from your email app.",
      labels: ["DMC / Company Name", "Trade Email", "Dates / Duration", "Passengers", "Terminals / Itinerary / Pick-up & Drop-off", "Notes (luggage, flights, guide, hotel)"],
      email: "Open email draft", copy: "Copy brief", copied: "Brief copied.", copyFailed: "Couldn't copy the brief. You can still open an email draft.",
      draft: "Your email app will open with the brief. Review and send it there.",
      pax: (count) => `${count} passengers`, days: (count) => `${count} days`,
      group: (count) => `Group size recorded: ${count}. The operations team will confirm vehicle count and capacity against the luggage and itinerary.`,
      fleet: `Our B2B coach-only service uses vehicles under two years old, operated by ${operator} from ${depot}.`,
      heathrow: "For Heathrow Terminals 2–5, share each flight number, terminal, passenger and luggage counts, and the collection deadline. For staggered flights, we can compare one shared departure with separate transfers.",
      europe: "We plan coach itineraries across the UK, Ireland and Europe. Include crossings, hotel addresses and fixed timings in your brief.",
      hours: "The applicable drivers’ hours rules depend on the route and type of service. Provide the full itinerary, including transfers, crossings and overnight stops, so operations can review driving, breaks and rest before quoting.",
      guidance: "DVSA guidance for passenger vehicles",
      quote: "Trade quotes depend on the itinerary, dates, crossings, driver accommodation, parking and availability. Use Quote Brief to send your requirements.",
      human: "You can reach our Heathrow operations desk directly, send your outline through the trade quote form or switch to Quote Brief above.",
      contactLabels: ["Phone", "Email", "Trade quote form"],
      fallback: [
        "Share your group size, dates and route, or ask about Heathrow transfers, fleet standards or multi-day touring.",
        "I didn’t catch that one. Open Quote Brief to send your itinerary or contact our team directly."
      ]
    },
    vi: {
      welcome: `Chào mừng đến với Miles của ${organisation}, do ${operator} điều hành. Dịch vụ chỉ sử dụng xe khách dưới 2 năm tuổi, xuất phát từ ${depot}, gần Heathrow.`,
      prompt: "Hỏi về đội xe, đón Heathrow hoặc lịch trình đoàn.",
      quick: ["Yêu cầu báo giá", "Đội xe (< 2 năm)", "Đón sân bay Heathrow", "Tour Châu Âu", "Quy định giờ lái"],
      chat: "Trò chuyện", rfp: "Phiếu báo giá", build: "Tạo RFP", send: "Gửi", close: "Đóng", reset: "Đặt lại",
      intro: "Kiểm tra phiếu trước khi mở ứng dụng email. Số khách, số ngày và địa điểm có thể được điền từ nội dung trò chuyện.",
      privacy: "Thông tin được xử lý trong trình duyệt. Bạn quyết định có gửi email hay không.",
      labels: ["Tên DMC / Công ty", "Email đối tác", "Ngày đi / Số ngày", "Số khách", "Nhà ga / Lộ trình / Điểm đón trả", "Ghi chú (hành lý, chuyến bay, hướng dẫn viên, khách sạn)"],
      email: "Mở email nháp", copy: "Sao chép tóm tắt", copied: "Đã sao chép.", copyFailed: "Không thể sao chép. Bạn vẫn có thể mở email nháp.",
      draft: "Ứng dụng email sẽ mở bản nháp để bạn kiểm tra và gửi.",
      pax: (count) => `${count} khách`, days: (count) => `${count} ngày`,
      group: (count) => `Đã ghi nhận ${count} khách. Bộ phận điều phối sẽ xác nhận số xe và sức chứa dựa trên hành lý và lịch trình.`,
      fleet: `Dịch vụ B2B của chúng tôi chỉ sử dụng xe khách dưới 2 năm tuổi, do ${operator} điều hành tại ${depot}.`,
      heathrow: "Với Heathrow T2–T5, hãy gửi mã chuyến bay, nhà ga, số khách, hành lý và thời hạn đón. Chúng tôi có thể so sánh phương án đón chung và đón riêng.",
      europe: "Chúng tôi lên kế hoạch xe khách tại Anh, Ireland và châu Âu. Vui lòng cung cấp thông tin qua phà hoặc đường hầm, địa chỉ khách sạn và giờ cố định.",
      hours: "Quy định giờ lái phụ thuộc vào tuyến và loại dịch vụ. Hãy gửi đầy đủ lịch trình, điểm dừng qua đêm và các chặng qua biên giới để bộ phận điều phối kiểm tra.",
      guidance: "Hướng dẫn của DVSA (tiếng Anh)",
      quote: "Báo giá phụ thuộc vào tuyến, ngày đi, chi phí qua biên giới, chỗ nghỉ tài xế, bãi đỗ và xe còn trống. Mở Phiếu báo giá để gửi yêu cầu.",
      human: "Quý khách có thể liên hệ trực tiếp bộ phận điều hành Heathrow, dùng biểu mẫu báo giá hoặc chọn Phiếu báo giá ở trên.",
      contactLabels: ["Điện thoại", "Email", "Biểu mẫu báo giá"],
      fallback: [
        "Vui lòng gửi số lượng khách, ngày đi và lịch trình, hoặc hỏi về đón tiễn Heathrow, đội xe và tour nhiều ngày.",
        "Tôi chưa rõ yêu cầu này. Anh/chị có thể mở Phiếu báo giá hoặc gọi cho bộ phận điều hành."
      ]
    },
    zh: {
      welcome: `欢迎使用 ${organisation} 的 Miles，由 ${operator} 运营。我们专营车龄不到两年的旅游大巴，基地位于希思罗机场附近的 ${depot}。`,
      prompt: "咨询车队、希思罗接送或团队行程。",
      quick: ["获取报价", "车队标准（不到2年）", "希思罗接送机", "欧洲包车行程", "司机工时规定"],
      chat: "在线咨询", rfp: "报价简报", build: "生成询价单", send: "发送", close: "关闭", reset: "重置",
      intro: "打开邮件应用前请检查询价单。聊天中识别的人数、天数和地点可自动填入。",
      privacy: "信息在浏览器中处理。是否发送邮件由您决定。",
      labels: ["地接社 / 公司名称", "商务邮箱", "出行日期 / 天数", "团队人数", "航站楼 / 行程 / 上下车点", "备注（行李、航班、导游、酒店）"],
      email: "打开邮件草稿", copy: "复制询价简报", copied: "已复制。", copyFailed: "无法复制。您仍可打开邮件草稿。",
      draft: "邮件应用将打开草稿，请核对后发送。",
      pax: (count) => `${count} 人`, days: (count) => `${count} 天`,
      group: (count) => `已记录 ${count} 人。运营团队会根据行李和行程确认车辆数量与容量。`,
      fleet: `我们的 B2B 服务专营车龄不到两年的旅游大巴，由 ${operator} 从 ${depot} 运营。`,
      heathrow: "希思罗 T2–T5 接机请提供航班号、航站楼、乘客及行李数量和最迟接车时间。分批抵达可比较合并发车与分开接送。",
      europe: "我们规划英国、爱尔兰和欧洲的大巴行程。请提供渡轮或隧道安排、酒店地址及固定到达时间。",
      hours: "适用的司机工时规则取决于路线和服务类型。请提供完整行程、跨境安排及过夜地点，以便运营团队审核驾驶和休息时间。",
      guidance: "DVSA 客运车辆指南（英文）",
      quote: "报价取决于路线、日期、渡轮或隧道、司机住宿、停车及车辆档期。请通过报价简报提交需求。",
      human: "您可以直接联系我们的希思罗运营团队，也可以使用询价表或点击上方的报价简报提交行程。",
      contactLabels: ["电话", "邮箱", "询价表"],
      fallback: [
        "请告诉我们人数、日期和行程，或询问希思罗接送、车队标准及多日包车服务。",
        "我暂时没理解这个问题。您可以切换至报价简报，或致电运营团队。"
      ]
    }
  };

  const locations = [
    [/\b(?:lhr|heathrow)\b|希思罗|hi-?sư-?lô/iu, "LHR Heathrow"],
    [/\bt2\b/iu, "LHR T2"], [/\bt3\b/iu, "LHR T3"], [/\bt4\b/iu, "LHR T4"], [/\bt5\b/iu, "LHR T5"],
    [/\bparis\b|巴黎/iu, "Paris"],
    [/\b(?:europe|eu|france)\b|châu âu|pháp|欧洲|法国/iu, "Europe"],
    [/\b(?:ireland|dublin|belfast)\b|爱尔兰/iu, "Ireland"],
    [/\b(?:scotland|edinburgh|highlands)\b|苏格兰/iu, "Scotland"],
    [/\bsouthampton\b|南安普顿/iu, "Southampton"],
    [/\bwindsor\b|温莎/iu, "Windsor"],
    [/\bstonehenge\b|巨石阵/iu, "Stonehenge"],
    [/\bbath\b|巴斯/iu, "Bath"]
  ];

  const intents = {
    quote: /\b(?:quote|price|cost|rate|rfp|book)\b|báo giá|chi phí|报价|价格|费用/iu,
    fleet: /\b(?:fleet|bus|coach|age|seat|luggage)\b|đội xe|năm tuổi|车队|大巴|车龄/iu,
    heathrow: /\b(?:lhr|heathrow|terminals?|staggered|t[2-5])\b|sân bay|chuyến bay|希思罗|航站楼|接机/iu,
    europe: /\b(?:europe|paris|france|eu|ferry|tunnel|ireland|scotland|edinburgh|dublin|southampton)\b|châu âu|pháp|欧洲|巴黎|法国|苏格兰|爱尔兰/iu,
    hours: /\b(?:hours?|drivers?|rest|aetr|dvsa|12.?day|compliance)\b|giờ lái|tài xế|工时|司机|休息/iu
  };

  let lang = "en";
  let view = "chat";
  let opener;
  let userOpened = false;
  let brief = { pax: null, days: null, routes: [] };
  const manuallyEdited = new Set();
  const messageLog = [];
  let lastFallback;
  const strings = () => text[lang];
  const localizedElements = {
    "chat-tab": "chat", "rfp-tab": "rfp", "build-brief": "build", "desk-send": "send",
    "desk-close": "close", "desk-reset": "reset", "brief-intro": "intro",
    "email-brief": "email", "copy-brief": "copy", "brief-privacy": "privacy"
  };

  function renderMessage(entry) {
    const row = document.createElement("div");
    row.className = entry.user ? "message user" : "message";
    for (const line of entry.lines) {
      const paragraph = document.createElement("p");
      paragraph.textContent = line;
      row.append(paragraph);
    }
    if (entry.guide) {
      const link = document.createElement("a");
      link.href = driversGuide;
      link.textContent = strings().guidance;
      row.append(link);
    }
    if (entry.links?.length) {
      const list = document.createElement("ul");
      list.className = "message-links";
      for (const { label, href } of entry.links) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        item.append(link);
        list.append(item);
      }
      row.append(list);
    }
    log.append(row);
    log.scrollTop = log.scrollHeight;
  }

  function setLanguage(language) {
    lang = language;
    const labels = strings();
    panel.lang = language;
    for (const [id, key] of Object.entries(localizedElements)) byId(id).textContent = labels[key];
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    input.placeholder = labels.prompt;
    fields.forEach((field, index) => {
      root.querySelector(`label[for="${field.id}"]`).textContent = labels.labels[index];
    });
    byId("quick-replies").replaceChildren(...labels.quick.map((label, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn-secondary";
      button.textContent = label;
      button.addEventListener("click", () => {
        if (i === 0) setView("rfp", true);
        else sendMessage(label, ["quote", "fleet", "heathrow", "europe", "hours"][i]);
      });
      return button;
    }));
    log.replaceChildren();
    renderMessage({ lines: [labels.welcome] });
    for (const entry of messageLog) renderMessage(entry);
    status.textContent = "";
    updateBrief();
  }

  function updateBrief() {
    const { pax, days, routes } = brief;
    const parts = [];
    if (pax) parts.push(strings().pax(pax));
    if (days) parts.push(strings().days(days));
    if (routes.length) parts.push(routes.join(" · "));
    byId("live-brief").hidden = parts.length === 0;
    byId("brief-summary").textContent = parts.join(" · ");
    if (!manuallyEdited.has("pax")) form.elements.pax.value = pax ?? "";
    if (!manuallyEdited.has("dates")) form.elements.dates.value = days ? strings().days(days) : "";
    if (!manuallyEdited.has("route")) form.elements.route.value = routes.join(", ");
  }

  function parseEntities(value) {
    const normalized = value.normalize("NFKC");
    const pax = normalized.match(/(?:^|[^\p{N}])(\d{1,3})\s*(?:(?:pax|guests?|passengers?|persons?|people)\b|(?:khách|người)(?!\p{L})|[人位名])/iu);
    const days = normalized.match(/(?:^|[^\p{N}])(\d{1,2})\s*(?:(?:days?|d)\b|ngày(?!\p{L})|天)/iu);
    if (pax && Number(pax[1]) > 0 && Number(pax[1]) <= 500) brief.pax = Number(pax[1]);
    if (days && Number(days[1]) > 0 && Number(days[1]) <= 60) brief.days = Number(days[1]);
    for (const [pattern, label] of locations) {
      if (pattern.test(normalized) && !brief.routes.includes(label)) brief.routes.push(label);
    }
    updateBrief();
    return { hasNewPax: Boolean(pax), hasNewDays: Boolean(days) };
  }

  function resolveReply(value, forcedIntent, { hasNewPax, hasNewDays }) {
    const labels = strings();
    const [phoneLabel, emailLabel, quoteLabel] = labels.contactLabels;
    const phone = { ...phoneLink, label: `${phoneLabel}: ${deskPhone}` };
    if (humanIntent.test(value)) {
      lastFallback = undefined;
      return {
        lines: [labels.human],
        links: [
          phone,
          { ...emailLink, label: `${emailLabel}: ${deskEmail}` },
          { label: quoteLabel, href: quoteForm }
        ]
      };
    }

    const matches = new Set(Object.keys(intents).filter((intent) => intents[intent].test(value)));
    if (forcedIntent) matches.add(forcedIntent);
    const guide = matches.has("hours") || matches.has("europe") || (hasNewDays && brief.days >= 6);
    const lines = [];
    if (hasNewPax && brief.pax) lines.push(labels.group(brief.pax));
    for (const key of ["fleet", "heathrow", "europe"]) if (matches.has(key)) lines.push(labels[key]);
    if (guide) lines.push(labels.hours);
    if (matches.has("quote") || matches.has("europe") || hasNewPax) lines.push(labels.quote);

    if (lines.length) {
      lastFallback = undefined;
      return { lines, guide };
    }

    const [prompt, contactPrompt] = labels.fallback;
    lastFallback = lastFallback === prompt ? contactPrompt : prompt;
    return {
      lines: [lastFallback],
      links: lastFallback === contactPrompt ? (lang === "en" ? [phone, emailLink] : [phone]) : []
    };
  }

  function sendMessage(message, forcedIntent) {
    const value = message.trim();
    if (!value) return;
    const entities = parseEntities(value);
    const entries = [{ user: true, lines: [value] }, resolveReply(value, forcedIntent, entities)];
    messageLog.push(...entries);
    entries.forEach(renderMessage);
    input.value = "";
  }

  function setView(next, focus = false) {
    view = next;
    chat.hidden = view !== "chat";
    form.hidden = view !== "rfp";
    byId("chat-tab").setAttribute("aria-pressed", String(view === "chat"));
    byId("rfp-tab").setAttribute("aria-pressed", String(view === "rfp"));
    if (focus) (view === "chat" ? input : fields[0]).focus();
  }

  function openDesk(next, trigger) {
    if (trigger) {
      userOpened = true;
      opener = trigger;
    }
    panel.hidden = false;
    backdrop.hidden = false;
    launcher.hidden = true;
    launcher.setAttribute("aria-expanded", "true");
    setView(next, Boolean(trigger));
  }

  function closeDesk() {
    panel.hidden = true;
    backdrop.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute("aria-expanded", "false");
    positionLauncher();
    if (root.activeElement == null || panel.contains(root.activeElement)) (opener || launcher).focus();
    opener = undefined;
  }

  function resetConversation() {
    brief = { pax: null, days: null, routes: [] };
    messageLog.length = 0;
    lastFallback = undefined;
    manuallyEdited.clear();
    form.reset();
    setLanguage(lang);
  }

  function buildEmail() {
    const lines = fields.map((field, index) => {
      const names = ["DMC / Company", "Trade email", "Dates / Duration", "Passengers", "Terminals / Itinerary", "Notes"];
      return `${names[index]}: ${field.value.trim() || "—"}`;
    });
    return ["UK Inbound Ground Transport — B2B Coach Enquiry", "", ...lines].join("\n");
  }

  for (const button of buttons) button.addEventListener("click", () => setLanguage(button.dataset.lang));
  root.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view, true));
  });
  launcher.addEventListener("click", () => openDesk(view, launcher));
  byId("desk-close").addEventListener("click", closeDesk);
  backdrop.addEventListener("click", closeDesk);
  byId("desk-reset").addEventListener("click", resetConversation);
  const closeOnEscape = (event) => {
    if (event.key === "Escape" && !panel.hidden) closeDesk();
  };
  document.addEventListener("keydown", closeOnEscape);
  byId("desk-composer").addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });
  fields.forEach((field) => field.addEventListener("input", () => manuallyEdited.add(field.name)));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = strings().draft;
    window.location.href = `mailto:${deskEmail}?subject=${encodeURIComponent("B2B Coach RFP Brief")}&body=${encodeURIComponent(buildEmail())}`;
  });
  byId("copy-brief").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(buildEmail());
      status.textContent = strings().copied;
    } catch {
      status.textContent = strings().copyFailed;
    }
  });

  setLanguage("en");
  launcher.hidden = false;
  positionLauncher();
  window.addEventListener("scroll", scheduleLauncherPosition, { passive: true });
  window.addEventListener("resize", scheduleLauncherPosition);
  window.visualViewport?.addEventListener("resize", scheduleLauncherPosition);
  const desktop = window.matchMedia("(min-width: 768px) and (pointer: fine)");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let autoOpenTimer;
  if (desktop.matches && !motion.matches) {
    autoOpenTimer = window.setTimeout(() => {
      if (userOpened || !panel.hidden || !desktop.matches || motion.matches) return;
      try {
        if (sessionStorage.getItem(sessionKey)) return;
        sessionStorage.setItem(sessionKey, "1");
        openDesk("chat");
      } catch {
        // The launcher remains available if session storage is unavailable.
      }
    }, 5000);
  }
  return () => {
    window.clearTimeout(autoOpenTimer);
    window.cancelAnimationFrame(launcherFrame);
    window.removeEventListener("scroll", scheduleLauncherPosition);
    window.removeEventListener("resize", scheduleLauncherPosition);
    window.visualViewport?.removeEventListener("resize", scheduleLauncherPosition);
    document.removeEventListener("keydown", closeOnEscape);
    root.replaceChildren();
  };
}
