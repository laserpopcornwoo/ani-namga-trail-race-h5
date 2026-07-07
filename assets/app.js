import {
  eventInfo,
  raceGroups,
  getActionHint,
  getCheckSummary,
  getCountdownDays,
  getDisplayedGroups,
  getGroupById,
  getOrderedGroups,
  getPrimaryAction,
  getScenario,
  getVisibleCheckItems,
} from "./event-data.js";

const els = {
  scenarioSelect: document.querySelector("#scenarioSelect"),
  platformSelect: document.querySelector("#platformSelect"),
  eventTitle: document.querySelector("#eventTitle"),
  eventSubtitle: document.querySelector("#eventSubtitle"),
  eventDate: document.querySelector("#eventDate"),
  eventLocation: document.querySelector("#eventLocation"),
  countdownDays: document.querySelector("#countdownDays"),
  quickNav: document.querySelector("#quickNav"),
  registrationSection: document.querySelector("#registrationSection"),
  prepSection: document.querySelector("#prepSection"),
  routesSection: document.querySelector("#routesSection"),
  primaryAction: document.querySelector("#primaryAction"),
  toast: document.querySelector("#toast"),
};

const state = {
  scenarioId: "registeredIncompleteAndroid",
  platform: "android",
  otherRoutesExpanded: false,
};

function init() {
  els.eventTitle.textContent = eventInfo.title;
  els.eventSubtitle.textContent = eventInfo.subtitle;
  els.eventDate.textContent = eventInfo.dateText;
  els.eventLocation.textContent = eventInfo.location;
  els.countdownDays.textContent = `${getCountdownDays()} 天`;

  els.scenarioSelect.value = state.scenarioId;
  els.platformSelect.value = state.platform;

  els.scenarioSelect.addEventListener("change", () => {
    state.scenarioId = els.scenarioSelect.value;
    const scenario = getScenario(state.scenarioId);
    state.platform = scenario.platform;
    state.otherRoutesExpanded = false;
    els.platformSelect.value = state.platform;
    render();
  });

  els.platformSelect.addEventListener("change", () => {
    state.platform = els.platformSelect.value;
    state.otherRoutesExpanded = false;
    render();
  });

  document.addEventListener("click", handleClick);
  render();
}

function render() {
  const scenario = getScenario(state.scenarioId, state.platform);
  document.body.dataset.scenario = scenario.id;
  document.body.dataset.platform = scenario.platform;

  renderQuickNav(scenario);
  renderRegistration(scenario);
  renderPrep(scenario);
  renderRoutes(scenario);
  renderPrimaryAction(scenario);
}

function renderQuickNav(scenario) {
  const items = [
    scenario.context !== "external" ? { label: "赛前检查", href: "#prepSection" } : null,
    { label: "参赛轨迹", href: "#routesSection" },
    { label: "竞赛规程", href: "#rulesSection" },
  ].filter(Boolean);

  els.quickNav.innerHTML = items
    .map((item) => `<a href="${item.href}" data-anchor="${item.href}">${item.label}</a>`)
    .join("");
}

function renderRegistration(scenario) {
  if (!scenario.isRegistered) {
    els.registrationSection.innerHTML = "";
    els.registrationSection.hidden = true;
    return;
  }

  const group = getGroupById(scenario.registeredGroupId);

  els.registrationSection.hidden = false;
  els.registrationSection.innerHTML = `
    <div class="section-heading compact">
      <h2>我的报名信息</h2>
    </div>
    <div class="registration-card">
      <div>
        <span>姓名</span>
        <strong>${scenario.nameMasked}</strong>
      </div>
      <div>
        <span>我的组别</span>
        <strong>${group.shortName} ${group.name}</strong>
      </div>
      <div>
        <span>报名手机号</span>
        <strong>${scenario.phoneMasked}</strong>
      </div>
      <div>
        <span>开赛日期</span>
        <strong>${eventInfo.dateText}</strong>
      </div>
    </div>
  `;
}

