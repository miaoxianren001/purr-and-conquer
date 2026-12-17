// 《流浪猫咖统治计划》官方网站交互逻辑

// 1. Hero 互动摸猫试玩卡片
const PET_CATS = [
  {
    name: "大橘",
    img: "images/cat_orange.webp",
    lines: ["呼噜呼噜~ 再挠两下下巴！", "暴击！掉出小鱼干啦！", "手感不错，快去 TapTap 开店！", "喵呜~ 纸箱马上升级别墅！"]
  },
  {
    name: "草莓牛奶猫",
    img: "images/cat_strawberry_milk.webp",
    lines: ["草莓奶昔香气 +100%！", "软糯麻薯手感，停不下来~", "店长今天也要甜度满分！", "去 TapTap 解锁全部 19 只怪猫！"]
  },
  {
    name: "量子薛定谔",
    img: "images/cat_quantum.webp",
    lines: ["喵？我现在既在被撸又在暴击！", "呼噜产能观测坍缩 ×3.0！", "银河毛线圣殿向你发来信号~", "去 TapTap 开启宇宙猫帝国！"]
  }
];

let petCount = 0;
let currentPetIdx = 0;

const petArena = document.getElementById("petArena");
const petCatImg = document.getElementById("petCatImg");
const petBubble = document.getElementById("petBubble");
const petCounter = document.getElementById("petCounter");

function spawnFloatingPurr(x, y, text) {
  const el = document.createElement("span");
  el.className = "float-purr";
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  petArena.appendChild(el);
  setTimeout(() => el.remove(), 860);
}

if (petArena) {
  petArena.addEventListener("click", (e) => {
    petCount += 1;
    const isCrit = petCount % 5 === 0;
    const gain = isCrit ? 5 : 1;
    const rect = petArena.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

    petCatImg.classList.remove("squish");
    void petCatImg.offsetWidth;
    petCatImg.classList.add("squish");
    setTimeout(() => petCatImg.classList.remove("squish"), 130);

    const cat = PET_CATS[currentPetIdx];
    petBubble.textContent = cat.lines[petCount % cat.lines.length];
    petCounter.textContent = `呼噜能量：${petCount * 12 + (isCrit ? 38 : 0)}`;
    spawnFloatingPurr(x, y, isCrit ? `✨ 暴击 +${gain} 金鱼干` : `+${gain} 呼噜 ♥`);
  });

  document.querySelectorAll(".pet-mini-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPetIdx = Number(btn.dataset.petIdx);
      document.querySelectorAll(".pet-mini-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = PET_CATS[currentPetIdx];
      petCatImg.src = cat.img;
      petCatImg.alt = cat.name;
      petBubble.textContent = `${cat.name}准备就绪，点我摸摸~`;
    });
  });
}

