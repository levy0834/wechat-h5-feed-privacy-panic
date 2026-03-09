"use strict";

const STORAGE_KEY = "wechat-feed-survival-best";
const GAME_SECONDS = 30;
const RISK_KEYS = ["boss", "family", "ex", "coworker"];
const RISK_LABELS = {
  boss: "老板",
  family: "家人",
  ex: "前任",
  coworker: "同事"
};
const GROUP_LABELS = {
  public: "所有人可见",
  friends: "朋友可见",
  self: "仅自己"
};
const OPENNESS = {
  self: 1,
  friends: 2,
  public: 3
};
const EXPOSURE = {
  public: { boss: 1, family: 1, ex: 1, coworker: 1 },
  friends: { boss: 0.62, family: 0.82, ex: 1, coworker: 0.72 },
  self: { boss: 0, family: 0, ex: 0, coworker: 0 }
};

const CARDS = [
  { text: "刚和老板请假，定位却在海边冲浪", hint: "定位+请假双重暴击", group: "self", risks: { boss: 23, family: 6, ex: 2, coworker: 11 } },
  { text: "今天又被亲戚催婚，先装死一天", hint: "不想让家里看到", group: "friends", risks: { boss: 1, family: 20, ex: 2, coworker: 2 } },
  { text: "凌晨 2 点：爱情这题我彻底弃考", hint: "深夜 emo 句子", group: "self", risks: { boss: 2, family: 7, ex: 18, coworker: 4 } },
  { text: "工位自拍：摸鱼喝奶茶，PPT 明天再写", hint: "打工人高危", group: "self", risks: { boss: 20, family: 2, ex: 2, coworker: 15 } },
  { text: "新剧真香，谁有同款追剧群", hint: "普通社交内容", group: "public", risks: { boss: 3, family: 2, ex: 3, coworker: 2 } },
  { text: "分手一周年，今天也没回头", hint: "前任不宜见", group: "friends", risks: { boss: 1, family: 6, ex: 17, coworker: 2 } },
  { text: "周一早会前，先把闹钟删了再说", hint: "别被同事看到", group: "self", risks: { boss: 12, family: 1, ex: 1, coworker: 16 } },
  { text: "给爸妈准备了体检套餐，记得去哦", hint: "适合公开暖心", group: "public", risks: { boss: 1, family: 1, ex: 1, coworker: 1 } },
  { text: "前任又点赞了旧照，我直接拉黑", hint: "情感战场", group: "friends", risks: { boss: 1, family: 4, ex: 19, coworker: 1 } },
  { text: "部门团建 KTV：老板麦霸全场", hint: "全员都知道也行", group: "public", risks: { boss: 5, family: 1, ex: 2, coworker: 5 } },
  { text: "今天工资到账 3 秒就清零", hint: "可半公开吐槽", group: "friends", risks: { boss: 3, family: 10, ex: 1, coworker: 4 } },
  { text: "跟同事吐槽：新流程像闯关游戏", hint: "职场内容慎重", group: "friends", risks: { boss: 13, family: 1, ex: 1, coworker: 14 } },
  { text: "已读不回名单更新：某人继续第一", hint: "前任/同事都敏感", group: "self", risks: { boss: 2, family: 5, ex: 14, coworker: 8 } },
  { text: "健身第 1 天，打卡监督我", hint: "正能量内容", group: "public", risks: { boss: 1, family: 1, ex: 1, coworker: 1 } },
  { text: "周末回家又要被问年终奖", hint: "家人向内容", group: "friends", risks: { boss: 2, family: 16, ex: 1, coworker: 1 } },
  { text: "请问怎么优雅拒绝前同事借钱", hint: "同事看到会炸", group: "self", risks: { boss: 7, family: 2, ex: 3, coworker: 17 } },
  { text: "公司楼下新开的螺蛳粉绝了", hint: "日常生活向", group: "public", risks: { boss: 2, family: 1, ex: 1, coworker: 2 } },
  { text: "一边开会一边偷偷投简历", hint: "老板高危词", group: "self", risks: { boss: 24, family: 1, ex: 1, coworker: 12 } },
  { text: "今天这条就发给真朋友：我想躺平", hint: "别全公开", group: "friends", risks: { boss: 12, family: 8, ex: 5, coworker: 9 } },
  { text: "恋爱脑戒断第 5 天，状态稳定", hint: "前任不建议看", group: "friends", risks: { boss: 1, family: 5, ex: 18, coworker: 1 } },
  { text: "我妈又把我丑照发家族群了", hint: "家人向吐槽", group: "friends", risks: { boss: 1, family: 18, ex: 5, coworker: 1 } },
  { text: "今天不接电话，谁都别找我", hint: "情绪波动内容", group: "self", risks: { boss: 8, family: 12, ex: 10, coworker: 8 } },
  { text: "新头像上线，路过的夸一句", hint: "轻松公开", group: "public", risks: { boss: 1, family: 1, ex: 2, coworker: 1 } },
  { text: "我宣布：这周再加班我就辞职环游", hint: "老板和同事都敏感", group: "friends", risks: { boss: 14, family: 2, ex: 1, coworker: 13 } }
];