function renderPrep(scenario) {
  const items = getVisibleCheckItems(scenario);

  if (scenario.context === "external") {
    els.prepSection.innerHTML = "";
    els.prepSection.hidden = true;
    return;
  }

  els.prepSection.hidden = false;

  if (!scenario.isRegistered) {
    els.prepSection.innerHTML = `
      <div class="section-heading">
        <h2>赛前检查</h2>
      </div>
      <p class="section-note">完成赛前检查后，比赛中轨迹才能稳定记录，并同步至赛事后台用于成绩统计。</p>
      <div class="check-list">
        ${items.map(renderInfoCheckItem).join("")}
      </div>
    `;
    return;
  }

  const summary = getCheckSummary(scenario);
  els.prepSection.innerHTML = `
    <div class="section-heading">
      <h2>赛前检查</h2>
    </div>
    <p class="section-note">完成赛前检查后，比赛中轨迹才能稳定记录，并同步至赛事后台用于成绩统计。</p>
    <div class="check-summary ${summary.isComplete ? "complete" : "incomplete"}">
      <strong>${summary.completeCount}/${summary.total}</strong>
      <span>${summary.isComplete ? "所有适用检查项均已完成" : "请先处理未完成项"}</span>
    </div>
    <div class="check-list">
      ${items.map(renderCheckItem).join("")}
    </div>
  `;
}

function renderInfoCheckItem(item) {
  return `
    <article class="check-item info">
      <div>
        <h3>${item.label}</h3>
        <p>${item.description}</p>
      </div>
      <span>需报名后查看</span>
    </article>
  `;
}

function renderCheckItem(item) {
  const isComplete = item.status === "complete";
  const statusIcon = isComplete ? "✓" : "!";
  return `
    <article class="check-item ${isComplete ? "complete" : "incomplete"}">
      <div class="check-main">
        <span class="check-status-icon" aria-label="${item.statusText}" title="${item.statusText}">${statusIcon}</span>
        <div>
          <h3>${item.label}</h3>
          <p>${item.description}</p>
        </div>
      </div>
      ${
        isComplete
          ? ""
          : `<button class="check-action" type="button" data-check-action="${item.actionType}">${item.action}</button>`
      }
    </article>
  `;
}

function renderRoutes(scenario) {
  const groups = getDisplayedGroups(scenario, state.otherRoutesExpanded);
  const canToggleOtherRoutes = scenario.isRegistered && getOrderedGroups(scenario).length > 1;
  els.routesSection.innerHTML = `
    <div class="section-heading">
      <h2>参赛轨迹</h2>
    </div>
    <div class="route-list">
      ${groups.map(renderRouteCard).join("")}
    </div>
    ${
      canToggleOtherRoutes
        ? `<button class="other-routes-toggle" type="button" data-toggle-routes>${state.otherRoutesExpanded ? "收起其他组别路线" : "查看其他组别路线"}</button>`
        : ""
    }
  `;
}

function renderRouteCard(group) {
  return `
    <article class="route-card ${group.isMine ? "mine" : ""}">
      <div class="route-title">
        <div>
          <p>${group.shortName}</p>
          <h3>${group.name}</h3>
        </div>
        ${group.isMine ? "<span>我的组别</span>" : ""}
      </div>
      <button class="route-map" type="button" data-route="${group.id}" aria-label="查看 ${group.name} 路线详情">
        ${routeMapSvg(group)}
      </button>
      <dl class="route-metrics">
        <div><dt>距离</dt><dd>${group.distance}</dd></div>
        <div><dt>总爬升</dt><dd>${group.climb}</dd></div>
        <div><dt>最高海拔</dt><dd>${group.highest}</dd></div>
        <div><dt>关门时长</dt><dd>${group.cutoff}</dd></div>
      </dl>
    </article>
  `;
}