// 2. 六大阶段 + 三大治愈场景切换
const STAGES = [
  {
    tag: "阶段 1 · 初始起点",
    title: "雨夜纸箱",
    img: "images/stage1.webp",
    desc: "一切从巷口一只被雨淋湿的纸箱大橘开始。按住屏幕滑撸积累连击音阶，搭起旧格子毛毯、小鱼干摊与双层纸箱别墅，迈出猫帝国的第一步！",
    highlights: ["🖐️ 按住滑撸触发连击音阶与金鱼干暴击", "📦 购买双层纸箱别墅，画布纸箱即时华丽升级", "🌧️ 日系暖灯雨夜氛围与治愈手绘背景"]
  },
  {
    tag: "阶段 2 · 人气开业",
    title: "焦糖猫咖",
    img: "images/stage2.webp",
    desc: "告别雨夜，盘下街角最温暖的日系焦糖猫咖！解锁三花奶糖、波斯招财、草莓牛奶猫，装上自动逗猫机械爪，彻底解放双手爽快涨数值。",
    highlights: ["🤖 可视化机械羽毛逗猫爪，边挂机边狂产呼噜", "🎀 解锁猫猫换装饰品与猫咖主题家具装修", "🐟 突发小游戏「狂接金鱼干」与「扑蝴蝶大作战」"]
  },
  {
    tag: "阶段 3 · 流量引爆",
    title: "网红直播间",
    img: "images/stage3.webp",
    desc: "萌猫天团火遍全网！搭建环形补光灯、MCN 剪辑台与 24 小时打赏榜，用连麦与黄金鱼干雨引爆全屏弹幕与倍率风暴。",
    highlights: ["📸 布偶主播与柴犬卧底携高倍率羁绊登场", "⚡ 黄金鱼干雨 ×3 狂热时刻，全屏暴击数字爽感拉满", "👾 迎战突然来袭的猫咖趣味 Boss 赢取丰厚奖励"]
  },
  {
    tag: "阶段 4 · 商业帝国",
    title: "摩天猫企总部",
    img: "images/stage4.webp",
    desc: "猫咖成功上市敲钟！入驻城市中心摩天大楼，解锁「喵股交易所」，让黑猫操盘手带你低买高卖、查看实时均价与浮动盈亏，感受资本猫的快乐。",
    highlights: ["📈 实时波动的喵股交易所，支持均价与浮盈显示", "👑 黄金总裁猫领衔，全设施里程碑翻倍起飞", "🏆 解锁多套家具套装共鸣，叠加全局倍率"]
  },
  {
    tag: "阶段 5 · 星际启航",
    title: "环月毛线站",
    img: "images/stage5.webp",
    desc: "地球已经装不下猫猫的野心！把毛线发射到月球轨道，派出宇航美短与量子薛定谔，用超长毛线缠绕月球，开启星际级指数爆发。",
    highlights: ["🚀 轨道缠月进度系统，见证毛线包裹整颗月球", "🌌 量子薛定谔触发跨维度呼噜共振倍率", "☄️ 捕捉天降流星毛线球，瞬获巨额资源爆发"]
  },
  {
    tag: "阶段 6 · 终极传奇",
    title: "银河毛线圣殿",
    img: "images/stage6.webp",
    desc: "星海尽头，众猫朝圣！进入猫神殿完成轮回飞升，收获黄金猫薄荷、点亮 16 项神殿天赋、抽齐 12 件星际遗物，收集全部多结局与 13 张成就纪念 CG！",
    highlights: ["🏛️ 猫神殿飞升局外养成，越玩越爽永不卡关", "🎰 遗物扭蛋支持五连爽抽，满星转化额外薄荷", "🖼️ 3 张全屏结局 CG + 13 张成就纪念 CG 珍藏赏析"]
  },
  {
    tag: "治愈场景皮肤 · 可自由切换",
    title: "樱花甜品猫咖",
    img: "images/scene-sakura.webp",
    desc: "漫天樱花花瓣飘落，奶油草莓甜品柜散发阵阵香甜。装配后主画面即时焕新，附带专属花瓣飘落粒子与全店呼噜加成！",
    highlights: ["🌸 专属粉色樱花花瓣飘落动态氛围粒子", "🍰 搭配樱花麻薯猫与草莓牛奶猫激活「甜品时光」羁绊", "✨ 可在「装修 → 场景」中随时装上或恢复默认"]
  },
  {
    tag: "治愈场景皮肤 · 可自由切换",
    title: "星空温泉猫屋",
    img: "images/scene-onsen.webp",
    desc: "繁星映照热气氤氲的桧木温泉池，清香柚子漂浮水面。让忙碌了一天的猫猫们泡进星光温泉，温柔疗愈每一秒挂机时光。",
    highlights: ["♨️ 专属暖雾水汽与星光萤火动态氛围", "🍊 与温泉柚子猫组成「星夜樱泉」治愈羁绊", "✨ 永久收藏，飞升轮回后依然保留"]
  },
  {
    tag: "治愈场景皮肤 · 可自由切换",
    title: "梦幻云端猫城",
    img: "images/scene-cloud.webp",
    desc: "漂浮在粉紫霞光之上的云朵城堡与彩虹毛线桥！宛如童话绘本般的梦境猫国，为你的统治计划披上最浪漫的色彩。",
    highlights: ["☁️ 专属星云流光与羽毛光尘动态粒子", "🌈 与云端梦境猫触发「云端幻梦」超高收益倍率", "✨ 搭配任意阶段都能自由切换展示"]
  }
];

const stageImg = document.getElementById("stageImg");
const stageTag = document.getElementById("stageTag");
const stageTitle = document.getElementById("stageTitle");
const stageDesc = document.getElementById("stageDesc");
const stageHighlights = document.getElementById("stageHighlights");

function renderStage(idx) {
  const s = STAGES[idx];
  if (!s) return;
  stageImg.style.opacity = "0.25";
  setTimeout(() => {
    stageImg.src = s.img;
    stageImg.alt = s.title;
    stageImg.style.opacity = "1";
  }, 110);
  stageTag.textContent = s.tag;
  stageTitle.textContent = s.title;
  stageDesc.textContent = s.desc;
  stageHighlights.innerHTML = s.highlights.map((h) => `<li>${h}</li>`).join("");
}

document.querySelectorAll(".stage-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".stage-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderStage(Number(btn.dataset.stage));
  });
});

// 3. 怪猫图鉴分类筛选
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".cat-card").forEach((card) => {
      const catGroup = card.dataset.group;
      card.classList.toggle("hidden", filter !== "all" && catGroup !== filter);
    });
  });
});

// 4. 实机截图 & 成就 CG 灯箱放大预览
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll("[data-zoom]").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImg.src = item.dataset.zoom;
    lightboxCaption.textContent = item.dataset.caption || "";
    lightbox.classList.add("open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
}

if (lightbox) {
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}