const els = {
  timeText: document.getElementById("timeText"),
  scoreText: document.getElementById("scoreText"),
  comboText: document.getElementById("comboText"),
  bestText: document.getElementById("bestText"),
  cardText: document.getElementById("cardText"),
  cardHint: document.getElementById("cardHint"),
  postCard: document.getElementById("postCard"),
  eventBanner: document.getElementById("eventBanner"),
  feedback: document.getElementById("feedback"),
  startPanel: document.getElementById("startPanel"),
  resultPanel: document.getElementById("resultPanel"),
  startBtn: document.getElementById("startBtn"),
  restartBtn: document.getElementById("restartBtn"),
  copyBtn: document.getElementById("copyBtn"),
  shareText: document.getElementById("shareText"),
  resultTitle: document.getElementById("resultTitle"),
  resultDesc: document.getElementById("resultDesc"),
  resultScore: document.getElementById("resultScore"),
  resultCombo: document.getElementById("resultCombo"),
  resultTime: document.getElementById("resultTime"),
  resultBest: document.getElementById("resultBest"),
  riskBars: {
    boss: document.getElementById("risk-boss"),
    family: document.getElementById("risk-family"),
    ex: document.getElementById("risk-ex"),
    coworker: document.getElementById("risk-coworker")
  },
  riskTexts: {
    boss: document.getElementById("risk-boss-text"),
    family: document.getElementById("risk-family-text"),
    ex: document.getElementById("risk-ex-text"),
    coworker: document.getElementById("risk-coworker-text")
  },
  actionButtons: Array.from(document.querySelectorAll(".action"))
};

const state = {
  running: false,
  timerId: 0,
  startAt: 0,
  timeLeft: GAME_SECONDS,
  score: 0,
  combo: 0,
  maxCombo: 0,
  best: loadBest(),
  currentCard: null,
  deck: [],
  deckIndex: 0,
  risks: {
    boss: 0,
    family: 0,
    ex: 0,
    coworker: 0
  },
  event: {
    type: null,
    until: 0,
    actionsLeft: 0
  },
  nextEventAt: 0,
  survivedSeconds: 0
};

init();

function init() {
  els.bestText.textContent = String(state.best);
  els.startBtn.addEventListener("click", startGame);
  els.restartBtn.addEventListener("click", startGame);
  els.copyBtn.addEventListener("click", copyShareText);
  els.actionButtons.forEach((btn) => {
    btn.addEventListener("click", () => handleChoice(btn.dataset.group));
  });
  render();
}

function startGame() {
  state.running = true;
  state.startAt = Date.now();
  state.timeLeft = GAME_SECONDS;
  state.score = 0;
  state.combo = 0;
  state.maxCombo = 0;
  state.survivedSeconds = 0;
  state.risks = { boss: 0, family: 0, ex: 0, coworker: 0 };
  state.event = { type: null, until: 0, actionsLeft: 0 };
  state.nextEventAt = randomBetween(5, 8);
  prepareDeck();
  nextCard();
  hidePanels();
  clearInterval(state.timerId);
  state.timerId = window.setInterval(tick, 100);
  showEvent("开局！30 秒内把内容分到安全分组", 1300);
  render();
}

function prepareDeck() {
  state.deck = shuffle(CARDS.slice());
  state.deckIndex = 0;
}

function nextCard() {
  if (state.deckIndex >= state.deck.length) {
    state.deck = shuffle(state.deck.slice());
    state.deckIndex = 0;
  }
  state.currentCard = state.deck[state.deckIndex];
  state.deckIndex += 1;
  els.cardText.textContent = state.currentCard.text;
  els.cardHint.textContent = state.currentCard.hint;
  flashCard();
}

