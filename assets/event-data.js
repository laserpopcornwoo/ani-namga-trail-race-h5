export const eventInfo = {
  title: "2026 阿尼南迦跑山赛",
  subtitle: "ANI NAMGA TRAIL RACE",
  dateText: "2026年8月8日",
  raceDate: "2026-08-08T00:00:00+08:00",
  location: "甘肃省武威市天祝县大红沟镇",
  shareTitle: "2026 阿尼南迦跑山赛",
  shareDescription: "2026.08.08 甘肃·武威·天祝，见证自己的人生第一次高海拔越野。",
  minAppVersion: "3.8.0",
};

export const raceGroups = [
  {
    id: "gesang-7k",
    shortName: "7KM",
    name: "格桑花径",
    startTime: "08:30",
    distance: "7.2公里",
    climb: "356米",
    highest: "约2663米",
    cutoff: "2小时",
    routeUrl: "xqt://route/gesang-7k",
    accent: "#5bb457",
    routePath:
      "M42 178 C76 126, 114 168, 154 130 C187 99, 229 115, 270 92 C320 62, 376 72, 418 111 C459 149, 509 124, 554 155 C589 179, 614 211, 650 180",
  },
  {
    id: "lvye-15k",
    shortName: "15KM",
    name: "绿野仙踪",
    startTime: "08:00",
    distance: "14.5公里",
    climb: "936米",
    highest: "约2822米",
    cutoff: "4小时",
    routeUrl: "xqt://route/lvye-15k",
    accent: "#279a68",
    routePath:
      "M39 181 C70 139, 101 162, 132 133 C169 99, 205 83, 244 101 C283 119, 311 151, 352 127 C398 100, 439 77, 494 100 C545 122, 564 165, 617 151 C646 143, 661 166, 641 199 C615 241, 554 233, 512 214 C474 197, 441 223, 395 216 C326 205, 288 167, 236 190 C172 219, 109 233, 39 181",
  },
  {
    id: "yunling-25k",
    shortName: "25KM",
    name: "云岭牧歌",
    startTime: "07:30",
    distance: "24.55公里",
    climb: "1460米",
    highest: "约3177米",
    cutoff: "7小时",
    routeUrl: "xqt://route/yunling-25k",
    accent: "#168c74",
    routePath:
      "M35 189 C71 121, 118 145, 158 101 C199 56, 262 68, 295 115 C332 168, 385 112, 438 92 C493 70, 572 92, 606 143 C637 190, 588 238, 532 215 C478 192, 457 254, 395 238 C340 223, 312 185, 267 207 C220 230, 185 271, 135 245 C91 222, 56 230, 35 189",
  },
  {
    id: "fengdian-25k",
    shortName: "25KM",
    name: "峰巅组",
    startTime: "07:00",
    distance: "24.55公里",
    climb: "1460米",
    highest: "约3177米",
    cutoff: "3小时30分",
    routeUrl: "xqt://route/fengdian-25k",
    accent: "#087f72",
    routePath:
      "M34 185 C75 104, 132 148, 174 87 C213 30, 275 67, 301 118 C330 176, 378 121, 430 79 C486 34, 564 72, 607 129 C642 176, 600 245, 535 217 C475 191, 459 271, 390 243 C335 220, 314 175, 260 206 C207 237, 179 282, 126 247 C82 218, 54 231, 34 185",
  },
];

export const checkItemCatalog = [
  {
    id: "account",
    label: "参赛账号已激活",
    description: "使用报名手机号注册并登录 App",
    platforms: ["ios", "android"],
    action: "去登录 / 注册",
    actionType: "account",
  },
  {
    id: "version",
    label: "App 版本已达标",
    description: `当前 App 已升级至 ${eventInfo.minAppVersion} 及以上`,
    platforms: ["ios", "android"],
    action: "去升级",
    actionType: "upgrade",
  },
  {
    id: "location",
    label: "定位权限",
    description: "用于比赛中持续记录轨迹",
    platforms: ["ios", "android"],
    action: "去开启",
    actionType: "permission",
  },
  {
    id: "preciseLocation",
    label: "精确位置权限",
    description: "用于准确记录路线和距离",
    platforms: ["ios", "android"],
    action: "去开启",
    actionType: "permission",
  },
  {
    id: "health",
    label: "健康数据授权",
    description: "用于读取心率、步频等运动信息",
    platforms: ["ios", "android"],
    action: "去授权",
    actionType: "permission",
  },
  {
    id: "notification",
    label: "通知权限",
    description: "用于保证运动过程中数据可被记录",
    platforms: ["android"],
    action: "去开启",
    actionType: "permission",
  },
  {
    id: "battery",
    label: "省电策略",
    description: "关闭限制后台运行的省电策略",
    platforms: ["android"],
    action: "去设置",
    actionType: "permission",
  },
];