function routeMapSvg(group) {
  return `
    <svg viewBox="0 0 700 300" role="img">
      <defs>
        <linearGradient id="badge-${group.id}" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#14a2c3" />
          <stop offset="100%" stop-color="${group.accent}" />
        </linearGradient>
        <filter id="soft-${group.id}" x="-12%" y="-12%" width="124%" height="124%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <rect width="700" height="300" fill="#fbfdfb" />
      <g opacity="0.22" filter="url(#soft-${group.id})">
        <path d="M-30 232 C67 113, 129 176, 206 89 C269 17, 355 84, 414 56 C498 17, 574 72, 740 38 L740 330 L-30 330 Z" fill="#8f9892" />
        <path d="M-18 253 C77 151, 157 207, 220 143 C280 83, 340 152, 412 117 C485 83, 561 135, 724 99" fill="none" stroke="#6f7773" stroke-width="5" />
        <path d="M-11 275 C74 194, 166 245, 232 190 C296 137, 346 207, 424 166 C513 120, 577 179, 728 145" fill="none" stroke="#7c8580" stroke-width="4" />
      </g>
      <path d="${group.routePath}" fill="none" stroke="#d8efd6" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
      <path d="${group.routePath}" fill="none" stroke="${group.accent}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="42" cy="178" r="14" fill="#ffffff" stroke="#14a2c3" stroke-width="5" />
      <circle cx="650" cy="180" r="14" fill="#ffffff" stroke="${group.accent}" stroke-width="5" />
      <g transform="translate(56 26)">
        <text x="0" y="18" fill="${group.accent}" font-size="17" font-weight="700">最高海拔</text>
        <text x="0" y="62" fill="${group.accent}" font-size="42" font-weight="800">${group.highest.replace("约", "").replace("米", "M")}</text>
        <text x="0" y="102" fill="${group.accent}" font-size="17" font-weight="700">关门时长</text>
        <text x="0" y="146" fill="${group.accent}" font-size="42" font-weight="800">${group.cutoff.replace("小时", "H").replace("分", "M")}</text>
      </g>
      <g transform="translate(500 38)">
        <rect width="122" height="86" rx="6" fill="url(#badge-${group.id})" />
        <text x="15" y="26" fill="#fff" font-size="20" font-weight="800">START</text>
        <text x="15" y="50" fill="#fff" font-size="13">大红沟镇学校</text>
        <text x="15" y="72" fill="#eefbf3" font-size="12">${group.startTime} 开赛</text>
      </g>
      <g transform="translate(552 138)">
        <rect width="112" height="98" rx="6" fill="url(#badge-${group.id})" />
        <text x="14" y="25" fill="#fff" font-size="20" font-weight="800">FINISH</text>
        <text x="14" y="50" fill="#fff" font-size="15" font-weight="700">${group.distance}</text>
        <text x="14" y="74" fill="#eefbf3" font-size="12">爬升 ${group.climb}</text>
      </g>
    </svg>
  `;
}

function renderPrimaryAction(scenario) {
  const action = getPrimaryAction(scenario);
  els.primaryAction.textContent = action.label;
  els.primaryAction.dataset.target = action.target;
}

function handleClick(event) {
  const anchor = event.target.closest("[data-anchor]");
  if (anchor) {
    event.preventDefault();
    const target = document.querySelector(anchor.dataset.anchor);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    const group = raceGroups.find((item) => item.id === routeButton.dataset.route);
    showToast(`将跳转 App 路线详情：${group.shortName} ${group.name}`);
    return;
  }

  const checkButton = event.target.closest("[data-check-action]");
  if (checkButton) {
    showToast(getActionHint(checkButton.dataset.checkAction));
    return;
  }

  const toggleRoutesButton = event.target.closest("[data-toggle-routes]");
  if (toggleRoutesButton) {
    state.otherRoutesExpanded = !state.otherRoutesExpanded;
    render();
    document.querySelector("#routesSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (event.target === els.primaryAction) {
    showPrimaryActionToast(event.target.dataset.target);
  }
}

function showPrimaryActionToast(target) {
  const messages = {
    download: "外部打开时将尝试唤起 App，未安装则引导下载。",
    login: "将跳转 App 登录页，请使用报名手机号登录。",
    prep: "将跳转 App 开启徒步页，并展示权限检查弹窗。",
    record: "将跳转 App 开始记录页，比赛限制由 App 侧处理。",
  };
  showToast(messages[target] || "将跳转 App 对应页面。");
}

let toastTimer = 0;
function showToast(message) {
  window.clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add("show");
  toastTimer = window.setTimeout(() => {
    els.toast.classList.remove("show");
  }, 2600);
}

init();