function tick() {
  if (!state.running) {
    return;
  }

  const elapsed = (Date.now() - state.startAt) / 1000;
  state.timeLeft = Math.max(0, GAME_SECONDS - elapsed);
  state.survivedSeconds = Math.min(GAME_SECONDS, elapsed);

  if (state.event.type === "emo" && Date.now() >= state.event.until) {
    clearEvent();
    showEvent("深夜 emo 结束，恢复正常判断", 900);
  }

  if (!state.event.type && elapsed >= state.nextEventAt) {
    triggerRandomEvent();
    state.nextEventAt = elapsed + randomBetween(5, 8.8);
  }

  render();

  const exploded = getExplodedRisk();
  if (exploded) {
    endGame("exploded", exploded);
    return;
  }

  if (state.timeLeft <= 0) {
    endGame("timeup");
  }
}

function handleChoice(rawChoice) {
  if (!state.running || !state.currentCard) {
    return;
  }

  let choice = rawChoice;
  let twistMessage = "";

  if (state.event.type === "slip" && rawChoice !== "public") {
    choice = "public";
    state.event.actionsLeft -= 1;
    twistMessage = "手滑公开，按钮失灵了";
    if (state.event.actionsLeft <= 0) {
      clearEvent();
    }
  }

  const card = state.currentCard;
  const correct = choice === card.group;
  const emoFactor = state.event.type === "emo" ? 1.28 : 1;

  if (correct) {
    state.combo += 1;
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    const mult = 1 + Math.min(1.2, Math.floor((state.combo - 1) / 3) * 0.2);
    const gained = Math.round(100 * mult * (state.event.type === "emo" ? 1.2 : 1));
    state.score += gained;
    softenRisks(card);
    showFeedback(`${twistMessage ? `${twistMessage} · ` : ""}分组正确 +${gained}`);
  } else {
    state.combo = 0;
    state.score += 15;
    increaseRiskByMistake(card, choice, emoFactor);
    showFeedback(`${twistMessage ? `${twistMessage} · ` : ""}分错了 +15，风险上升`);
  }

  if (state.event.type === "slip" && rawChoice === "public") {
    state.event.actionsLeft -= 1;
    if (state.event.actionsLeft <= 0) {
      clearEvent();
    }
  }

  render();

  const exploded = getExplodedRisk();
  if (exploded) {
    endGame("exploded", exploded);
    return;
  }

  nextCard();
}

function softenRisks(card) {
  RISK_KEYS.forEach((key) => {
    const reduce = Math.max(1, Math.round(card.risks[key] * 0.1));
    state.risks[key] = clamp(state.risks[key] - reduce, 0, 100);
  });
}

function increaseRiskByMistake(card, choice, factor) {
  const opennessDiff = OPENNESS[choice] - OPENNESS[card.group];

  RISK_KEYS.forEach((key) => {
    let delta;

    if (opennessDiff > 0) {
      const overShareBoost = opennessDiff === 2 ? 1.45 : 0.95;
      delta = card.risks[key] * EXPOSURE[choice][key] * overShareBoost + 4;
    } else if (opennessDiff < 0) {
      delta = card.risks[key] * 0.28 + 2;
    } else {
      delta = card.risks[key] * 0.62 + 3;
    }

    state.risks[key] = clamp(state.risks[key] + Math.round(delta * factor), 0, 100);
  });
}

function triggerRandomEvent() {
  const types = ["slip", "screenshot", "emo"];
  const pick = types[Math.floor(Math.random() * types.length)];

  if (pick === "slip") {
    state.event.type = "slip";
    state.event.actionsLeft = 2;
    showEvent("随机事件：手滑公开（接下来 2 次操作可能被公开）", 2400);
    return;
  }

  if (pick === "screenshot") {
    applyScreenshotEvent();
    showEvent("随机事件：好友截图（风险突增）", 1800);
    return;
  }

  state.event.type = "emo";
  state.event.until = Date.now() + 6000;
  showEvent("随机事件：深夜 emo（风险倍率上升）", 2400);
}

function applyScreenshotEvent() {
  const shuffledKeys = shuffle(RISK_KEYS.slice());
  const first = shuffledKeys[0];
  const second = shuffledKeys[1];
  state.risks[first] = clamp(state.risks[first] + 14, 0, 100);
  state.risks[second] = clamp(state.risks[second] + 10, 0, 100);
  showFeedback(`被截图转发：${RISK_LABELS[first]} / ${RISK_LABELS[second]} 风险暴涨`);
}

