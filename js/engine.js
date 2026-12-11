/**
 * Matchup & Squad Evaluation Engine
 * Combines curated competitive Smash Ultimate counterpick data with an
 * archetype/trait evaluation engine so ANY 1v1 matchup and ANY Squad roster
 * produces accurate, plain-English coaching guidance.
 */
(function () {
  const { FIGHTERS, ARCHETYPES } = window.SSBU_DATA;
  const FIGHTER_MAP = new Map(FIGHTERS.map(f => [f.id, f]));

  const TOP_ONLINE_THREAT_IDS = [
    "steve", "sonic", "rob", "samus", "cloud", "pyra-mythra",
    "bowser", "king-k-rool", "ness", "wolf", "mr-game-and-watch",
    "kazuya", "sora", "mario", "fox", "palutena"
  ];

  function getFighter(id) {
    return FIGHTER_MAP.get(id) || null;
  }

  function searchFighters(query, filter = "all") {
    const q = (query || "").trim().toLowerCase();
    return FIGHTERS.filter(f => {
      if (filter === "threats" && !f.onlineThreat) return false;
      if (filter === "dlc") {
        const numVal = parseInt(f.num, 10);
        if (isNaN(numVal) || numVal < 70) return false;
      }
      if (filter !== "all" && filter !== "threats" && filter !== "dlc") {
        if (f.archetype !== filter) return false;
      }
      if (!q) return true;
      if (f.name.toLowerCase().includes(q)) return true;
      if (f.num.toLowerCase().includes(q)) return true;
      if (f.series.toLowerCase().includes(q)) return true;
      if (f.archetype.toLowerCase().includes(q)) return true;
      if (f.aliases && f.aliases.some(a => a.toLowerCase().includes(q))) return true;
      return false;
    });
  }

  function scoreLabel(score) {
    if (score >= 2) return { text: "+2 Strong Counter", short: "+2", cls: "tier-strong" };
    if (score === 1) return { text: "+1 Advantage", short: "+1", cls: "tier-adv" };
    if (score === 0) return { text: "0 Even / Skill", short: "0", cls: "tier-even" };
    if (score === -1) return { text: "-1 Uphill", short: "-1", cls: "tier-disadv" };
    return { text: "-2 Tough Matchup", short: "-2", cls: "tier-hard" };
  }

  /**
   * Evaluate any fighter (`myId`) against any opponent (`oppId`).
   * Returns { score (-2..2), source ('curated'|'reverse'|'engine'), reason, keys, watchOut }
   */
  function evaluateMatchup(myId, oppId) {
    if (myId === oppId) {
      const f = getFighter(myId);
      return {
        score: 0,
        source: "ditto",
        reason: `Mirror match (${f.name} vs ${f.name}). Both players share identical tools—pure fundamentals and adaptation decide it.`,
        keys: [
          "Track which habits the opponent repeats out of shield and at the ledge",
          "Win neutral patiently rather than swinging the exact same move at the same time",
          "Use the Coach's Danger Moves list to punish your mirror's favorite cheese"
        ],
        watchOut: "In mirrors, whoever gets impatient and chases first usually eats their own character's best punish."
      };
    }

    const me = getFighter(myId);
    const opp = getFighter(oppId);
    if (!me || !opp) return null;

    // 1. Check if `me` is directly in `opp.counters`
    const direct = (opp.counters || []).find(c => c.id === myId);
    if (direct) {
      return {
        score: direct.score,
        source: "curated",
        reason: direct.reason,
        keys: direct.keys,
        watchOut: direct.watchOut
      };
    }

    // 2. Check reverse: is `opp` listed as a counter to `me`?
    const reverse = (me.counters || []).find(c => c.id === oppId);
    if (reverse) {
      const invScore = -reverse.score;
      return {
        score: invScore,
        source: "reverse",
        reason: `${opp.name} naturally counters ${me.name}: ${reverse.reason}`,
        keys: [
          `Expect ${opp.name} to exploit this: "${reverse.keys[0]}"`,
          `Play around ${opp.name}'s danger tools: ${opp.dangerMoves[0]}`,
          `Focus on ${opp.weaknesses}`
        ],
        watchOut: `In this tough matchup, avoid autopilot—${reverse.watchOut}`
      };
    }

    // 3. Deterministic Archetype + Trait Matchup Synthesis
    let raw = 0;
    const reasons = [];
    const keys = [];

    const myArch = ARCHETYPES[me.archetype];
    if (myArch && myArch.beats.includes(opp.archetype)) {
      raw += 1;
      reasons.push(`${me.archetype} style naturally pressures ${opp.archetype}s`);
    } else if (myArch && myArch.losesTo.includes(opp.archetype)) {
      raw -= 1;
      reasons.push(`${opp.archetype} style can frustrate ${me.archetype}s`);
    }

    // Trait interactions
    if (opp.traits.projectile && (me.traits.reflector || me.traits.absorber)) {
      raw += 1;
      reasons.push(`${me.name}'s reflector/absorber threatens ${opp.name}'s projectiles`);
      keys.push(`Flash your reflector/absorber when ${opp.name} tries to camp from afar`);
    }
    if (me.traits.disjoint && !opp.traits.disjoint && opp.range <= 2) {
      raw += 1;
      reasons.push(`${me.name}'s weapon reach beats ${opp.name}'s short limbs safely`);
      keys.push(`Space attacks cleanly at tip range—never trade punches up close`);
    }
    if (opp.traits.bigBody && me.speed >= 4) {
      raw += 1;
      reasons.push(`${me.name}'s speed combos ${opp.name}'s big hurtbox reliably`);
      keys.push(`Push advantage hard and juggle ${opp.name} whenever they're above you`);
    }
    if (opp.traits.weakRecovery && me.traits.edgeguard) {
      raw += 0.7;
      reasons.push(`${me.name} can edgeguard ${opp.name}'s exploitable recovery early`);
      keys.push(`Get ${opp.name} offstage and intercept their recovery before they snap to ledge`);
    }
    if (me.traits.weakRecovery && opp.traits.edgeguard) {
      raw -= 0.7;
      reasons.push(`${opp.name} can threaten ${me.name} offstage`);
    }
    if (opp.traits.disjoint && !me.traits.disjoint && me.range <= 2 && !me.traits.projectile) {
      raw -= 0.8;
      reasons.push(`${opp.name}'s disjointed reach makes getting inside tough for ${me.name}`);
    }
    if (me.traits.projectile && opp.speed <= 2 && !opp.traits.reflector && !opp.traits.absorber) {
      raw += 0.8;
      reasons.push(`${me.name}'s projectiles force slow ${opp.name} into risky approaches`);
      keys.push(`Control space patiently with projectiles and punish ${opp.name}'s forced jumps`);
    }

    const clamped = Math.max(-2, Math.min(2, Math.round(raw)));

    if (keys.length < 3) {
      keys.push(`Respect ${opp.dangerMoves[0]} and keep center stage`);
    }
    if (keys.length < 3) {
      keys.push(`Target ${opp.name}'s weakness: ${opp.weaknesses}`);
    }
    if (keys.length < 3) {
      keys.push(clamped >= 1
        ? `Press your natural advantages instead of rushing blindly into ${opp.name}'s best range`
        : `Stay patient—bait out ${opp.name}'s laggy commits and punish landings`);
    }

    const summaryReason = reasons.length > 0
      ? reasons.slice(0, 2).join(", and ") + "."
      : `Balanced neutral between ${me.name} (${me.archetype}) and ${opp.name} (${opp.archetype}); execution and stage choice decide it.`;

    return {
      score: clamped,
      source: "engine",
      reason: summaryReason.charAt(0).toUpperCase() + summaryReason.slice(1),
      keys: keys.slice(0, 3),
      watchOut: `Watch out for ${opp.dangerMoves[0]} and ${opp.dangerMoves[1] || opp.dangerMoves[0]}.`
    };
  }

  /**
   * Returns ranked counterpicks for an opponent, plus an optional Easy-Pickup list
   * and Squad-filtered recommendations.
   */
  function getCounterpicks(oppId, { easyOnly = false } = {}) {
    const opp = getFighter(oppId);
    if (!opp) return { counters: [], easyPickups: [] };

    const curated = (opp.counters || []).map(c => ({
      ...c,
      fighter: getFighter(c.id),
      isCurated: true
    })).filter(c => c.fighter);

    // Build an expanded pool of Easy-to-Pickup counters if curated lacks Easy options
    const easyPool = FIGHTERS
      .filter(f => f.id !== oppId && f.difficulty === "Easy")
      .map(f => {
        const existing = curated.find(c => c.id === f.id);
        if (existing) return existing;
        const ev = evaluateMatchup(f.id, oppId);
        return {
          id: f.id,
          score: ev.score,
          reason: ev.reason,
          keys: ev.keys,
          watchOut: ev.watchOut,
          fighter: f,
          isCurated: false
        };
      })
      .filter(item => item.score >= 1)
      .sort((a, b) => b.score - a.score || (b.isCurated ? 1 : 0) - (a.isCurated ? 1 : 0) || b.fighter.power - a.fighter.power);

    let resultList = curated;
    if (easyOnly) {
      const easyCurated = curated.filter(c => c.fighter.difficulty === "Easy");
      const combined = [...easyCurated];
      for (const item of easyPool) {
        if (!combined.some(x => x.id === item.id) && combined.length < 4) {
          combined.push(item);
        }
      }
      resultList = combined.length > 0 ? combined : curated.filter(c => c.fighter.difficulty !== "Technical");
    }

    return {
      counters: resultList,
      easyPickups: easyPool.slice(0, 3)
    };
  }

  /**
   * Evaluates a user's Canyon Springs Squad against an opponent.
   */
  function getSquadMatchups(squadIds, oppId) {
    if (!squadIds || squadIds.length === 0) return [];
    return squadIds
      .map(id => {
        const fighter = getFighter(id);
        if (!fighter) return null;
        const evalData = evaluateMatchup(id, oppId);
        return { fighter, ...evalData };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);
  }

  /**
   * Analyzes overall squad coverage vs the 16 most common online threats
   * and recommends 1-2 Easy/Intermediate secondary pickups to cover weaknesses.
   */
  function analyzeSquad(squadIds) {
    if (!squadIds || squadIds.length === 0) {
      return { threats: [], gaps: [], strong: [], recommendedSecondaries: [] };
    }

    const threats = TOP_ONLINE_THREAT_IDS.map(tid => {
      const opp = getFighter(tid);
      const squadResults = getSquadMatchups(squadIds, tid);
      const best = squadResults[0];
      return { opp, best };
    });

    const gaps = threats.filter(t => t.best && t.best.score <= 0).sort((a, b) => a.best.score - b.best.score);
    const strong = threats.filter(t => t.best && t.best.score >= 1);

    // Recommend candidates not currently in squad that beat the most gaps
    let recommendedSecondaries = [];
    if (gaps.length > 0) {
      const candidates = FIGHTERS.filter(f => !squadIds.includes(f.id) && f.difficulty !== "Technical");
      recommendedSecondaries = candidates.map(cand => {
        const covered = gaps.filter(g => evaluateMatchup(cand.id, g.opp.id).score >= 1);
        const strongCount = gaps.filter(g => evaluateMatchup(cand.id, g.opp.id).score === 2).length;
        return {
          fighter: cand,
          coversCount: covered.length,
          strongCount,
          coveredNames: covered.map(g => g.opp.name)
        };
      })
        .filter(c => c.coversCount > 0)
        .sort((a, b) => b.coversCount - a.coversCount || b.strongCount - a.strongCount)
        .slice(0, 3);
    }

    return { threats, gaps, strong, recommendedSecondaries };
  }

  window.SSBU_ENGINE = {
    TOP_ONLINE_THREAT_IDS,
    getFighter,
    searchFighters,
    scoreLabel,
    evaluateMatchup,
    getCounterpicks,
    getSquadMatchups,
    analyzeSquad
  };
})();
