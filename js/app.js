/**
 * Canyon Springs High School Esports — Smash Matchup Coach UI Controller
 */
(function () {
  const { FIGHTERS, ARCHETYPES, COACH_GLOSSARY, STAGE_GUIDE } = window.SSBU_DATA;
  const { renderEmblem } = window.SSBU_ICONS;
  const {
    getFighter,
    searchFighters,
    scoreLabel,
    evaluateMatchup,
    getCounterpicks,
    getSquadMatchups,
    analyzeSquad
  } = window.SSBU_ENGINE;

  const STORAGE_KEY = "canyon_springs_ssbu_squad_v1";
  const DEFAULT_SQUAD = ["cloud", "mario", "samus", "bowser", "wolf"];

  const QUICK_THREATS = [
    "steve", "sonic", "rob", "samus", "cloud",
    "pyra-mythra", "king-k-rool", "bowser", "ness", "kazuya", "sora", "wolf"
  ];

  const state = {
    activeTab: "counterpick",
    opponentId: "steve",
    searchQuery: "",
    filter: "all",
    easyOnly: false,
    h2hMyId: "cloud",
    h2hOppId: "steve",
    squadIds: loadSquad(),
    squadSearch: "",
    activeGuideArch: "Swordie"
  };

  function loadSquad() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [...DEFAULT_SQUAD];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(id => Boolean(getFighter(id)));
      }
    } catch (_) {
      // ignore storage errors
    }
    return [...DEFAULT_SQUAD];
  }

  function saveSquad() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.squadIds));
    } catch (_) {
      // ignore storage errors
    }
    updateSquadBadge();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // DOM References
  const els = {
    navPills: document.querySelectorAll(".nav-pill, .mob-nav-btn"),
    tabPanels: document.querySelectorAll(".tab-panel"),
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    squadCountBadge: document.getElementById("squadCountBadge"),
    opponentSearch: document.getElementById("opponentSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    quickThreatChips: document.getElementById("quickThreatChips"),
    archetypeFilters: document.getElementById("archetypeFilters"),
    rosterCountLabel: document.getElementById("rosterCountLabel"),
    opponentRosterGrid: document.getElementById("opponentRosterGrid"),
    opponentHero: document.getElementById("opponentHero"),
    squadSpotlight: document.getElementById("squadSpotlight"),
    countersHeading: document.getElementById("countersHeading"),
    counterCardsList: document.getElementById("counterCardsList"),
    modeAllBtn: document.getElementById("modeAllBtn"),
    modeEasyBtn: document.getElementById("modeEasyBtn"),
    mobileSwitchBtn: document.getElementById("mobileSwitchBtn"),
    mobileJumpResultsBtn: document.getElementById("mobileJumpResultsBtn"),
    mobileCurrentOpp: document.getElementById("mobileCurrentOpp"),
    intelColumn: document.getElementById("intelColumn"),
    opponentRail: document.getElementById("opponentRail"),
    openPhoneModalBtn: document.getElementById("openPhoneModalBtn"),
    closePhoneModalBtn: document.getElementById("closePhoneModalBtn"),
    phoneModalBackdrop: document.getElementById("phoneModalBackdrop"),
    currentOriginDisplay: document.getElementById("currentOriginDisplay"),
    copyShareUrlBtn: document.getElementById("copyShareUrlBtn"),
    localWifiInstructions: document.getElementById("localWifiInstructions"),
    // H2H
    h2hMySelect: document.getElementById("h2hMySelect"),
    h2hOppSelect: document.getElementById("h2hOppSelect"),
    h2hSwapBtn: document.getElementById("h2hSwapBtn"),
    h2hResultArea: document.getElementById("h2hResultArea"),
    // Squad
    loadSampleSquadBtn: document.getElementById("loadSampleSquadBtn"),
    clearSquadBtn: document.getElementById("clearSquadBtn"),
    squadAuditArea: document.getElementById("squadAuditArea"),
    squadSearchInput: document.getElementById("squadSearchInput"),
    squadRosterGrid: document.getElementById("squadRosterGrid"),
    // Guide
    archetypeGuidePills: document.getElementById("archetypeGuidePills"),
    archetypeGuideDetail: document.getElementById("archetypeGuideDetail"),
    stageGuideList: document.getElementById("stageGuideList"),
    coachGlossaryList: document.getElementById("coachGlossaryList")
  };

  function updateSquadBadge() {
    if (els.squadCountBadge) {
      els.squadCountBadge.textContent = String(state.squadIds.length);
    }
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    els.navPills.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    els.tabPanels.forEach(panel => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
    if (tabId === "head2head") renderH2HResult();
    if (tabId === "squad") {
      renderSquadAudit();
      renderSquadRoster();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectOpponent(oppId, scrollOnMobile = false) {
    if (!getFighter(oppId)) return;
    state.opponentId = oppId;
    renderQuickThreats();
    renderOpponentRoster();
    renderOpponentIntel();
    if (scrollOnMobile && window.innerWidth <= 1024) {
      els.intelColumn.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function toggleSquadFighter(fighterId) {
    const idx = state.squadIds.indexOf(fighterId);
    if (idx >= 0) {
      state.squadIds.splice(idx, 1);
    } else {
      state.squadIds.push(fighterId);
    }
    saveSquad();
    renderOpponentIntel();
    if (state.activeTab === "squad") {
      renderSquadAudit();
      renderSquadRoster();
    }
  }

  // Render Quick Threat Chips
  function renderQuickThreats() {
    els.quickThreatChips.innerHTML = QUICK_THREATS.map(id => {
      const f = getFighter(id);
      if (!f) return "";
      const active = state.opponentId === id ? "active" : "";
      return `
        <button class="quick-chip ${active}" data-opp="${f.id}">
          <span class="chip-dot" style="background:${f.color}"></span>
          ${escapeHtml(f.name)}
        </button>
      `;
    }).join("");
  }

  // Render Left Roster Grid
  function renderOpponentRoster() {
    const matches = searchFighters(state.searchQuery, state.filter);
    els.rosterCountLabel.textContent = `${matches.length} Fighter${matches.length === 1 ? "" : "s"}`;

    if (matches.length === 0) {
      els.opponentRosterGrid.innerHTML = `
        <div class="empty-state">
          No fighter matched "<strong>${escapeHtml(state.searchQuery)}</strong>".<br/>
          Try another name, series, or clear filters.
        </div>
      `;
      return;
    }

    els.opponentRosterGrid.innerHTML = matches.map(f => {
      const active = f.id === state.opponentId ? "active" : "";
      const threatDot = f.onlineThreat ? `<span class="tile-threat" title="Common Online Threat"></span>` : "";
      return `
        <button class="roster-tile ${active}" data-opp="${f.id}" role="option" aria-selected="${f.id === state.opponentId}">
          <span class="tile-num">${escapeHtml(f.num)}</span>
          ${threatDot}
          ${renderEmblem(f, 40)}
          <span class="tile-name">${escapeHtml(f.name)}</span>
        </button>
      `;
    }).join("");
  }

  function renderStatPips(label, val) {
    const pips = [1, 2, 3, 4, 5].map(n => `<span class="pip ${n <= val ? "filled" : ""}"></span>`).join("");
    return `
      <div class="stat-item">
        <div class="stat-label"><span>${label}</span><span>${val}/5</span></div>
        <div class="stat-pips">${pips}</div>
      </div>
    `;
  }

  // Render Opponent Hero + Squad Spotlight + Counterpick Cards
  function renderOpponentIntel() {
    const opp = getFighter(state.opponentId);
    if (!opp) return;

    document.documentElement.style.setProperty("--opp-accent", opp.color);
    document.documentElement.style.setProperty("--opp-accent2", opp.color2 || opp.color);
    els.mobileCurrentOpp.textContent = `Facing: ${opp.name}`;

    const dangerHtml = (opp.dangerMoves || [])
      .map(m => `<span class="danger-tag">${escapeHtml(m)}</span>`)
      .join("");

    els.opponentHero.innerHTML = `
      <div class="opp-hero-top">
        <div class="opp-identity">
          ${renderEmblem(opp, 68, "hero-emblem")}
          <div>
            <div class="opp-meta-row">
              <span class="num-badge">#${escapeHtml(opp.num)}</span>
              <span class="arch-badge">${escapeHtml(opp.archetype)}</span>
              ${opp.onlineThreat ? `<span class="threat-badge">★ Common Online Threat</span>` : ""}
            </div>
            <h1 class="opp-name">${escapeHtml(opp.name)}</h1>
            <div class="opp-series">${escapeHtml(opp.series)} · ${escapeHtml(opp.weight)}weight</div>
          </div>
        </div>

        <div class="opp-stats">
          ${renderStatPips("Speed", opp.speed)}
          ${renderStatPips("Range", opp.range)}
          ${renderStatPips("Power", opp.power)}
        </div>
      </div>

      <div class="opp-scout-grid">
        <div class="scout-box">
          <h3 class="scout-box-title">How ${escapeHtml(opp.name)} Tries to Beat You</h3>
          <p>${escapeHtml(opp.gameplan)}</p>
        </div>
        <div class="scout-box">
          <h3 class="scout-box-title">Danger Moves to Watch Out For</h3>
          <div class="danger-tags">${dangerHtml}</div>
        </div>
      </div>

      <div class="stage-strip">
        <strong>Stage &amp; Weakness:</strong>
        <span>${escapeHtml(opp.weaknesses)} <em>(${escapeHtml(opp.stageNote)})</em></span>
      </div>
    `;

    // Render Our Squad Spotlight
    renderSquadSpotlight(opp);

    // Render Counterpicks
    els.countersHeading.textContent = `Best Counterpicks vs ${opp.name}`;
    const { counters } = getCounterpicks(opp.id, { easyOnly: state.easyOnly });

    if (!counters || counters.length === 0) {
      els.counterCardsList.innerHTML = `<div class="empty-state">No counterpicks matched this filter.</div>`;
      return;
    }

    els.counterCardsList.innerHTML = counters.map((item, idx) => {
      const f = item.fighter;
      const badge = scoreLabel(item.score);
      const inSquad = state.squadIds.includes(f.id);
      const rankClass = idx === 0 ? "rank-1" : "";
      const rankLabel = String(idx + 1).padStart(2, "0");
      const keysHtml = (item.keys || []).map(k => `<li>${escapeHtml(k)}</li>`).join("");

      return `
        <article class="counter-card ${rankClass}">
          <div class="counter-card-top">
            <div class="counter-left">
              <span class="rank-num">${rankLabel}</span>
              ${renderEmblem(f, 52)}
              <div>
                <div class="counter-name-row">
                  <h3 class="counter-name">${escapeHtml(f.name)}</h3>
                  ${idx === 0 ? `<span class="top-pick-tag">★ #1 Counter</span>` : ""}
                  ${inSquad ? `<span class="squad-member-tag">In Our Squad</span>` : ""}
                </div>
                <div class="counter-sub">#${escapeHtml(f.num)} · ${escapeHtml(f.archetype)} · ${escapeHtml(f.weight)}weight</div>
              </div>
            </div>
            <div class="counter-badges">
              <span class="diff-pill diff-${escapeHtml(f.difficulty)}">${escapeHtml(f.difficulty)} Pickup</span>
              <span class="score-pill ${badge.cls}">${badge.text}</span>
            </div>
          </div>

          <p class="counter-why">${escapeHtml(item.reason)}</p>

          <div class="gameplan-box">
            <span class="gameplan-label">Coach's 3-Key Gameplan</span>
            <ul class="gameplan-list">${keysHtml}</ul>
          </div>

          <div class="watchout-strip">
            <strong>Watch Out:</strong> ${escapeHtml(item.watchOut)}
          </div>

          <div class="counter-actions">
            <button class="mini-action-btn" data-h2h-pair="${f.id}|${opp.id}">Open Full 1v1 Breakdown</button>
            <button class="mini-action-btn ${inSquad ? "in-squad" : ""}" data-toggle-squad="${f.id}">
              ${inSquad ? "✓ On Canyon Springs Squad" : "+ Add to Our Squad"}
            </button>
            <button class="mini-action-btn" data-scout-opp="${f.id}">Scout ${escapeHtml(f.name)} Instead</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderSquadSpotlight(opp) {
    if (state.squadIds.length === 0) {
      els.squadSpotlight.innerHTML = `
        <div class="spotlight-header" style="margin-bottom:0;">
          <div>
            <h3 class="spotlight-title">Canyon Springs Squad Matchup</h3>
            <p class="micro-note">Add your players' main characters in the <strong>Our Squad</strong> tab to see your team's best pick here automatically.</p>
          </div>
          <button class="btn-link" data-go-tab="squad">Set Up Squad →</button>
        </div>
      `;
      return;
    }

    const squadResults = getSquadMatchups(state.squadIds, opp.id);
    const best = squadResults[0];
    const bestBadge = scoreLabel(best.score);

    const chips = squadResults.slice(0, 5).map((item, i) => {
      const b = scoreLabel(item.score);
      const isBest = i === 0 && item.score >= 1 ? "best-squad" : "";
      return `
        <button class="squad-pick-chip ${isBest}" data-h2h-pair="${item.fighter.id}|${opp.id}" title="View full 1v1 coaching breakdown">
          ${renderEmblem(item.fighter, 36)}
          <div class="squad-pick-info">
            <span class="squad-pick-name">${escapeHtml(item.fighter.name)}</span>
            <span class="squad-pick-sub">${i === 0 ? "Best Squad Pick" : escapeHtml(item.fighter.archetype)}</span>
          </div>
          <span class="score-pill ${b.cls}">${b.short}</span>
        </button>
      `;
    }).join("");

    const adviceLine = best.score >= 1
      ? `Best call from your squad: <strong>${escapeHtml(best.fighter.name)}</strong> (${bestBadge.text}).`
      : `Tough matchup for your current squad (best is <strong>${escapeHtml(best.fighter.name)}</strong> at ${bestBadge.short}). Consider a counterpick below!`;

    els.squadSpotlight.innerHTML = `
      <div class="spotlight-header">
        <div>
          <h3 class="spotlight-title">Best From Our Canyon Springs Squad</h3>
          <p class="micro-note">${adviceLine} Tap any fighter below for 1v1 tips.</p>
        </div>
        <button class="btn-link" data-go-tab="squad">Edit Squad (${state.squadIds.length})</button>
      </div>
      <div class="squad-picks-row">${chips}</div>
    `;
  }

  // Tab 2: 1v1 Head-to-Head
  function populateH2HSelects() {
    const opts = FIGHTERS.map(f => `<option value="${f.id}">#${escapeHtml(f.num)} ${escapeHtml(f.name)} (${escapeHtml(f.archetype)})</option>`).join("");
    els.h2hMySelect.innerHTML = opts;
    els.h2hOppSelect.innerHTML = opts;
    els.h2hMySelect.value = state.h2hMyId;
    els.h2hOppSelect.value = state.h2hOppId;
  }

  function renderH2HResult() {
    const me = getFighter(state.h2hMyId);
    const opp = getFighter(state.h2hOppId);
    const res = evaluateMatchup(state.h2hMyId, state.h2hOppId);
    if (!me || !opp || !res) return;

    const badge = scoreLabel(res.score);
    const keysHtml = res.keys.map(k => `<li>${escapeHtml(k)}</li>`).join("");

    els.h2hResultArea.innerHTML = `
      <div class="h2h-result-card">
        <div class="h2h-banner">
          <div class="h2h-fighters">
            <div class="h2h-fighter-badge">
              ${renderEmblem(me, 54)}
              <div>
                <strong>${escapeHtml(me.name)}</strong>
                <span>Your Pick · ${escapeHtml(me.archetype)}</span>
              </div>
            </div>
            <span style="font-family:var(--font-display);font-weight:800;font-size:20px;color:var(--text-dim);">VS</span>
            <div class="h2h-fighter-badge">
              ${renderEmblem(opp, 54)}
              <div>
                <strong>${escapeHtml(opp.name)}</strong>
                <span>Opponent · ${escapeHtml(opp.archetype)}</span>
              </div>
            </div>
          </div>
          <span class="score-pill ${badge.cls}" style="font-size:14px;padding:6px 14px;">${badge.text}</span>
        </div>

        <p class="counter-why" style="font-size:15.5px;">${escapeHtml(res.reason)}</p>

        <div class="opp-scout-grid" style="margin-top:14px;">
          <div class="gameplan-box">
            <span class="gameplan-label">How ${escapeHtml(me.name)} Wins This Matchup</span>
            <ul class="gameplan-list">${keysHtml}</ul>
          </div>
          <div class="scout-box">
            <h3 class="scout-box-title">Opponent's Danger Moves (${escapeHtml(opp.name)})</h3>
            <div class="danger-tags" style="margin-bottom:10px;">
              ${opp.dangerMoves.map(m => `<span class="danger-tag">${escapeHtml(m)}</span>`).join("")}
            </div>
            <p style="font-size:12.5px;color:var(--text-muted);"><strong>Stage Note:</strong> ${escapeHtml(opp.stageNote)}</p>
          </div>
        </div>

        <div class="watchout-strip" style="margin-top:14px;">
          <strong>Coach Alert:</strong> ${escapeHtml(res.watchOut)}
        </div>
      </div>
    `;
  }

  // Tab 3: Squad Audit & Roster
  function renderSquadAudit() {
    if (state.squadIds.length === 0) {
      els.squadAuditArea.innerHTML = `
        <div class="audit-card" style="grid-column:1/-1;">
          <h3>No Squad Fighters Selected Yet</h3>
          <p class="micro-note">Tap fighters below to add your team's mains and secondaries, or click <strong>Reset Default Squad</strong> above.</p>
        </div>
      `;
      return;
    }

    const analysis = analyzeSquad(state.squadIds);

    const threatPills = analysis.threats.map(t => {
      const covered = t.best.score >= 1;
      const b = scoreLabel(t.best.score);
      return `
        <button class="cov-pill ${covered ? "covered" : "gap"}" data-scout-go="${t.opp.id}" title="Click to scout ${escapeHtml(t.opp.name)}">
          <span>${escapeHtml(t.opp.name)}</span>
          <strong>${b.short} (${escapeHtml(t.best.fighter.name)})</strong>
        </button>
      `;
    }).join("");

    const recHtml = analysis.recommendedSecondaries.length > 0
      ? analysis.recommendedSecondaries.map(rec => `
          <div class="rec-secondary-row">
            <div style="display:flex;align-items:center;gap:10px;">
              ${renderEmblem(rec.fighter, 38)}
              <div>
                <strong style="font-size:14px;display:block;">${escapeHtml(rec.fighter.name)} <span class="diff-pill diff-${escapeHtml(rec.fighter.difficulty)}" style="margin-left:4px;">${escapeHtml(rec.fighter.difficulty)}</span></strong>
                <span style="font-size:12px;color:var(--text-muted);">Covers ${rec.coversCount} gap${rec.coversCount > 1 ? "s" : ""}: ${escapeHtml(rec.coveredNames.slice(0, 3).join(", "))}</span>
              </div>
            </div>
            <button class="btn-link" data-toggle-squad="${rec.fighter.id}">+ Add</button>
          </div>
        `).join("")
      : `<p class="micro-note" style="color:var(--emerald);">Awesome! Your squad covers all 16 top online threats with at least a +1 advantage.</p>`;

    els.squadAuditArea.innerHTML = `
      <div class="audit-card">
        <h3>Squad vs Top 16 Online Threats (${analysis.strong.length}/${analysis.threats.length} Covered)</h3>
        <p class="micro-note" style="margin-bottom:10px;">Green = you have a winning counterpick. Red = consider adding a secondary. Tap any pill to scout.</p>
        <div class="threat-coverage-grid">${threatPills}</div>
      </div>
      <div class="audit-card">
        <h3>Recommended Team Secondary Pickups</h3>
        <p class="micro-note" style="margin-bottom:10px;">Easy/Intermediate fighters that immediately patch your squad's toughest gaps:</p>
        <div class="rec-secondary-list">${recHtml}</div>
      </div>
    `;
  }

  function renderSquadRoster() {
    const list = searchFighters(state.squadSearch, "all");
    els.squadRosterGrid.innerHTML = list.map(f => {
      const selected = state.squadIds.includes(f.id) ? "selected" : "";
      return `
        <button class="squad-tile ${selected}" data-toggle-squad="${f.id}">
          <span class="squad-check">✓</span>
          ${renderEmblem(f, 40)}
          <span class="tile-name">${escapeHtml(f.name)}</span>
          <span style="font-size:10px;color:var(--text-dim);">${escapeHtml(f.difficulty)}</span>
        </button>
      `;
    }).join("");
  }

  // Tab 4: Coach 101 Guide
  function renderCoachGuide() {
    const keys = Object.keys(ARCHETYPES);
    els.archetypeGuidePills.innerHTML = keys.map(k => {
      const active = state.activeGuideArch === k ? "active" : "";
      return `<button class="arch-guide-btn ${active}" data-arch-guide="${escapeHtml(k)}">${escapeHtml(k)}</button>`;
    }).join("");

    const arch = ARCHETYPES[state.activeGuideArch];
    const examples = FIGHTERS.filter(f => f.archetype === state.activeGuideArch).slice(0, 6);
    els.archetypeGuideDetail.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <h3 style="margin:0;font-family:var(--font-display);font-size:24px;color:var(--gold);">${escapeHtml(arch.id)}</h3>
        <span style="font-size:12.5px;color:var(--cyan);font-weight:600;">${escapeHtml(arch.tagline)}</span>
      </div>
      <p style="margin:8px 0 12px 0;color:var(--text);font-size:14px;">${escapeHtml(arch.coachSummary)}</p>
      <div class="arch-detail-grid">
        <div class="scout-box">
          <h4 class="scout-box-title" style="color:var(--emerald);">Strong Against</h4>
          <p>${escapeHtml(arch.beats.join(", "))}</p>
        </div>
        <div class="scout-box">
          <h4 class="scout-box-title" style="color:var(--rose);">Countered By</h4>
          <p>${escapeHtml(arch.losesTo.join(", "))}</p>
        </div>
      </div>
      <div class="watchout-strip" style="margin-top:12px;">
        <strong>How to Coach Against It:</strong> ${escapeHtml(arch.howToBeat)}
      </div>
      <div style="margin-top:12px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="micro-label" style="margin:0;">Examples:</span>
        ${examples.map(e => `<button class="quick-chip" data-scout-go="${e.id}">${escapeHtml(e.name)}</button>`).join("")}
      </div>
    `;

    els.stageGuideList.innerHTML = STAGE_GUIDE.map(s => `
      <div class="stage-item">
        <strong>${escapeHtml(s.name)}</strong>
        <span class="stage-type">${escapeHtml(s.type)} · Best for: ${escapeHtml(s.bestFor)}</span>
        <p>${escapeHtml(s.tip)}</p>
      </div>
    `).join("");

    els.coachGlossaryList.innerHTML = COACH_GLOSSARY.map(g => `
      <div class="glossary-item">
        <strong>${escapeHtml(g.term)}</strong>
        <p>${escapeHtml(g.plain)}</p>
      </div>
    `).join("");
  }

  // Event Delegation & Listeners
  function bindEvents() {
    els.navPills.forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    els.brandHomeBtn.addEventListener("click", () => switchTab("counterpick"));
    els.brandHomeBtn.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        switchTab("counterpick");
      }
    });

    // Search
    els.opponentSearch.addEventListener("input", e => {
      state.searchQuery = e.target.value;
      els.clearSearchBtn.hidden = !state.searchQuery;
      renderOpponentRoster();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.opponentSearch.value = "";
      els.clearSearchBtn.hidden = true;
      renderOpponentRoster();
      els.opponentSearch.focus();
    });

    // Archetype filters
    els.archetypeFilters.addEventListener("click", e => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      state.filter = chip.dataset.filter;
      els.archetypeFilters.querySelectorAll(".filter-chip").forEach(c => c.classList.toggle("active", c === chip));
      renderOpponentRoster();
    });

    // Quick Threats & Roster clicks
    els.quickThreatChips.addEventListener("click", e => {
      const btn = e.target.closest("[data-opp]");
      if (btn) selectOpponent(btn.dataset.opp, true);
    });

    els.opponentRosterGrid.addEventListener("click", e => {
      const btn = e.target.closest("[data-opp]");
      if (btn) selectOpponent(btn.dataset.opp, true);
    });

    // Mobile Change Opponent scroll back & Jump to Results
    els.mobileSwitchBtn.addEventListener("click", () => {
      els.opponentRail.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => els.opponentSearch.focus(), 350);
    });
    if (els.mobileJumpResultsBtn) {
      els.mobileJumpResultsBtn.addEventListener("click", () => {
        els.intelColumn.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // Phone / Share Modal
    if (els.openPhoneModalBtn && els.phoneModalBackdrop) {
      els.openPhoneModalBtn.addEventListener("click", () => {
        const isFile = window.location.protocol === "file:";
        const isLocalHost = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
        const liveUrl = isFile
          ? "Opened locally (deploy to GitHub Pages for a public link)"
          : window.location.origin + window.location.pathname;
        if (els.currentOriginDisplay) {
          els.currentOriginDisplay.textContent = liveUrl;
        }
        if (els.copyShareUrlBtn) {
          els.copyShareUrlBtn.hidden = isFile;
          els.copyShareUrlBtn.textContent = "Copy Link";
        }
        if (els.localWifiInstructions) {
          els.localWifiInstructions.hidden = !isFile && !isLocalHost;
        }
        els.phoneModalBackdrop.hidden = false;
      });
      if (els.copyShareUrlBtn) {
        els.copyShareUrlBtn.addEventListener("click", async () => {
          const url = window.location.origin + window.location.pathname;
          try {
            await navigator.clipboard.writeText(url);
            els.copyShareUrlBtn.textContent = "Copied!";
            setTimeout(() => { els.copyShareUrlBtn.textContent = "Copy Link"; }, 1800);
          } catch (_) {
            els.copyShareUrlBtn.textContent = "Select & Copy URL";
          }
        });
      }
      els.closePhoneModalBtn.addEventListener("click", () => {
        els.phoneModalBackdrop.hidden = true;
      });
      els.phoneModalBackdrop.addEventListener("click", e => {
        if (e.target === els.phoneModalBackdrop) els.phoneModalBackdrop.hidden = true;
      });
    }

    // Easy / All segmented toggle
    [els.modeAllBtn, els.modeEasyBtn].forEach(btn => {
      btn.addEventListener("click", () => {
        state.easyOnly = btn.dataset.mode === "easy";
        els.modeAllBtn.classList.toggle("active", !state.easyOnly);
        els.modeEasyBtn.classList.toggle("active", state.easyOnly);
        renderOpponentIntel();
      });
    });

    // Delegated clicks inside Intel Column, Squad, Guide
    document.addEventListener("click", e => {
      const h2hBtn = e.target.closest("[data-h2h-pair]");
      if (h2hBtn) {
        const [myId, oppId] = h2hBtn.dataset.h2hPair.split("|");
        state.h2hMyId = myId;
        state.h2hOppId = oppId;
        els.h2hMySelect.value = myId;
        els.h2hOppSelect.value = oppId;
        switchTab("head2head");
        return;
      }

      const toggleBtn = e.target.closest("[data-toggle-squad]");
      if (toggleBtn) {
        toggleSquadFighter(toggleBtn.dataset.toggleSquad);
        return;
      }

      const scoutOppBtn = e.target.closest("[data-scout-opp]");
      if (scoutOppBtn) {
        selectOpponent(scoutOppBtn.dataset.scoutOpp, true);
        return;
      }

      const scoutGoBtn = e.target.closest("[data-scout-go]");
      if (scoutGoBtn) {
        selectOpponent(scoutGoBtn.dataset.scoutGo, false);
        switchTab("counterpick");
        return;
      }

      const goTabBtn = e.target.closest("[data-go-tab]");
      if (goTabBtn) {
        switchTab(goTabBtn.dataset.goTab);
        return;
      }

      const archBtn = e.target.closest("[data-arch-guide]");
      if (archBtn) {
        state.activeGuideArch = archBtn.dataset.archGuide;
        renderCoachGuide();
      }
    });

    // H2H Controls
    els.h2hMySelect.addEventListener("change", e => {
      state.h2hMyId = e.target.value;
      renderH2HResult();
    });
    els.h2hOppSelect.addEventListener("change", e => {
      state.h2hOppId = e.target.value;
      renderH2HResult();
    });
    els.h2hSwapBtn.addEventListener("click", () => {
      const tmp = state.h2hMyId;
      state.h2hMyId = state.h2hOppId;
      state.h2hOppId = tmp;
      els.h2hMySelect.value = state.h2hMyId;
      els.h2hOppSelect.value = state.h2hOppId;
      renderH2HResult();
    });

    // Squad Controls
    els.loadSampleSquadBtn.addEventListener("click", () => {
      state.squadIds = [...DEFAULT_SQUAD];
      saveSquad();
      renderSquadAudit();
      renderSquadRoster();
      renderOpponentIntel();
    });
    els.clearSquadBtn.addEventListener("click", () => {
      state.squadIds = [];
      saveSquad();
      renderSquadAudit();
      renderSquadRoster();
      renderOpponentIntel();
    });
    els.squadSearchInput.addEventListener("input", e => {
      state.squadSearch = e.target.value;
      renderSquadRoster();
    });

    // Keyboard shortcuts (/ to search)
    document.addEventListener("keydown", e => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "SELECT") {
        e.preventDefault();
        if (state.activeTab !== "counterpick") switchTab("counterpick");
        els.opponentSearch.focus();
      } else if (e.key === "Escape" && document.activeElement === els.opponentSearch && state.searchQuery) {
        els.clearSearchBtn.click();
      }
    });
  }

  function init() {
    updateSquadBadge();
    populateH2HSelects();
    renderQuickThreats();
    renderOpponentRoster();
    renderOpponentIntel();
    renderCoachGuide();
    bindEvents();
  }

  init();
})();
