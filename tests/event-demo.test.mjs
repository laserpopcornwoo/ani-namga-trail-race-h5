import assert from "node:assert/strict";
import {
  raceGroups,
  scenarios,
  getDisplayedGroups,
  getOrderedGroups,
  getVisibleCheckItems,
  getPrimaryAction,
  getCountdownDays,
} from "../assets/event-data.js";

const groupIds = raceGroups.map((group) => group.id);

assert.deepEqual(groupIds, ["gesang-7k", "lvye-15k", "yunling-25k", "fengdian-25k"]);

assert.equal(raceGroups.find((group) => group.id === "gesang-7k").cutoff, "2小时");
assert.equal(raceGroups.find((group) => group.id === "fengdian-25k").cutoff, "3小时30分");

const external = scenarios.external;
assert.equal(getPrimaryAction(external).label, "下载 / 打开 App");
assert.deepEqual(getVisibleCheckItems(external), []);

const unregistered = scenarios.inAppUnregistered;
assert.equal(getPrimaryAction(unregistered).label, "使用报名手机号登录");
assert.equal(getVisibleCheckItems(unregistered).every((item) => item.status === "info"), true);

const incompleteAndroid = scenarios.registeredIncompleteAndroid;
assert.equal(incompleteAndroid.nameMasked.includes("*"), true);
assert.equal(getPrimaryAction(incompleteAndroid).label, "完成赛前检查");
assert.equal(getVisibleCheckItems(incompleteAndroid).length, 7);
assert.equal(getVisibleCheckItems(incompleteAndroid).filter((item) => item.status === "incomplete").length, 3);
assert.equal(
  getVisibleCheckItems(incompleteAndroid).some((item) => item.description.includes("仅 Android")),
  false,
);

const completeIos = scenarios.registeredCompleteIos;
assert.equal(getPrimaryAction(completeIos).label, "进入比赛记录");
assert.equal(getVisibleCheckItems(completeIos).length, 5);
assert.equal(getVisibleCheckItems(completeIos).every((item) => item.status === "complete"), true);

const orderedForUser = getOrderedGroups(completeIos);
assert.equal(orderedForUser[0].id, completeIos.registeredGroupId);
assert.equal(orderedForUser[0].isMine, true);
assert.equal(orderedForUser.length, 4);
assert.equal(getDisplayedGroups(completeIos).length, 1);
assert.equal(getDisplayedGroups(completeIos)[0].id, completeIos.registeredGroupId);
assert.equal(getDisplayedGroups(completeIos, true).length, 4);
assert.equal(getDisplayedGroups(external).length, 4);

assert.equal(getCountdownDays(new Date("2026-08-01T00:00:00+08:00")), 7);
assert.equal(getCountdownDays(new Date("2026-08-08T00:00:00+08:00")), 0);