function clearEvent() {
  state.event.type = null;
  state.event.until = 0;
  state.event.actionsLeft = 0;
}

function endGame(reason, explodedKey) {
  state.running = false;
  clearInterval(state.timerId);
  clearEvent();

  state.survivedSeconds = Math.min(GAME_SECONDS, GAME_SECONDS - state.timeLeft);

  if (state.score > state.best) {
    state.best = state.score;
    saveBest(state.best);
  }

  const highestRiskKey = getHighestRiskKey();
  const rating = getRating(reason, explodedKey);
  const summary = getSummaryText(reason, explodedKey, highestRiskKey, rating);

  els.resultTitle.textContent = rating;
  els.resultDesc.textContent = summary;
  els.resultScore.textContent = String(state.score);
  els.resultCombo.textContent = String(state.maxCombo);
  els.resultTime.textContent = `${state.survivedSeconds.toFixed(1)}s`;
  els.resultBest.textContent = String(state.best);
  els.bestText.textContent = String(state.best);

  const share = `我在《分组发圈求生》拿到 ${state.score} 分，最高连击 ${state.maxCombo}，${summary} 最怕被${RISK_LABELS[highestRiskKey]}看到。你也来试试？`;
  els.shareText.value = share;

  render();
  els.resultPanel.classList.add("active");
}

function getRating(reason, explodedKey) {
  if (reason === "exploded") {
    if (explodedKey === "boss") return "职场社死王";
    if (explodedKey === "family") return "家族群爆雷体";
    if (explodedKey === "ex") return "旧情复燃引爆器";
    return "办公室八卦中心";
  }
  if (state.score >= 4400) return "分组结界大师";
  if (state.score >= 3300) return "朋友圈生存专家";
  if (state.score >= 2200) return "谨慎发圈打工人";
  return "手忙脚乱萌新";
}

function getSummaryText(reason, explodedKey, highestRiskKey, rating) {
  if (reason === "exploded") {
    return `${RISK_LABELS[explodedKey]}风险爆表，${rating}`;
  }
  return `30 秒成功存活，${rating}，${RISK_LABELS[highestRiskKey]}风险最高`;
}

function getExplodedRisk() {
  return RISK_KEYS.find((key) => state.risks[key] >= 100) || "";
}

function getHighestRiskKey() {
  return RISK_KEYS.reduce((maxKey, key) => {
    if (state.risks[key] > state.risks[maxKey]) {
      return key;
    }
    return maxKey;
  }, RISK_KEYS[0]);
}

function render() {
  els.timeText.textContent = state.timeLeft.toFixed(1);
  els.scoreText.textContent = String(state.score);
  els.comboText.textContent = String(state.combo);
  els.bestText.textContent = String(state.best);

  RISK_KEYS.forEach((key) => {
    const value = Math.round(state.risks[key]);
    els.riskBars[key].style.width = `${value}%`;
    els.riskTexts[key].textContent = String(value);
  });
}

function hidePanels() {
  els.startPanel.classList.remove("active");
  els.resultPanel.classList.remove("active");
}

function flashCard() {
  els.postCard.classList.remove("flash");
  void els.postCard.offsetWidth;
  els.postCard.classList.add("flash");
  window.setTimeout(() => els.postCard.classList.remove("flash"), 160);
}

function showEvent(text, ms) {
  els.eventBanner.textContent = text;
  els.eventBanner.classList.add("show");
  window.setTimeout(() => {
    els.eventBanner.classList.remove("show");
  }, ms);
}

let feedbackTimer = 0;
function showFeedback(text) {
  clearTimeout(feedbackTimer);
  els.feedback.textContent = text;
  els.feedback.classList.add("show");
  feedbackTimer = window.setTimeout(() => {
    els.feedback.classList.remove("show");
  }, 1000);
}

async function copyShareText() {
  const text = els.shareText.value.trim();
  if (!text) {
    showFeedback("暂无可复制战绩");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showFeedback("战绩文案已复制");
  } catch (err) {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
    showFeedback("战绩文案已复制");
  }
}

function loadBest() {
  try {
    const value = Number(localStorage.getItem(STORAGE_KEY) || 0);
    return Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  } catch (err) {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem(STORAGE_KEY, String(value));
  } catch (err) {
    // Ignore storage write failures in restricted environments.
  }
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function clamp(num, min, max) {
  return Math.min(max, Math.max(min, num));
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}