export const scenarios = {
  external: {
    id: "external",
    label: "外部用户",
    context: "external",
    platform: "ios",
    isRegistered: false,
    showGenericPrep: false,
    checkStatus: {},
  },
  inAppUnregistered: {
    id: "inAppUnregistered",
    label: "App 内未报名",
    context: "app",
    platform: "ios",
    isRegistered: false,
    showGenericPrep: true,
    checkStatus: {},
  },
  registeredIncompleteAndroid: {
    id: "registeredIncompleteAndroid",
    label: "已报名未完成",
    context: "app",
    platform: "android",
    isRegistered: true,
    nameMasked: "张*",
    phoneMasked: "138****1234",
    registeredGroupId: "yunling-25k",
    checkStatus: {
      account: "complete",
      version: "complete",
      location: "complete",
      preciseLocation: "incomplete",
      health: "incomplete",
      notification: "complete",
      battery: "incomplete",
    },
  },
  registeredCompleteIos: {
    id: "registeredCompleteIos",
    label: "已报名已完成",
    context: "app",
    platform: "ios",
    isRegistered: true,
    nameMasked: "张*",
    phoneMasked: "138****1234",
    registeredGroupId: "gesang-7k",
    checkStatus: {
      account: "complete",
      version: "complete",
      location: "complete",
      preciseLocation: "complete",
      health: "complete",
      notification: "complete",
      battery: "complete",
    },
  },
};

export function getCountdownDays(now = new Date()) {
  const target = new Date(eventInfo.raceDate);
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.max(0, Math.ceil((target.getTime() - startOfToday.getTime()) / msPerDay));
}

export function getScenario(id, platform) {
  const base = scenarios[id] || scenarios.external;
  return {
    ...base,
    platform: platform || base.platform,
  };
}

export function getGroupById(id) {
  return raceGroups.find((group) => group.id === id) || raceGroups[0];
}

export function getOrderedGroups(scenario) {
  if (!scenario.isRegistered || !scenario.registeredGroupId) {
    return raceGroups.map((group) => ({ ...group, isMine: false }));
  }

  const registeredGroup = getGroupById(scenario.registeredGroupId);
  const otherGroups = raceGroups.filter((group) => group.id !== scenario.registeredGroupId);
  return [
    { ...registeredGroup, isMine: true },
    ...otherGroups.map((group) => ({ ...group, isMine: false })),
  ];
}

export function getDisplayedGroups(scenario, showAllRoutes = false) {
  const orderedGroups = getOrderedGroups(scenario);
  if (!scenario.isRegistered || showAllRoutes) return orderedGroups;
  return orderedGroups.slice(0, 1);
}

export function getVisibleCheckItems(scenario) {
  if (scenario.context === "external") return [];

  const items = checkItemCatalog.filter((item) => item.platforms.includes(scenario.platform));

  if (!scenario.isRegistered) {
    return items.map((item) => ({
      ...item,
      status: "info",
      statusText: "需报名后查看",
    }));
  }

  return items.map((item) => {
    const status = scenario.checkStatus[item.id] || "incomplete";
    return {
      ...item,
      status,
      statusText: status === "complete" ? "已完成" : "未完成",
    };
  });
}

export function getCheckSummary(scenario) {
  const items = getVisibleCheckItems(scenario).filter((item) => item.status !== "info");
  const incompleteCount = items.filter((item) => item.status === "incomplete").length;
  const completeCount = items.filter((item) => item.status === "complete").length;

  return {
    total: items.length,
    completeCount,
    incompleteCount,
    isComplete: items.length > 0 && incompleteCount === 0,
    label: incompleteCount === 0 ? "赛前检查已完成" : `还有 ${incompleteCount} 项待完成`,
  };
}

export function getPrimaryAction(scenario) {
  if (scenario.context === "external") {
    return {
      label: "下载 / 打开 App",
      target: "download",
    };
  }

  if (!scenario.isRegistered) {
    return {
      label: "使用报名手机号登录",
      target: "login",
    };
  }

  const summary = getCheckSummary(scenario);
  if (summary.isComplete) {
    return {
      label: "进入比赛记录",
      target: "record",
    };
  }

  return {
    label: "完成赛前检查",
    target: "prep",
  };
}

export function getActionHint(actionType) {
  if (actionType === "account") return "将跳转到 App 登录/注册页，请使用报名手机号。";
  if (actionType === "upgrade") return "将跳转到 App 升级入口或应用商店。";
  if (actionType === "permission") return "将跳转到 App 开启徒步页，并展示权限检查弹窗。";
  return "将跳转到 App 对应页面。";
}
