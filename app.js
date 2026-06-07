
(() => {
  "use strict";

  const ASSET = "assets/";
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  if (tg) {
    tg.ready();
    tg.expand();
    tg.setHeaderColor("#070B14");
    tg.setBackgroundColor("#050816");
  }

  function syncViewportHeight() {
    const height = tg && tg.viewportStableHeight ? tg.viewportStableHeight : window.innerHeight;
    if (height) document.documentElement.style.setProperty("--tg-viewport-height", `${height}px`);
  }
  syncViewportHeight();
  window.addEventListener("resize", syncViewportHeight, { passive: true });
  if (tg && tg.onEvent) tg.onEvent("viewportChanged", syncViewportHeight);

  const RARITIES = {
    STARTING: { title: "Starting", ru: "Стартовые", color: "#94A3B8", deepColor: "#475569" },
    RARE: { title: "Rare", ru: "Редкие", color: "#60A5FA", deepColor: "#2563EB" },
    SUPER_RARE: { title: "Super Rare", ru: "Сверхредкие", color: "#A78BFA", deepColor: "#7C3AED" },
    EPIC: { title: "Epic", ru: "Эпические", color: "#C084FC", deepColor: "#9333EA" },
    MYTHIC: { title: "Mythic", ru: "Мифические", color: "#F87171", deepColor: "#DC2626" },
    LEGENDARY: { title: "Legendary", ru: "Легендарные", color: "#FBBF24", deepColor: "#D97706" },
    ULTRA_LEGENDARY: { title: "Ultra Legendary", ru: "Ультра легендарные", color: "#34D399", deepColor: "#059669" }
  };

  const BUILTIN_BRAWLERS = [{"name": "Shelly", "rarity": "STARTING", "role": "Damage Dealer", "tags": "starter, shotgun, close range", "custom": false}, {"name": "Colt", "rarity": "RARE", "role": "Damage Dealer", "tags": "long range, burst", "custom": false}, {"name": "Bull", "rarity": "RARE", "role": "Tank", "tags": "shotgun, close range", "custom": false}, {"name": "Brock", "rarity": "RARE", "role": "Marksman", "tags": "rockets, long range", "custom": false}, {"name": "Barley", "rarity": "RARE", "role": "Artillery", "tags": "thrower, control", "custom": false}, {"name": "Nita", "rarity": "RARE", "role": "Damage Dealer", "tags": "bear, mid range", "custom": false}, {"name": "El Primo", "rarity": "RARE", "role": "Tank", "tags": "melee, jump", "custom": false}, {"name": "Poco", "rarity": "RARE", "role": "Support", "tags": "heal, area", "custom": false}, {"name": "Rosa", "rarity": "RARE", "role": "Tank", "tags": "shield, bush", "custom": false}, {"name": "Rico", "rarity": "SUPER_RARE", "role": "Damage Dealer", "tags": "bounce, long range", "custom": false}, {"name": "Jessie", "rarity": "SUPER_RARE", "role": "Controller", "tags": "turret, chain", "custom": false}, {"name": "Dynamike", "rarity": "SUPER_RARE", "role": "Artillery", "tags": "thrower, explosives", "custom": false}, {"name": "Darryl", "rarity": "SUPER_RARE", "role": "Tank", "tags": "roll, shotgun", "custom": false}, {"name": "Penny", "rarity": "SUPER_RARE", "role": "Controller", "tags": "cannon, splash", "custom": false}, {"name": "Tick", "rarity": "SUPER_RARE", "role": "Artillery", "tags": "mines, control", "custom": false}, {"name": "Carl", "rarity": "SUPER_RARE", "role": "Damage Dealer", "tags": "pickaxe, boomerang", "custom": false}, {"name": "8-Bit", "rarity": "SUPER_RARE", "role": "Damage Dealer", "tags": "slow, damage booster", "custom": false}, {"name": "Jacky", "rarity": "SUPER_RARE", "role": "Tank", "tags": "area, close range", "custom": false}, {"name": "Gus", "rarity": "SUPER_RARE", "role": "Support", "tags": "shield, ghosts", "custom": false}, {"name": "Bo", "rarity": "EPIC", "role": "Controller", "tags": "mines, vision", "custom": false}, {"name": "Piper", "rarity": "EPIC", "role": "Marksman", "tags": "sniper, long range", "custom": false}, {"name": "Pam", "rarity": "EPIC", "role": "Support", "tags": "heal station, sustain", "custom": false}, {"name": "Frank", "rarity": "EPIC", "role": "Tank", "tags": "stun, heavy", "custom": false}, {"name": "Bibi", "rarity": "EPIC", "role": "Tank", "tags": "bat, knockback", "custom": false}, {"name": "Bea", "rarity": "EPIC", "role": "Marksman", "tags": "charged shot, slow", "custom": false}, {"name": "Emz", "rarity": "EPIC", "role": "Controller", "tags": "spray, area", "custom": false}, {"name": "Gale", "rarity": "EPIC", "role": "Controller", "tags": "push, slow", "custom": false}, {"name": "Nani", "rarity": "EPIC", "role": "Marksman", "tags": "precision, remote", "custom": false}, {"name": "Colette", "rarity": "EPIC", "role": "Damage Dealer", "tags": "percentage damage", "custom": false}, {"name": "Edgar", "rarity": "EPIC", "role": "Assassin", "tags": "jump, lifesteal", "custom": false}, {"name": "Stu", "rarity": "EPIC", "role": "Assassin", "tags": "dash, mobility", "custom": false}, {"name": "Belle", "rarity": "EPIC", "role": "Marksman", "tags": "mark, long range", "custom": false}, {"name": "Grom", "rarity": "EPIC", "role": "Artillery", "tags": "thrower, split", "custom": false}, {"name": "Griff", "rarity": "EPIC", "role": "Damage Dealer", "tags": "coins, burst", "custom": false}, {"name": "Ash", "rarity": "EPIC", "role": "Tank", "tags": "rage, pressure", "custom": false}, {"name": "Lola", "rarity": "EPIC", "role": "Damage Dealer", "tags": "ego, clone", "custom": false}, {"name": "Bonnie", "rarity": "EPIC", "role": "Marksman", "tags": "cannon, dive", "custom": false}, {"name": "Sam", "rarity": "EPIC", "role": "Assassin", "tags": "knuckle busters", "custom": false}, {"name": "Mandy", "rarity": "EPIC", "role": "Marksman", "tags": "focus, sniper", "custom": false}, {"name": "Maisie", "rarity": "EPIC", "role": "Damage Dealer", "tags": "shockwave, mid range", "custom": false}, {"name": "Hank", "rarity": "EPIC", "role": "Tank", "tags": "bubble, charge", "custom": false}, {"name": "Pearl", "rarity": "EPIC", "role": "Damage Dealer", "tags": "heat, cookies", "custom": false}, {"name": "Larry & Lawrie", "rarity": "EPIC", "role": "Artillery", "tags": "duo, thrower", "custom": false}, {"name": "Angelo", "rarity": "EPIC", "role": "Marksman", "tags": "charge, water", "custom": false}, {"name": "Berry", "rarity": "EPIC", "role": "Support", "tags": "ice cream, heal", "custom": false}, {"name": "Shade", "rarity": "EPIC", "role": "Assassin", "tags": "ghost, walls", "custom": false}, {"name": "Meeple", "rarity": "EPIC", "role": "Controller", "tags": "board game, control", "custom": false}, {"name": "Trunk", "rarity": "EPIC", "role": "Tank", "tags": "tree, area", "custom": false}, {"name": "Bolt", "rarity": "EPIC", "role": "Tank", "tags": "speed, race, new", "custom": false}, {"name": "Mortis", "rarity": "MYTHIC", "role": "Assassin", "tags": "dash, melee", "custom": false}, {"name": "Tara", "rarity": "MYTHIC", "role": "Controller", "tags": "gravity, cards", "custom": false}, {"name": "Gene", "rarity": "MYTHIC", "role": "Support", "tags": "pull, heal", "custom": false}, {"name": "Mr. P", "rarity": "MYTHIC", "role": "Controller", "tags": "porters, range", "custom": false}, {"name": "Max", "rarity": "MYTHIC", "role": "Support", "tags": "speed, mobility", "custom": false}, {"name": "Sprout", "rarity": "MYTHIC", "role": "Artillery", "tags": "walls, thrower", "custom": false}, {"name": "Lou", "rarity": "MYTHIC", "role": "Controller", "tags": "freeze, zone", "custom": false}, {"name": "Byron", "rarity": "MYTHIC", "role": "Support", "tags": "heal, poison", "custom": false}, {"name": "Ruffs", "rarity": "MYTHIC", "role": "Support", "tags": "buff, bounce", "custom": false}, {"name": "Squeak", "rarity": "MYTHIC", "role": "Controller", "tags": "sticky, area", "custom": false}, {"name": "Buzz", "rarity": "MYTHIC", "role": "Assassin", "tags": "stun, hook", "custom": false}, {"name": "Fang", "rarity": "MYTHIC", "role": "Assassin", "tags": "kick, chain", "custom": false}, {"name": "Eve", "rarity": "MYTHIC", "role": "Damage Dealer", "tags": "hatchlings, water", "custom": false}, {"name": "Janet", "rarity": "MYTHIC", "role": "Marksman", "tags": "fly, cone", "custom": false}, {"name": "Otis", "rarity": "MYTHIC", "role": "Controller", "tags": "silence, paint", "custom": false}, {"name": "Buster", "rarity": "MYTHIC", "role": "Tank", "tags": "shield, cinema", "custom": false}, {"name": "Gray", "rarity": "MYTHIC", "role": "Support", "tags": "portal, precision", "custom": false}, {"name": "R-T", "rarity": "MYTHIC", "role": "Damage Dealer", "tags": "marks, split", "custom": false}, {"name": "Willow", "rarity": "MYTHIC", "role": "Controller", "tags": "mind control, thrower", "custom": false}, {"name": "Doug", "rarity": "MYTHIC", "role": "Support", "tags": "revive, hot dog", "custom": false}, {"name": "Chuck", "rarity": "MYTHIC", "role": "Controller", "tags": "train, posts", "custom": false}, {"name": "Charlie", "rarity": "MYTHIC", "role": "Controller", "tags": "cocoon, yo-yo", "custom": false}, {"name": "Mico", "rarity": "MYTHIC", "role": "Assassin", "tags": "jump, mobility", "custom": false}, {"name": "Melodie", "rarity": "MYTHIC", "role": "Assassin", "tags": "notes, dash", "custom": false}, {"name": "Lily", "rarity": "MYTHIC", "role": "Assassin", "tags": "vanish, close range", "custom": false}, {"name": "Clancy", "rarity": "MYTHIC", "role": "Damage Dealer", "tags": "stages, lobster", "custom": false}, {"name": "Moe", "rarity": "MYTHIC", "role": "Damage Dealer", "tags": "drill, burst", "custom": false}, {"name": "Juju", "rarity": "MYTHIC", "role": "Controller", "tags": "elements, dolls", "custom": false}, {"name": "Ollie", "rarity": "MYTHIC", "role": "Tank", "tags": "taunt, pressure", "custom": false}, {"name": "Lumi", "rarity": "MYTHIC", "role": "Damage Dealer", "tags": "music, ice", "custom": false}, {"name": "Finx", "rarity": "MYTHIC", "role": "Controller", "tags": "time, debuff", "custom": false}, {"name": "Jae-Yong", "rarity": "MYTHIC", "role": "Support", "tags": "music, buff", "custom": false}, {"name": "Alli", "rarity": "MYTHIC", "role": "Assassin", "tags": "swamp, chase", "custom": false}, {"name": "Mina", "rarity": "MYTHIC", "role": "Damage Dealer", "tags": "tempo, burst", "custom": false}, {"name": "Ziggy", "rarity": "MYTHIC", "role": "Controller", "tags": "zone, pressure", "custom": false}, {"name": "Gigi", "rarity": "MYTHIC", "role": "Support", "tags": "assist, tempo", "custom": false}, {"name": "Glowy", "rarity": "MYTHIC", "role": "Controller", "tags": "light, area", "custom": false}, {"name": "Najia", "rarity": "MYTHIC", "role": "Assassin", "tags": "blade, mobility", "custom": false}, {"name": "Damian", "rarity": "MYTHIC", "role": "Tank", "tags": "mansion, pressure", "custom": false}, {"name": "Starr Nova", "rarity": "MYTHIC", "role": "Assassin", "tags": "cosmic, transformation", "custom": false}, {"name": "Spike", "rarity": "LEGENDARY", "role": "Damage Dealer", "tags": "spikes, area", "custom": false}, {"name": "Crow", "rarity": "LEGENDARY", "role": "Assassin", "tags": "poison, mobility", "custom": false}, {"name": "Leon", "rarity": "LEGENDARY", "role": "Assassin", "tags": "invisible, burst", "custom": false}, {"name": "Sandy", "rarity": "LEGENDARY", "role": "Support", "tags": "sandstorm, control", "custom": false}, {"name": "Surge", "rarity": "LEGENDARY", "role": "Damage Dealer", "tags": "upgrade, mobility", "custom": false}, {"name": "Amber", "rarity": "LEGENDARY", "role": "Controller", "tags": "fire, area", "custom": false}, {"name": "Meg", "rarity": "LEGENDARY", "role": "Tank", "tags": "mech, transformation", "custom": false}, {"name": "Chester", "rarity": "LEGENDARY", "role": "Damage Dealer", "tags": "random super", "custom": false}, {"name": "Cordelius", "rarity": "LEGENDARY", "role": "Assassin", "tags": "shadow realm", "custom": false}, {"name": "Kit", "rarity": "LEGENDARY", "role": "Support", "tags": "attach, heal", "custom": false}, {"name": "Draco", "rarity": "LEGENDARY", "role": "Tank", "tags": "dragon, sustain", "custom": false}, {"name": "Kenji", "rarity": "LEGENDARY", "role": "Assassin", "tags": "slash, dash", "custom": false}, {"name": "Pierce", "rarity": "LEGENDARY", "role": "Marksman", "tags": "pierce, precision", "custom": false}, {"name": "Kaze", "rarity": "ULTRA_LEGENDARY", "role": "Assassin", "tags": "ultra, mobility", "custom": false}, {"name": "Sirius", "rarity": "ULTRA_LEGENDARY", "role": "Controller", "tags": "ultra, cosmic", "custom": false}].map((b) => ({
    ...b,
    imageKey: defaultImageKey(b.name),
    custom: false
  }));

  const questionPrompts = [
    "Он больше играет от дистанции или вблизи?",
    "Его роль ближе к урону, контролю или поддержке?",
    "Он давит мобильностью или удержанием зоны?",
    "Его легко описать одним словом, не называя имя?",
    "Он опаснее в начале драки или после зарядки способности?",
    "Он больше раздражает врага или спасает команду?",
    "Его можно назвать персонажем для агрессивной игры?",
    "Он зависит от позиции сильнее, чем от реакции?",
    "Его сила понятна новичку или раскрывается только у потного игрока?"
  ];

  const collectionPresets = [
    { id: "epic_mythic", title: "Epic + Mythic", subtitle: "Быстрый режим.", source: "BUILTIN", rarities: ["EPIC", "MYTHIC"], startColor: "#7C3AED", endColor: "#DC2626" },
    { id: "mythic", title: "Только Mythic", subtitle: "Сложный пул.", source: "BUILTIN", rarities: ["MYTHIC"], startColor: "#EF4444", endColor: "#7F1D1D" },
    { id: "epic", title: "Только Epic", subtitle: "Лёгкий пул.", source: "BUILTIN", rarities: ["EPIC"], startColor: "#C084FC", endColor: "#581C87" },
    { id: "all_brawlers", title: "Весь встроенный набор", subtitle: "Полный набор.", source: "BUILTIN", rarities: null, startColor: "#22C55E", endColor: "#0F766E" },
    { id: "legendary", title: "Legendary + Ultra", subtitle: "Редкий пул.", source: "BUILTIN", rarities: ["LEGENDARY", "ULTRA_LEGENDARY"], startColor: "#F59E0B", endColor: "#047857" },
    { id: "custom", title: "Моя коллекция", subtitle: "Твои карточки.", source: "CUSTOM", rarities: null, startColor: "#38BDF8", endColor: "#4F46E5" },
    { id: "all", title: "Все карточки", subtitle: "Все карточки.", source: "ALL", rarities: null, startColor: "#14B8A6", endColor: "#334155" }
  ];

  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastEl = document.getElementById("toast");

  const state = {
    screen: "SPLASH",
    selectedCollectionId: localStorage.getItem("spy:selectedCollectionId") || "epic_mythic",
    players: loadPlayers(),
    customBrawlers: loadCustomBrawlers(),
    spiesCount: 1,
    discussionSeconds: 300,
    secondsLeft: 300,
    revealIndex: 0,
    cardVisible: false,
    selectedBrawler: null,
    accusedPlayer: null,
    guessedBrawler: null,
    resultTitle: "",
    resultDescription: "",
    roundHistory: [],
    questionPrompt: questionPrompts[0],
    timerRunning: false,
    timerId: null,
    pendingCustomImage: ""
  };

  ensurePlayers(4);
  setTimeout(() => {
    if (state.screen === "SPLASH") {
      state.screen = "HOME";
      render();
    }
  }, 2600);

  render();

  app.addEventListener("click", onClick);
  app.addEventListener("input", onInput);
  modalRoot.addEventListener("click", onModalClick);
  modalRoot.addEventListener("change", onModalChange);

  function onClick(event) {
    const el = event.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;
    const value = el.dataset.value;
    haptic("light");

    if (action === "screen") { goto(value); return; }
    if (action === "select-collection") { selectCollection(value); return; }
    if (action === "players-minus") { changePlayers(-1); return; }
    if (action === "players-plus") { changePlayers(1); return; }
    if (action === "spies-minus") { changeSpies(-1); return; }
    if (action === "spies-plus") { changeSpies(1); return; }
    if (action === "timer-minus") { changeTimer(-1); return; }
    if (action === "timer-plus") { changeTimer(1); return; }
    if (action === "start-round") { startRound(); return; }
    if (action === "open-role") { state.cardVisible = true; render(); return; }
    if (action === "next-reveal") { nextReveal(); return; }
    if (action === "timer-toggle") { toggleTimer(); return; }
    if (action === "timer-reset") { state.secondsLeft = state.discussionSeconds; render(); return; }
    if (action === "vote") { vote(Number(value)); return; }
    if (action === "reset-votes") { state.players.forEach((p) => p.votes = 0); render(); return; }
    if (action === "finish-voting") { finishVoting(); return; }
    if (action === "guess") { chooseGuess(Number(value)); return; }
    if (action === "clear-custom") { confirmClearCustom(); return; }
    if (action === "add-card") { showAddCardModal(); return; }
    if (action === "tap") { tapWiggle(el); return; }
  }

  function onInput(event) {
    const el = event.target;
    if (el.dataset.input === "player-name") {
      const index = Number(el.dataset.index);
      const value = el.value.trim();
      state.players[index].name = value || `Игрок ${index + 1}`;
      savePlayers();
    }
  }

  function onModalClick(event) {
    const el = event.target.closest("[data-modal-action]");
    if (!el) return;
    const action = el.dataset.modalAction;
    if (action === "close") { closeModal(); return; }
    if (action === "pick-image") { document.getElementById("custom-image-input")?.click(); return; }
    if (action === "save-card") { saveCustomCard(); return; }
  }

  function onModalChange(event) {
    if (event.target.id !== "custom-image-input") return;
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { toast("Выберите изображение."); return; }
    const reader = new FileReader();
    reader.onload = () => {
      state.pendingCustomImage = String(reader.result || "");
      const preview = document.getElementById("custom-preview");
      if (preview) preview.src = state.pendingCustomImage;
    };
    reader.readAsDataURL(file);
  }

  function render() {
    if (state.screen !== "DISCUSSION") stopTimer(false);
    modalRoot.innerHTML = "";
    const html = {
      SPLASH: renderSplash,
      HOME: renderHome,
      SETUP: renderSetup,
      REVEAL: renderReveal,
      DISCUSSION: renderDiscussion,
      VOTING: renderVoting,
      GUESS: renderGuess,
      RESULT: renderResult,
      LIBRARY: renderLibrary,
      RULES: renderRules
    }[state.screen]();
    app.innerHTML = html;
    updateTelegramBackButton();
  }

  function goto(screen) {
    if (state.screen === "DISCUSSION") stopTimer(true);
    state.screen = screen;
    render();
  }

  function updateTelegramBackButton() {
    if (!tg || !tg.BackButton) return;
    if (state.screen === "HOME" || state.screen === "SPLASH") tg.BackButton.hide();
    else {
      tg.BackButton.show();
      tg.BackButton.onClick(() => {
        if (["SETUP", "LIBRARY", "RULES"].includes(state.screen)) goto("HOME");
        else if (["REVEAL", "DISCUSSION", "VOTING", "GUESS", "RESULT"].includes(state.screen)) goto("SETUP");
      });
    }
  }

  function renderSplash() {
    return `
      <section class="splash">
        <div class="splash__center">
          <div class="splash__badge"><img src="${ASSET}splash_loader.gif" alt="Spy BS"></div>
          <h1 class="splash__title">Spy BS</h1>
          <div class="splash__author">il.hub</div>
          <div class="splash__line"></div>
        </div>
      </section>
    `;
  }

  function topBar(title, subtitle = "") {
    return `
      <div class="brand">SPY BS</div>
      <h1 class="title">${escapeHtml(title)}</h1>
      ${subtitle ? `<p class="subtitle">${escapeHtml(subtitle)}</p>` : ""}
    `;
  }

  function renderHome() {
    const pool = currentPool();
    return `<main class="screen">
      ${topBar("Spy BS", "Играй. Ври. Вычисляй.")}
      <section class="gradient-card hero" style="--from:#2B0B3F;--to:#111827;--stroke:#F59E0B">
        <div class="byline">by il.hub</div>
        ${heroDeckPreview(pool)}
        <div class="current-pool">${escapeHtml(selectedCollection().title)} • ${pool.length}</div>
      </section>
      ${button("Играть", "#22C55E", "screen", "SETUP")}
      ${button("Коллекции", "#334155", "screen", "LIBRARY")}
      ${button("Правила", "#334155", "screen", "RULES")}
      ${moodPanel()}
    </main>`;
  }

  function renderSetup() {
    const selected = selectedCollection();
    return `<main class="screen">
      ${topBar("Настройки", "Коллекция, игроки, таймер.")}
      <section class="gradient-card" style="--from:${selected.startColor};--to:${selected.endColor};--stroke:#64748B">
        <p><b>Коллекция</b></p>
        <h2 style="font-size:26px;margin:0 0 2px">${escapeHtml(selected.title)}</h2>
        <p>${escapeHtml(selected.subtitle)}</p>
        <p><b>Карточек: ${currentPool().length}</b></p>
      </section>
      <section class="card">
        <h2>Коллекция</h2>
        ${collectionPresets.map((p) => chip(`${p.title} • ${poolForPreset(p).length}`, state.selectedCollectionId === p.id, "select-collection", p.id)).join("")}
      </section>
      ${counterCard("Игроки", state.players.length, "players-minus", "players-plus")}
      ${counterCard("Шпионы", state.spiesCount, "spies-minus", "spies-plus")}
      ${counterCard("Таймер, минут", Math.floor(state.discussionSeconds / 60), "timer-minus", "timer-plus")}
      <section class="card">
        <h2>Имена игроков</h2>
        ${state.players.map((p, i) => `<input class="input" data-input="player-name" data-index="${i}" value="${escapeAttr(p.name)}" placeholder="Имя игрока">`).join("")}
      </section>
      ${button("Старт", "#22C55E", "start-round")}
      ${button("Назад", "#334155", "screen", "HOME")}
    </main>`;
  }

  function renderReveal() {
    const current = state.players[state.revealIndex];
    return `<main class="screen">
      ${topBar("Карточки", "Передайте телефон.")}
      <section class="card">
        <p>Игрок ${state.revealIndex + 1} из ${state.players.length}</p>
        <h2 style="font-size:28px;margin:0">${escapeHtml(current.name)}</h2>
      </section>
      ${state.cardVisible ? visibleRevealCard(current) : hiddenRevealCard(current)}
    </main>`;
  }

  function hiddenRevealCard(current) {
    return `<section class="gradient-card reveal-card" style="--from:#111827;--to:#1E1B4B;--stroke:#334155">
      <div class="kicker">СКРЫТО</div>
      <div class="hidden-preview"><div class="question-mark">?</div></div>
      <div class="role-title" style="font-size:21px">Открыть роль</div>
      <p class="role-desc">${escapeHtml(current.name)}</p>
      ${button("Открыть", "#22C55E", "open-role")}
    </section>`;
  }

  function visibleRevealCard(current) {
    if (current.isSpy) {
      return `<section class="gradient-card reveal-card" style="--from:#2F0B12;--to:#12060A;--stroke:#EF4444">
        <div class="kicker" style="color:#FCA5A5">ТЫ ШПИОН</div>
        ${spyAvatar()}
        <div class="role-title" style="color:#F87171">Ты шпион</div>
        <p class="role-desc">Вычисли персонажа и не выдай себя.</p>
        <div class="motion-shell" data-action="tap"><img class="motion-gif" src="${ASSET}role_red_card.gif" alt="red card" style="width:auto;height:100%;max-width:100%;object-fit:contain;object-position:center center;display:block;margin:0 auto;"></div>
        ${button(nextRevealText(), "#22C55E", "next-reveal")}
      </section>`;
    }
    const b = state.selectedBrawler;
    const r = rarity(b.rarity);
    return `<section class="gradient-card reveal-card" style="--from:#2C1747;--to:#17172D;--stroke:#F59E0B">
      <div class="kicker" style="color:#FCA5A5">ТВОЙ ПЕРСОНАЖ</div>
      ${characterPreview(b, 250, "contain", "0", "character-preview--reveal")}
      <div class="role-title">${escapeHtml(b.name)}</div>
      <div class="result-meta" style="color:${r.color}">${escapeHtml(r.title)} • ${escapeHtml(b.role)}</div>
      <div class="motion-shell" data-action="tap"><img class="motion-gif" src="${ASSET}role_yellow_card.gif" alt="yellow card" style="width:auto;height:100%;max-width:100%;object-fit:contain;object-position:center center;display:block;margin:0 auto;"></div>
      ${button(nextRevealText(), "#22C55E", "next-reveal")}
    </section>`;
  }

  function renderDiscussion() {
    return `<main class="screen">
      ${topBar("Раунд", "Вопросы по кругу.")}
      <section class="gradient-card timer" style="--from:#064E3B;--to:#111827;--stroke:#115E59">
        <div class="timer__label">${formatTime(state.secondsLeft)}</div>
        <div class="row">
          ${button(state.timerRunning ? "Пауза" : "Старт", "#22C55E", "timer-toggle", "", true)}
          ${button("Сброс", "#334155", "timer-reset", "", true)}
        </div>
      </section>
      <section class="card">
        <h2>Вопрос</h2>
        <div class="question-card">${escapeHtml(state.questionPrompt)}</div>
      </section>
      ${button("Голосование", "#F59E0B", "screen", "VOTING")}
    </main>`;
  }

  function renderVoting() {
    return `<main class="screen">
      ${topBar("Голосование", "Кто шпион?")}
      <section class="card vote-list">
        <h2>Подозреваемый</h2>
        ${state.players.map((p, i) => button(`${p.name} • ${p.votes || 0}`, p.votes > 0 ? "#EF4444" : "#334155", "vote", String(i))).join("")}
      </section>
      ${button("Сбросить голоса", "#334155", "reset-votes")}
      ${button("Подвести итог", "#22C55E", "finish-voting")}
      ${button("Назад к обсуждению", "#334155", "screen", "DISCUSSION")}
    </main>`;
  }

  function renderGuess() {
    const b = state.selectedBrawler;
    const r = rarity(b.rarity);
    return `<main class="screen">
      ${topBar("Финальная попытка", `${state.accusedPlayer.name} угадывает персонажа.`)}
      <section class="gradient-card" style="--from:${r.deepColor};--to:#111827;--stroke:#334155">
        <h2>Редкость: ${escapeHtml(r.title)}</h2>
      </section>
      ${currentPool().map((item, i) => characterButton(item, i)).join("")}
    </main>`;
  }

  function renderResult() {
    const b = state.selectedBrawler;
    const r = rarity(b.rarity);
    return `<main class="screen">
      ${topBar(state.resultTitle, state.resultDescription)}
      <section class="gradient-card" style="--from:${r.deepColor};--to:#111827;--stroke:#334155">
        <h2>Карточка раунда</h2>
        ${characterPreview(b, 250, "contain", "0", "character-preview--result")}
        <div class="result-name">${escapeHtml(b.name)}</div>
        <div class="result-meta" style="color:${r.color}">${escapeHtml(r.title)} • ${escapeHtml(b.role)}</div>
        <p><b style="color:#FCA5A5">Шпионы: ${escapeHtml(spyNames())}</b></p>
        ${state.accusedPlayer ? `<p>Голосованием выбран: ${escapeHtml(state.accusedPlayer.name)}</p>` : ""}
        ${state.guessedBrawler ? `<p>Версия шпиона: ${escapeHtml(state.guessedBrawler.name)}</p>` : ""}
      </section>
      <section class="card">
        <h2>Голоса</h2>
        ${state.players.map((p) => `<p>${escapeHtml(p.name)}: ${p.votes || 0}</p>`).join("")}
      </section>
      ${button("Сыграть ещё с этой коллекцией", "#22C55E", "start-round")}
      ${button("Сменить настройки", "#334155", "screen", "SETUP")}
      ${button("На главный экран", "#334155", "screen", "HOME")}
    </main>`;
  }

  function renderLibrary() {
    return `<main class="screen">
      ${topBar("Коллекции", "Выберите набор.")}
      <section class="card">
        <h2>Всего карточек: ${allBrawlers().length}</h2>
        ${button("Добавить карточку", "#22C55E", "add-card")}
        ${state.customBrawlers.length ? button("Очистить свои", "#EF4444", "clear-custom") : ""}
      </section>
      <section class="card">
        <h2>Играть</h2>
        ${collectionPresets.map((p) => chip(`${p.title} • ${poolForPreset(p).length}`, state.selectedCollectionId === p.id, "select-collection", p.id)).join("")}
      </section>
      ${Object.keys(RARITIES).map((rarityKey) => rarityGroup(rarityKey)).join("")}
      ${stickerDock()}
      ${button("Назад", "#334155", "screen", "HOME")}
    </main>`;
  }

  function renderRules() {
    return `<main class="screen">
      ${topBar("Правила", "Коротко.")}
      <section class="gradient-card hero" style="--from:#1E1B4B;--to:#0B1220;--stroke:#8B5CF6">
        <h2 style="font-size:27px">Найди шпиона</h2>
        <p>Не называй персонажа. Лови ложь.</p>
        ${decorGifRow(["decor_monkey_big.png", "decor_hand_one.png", "decor_heart_blue_big.png"], [132, 120, 110], [-10, 8, -5])}
      </section>
      ${ruleStep("01", "Смотри роль", "Каждый открывает карточку только для себя.", "#7C3AED")}
      ${ruleStep("02", "Задавай вопросы", "Обычные игроки знают персонажа, шпион — нет.", "#F59E0B")}
      ${ruleStep("03", "Голосуй", "Пойманный шпион делает финальную попытку угадать.", "#EF4444")}
      ${stickerDock()}
      ${button("Назад", "#334155", "screen", "HOME")}
    </main>`;
  }

  function startRound() {
    const pool = currentPool();
    if (!pool.length) { toast("В выбранной коллекции нет карточек"); return; }
    if (state.players.length < 3) { toast("Минимум 3 игрока."); return; }
    state.selectedBrawler = sample(pool);
    state.players.forEach((p) => { p.isSpy = false; p.votes = 0; });
    const indexes = shuffle([...state.players.keys()]);
    for (let i = 0; i < state.spiesCount; i++) state.players[indexes[i]].isSpy = true;
    state.revealIndex = 0;
    state.cardVisible = false;
    state.accusedPlayer = null;
    state.guessedBrawler = null;
    state.resultTitle = "";
    state.resultDescription = "";
    state.secondsLeft = state.discussionSeconds;
    state.questionPrompt = sample(questionPrompts);
    state.screen = "REVEAL";
    render();
  }

  function nextRevealText() {
    return state.revealIndex === state.players.length - 1 ? "Перейти к обсуждению" : "Скрыть и передать дальше";
  }

  function nextReveal() {
    if (state.revealIndex < state.players.length - 1) {
      state.revealIndex++;
      state.cardVisible = false;
      render();
      return;
    }
    state.screen = "DISCUSSION";
    render();
  }

  function vote(index) {
    const p = state.players[index];
    if (!p) return;
    p.votes = (p.votes || 0) + 1;
    render();
  }

  function finishVoting() {
    let best = -1;
    let accused = null;
    for (const p of state.players) {
      if ((p.votes || 0) > best) { best = p.votes || 0; accused = p; }
    }
    if (!accused || best <= 0) { toast("Сначала проголосуйте."); return; }
    state.accusedPlayer = accused;
    if (accused.isSpy) {
      state.screen = "GUESS";
      render();
    } else {
      state.resultTitle = "Шпионы победили";
      state.resultDescription = `Команда выгнала ${accused.name}, но это был обычный игрок. Персонаж был: ${state.selectedBrawler.name}.`;
      addHistory(false);
      state.screen = "RESULT";
      render();
    }
  }

  function chooseGuess(poolIndex) {
    const guess = currentPool()[poolIndex];
    if (!guess) return;
    state.guessedBrawler = guess;
    if (guess.name === state.selectedBrawler.name) {
      state.resultTitle = "Шпион победил";
      state.resultDescription = `${state.accusedPlayer.name} был раскрыт, но правильно угадал персонажа: ${state.selectedBrawler.name}.`;
      addHistory(false);
    } else {
      state.resultTitle = "Команда победила";
      state.resultDescription = `${state.accusedPlayer.name} был пойман и не угадал. Его версия: ${guess.name}. Настоящий персонаж: ${state.selectedBrawler.name}.`;
      addHistory(true);
    }
    state.screen = "RESULT";
    render();
  }

  function toggleTimer() {
    if (state.timerRunning) {
      stopTimer(true);
      render();
      return;
    }
    stopTimer(true);
    state.timerRunning = true;
    state.timerId = setInterval(() => {
      if (state.secondsLeft > 0) {
        state.secondsLeft--;
        const label = app.querySelector(".timer__label");
        if (label) label.textContent = formatTime(state.secondsLeft);
      } else {
        stopTimer(true);
        toast("Время вышло. Переходите к голосованию.");
        render();
      }
    }, 1000);
    render();
  }

  function stopTimer(keepState) {
    state.timerRunning = false;
    if (state.timerId) clearInterval(state.timerId);
    state.timerId = null;
    if (!keepState && state.screen !== "DISCUSSION") {
      // Таймер не сбрасываем намеренно: Android-версия тоже сохраняет оставшееся время в раунде.
    }
  }

  function changePlayers(delta) {
    const next = clamp(state.players.length + delta, 3, 12);
    ensurePlayers(next);
    savePlayers();
    render();
  }

  function changeSpies(delta) {
    const max = Math.max(1, Math.floor(state.players.length / 2));
    state.spiesCount = clamp(state.spiesCount + delta, 1, max);
    render();
  }

  function changeTimer(deltaMinutes) {
    const minutes = clamp(Math.floor(state.discussionSeconds / 60) + deltaMinutes, 1, 20);
    state.discussionSeconds = minutes * 60;
    state.secondsLeft = state.discussionSeconds;
    render();
  }

  function selectCollection(id) {
    state.selectedCollectionId = id;
    localStorage.setItem("spy:selectedCollectionId", id);
    render();
  }

  function ensurePlayers(count) {
    while (state.players.length < count) state.players.push({ name: `Игрок ${state.players.length + 1}`, isSpy: false, votes: 0 });
    while (state.players.length > count) state.players.pop();
    state.spiesCount = Math.min(state.spiesCount, Math.max(1, Math.floor(state.players.length / 2)));
  }

  function allBrawlers() {
    return [...BUILTIN_BRAWLERS, ...state.customBrawlers];
  }

  function selectedCollection() {
    return collectionPresets.find((p) => p.id === state.selectedCollectionId) || collectionPresets[0];
  }

  function currentPool() {
    return poolForPreset(selectedCollection());
  }

  function poolForPreset(preset) {
    let src = [];
    if (preset.source === "BUILTIN" || preset.source === "ALL") src = src.concat(BUILTIN_BRAWLERS);
    if (preset.source === "CUSTOM" || preset.source === "ALL") src = src.concat(state.customBrawlers);
    const out = src.filter((b) => !preset.rarities || preset.rarities.includes(b.rarity));
    return out.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  }

  function rarity(key) {
    return RARITIES[key] || RARITIES.EPIC;
  }

  function showAddCardModal() {
    state.pendingCustomImage = "";
    modalRoot.innerHTML = `<div class="modal-backdrop">
      <section class="modal">
        <h2 style="font-size:24px;margin:0">Новая карточка</h2>
        <p class="small">Фото можно выбрать прямо с устройства.</p>
        <div class="preview-shell"><img id="custom-preview" src="${ASSET}app_icon_tara.png" alt="preview"></div>
        <input id="custom-image-input" class="file-input" type="file" accept="image/*">
        ${modalButton("Выбрать фото", "#334155", "pick-image")}
        <input id="custom-name" class="input" placeholder="Имя карточки">
        <input id="custom-role" class="input" placeholder="Роль / класс">
        <input id="custom-tags" class="input" placeholder="Теги / описание">
        <select id="custom-rarity" class="select">
          ${Object.entries(RARITIES).map(([key, r]) => `<option value="${key}" ${key === "EPIC" ? "selected" : ""}>${escapeHtml(r.title)}</option>`).join("")}
        </select>
        <div class="row mt12">
          ${modalButton("Отмена", "#334155", "close")}
          ${modalButton("Сохранить", "#22C55E", "save-card")}
        </div>
      </section>
    </div>`;
  }

  function saveCustomCard() {
    const name = document.getElementById("custom-name")?.value.trim();
    const role = document.getElementById("custom-role")?.value.trim() || "Custom";
    const tags = document.getElementById("custom-tags")?.value.trim() || "custom";
    const rarityKey = document.getElementById("custom-rarity")?.value || "EPIC";
    if (!name) { toast("Введите имя карточки"); return; }
    const imageKey = state.pendingCustomImage || defaultImageKey(name);
    state.customBrawlers.push({ name, rarity: rarityKey, role, tags, imageKey, custom: true });
    saveCustomBrawlers();
    closeModal();
    render();
  }

  function confirmClearCustom() {
    const ok = window.confirm("Очистить свои карточки? Встроенный набор останется.");
    if (!ok) return;
    state.customBrawlers = [];
    saveCustomBrawlers();
    render();
  }

  function closeModal() {
    modalRoot.innerHTML = "";
    state.pendingCustomImage = "";
  }

  function button(label, color, action, value = "", small = false) {
    return `<button class="btn ${small ? "btn--small" : ""}" style="--btn:${color}" data-action="${escapeAttr(action)}" data-value="${escapeAttr(value)}">${escapeHtml(label)}</button>`;
  }

  function modalButton(label, color, action) {
    return `<button class="btn" style="--btn:${color}" data-modal-action="${escapeAttr(action)}">${escapeHtml(label)}</button>`;
  }

  function chip(label, active, action, value) {
    return `<button class="chip ${active ? "active" : ""}" data-action="${escapeAttr(action)}" data-value="${escapeAttr(value)}">${escapeHtml(label)}</button>`;
  }

  function counterCard(label, value, minusAction, plusAction) {
    return `<section class="card">
      <h2>${escapeHtml(label)}</h2>
      <div class="counter">
        ${button("−", "#334155", minusAction, "", true)}
        <div class="counter__num">${value}</div>
        ${button("+", "#334155", plusAction, "", true)}
      </div>
    </section>`;
  }

  function heroDeckPreview(pool) {
    const cards = pool.length ? [pool[0], pool[Math.floor(pool.length / 2)] || pool[0], pool[pool.length - 1] || pool[0]] : [];
    return `<div class="deck-preview">
      ${cards.map((b, i) => {
        const r = rarity(b.rarity);
        return `<div class="deck-card" style="--deep:${r.deepColor};--accent:${r.color};--rot:${[-8,2,9][i]}deg">${imageOrInitials(b, "contain", "8px")}</div>`;
      }).join("")}
    </div>`;
  }

  function characterPreview(b, height, fit = "cover", pad = "0", extraClass = "") {
    const r = rarity(b.rarity);
    const classes = `character-preview ${extraClass}`.trim();
    const safeFit = String(fit || "cover");
    const safePad = String(pad || "0");
    const framed = extraClass.includes("character-preview--reveal") || extraClass.includes("character-preview--result");
    const image = imageOrInitials(b, framed ? "contain" : safeFit, framed ? "0" : safePad);
    const content = framed ? `<div class="character-art-square">${image}</div>` : image;
    return `<div class="${classes}" style="height:${height}px;--deep:${r.deepColor};--accent:${r.color};--fit:${safeFit};--pad:${safePad}">${content}</div>`;
  }

  function characterRow(b) {
    const r = rarity(b.rarity);
    return `<div class="character-row">
      ${characterPreview(b, 56, "cover", "0")}
      <div>
        <div class="character-row__name">${escapeHtml(b.name)}${b.custom ? "  [свой]" : ""}</div>
        <div class="character-row__meta" style="--rarity:${r.color}">${escapeHtml(r.title)} • ${escapeHtml(b.role)}</div>
      </div>
    </div>`;
  }

  function characterButton(b, index) {
    const r = rarity(b.rarity);
    return `<button class="character-button" data-action="guess" data-value="${index}">
      ${characterPreview(b, 56, "cover", "0")}
      <div>
        <div class="character-row__name">${escapeHtml(b.name)}</div>
        <div class="character-row__meta" style="--rarity:${r.color}">${escapeHtml(r.title)} • ${escapeHtml(b.role)}</div>
      </div>
    </button>`;
  }

  function rarityGroup(rarityKey) {
    const group = allBrawlers().filter((b) => b.rarity === rarityKey).sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
    if (!group.length) return "";
    const r = rarity(rarityKey);
    return `<section class="gradient-card" style="--from:${r.deepColor};--to:#111827;--stroke:#334155">
      <h2>${escapeHtml(r.title)} • ${group.length}</h2>
      ${group.map(characterRow).join("<div style='height:8px'></div>")}
    </section>`;
  }

  function spyAvatar() {
    return `<div class="spy-avatar">
      <div class="spy-avatar__text">SPY</div>
    </div>`;
  }

  function imageOrInitials(b, fit = "cover", pad = "0") {
    const src = imageSrc(b.imageKey || defaultImageKey(b.name));
    const safeFit = escapeAttr(fit || "cover");
    const safePad = escapeAttr(pad || "0");
    return `<img src="${escapeAttr(src)}" alt="${escapeAttr(b.name)}" style="width:100%;height:100%;object-fit:${safeFit} !important;object-position:center center !important;padding:${safePad} !important;display:block !important;" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'initials',textContent:'${escapeAttr(initials(b.name))}'}))">`;
  }

  function ruleStep(number, title, desc, accent) {
    return `<section class="rule-step" style="--accent:${accent}" data-action="tap">
      <div class="rule-badge">${escapeHtml(number)}</div>
      <div><div class="rule-title">${escapeHtml(title)}</div><div class="rule-desc">${escapeHtml(desc)}</div></div>
    </section>`;
  }

  function moodPanel() {
    return `<div>${decorGifRow(["decor_monkey_big.png", "decor_hand_two.png", "decor_heart_pink_big.png", "decor_gamepad.gif"], [136, 130, 112, 120], [-10, 8, -4, 10])}</div>`;
  }

  function stickerDock() {
    return `<div>${decorGifRow(["decor_hand_one.png", "decor_monkey_big.png", "decor_heart_blue_big.png", "decor_heart_pink_big.png"], [124, 136, 114, 114], [-8, 7, -6, 8])}</div>`;
  }

  function decorGifRow(files, sizes, rotations) {
    return `<div class="sticker-row">
      ${files.map((file, i) => `<img class="sticker" data-action="tap" src="${ASSET}${file}" alt="decor" style="--size:${sizes[i]}px;--rot:${rotations[i]}deg;--delay:${i * 70}ms">`).join("")}
    </div>`;
  }

  function tapWiggle(el) {
    el.animate([
      { transform: el.style.transform || "scale(1)" },
      { transform: "scale(1.13) rotate(8deg)" },
      { transform: "scale(1) rotate(0)" }
    ], { duration: 290, easing: "cubic-bezier(.2,1.6,.2,1)" });
  }

  function addHistory(teamWon) {
    const line = `${teamWon ? "Команда" : "Шпионы"} • ${state.selectedBrawler.name} • ${state.players.length} игроков`;
    state.roundHistory.unshift(line);
    state.roundHistory = state.roundHistory.slice(0, 10);
  }

  function spyNames() {
    return state.players.filter((p) => p.isSpy).map((p) => p.name).join(", ");
  }

  function loadPlayers() {
    try {
      const raw = localStorage.getItem("spy:players");
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.map((name, i) => ({ name: String(name || `Игрок ${i + 1}`), isSpy: false, votes: 0 })) : [];
    } catch { return []; }
  }

  function savePlayers() {
    localStorage.setItem("spy:players", JSON.stringify(state.players.map((p) => p.name)));
  }

  function loadCustomBrawlers() {
    try {
      const raw = localStorage.getItem("spy:customBrawlers:v2");
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.map((b) => ({
        name: String(b.name || "Custom"),
        rarity: RARITIES[b.rarity] ? b.rarity : "EPIC",
        role: String(b.role || "Custom"),
        tags: String(b.tags || "custom"),
        imageKey: String(b.imageKey || defaultImageKey(b.name || "Custom")),
        custom: true
      })) : [];
    } catch { return []; }
  }

  function saveCustomBrawlers() {
    localStorage.setItem("spy:customBrawlers:v2", JSON.stringify(state.customBrawlers));
  }

  function imageSrc(imageKey) {
    if (!imageKey) return "";
    if (imageKey.startsWith("data:")) return imageKey;
    if (imageKey.startsWith("http://") || imageKey.startsWith("https://")) return imageKey;
    return `${ASSET}${sanitizeResourceName(imageKey)}.png`;
  }

  function defaultImageKey(name) {
    return `brawler_${sanitizeResourceName(name)}`;
  }

  function sanitizeResourceName(raw) {
    let s = String(raw || "custom_card").trim().toLowerCase();
    s = s.replace(/&/g, " and ");
    s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    s = s.replace(/[^a-z0-9]+/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");
    if (!s) s = "custom_card";
    if (/^[0-9]/.test(s)) s = `b${s}`;
    return s;
  }

  function initials(name) {
    const parts = String(name || "?").trim().split(/[\s&-]+/).filter(Boolean);
    const chars = parts.map((p) => p[0]).join("").slice(0, 2).toUpperCase();
    return chars || "?";
  }

  function sample(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function formatTime(sec) {
    sec = Math.max(0, Number(sec) || 0);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  function toast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.hidden = true, 2200);
  }
  function haptic(style = "light") {
    try { tg?.HapticFeedback?.impactOccurred(style); } catch (_) { }
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  }
  function escapeAttr(value) { return escapeHtml(value).replace(/'/g, "&#39;"); }
})();
