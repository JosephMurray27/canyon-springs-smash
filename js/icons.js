/**
 * Custom crisp SVG fighter emblem generator.
 * Zero external image dependencies — instant rendering online and offline.
 */
(function () {
  const GLYPHS = {
    cap: `<path d="M10 25c0-8 6-14 14-14s14 6 14 14H10z" fill="currentColor"/><path d="M8 25h32c1.5 0 2.5 1.2 2.5 2.5S41.5 30 40 30H8c-1.5 0-2.5-1.2-2.5-2.5S6.5 25 8 25z" fill="#fff" opacity="0.92"/><circle cx="24" cy="19" r="4.5" fill="#fff"/>`,
    tie: `<path d="M18 11h12l-2 6h-8l-2-6z" fill="currentColor"/><path d="M20 17h8l3 16-7 6-7-6 3-16z" fill="currentColor"/><path d="M21 24h6v2h-6z" fill="#fff" opacity="0.85"/>`,
    triforce: `<polygon points="24,8 32,22 16,22" fill="currentColor"/><polygon points="16,23 24,37 8,37" fill="currentColor"/><polygon points="32,23 40,37 24,37" fill="currentColor"/>`,
    screw: `<circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M28 11c-7 2-11 7-11 13s4 11 11 13" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><path d="M20 11c7 2 11 7 11 13s-4 11-11 13" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`,
    egg: `<path d="M24 9c7 0 12 9 12 17 0 7-5 12-12 12s-12-5-12-12c0-8 5-17 12-17z" fill="#fff" opacity="0.95"/><circle cx="19" cy="21" r="3.2" fill="currentColor"/><circle cx="29" cy="27" r="3.8" fill="currentColor"/><circle cx="22" cy="32" r="2.2" fill="currentColor"/>`,
    star: `<path d="M24 8l4.7 9.6 10.6 1.5-7.6 7.5 1.8 10.5L24 32.1l-9.5 5 1.8-10.5-7.6-7.5 10.6-1.5z" fill="currentColor"/>`,
    starfox: `<path d="M10 15l14 7 14-7-5 15-9 8-9-8-5-15z" fill="currentColor"/><path d="M16 19l8 4 8-4-3 8-5 4-5-4-3-8z" fill="#fff" opacity="0.9"/>`,
    bolt: `<path d="M27 7L13 26h9l-3 15 16-20h-9l1-14z" fill="currentColor"/>`,
    psi: `<circle cx="24" cy="24" r="6" fill="#fff"/><path d="M10 24c4-7 24-7 28 0-4 7-24 7-28 0z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 9v30" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`,
    falcon: `<path d="M9 17c8-4 22-4 30 0l-6 6H15l-6-6z" fill="currentColor"/><path d="M14 23l10 15 10-15-10 4-10-4z" fill="#fff" opacity="0.9"/>`,
    crown: `<path d="M9 33l3-16 8 7 4-11 4 11 8-7 3 16H9z" fill="currentColor"/><rect x="10" y="34" width="28" height="4" rx="2" fill="#fff" opacity="0.9"/>`,
    claw: `<path d="M12 12c4 6 5 14 3 23M23 10c3 7 3 16 1 26M35 12c-1 8-2 16-6 23" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`,
    hammer: `<rect x="12" y="11" width="24" height="14" rx="3" fill="currentColor"/><rect x="21" y="25" width="6" height="14" rx="2" fill="#fff" opacity="0.85"/>`,
    pill: `<g transform="rotate(-35 24 24)"><rect x="10" y="17" width="14" height="14" rx="7" fill="#fff"/><rect x="22" y="17" width="16" height="14" rx="7" fill="currentColor"/></g>`,
    falchion: `<path d="M24 7l5 7-2 16h-6l-2-16 5-7z" fill="#fff" opacity="0.95"/><path d="M14 28h20v4H14z" fill="currentColor"/><rect x="21" y="32" width="6" height="8" rx="1.5" fill="currentColor"/>`,
    gnw: `<circle cx="24" cy="14" r="6" fill="#fff"/><path d="M15 21h18l2 12H13l2-12z" fill="#fff"/><path d="M10 25l7-2M38 25l-7-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    mask: `<path d="M10 18c5-5 23-5 28 0-2 10-8 16-14 19-6-3-12-9-14-19z" fill="#fff" opacity="0.95"/><path d="M15 21l7 3-5 3-2-6zm18 0l-7 3 5 3 2-6z" fill="currentColor"/>`,
    wings: `<path d="M24 28C16 25 10 18 9 11c5 3 10 6 15 11 5-5 10-8 15-11-1 7-7 14-15 17z" fill="currentColor"/><circle cx="24" cy="15" r="4" fill="#fff" opacity="0.9"/>`,
    wario: `<path d="M9 14l6 19 9-12 9 12 6-19h-6l-3 10-6-9-6 9-3-10H9z" fill="currentColor"/>`,
    snake: `<circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 12v6m0 12v6M12 24h6m12 0h6" stroke="#fff" stroke-width="2.5"/><circle cx="24" cy="24" r="3" fill="currentColor"/>`,
    pokeball: `<circle cx="24" cy="24" r="14" fill="#fff" opacity="0.92"/><path d="M10 24a14 14 0 0 1 28 0H10z" fill="currentColor"/><rect x="10" y="22.5" width="28" height="3" fill="#0f172a"/><circle cx="24" cy="24" r="4.5" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>`,
    peanut: `<path d="M12 31l14-16 6 6-10 11H12z" fill="currentColor"/><circle cx="33" cy="16" r="4" fill="#fff"/>`,
    ring: `<circle cx="24" cy="24" r="12" fill="none" stroke="#FACC15" stroke-width="4.5"/><circle cx="24" cy="24" r="7" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6"/>`,
    pikmin: `<path d="M24 38V19" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M24 19c-6-6-2-12 4-10 4 1 3 8-4 10z" fill="currentColor"/><circle cx="24" cy="30" r="6" fill="currentColor"/>`,
    aura: `<path d="M24 8c5 7 9 12 9 18a9 9 0 1 1-18 0c0-6 4-11 9-18z" fill="currentColor"/><path d="M24 18c3 4 4 6 4 9a4 4 0 1 1-8 0c0-3 1-5 4-9z" fill="#fff" opacity="0.9"/>`,
    gyro: `<ellipse cx="24" cy="24" rx="14" ry="5.5" fill="currentColor"/><rect x="21" y="10" width="6" height="28" rx="3" fill="#fff" opacity="0.9"/>`,
    leaf: `<path d="M12 32c0-13 10-21 24-21-1 14-9 23-22 23l-2-2z" fill="currentColor"/><path d="M14 32l14-14" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    buster: `<rect x="10" y="18" width="22" height="12" rx="6" fill="currentColor"/><circle cx="35" cy="24" r="4.5" fill="#fff"/>`,
    sun: `<circle cx="24" cy="24" r="8" fill="currentColor"/><path d="M24 8v5m0 22v5M8 24h5m22 0h5M13 13l3.5 3.5M31.5 31.5L35 35M35 13l-3.5 3.5M16.5 31.5L13 35" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
    glove: `<path d="M14 21c0-6 5-10 11-10s10 4 10 10v7c0 4-3 7-7 7h-7c-4 0-7-3-7-7v-7z" fill="currentColor"/><rect x="16" y="34" width="16" height="4" rx="2" fill="#fff" opacity="0.9"/>`,
    shuriken: `<path d="M24 7l4 13 13 4-13 4-4 13-4-13-13-4 13-4z" fill="currentColor"/><circle cx="24" cy="24" r="3.5" fill="#fff"/>`,
    staff: `<path d="M13 37L31 15" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><circle cx="33" cy="13" r="5" fill="currentColor"/><circle cx="33" cy="13" r="2.2" fill="#fff"/>`,
    pacman: `<path d="M24 24l11-8a13.5 13.5 0 1 0 0 16l-11-8z" fill="currentColor"/><circle cx="25" cy="16" r="2" fill="#0f172a"/>`,
    tome: `<rect x="12" y="11" width="24" height="26" rx="3" fill="currentColor"/><path d="M17 11v26" stroke="#fff" stroke-width="2.5"/><path d="M22 19h9m-9 5h7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`,
    monado: `<circle cx="20" cy="28" r="8" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M25 22l12-12 2 5-11 11z" fill="#fff" opacity="0.95"/><circle cx="20" cy="28" r="3" fill="#38BDF8"/>`,
    clown: `<circle cx="24" cy="25" r="12" fill="currentColor"/><circle cx="19" cy="22" r="2.5" fill="#fff"/><circle cx="29" cy="22" r="2.5" fill="#fff"/><path d="M17 29c4 3 10 3 14 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`,
    can: `<rect x="15" y="12" width="18" height="24" rx="3" fill="currentColor"/><path d="M15 20h18M15 28h18" stroke="#fff" stroke-width="2.5"/>`,
    headband: `<path d="M10 18h28v7H10z" fill="currentColor"/><path d="M35 22l7 9M31 24l6 11" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>`,
    buster_sword: `<path d="M11 35L33 11l5 5-22 24-5-5z" fill="#E2E8F0"/><path d="M13 33l4 4-6 4 2-8z" fill="currentColor"/><circle cx="21" cy="26" r="2.3" fill="currentColor"/>`,
    moon: `<path d="M28 10a14 14 0 1 0 10 24 11 11 0 1 1-10-24z" fill="currentColor"/><circle cx="32" cy="18" r="2" fill="#fff"/>`,
    squid: `<path d="M24 9l12 15H12L24 9z" fill="currentColor"/><path d="M16 24v12M21 24v14M27 24v14M32 24v12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
    wing_claw: `<path d="M9 15l15 9 15-9-5 17-10-5-10 5-5-17z" fill="currentColor"/>`,
    whip: `<path d="M12 36c4-10 10-8 14-14s4-11 11-11" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="37" cy="11" r="3" fill="#fff"/>`,
    plant: `<path d="M24 28v10M16 38h16" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="18" r="10" fill="currentColor"/><path d="M24 18l9-4v8l-9-4z" fill="#0f172a"/><circle cx="20" cy="14" r="2.2" fill="#fff"/>`,
    sword_shield: `<path d="M13 13h22v12c0 8-11 14-11 14s-11-6-11-14V13z" fill="currentColor"/><path d="M24 16v18m-6-11h12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
    feather: `<path d="M13 35C15 19 25 11 37 10c-2 12-9 21-24 25z" fill="currentColor"/><path d="M12 36L31 16" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    crest: `<path d="M24 9l11 9-5 19H18l-5-19 11-9z" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M24 14v18M17 22h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`,
    arms: `<path d="M10 28c6-12 12 8 18-6 4-8 8-4 10 2" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="24" r="4" fill="#fff"/>`,
    pickaxe: `<path d="M14 14c7-2 15 1 20 7" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M28 16L13 35" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/>`,
    wing: `<path d="M10 34C14 18 26 10 39 9c-4 9-10 15-17 17l-12 8z" fill="currentColor"/><path d="M16 30c6-7 12-11 18-13" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    aegis: `<polygon points="24,8 34,20 24,40 14,20" fill="currentColor"/><polygon points="24,14 29,21 24,33 19,21" fill="#fff" opacity="0.88"/>`,
    devil: `<path d="M10 15l11 10-7 11 10-6 10 6-7-11 11-10-14 6-14-6z" fill="currentColor"/>`,
    keyblade: `<path d="M12 34L32 14" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="M29 17l5 5-3 3-5-5" fill="currentColor"/><circle cx="12" cy="34" r="5" fill="none" stroke="currentColor" stroke-width="3"/>`
  };

  let gradientSeq = 0;

  function renderEmblem(fighter, size = 48, className = "") {
    const glyph = GLYPHS[fighter.icon] || GLYPHS.star;
    const c1 = fighter.color || "#38BDF8";
    const c2 = fighter.color2 || "#1E293B";
    const gradId = `bg-${fighter.id}-${++gradientSeq}`;
    return `
      <span class="fighter-emblem ${className}" style="width:${size}px;height:${size}px;--emblem-c1:${c1};--emblem-c2:${c2};color:${c1};">
        <svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${c1}" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="${c2}" stop-opacity="0.16"/>
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="44" height="44" rx="11" fill="url(#${gradId})" stroke="${c1}" stroke-opacity="0.52" stroke-width="1.5"/>
          <path d="M10 3.5h28" stroke="#fff" stroke-opacity="0.22" stroke-width="1" stroke-linecap="round"/>
          <g>${glyph}</g>
        </svg>
      </span>
    `;
  }

  window.SSBU_ICONS = { renderEmblem };
})();
