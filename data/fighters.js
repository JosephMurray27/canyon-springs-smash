/**
 * Canyon Springs High School Esports — Super Smash Bros. Ultimate Matchup Data
 * Classic script global namespace (`window.SSBU_DATA`) so it works seamlessly
 * both over http://localhost and directly via file:// without CORS issues.
 */
(function () {
  const ARCHETYPES = {
    "Swordie": {
      id: "Swordie",
      short: "Swordie",
      tagline: "Long-range weapon hitboxes that beat punches safely",
      beats: ["Heavy / Grappler", "Rushdown", "All-Rounder"],
      losesTo: ["Zoner", "Trapper / Setup"],
      coachSummary: "Sword fighters hit with weapons that have no hurtbox on the blade ('disjoints'). They wall out short-range brawlers and big bodies, but can get frustrated by heavy projectiles if they lack a reflector.",
      howToBeat: "Force them to swing first, shield or dash-back their landing aerials, and edgeguard them offstage where many swordies recover linearly."
    },
    "Zoner": {
      id: "Zoner",
      short: "Zoner",
      tagline: "Controls space with projectiles and keeps opponents out",
      beats: ["Heavy / Grappler", "Swordie", "Trapper / Setup"],
      losesTo: ["Rushdown", "Bait & Punish"],
      coachSummary: "Zoners want to stand across the stage and fire missiles, arrows, or bombs. They crush slow heavy characters who can't get in, especially in online matches.",
      howToBeat: "Walk forward and shield (don't blindly jump into projectiles), use characters with reflectors or high speed, and once you're in their face, don't let them reset distance."
    },
    "Rushdown": {
      id: "Rushdown",
      short: "Rushdown",
      tagline: "Blazing speed and nonstop close-range pressure",
      beats: ["Zoner", "Trapper / Setup", "All-Rounder"],
      losesTo: ["Swordie", "Bait & Punish"],
      coachSummary: "Rushdown characters overwhelm opponents with fast movement, rapid attacks, and relentless combos. They close the gap on zoners before projectiles can start.",
      howToBeat: "Use big sword swings to wall out their approaches, stay patient in shield with a fast Out-of-Shield option, and punish their aggressive landings."
    },
    "Heavy / Grappler": {
      id: "Heavy / Grappler",
      short: "Heavy",
      tagline: "Massive damage, armor, and early KOs—but big & slower",
      beats: ["FGC / Combo"],
      losesTo: ["Zoner", "Swordie", "Rushdown", "Trapper / Setup"],
      coachSummary: "Heavies survive to high percents and can steal a game in 3–4 hits (and are extra scary online!). However, their huge bodies make them easy to combo and zone out.",
      howToBeat: "Never trade hits toe-to-toe. Camp them with projectiles or long swords, juggle them when they're above you, and attack them offstage."
    },
    "Bait & Punish": {
      id: "Bait & Punish",
      short: "Bait & Punish",
      tagline: "Fakes approaches to force mistakes, then hits hard",
      beats: ["Rushdown", "Heavy / Grappler"],
      losesTo: ["Zoner", "Swordie"],
      coachSummary: "Bait-and-punish fighters dance just outside your attack range, wait for you to whiff a big move, and punish you with a massive combo or KO.",
      howToBeat: "Don't throw out laggy smash attacks or dash attacks blindly. Use safe pokes, projectiles, and force them to approach you."
    },
    "Trapper / Setup": {
      id: "Trapper / Setup",
      short: "Trapper",
      tagline: "Places items, blocks, or traps to control the stage",
      beats: ["Heavy / Grappler", "Bait & Punish"],
      losesTo: ["Swordie", "Rushdown", "Zoner"],
      coachSummary: "Setup characters (like Steve, Snake, Pac-Man) build a fortress of blocks, grenades, or hydrants and punish you for rushing in recklessly.",
      howToBeat: "Use big disjointed swords to break traps safely from mid-range, or out-zone/rush them before they can set up their resources."
    },
    "All-Rounder": {
      id: "All-Rounder",
      short: "All-Rounder",
      tagline: "Balanced toolkit: solid speed, projectile, and combos",
      beats: ["Heavy / Grappler"],
      losesTo: ["Swordie"],
      coachSummary: "All-rounders adapt to any situation—they can throw a fireball to force action, box up close, and edgeguard reliably.",
      howToBeat: "Out-range them cleanly with a sword character or out-speed them with a specialist. Pay attention to which habit your opponent relies on most."
    },
    "FGC / Combo": {
      id: "FGC / Combo",
      short: "Combo / FGC",
      tagline: "Explosive 0-to-death or 60%+ damage off a single grab or jab",
      beats: ["Rushdown", "All-Rounder"],
      losesTo: ["Zoner", "Swordie"],
      coachSummary: "Fighting-game characters (Kazuya, Terry, Ryu/Ken) and ultra-combo characters (Luigi) melt stocks up close if you stand within arm's reach.",
      howToBeat: "Do NOT brawl them up close. Space them out with long swords or camp them with projectiles so they have to fight just to touch you."
    }
  };

  const COACH_GLOSSARY = [
    {
      term: "Disjoint (Sword Range)",
      plain: "An attack hitbox that extends past the character's body (like Cloud's sword). If you swing at the same time as a puncher, your sword wins cleanly without you taking damage."
    },
    {
      term: "Neutral",
      plain: "The phase of the match where neither player is hitting or cornering the other—both are moving around looking for the first clean hit."
    },
    {
      term: "Out-of-Shield (OOS)",
      plain: "Your fastest attack immediately after blocking an opponent's move. Characters like Mr. Game & Watch, Bowser, and Cloud have scary OOS attacks that punish unsafe hits on their shield."
    },
    {
      term: "Edgeguard vs. Ledge Trap",
      plain: "Edgeguarding means jumping offstage to intercept the opponent before they grab the ledge. Ledge trapping means standing on stage near the ledge to catch whichever option they pick to get back up."
    },
    {
      term: "Zoner / Camping",
      plain: "Playing defensively from afar using projectiles (Samus Charge Shot, Link arrows, Steve mining) to force the opponent to make a risky approach."
    },
    {
      term: "Kill Confirm",
      plain: "A guaranteed 2-hit sequence where the first weak hit combos directly into a strong finishing blow (e.g., Roy Jab → Back-Air, Joker Fair-1 → Up-Smash)."
    },
    {
      term: "Online / Wi-Fi Factor",
      plain: "Online play adds a few frames of input delay. Heavy hitters, projectile zoners, and big armor moves become stronger because reacting at the last split-second is harder—patience and shielding win online."
    },
    {
      term: "DI (Directional Influence)",
      plain: "Holding the control stick perpendicular to the direction you're launched when hit. Good DI keeps you alive at higher percents and helps you escape combos."
    }
  ];

  const STAGE_GUIDE = [
    {
      name: "Small Battlefield / Pokémon Stadium 2",
      type: "Balanced (2 Side Platforms)",
      bestFor: "All-Rounders, Swordies, Combo Fighters",
      tip: "Best default 'neutral' starter stages. Enough room to dash around, with two low platforms that help land safely without letting zoners hide under a high top platform."
    },
    {
      name: "Final Destination / Kalos",
      type: "Flat / Wide Stage",
      bestFor: "Zoners, FGC / Grounded Combo Fighters (Kazuya, Little Mac)",
      tip: "No middle platforms means nowhere to land safely above projectiles, and grounded fighters never lose combos on platforms. Ban these vs Zoners or Kazuya!"
    },
    {
      name: "Battlefield / Yoshi's Story",
      type: "Tri-Platform (Top + 2 Side)",
      bestFor: "Up-Air Jugglers (Mario, Fox), Platform Campers",
      tip: "Low ceiling and three platforms make vertical KO moves lethal early, and help agile fighters navigate around projectiles."
    },
    {
      name: "Town & City / Smashville",
      type: "Moving Platforms / Wide Blastzones",
      bestFor: "Aggressive Horizontal Killers, Edgeguarders",
      tip: "Town & City has close side blastzones where edgeguards and horizontal hits kill super early. Smashville's single center platform rewards stage control."
    }
  ];

  /**
   * Complete SSBU Roster (86 character-select entries covering all 89 characters).
   * Attributes:
   * - id, num, name, aliases, series, archetype
   * - difficulty: 'Easy' | 'Intermediate' | 'Technical'
   * - weight: 'Feather' | 'Middle' | 'Heavy' | 'Superheavy'
   * - speed, range, power (1..5)
   * - color, color2, icon
   * - onlineThreat: boolean (extra common/dangerous in online high school matches)
   * - traits: { reflector, absorber, projectile, armor, disjoint, fastOOS, edgeguard, weakRecovery, bigBody }
   * - gameplan, dangerMoves, weaknesses, stageNote
   * - counters: [ { id, score (1 or 2), reason, keys: [3 bullets], watchOut } ]
   */
  const FIGHTERS = [
    {
      id: "mario", num: "01", name: "Mario", aliases: ["super mario"], series: "Super Mario",
      archetype: "All-Rounder", difficulty: "Easy", weight: "Middle", speed: 4, range: 2, power: 3,
      color: "#EF4444", color2: "#3B82F6", icon: "cap", onlineThreat: true,
      traits: { reflector: true, projectile: true, fastOOS: true, edgeguard: true },
      gameplan: "Up-air ladder combos, fast fireball approaches, and back-air spam at the ledge.",
      dangerMoves: ["Grab → Up-Air ladders", "Back-Air (fast, safe)", "Forward-Air spike offstage", "Cape / FLUDD edgeguards"],
      weaknesses: "Short arm/leg range—struggles cleanly against long swords and tall hitboxes.",
      stageNote: "Ban Battlefield/Yoshi's if possible (platforms feed Mario's Up-Air ladders); prefer flat or wide stages like Town & City.",
      counters: [
        { id: "lucina", score: 2, reason: "Lucina's sword cleanly out-ranges every Mario aerial and stuffs his Up-Air approaches.", keys: ["Space Falling Forward-Air & Neutral-Air at sword length", "Catch his predictable Fireball jumps with Up-Tilt", "Edgeguard his linear Up-B with Counter or Run-off Fair"], watchOut: "Don't jump carelessly above him—one Up-Air chain can take 50%+." },
        { id: "cloud", score: 2, reason: "Massive disjointed Back-Air and Up-B out-of-shield shut down Mario's close-range boxing.", keys: ["Wall him out with spaced Back-Air", "Use Up-B out of shield whenever he lands unsafely", "Charge Limit when he backs off to force him in"], watchOut: "Never recover lazily high—Mario's Cape or FLUDD can gimp Cloud offstage." },
        { id: "shulk", score: 1, reason: "Enormous sword hitbox dwarfs Mario's range, and Shield Art breaks Mario's combo strings.", keys: ["Use huge Nair/Fair walls so Mario can't get inside", "Pop Shield Art if caught in an Up-Air ladder", "Use Speed Art to whiff-punish his grabs"], watchOut: "Watch out for Shield grabs if you land high with aerials." },
        { id: "sephiroth", score: 1, reason: "Extreme spear reach keeps Mario locked out of grabbing range.", keys: ["Poke with Forward-Tilt and spaced Fair", "Edgeguard Mario's predictable recovery with Down-Air or Side-B", "Stay patient and make him burn double jump"], watchOut: "Sephiroth is light—if Mario gets inside your reach, reset to ledge." }
      ]
    },
    {
      id: "donkey-kong", num: "02", name: "Donkey Kong", aliases: ["dk", "dong"], series: "Donkey Kong",
      archetype: "Heavy / Grappler", difficulty: "Easy", weight: "Superheavy", speed: 3, range: 3, power: 5,
      color: "#92400E", color2: "#FACC15", icon: "tie", onlineThreat: true,
      traits: { armor: true, bigBody: true, weakRecovery: true },
      gameplan: "Fish for grabs (Cargo Throw offstage!), Giant Punch armor, and Back-Air walls.",
      dangerMoves: ["Cargo Throw (walks you offstage!)", "Giant Punch (Super Armor)", "Side-B (huge range + buries)", "Back-Air edgeguards"],
      weaknesses: "Massive hurtbox (combo food), weak vertical recovery, and struggles to land against juggles.",
      stageNote: "Pick stages with platforms (Battlefield/PS2) to combo him high; keep space to avoid Cargo Throw near ledge.",
      counters: [
        { id: "pikachu", score: 2, reason: "DK is too big to escape Pikachu's loops, and Thunder Jolt + edgeguarding annihilates DK's recovery.", keys: ["Combo DK endlessly with Back-Air and Up-Air", "Spam Thunder Jolt to force DK to shield or jump", "Follow DK offstage—one hit finishes his stock"], watchOut: "Respect DK's Giant Punch armor at high percent; shield and grab instead." },
        { id: "palutena", score: 2, reason: "Palutena's Neutral-Air juggles DK from 0% to 80% almost effortlessly.", keys: ["Chain Nair → Nair across the whole stage", "Force approaches with Explosive Flame", "Edgeguard his horizontal Up-B with Back-Air"], watchOut: "Don't let DK grab you near the ledge when you're at high percent." },
        { id: "samus", score: 2, reason: "DK has zero answer to Charge Shot + Missile zoning and gets juggled hard.", keys: ["Control space with Missiles and Charge Shot", "Anti-air DK's big jumps with Up-Air", "Drop bombs at the ledge to trap his big body"], watchOut: "Keep center stage—never back yourself into the corner." },
        { id: "byleth", score: 1, reason: "Classic 0-to-death Up-B combos work directly on DK, plus massive range.", keys: ["Space Forward-Air and Up-Tilt cleanly", "Learn the simple Up-B → Side-B juggle on DK", "Break his shield if he holds it against bow/spear"], watchOut: "DK is faster on the ground than Byleth—don't overextend." }
      ]
    },
    {
      id: "link", num: "03", name: "Link", aliases: ["botw link"], series: "The Legend of Zelda",
      archetype: "Zoner", difficulty: "Intermediate", weight: "Heavy", speed: 2, range: 4, power: 4,
      color: "#38BDF8", color2: "#FBBF24", icon: "triforce", onlineThreat: true,
      traits: { projectile: true, disjoint: true, fastOOS: true },
      gameplan: "Wall out with Remote Bomb, Boomerang, Arrows, and huge Neutral-Air / Up-B out of shield.",
      dangerMoves: ["Remote Bomb edge traps", "Up-B Out-of-Shield (kills early)", "Neutral-Air (beats most moves)", "Boomerang → Fair confirms"],
      weaknesses: "Slow ground speed and laggy grab; fast rushdown characters overwhelm his projectile startup.",
      stageNote: "Platforms help navigate over Boomerang/Arrows without jumping blindly into Link's Nair.",
      counters: [
        { id: "fox", score: 2, reason: "Fox's speed blows past Link's projectiles and Reflector counters Bomb/Boomerang setups.", keys: ["Dash-shield Boomerang and overwhelm Link up close", "Juggle Link relentlessly—his big body struggles to land", "Edgeguard his Up-B before he snaps to ledge"], watchOut: "Don't hit Link's shield carelessly—his Up-B out of shield kills Fox early." },
        { id: "wolf", score: 2, reason: "Wolf's Blaster wins projectile trades, Reflector denies Bomb setups, and speed dominates close range.", keys: ["Shoot Laser to interrupt Link's bomb pull", "Reflect Boomerangs back to steal stage control", "Punish his slow landings with Up-Smash or Back-Air"], watchOut: "Watch out for Link's Nair lingering hitbox when trying to challenge him in the air." },
        { id: "pyra-mythra", score: 2, reason: "Mythra is far too fast for Link to set up traps, and Foresight punishes Boomerang.", keys: ["Stay in Mythra to pressure Link nonstop", "Use Mythra's speed to catch Link pulling Bomb", "Switch to Pyra once Link is offstage or at kill percent"], watchOut: "Stay aware of Remote Bomb under the stage when recovering." },
        { id: "palutena", score: 1, reason: "Teleport recovery + fast Nair/Reflector bypasses Link's ledge traps easily.", keys: ["Use Reflector against Boomerang/Arrows", "Juggle Link when he's forced to jump", "Edgeguard with Back-Air (invincible shield arm)"], watchOut: "Avoid rushing straight into Link's Nair." }
      ]
    },
    {
      id: "samus", num: "04", name: "Samus", aliases: ["dark samus", "spamus"], series: "Metroid",
      archetype: "Zoner", difficulty: "Easy", weight: "Heavy", speed: 2, range: 4, power: 4,
      color: "#EA580C", color2: "#FACC15", icon: "screw", onlineThreat: true,
      traits: { projectile: true, fastOOS: true, bigBody: true },
      gameplan: "Charge Shot threats, Missile zoning, Bomb stall landings, and long Tether Grab.",
      dangerMoves: ["Full Charge Shot (kills at 90%)", "Up-B Out-of-Shield (Frame 4!)", "Forward-Air anti-air wall", "Grab → Up-Air/Fair"],
      weaknesses: "Laggy grab if whiffed, slow horizontal drift, and very vulnerable to reflectors/absorbers.",
      stageNote: "Pick stages with platforms (Battlefield/PS2) so you aren't trapped on a flat Final Destination hallway.",
      counters: [
        { id: "wolf", score: 2, reason: "Wolf's Reflector shuts down Charge Shot camping, and Wolf's air speed shreds Samus up close.", keys: ["Hold Reflector briefly when Samus holds full Charge Shot", "Walk and shield Missiles to take center stage", "Juggle Samus when she uses Morph Ball Bombs to stall"], watchOut: "Never mash unsafe moves on Samus's shield—her Up-B hits frame 4." },
        { id: "fox", score: 2, reason: "Fox runs circles around Samus's zoning, reflects Charge Shot, and pressures her shield.", keys: ["Stay in Samus's face so she never charges safely", "Use Shine (Down-B) to reflect Charge Shot", "Punish whiffed tether grabs with Upsmash"], watchOut: "Don't jump lazily into Samus's Forward-Air wall." },
        { id: "olimar", score: 2, reason: "Pikmin block Charge Shot and Missiles completely, breaking Samus's entire gameplan.", keys: ["Keep Blue/Red Pikmin in front to eat Charge Shots", "Out-camp Samus with Pikmin throws", "Punish her slow jumps with Up-Smash"], watchOut: "Watch out for Samus's Screw Attack (Up-B) OOS on your aerials." },
        { id: "min-min", score: 1, reason: "Min Min's arms out-range Samus's projectiles and hit her while she tries to charge.", keys: ["Use Dragon laser and Megawatt to stuff Bomb stalls", "Keep Samus at full-screen distance where her grab can't reach", "Edgeguard her floaty recovery with Ramram"], watchOut: "Once Samus gets directly under you, escape immediately." },
        { id: "ness", score: 1, reason: "PSI Magnet absorbs Charge Shot to heal Ness, removing Samus's main KO threat.", keys: ["Absorb Charge Shots with Down-B to heal", "Use PK Fire / Nair to pressure her big body", "Edgeguard with Yo-Yo at the ledge"], watchOut: "Samus's Forward-Air and tether beat Ness's stubby limbs if you rush blindly." }
      ]
    },
    {
      id: "dark-samus", num: "04ε", name: "Dark Samus", aliases: ["samus", "dsamus"], series: "Metroid",
      archetype: "Zoner", difficulty: "Easy", weight: "Heavy", speed: 2, range: 4, power: 4,
      color: "#1D4ED8", color2: "#38BDF8", icon: "screw", onlineThreat: true,
      traits: { projectile: true, fastOOS: true, bigBody: true },
      gameplan: "Identical core to Samus: Charge Shot, Missiles, Bomb stalls, slightly lower hurtbox/electric hits.",
      dangerMoves: ["Full Charge Shot", "Up-B Out-of-Shield", "Tether Grab", "Down-Air spike"],
      weaknesses: "Same as Samus: struggles vs Reflectors, rushdown pressure, and getting juggled.",
      stageNote: "Prefer platforms over Final Destination to navigate Missiles and Charge Shot.",
      counters: [
        { id: "wolf", score: 2, reason: "Reflector neutralizes Charge Shot and Wolf dominates neutral pacing.", keys: ["Use Reflector to threaten Charge Shot firing", "Stay just outside tether grab range and whiff-punish", "Pressure landings with Nair and Back-Air"], watchOut: "Don't land directly on Dark Samus's shield (Up-B OOS)." },
        { id: "fox", score: 2, reason: "Too fast for Dark Samus to comfortably zone or reset.", keys: ["Close distance quickly with Dash-Shield", "Reflect projectiles with Down-B", "Chain Up-Air juggles on her floaty fall speed"], watchOut: "Keep track of her Roll—she has a slower roll animation you can read." },
        { id: "olimar", score: 2, reason: "Pikmin absorb projectiles and win the battle of attrition.", keys: ["Use Pikmin to block Charge Shot", "Punish aggressive jumps with Up-Air", "Control mid-range with Smash attacks"], watchOut: "Respect her Up-B out of shield up close." }
      ]
    },
    {
      id: "yoshi", num: "05", name: "Yoshi", aliases: [], series: "Yoshi",
      archetype: "Rushdown", difficulty: "Easy", weight: "Heavy", speed: 4, range: 2, power: 4,
      color: "#22C55E", color2: "#EF4444", icon: "egg", onlineThreat: true,
      traits: { armor: true, fastOOS: true, projectile: true },
      gameplan: "Insane air speed, Double-Jump Super Armor, Nair out-of-shield, and egg pressure.",
      dangerMoves: ["Double-Jump Armor (breaks out of combos)", "Neutral-Air OOS (Frame 3!)", "Down-Air (deals 30%+)", "Forward-Air spike"],
      weaknesses: "No true recovery Up-B (relies on double jump), struggles against huge sword walls.",
      stageNote: "Flat or mid-sized stages with clean sightlines stop Yoshi from weaving around platforms.",
      counters: [
        { id: "cloud", score: 2, reason: "Cloud's massive sword cuts straight through Yoshi's short-range aerials before Yoshi can box.", keys: ["Wall out Yoshi's air drift with Back-Air", "Use Up-B OOS against Yoshi's Down-Air", "Charge Limit when Yoshi floats away"], watchOut: "Don't throw away your double jump offstage—Yoshi edgeguards well." },
        { id: "lucina", score: 2, reason: "Lucina's disjointed sword beats Yoshi's Nair, Fair, and Down-Air cleanly.", keys: ["Anti-air Yoshi's jumps with Up-Air and Forward-Tilt", "Space Fair safely so Yoshi can't Nair OOS", "Hit Yoshi's double-jump armor at high percent to break it"], watchOut: "Respect Down-Air on your shield—wait for all hits before dropping shield." },
        { id: "pyra-mythra", score: 2, reason: "Mythra matches Yoshi's air speed with sword range; Pyra kills Yoshi's heavy weight early.", keys: ["Out-space Yoshi's approaches with Mythra tilts", "Punish predictable Down-B landings", "Use Pyra's huge sword to catch Yoshi at the ledge"], watchOut: "Mythra is fragile offstage—recover high or mix up timing." },
        { id: "palutena", score: 1, reason: "Palutena's big disjointed aerials trade favorably and stuff Yoshi's jumps.", keys: ["Use Nair and Back-Air to beat Yoshi in the air", "Punish Egg Lay attempts with Dash Attack", "Stay patient when Yoshi fishes for Down-Air"], watchOut: "Watch for Yoshi's double-jump armor escaping your Up-Air juggles." }
      ]
    },
    {
      id: "kirby", num: "06", name: "Kirby", aliases: ["poyo"], series: "Kirby",
      archetype: "Bait & Punish", difficulty: "Easy", weight: "Feather", speed: 2, range: 1, power: 3,
      color: "#F472B6", color2: "#FB7185", icon: "star", onlineThreat: false,
      traits: { fastOOS: true, bigBody: false },
      gameplan: "Crouch under projectiles, fish for Forward-Throw combos, and gimp near the ledge.",
      dangerMoves: ["Inhale ('Kirbycide' near ledge)", "Forward-Air/Down-Air chains", "Down-B Stone (high armor)", "Forward-Smash"],
      weaknesses: "Very slow air speed, super light weight (dies early), and zero disjointed range.",
      stageNote: "Any spacious stage (PS2, Town & City) destroys Kirby's slow mobility.",
      counters: [
        { id: "lucina", score: 2, reason: "Kirby simply cannot touch a properly spaced sword—slow air speed traps him outside.", keys: ["Wall out with Back-Air and Forward-Tilt", "Force Kirby to jump, then swat him with Up-Air", "Never stand next to the edge waiting to get Inhaled"], watchOut: "Kirby can crouch under high hits—aim angled-down Tilts and low aerials." },
        { id: "shulk", score: 2, reason: "Massive sword range keeps Kirby from ever entering boxing distance.", keys: ["Keep Kirby at maximum spear/sword range", "Use Smash Art to KO ultra-light Kirby at 70%", "Avoid landing directly on Kirby's shield"], watchOut: "Don't hang lazily on the ledge against Kirby's Down-Air." },
        { id: "samus", score: 1, reason: "Missile and Charge Shot walls force Kirby's slow air drift to take huge risks.", keys: ["Use low Missiles and angled Shots (Kirby crouches under high ones!)", "Catch Kirby's jumps with Forward-Air", "Use Up-B OOS if he lands on you"], watchOut: "Remember Kirby can crouch right under uncharged high shots!" }
      ]
    },
    {
      id: "fox", num: "07", name: "Fox", aliases: [], series: "Star Fox",
      archetype: "Rushdown", difficulty: "Intermediate", weight: "Feather", speed: 5, range: 2, power: 3,
      color: "#38BDF8", color2: "#E2E8F0", icon: "starfox", onlineThreat: true,
      traits: { reflector: true, projectile: true, weakRecovery: true },
      gameplan: "Lightning dash speed, Dash Attack combos, Nair → Up-Smash kill confirm, and relentless tech chases.",
      dangerMoves: ["Nair → Up-Smash (kills at 95%!)", "Dash Attack → Up-Air strings", "Back-Air at ledge", "Fast Up-Tilt combos"],
      weaknesses: "Super light & fast-faller (dies early, gets combo'd hard), linear/exploitable recovery.",
      stageNote: "Avoid wide flat FD if you can't stop his rush; platforms help escape Up-Smash confirms—or edgeguard him hard on Town & City.",
      counters: [
        { id: "luigi", score: 2, reason: "Fox's fast fall speed makes him the easiest target in the game for Luigi's 0-to-death grab combos.", keys: ["Fish for Grab safely—one grab can take 70%+ or a stock", "Use Up-B out of shield if Fox mis-spaces Nair", "Edgeguard Fox's linear Up-B with Down-Air or Fireball"], watchOut: "Fox is much faster—don't whiff grabs randomly across the stage." },
        { id: "mr-game-and-watch", score: 2, reason: "G&W's Up-B OOS stuffs Fox's rushdown and Chef/Down-Air edgeguards Fox's recovery easily.", keys: ["Shield Fox's Nair/Dash Attack and immediately Up-B OOS", "Trap Fox offstage with Bacon (Neutral-B)", "Juggle Fox high with Up-Air"], watchOut: "G&W is extremely light—watch out for Fox's Up-Smash." },
        { id: "pikachu", score: 2, reason: "Pikachu combos fast-falling Fox effortlessly and edgeguards him offstage at 30%.", keys: ["Chase Fox offstage with Nair and Back-Air", "Use Thunder Jolt to force Fox out of his comfort dash", "Chain Up-Tilt and Back-Air loops"], watchOut: "Fox's Up-Smash kills Pikachu very early—don't land predictably." },
        { id: "kazuya", score: 1, reason: "If Kazuya touches fast-falling Fox once, Electric Wind God Fist leads to an instant KO.", keys: ["Use Tough Guy armor through weak Rapid Jabs", "Look for EWGF off Fox's landing approaches", "Stay patient and guard against Dash Attack"], watchOut: "Fox will dance around Kazuya if you chase him—let Fox come to you." }
      ]
    },
    {
      id: "pikachu", num: "08", name: "Pikachu", aliases: ["pika"], series: "Pokémon",
      archetype: "Rushdown", difficulty: "Technical", weight: "Feather", speed: 5, range: 2, power: 3,
      color: "#FACC15", color2: "#EF4444", icon: "bolt", onlineThreat: true,
      traits: { projectile: true, edgeguard: true, fastOOS: true },
      gameplan: "Tiny hurtbox pancakes under moves, Thunder Jolt camping, Back-Air loops, and deep edgeguards.",
      dangerMoves: ["Thunder Jolt approach", "Back-Air chains offstage", "Up-Throw → Thunder (KO)", "Quick Attack escape"],
      weaknesses: "Very light (dies early to strong single hits), struggles to KO cleanly if you avoid grabs/edgeguards.",
      stageNote: "Smaller stages with platforms can help clip Pikachu's tiny hurtbox; avoid letting Pikachu run away on huge stages.",
      counters: [
        { id: "mr-game-and-watch", score: 2, reason: "G&W's Bucket absorbs Thunder/Thunder Jolt, Up-B beats Pikachu's aerials, and Down-Smash kills at 70%.", keys: ["Bucket Pikachu's Thunder and Thunder Jolt", "Shield Pikachu's Nair/Fair and punish with Up-B OOS", "Keep swinging large lingering hitboxes (Nair/Bair) so Pikachu can't pancake"], watchOut: "Never get reckless near the edge—Pikachu can still edgeguard G&W." },
        { id: "mario", score: 1, reason: "Mario's big safe aerials, Cape, and Up-Smash clip Pikachu reliably and match his frame data.", keys: ["Use Back-Air and Nair to catch Pikachu's low hurtbox", "Press Up-Smash out of shield if Pikachu lands unsafely", "Fish for early F-Smash or edgeguards"], watchOut: "Don't waste Fireball when Pikachu is spamming Thunder Jolt—use platforms." },
        { id: "ness", score: 1, reason: "PSI Magnet heals from Thunder Jolt & Thunder, shutting down Pikachu's favorite neutral tool.", keys: ["Hold Down-B (PSI Magnet) to eat Thunder Jolts for free HP", "Use massive lingering Nair/Fair hitboxes", "Trap Pikachu's Quick Attack with PK Fire or Yo-Yo at ledge"], watchOut: "Pikachu can edgeguard Ness's PK Thunder recovery—recover low!" }
      ]
    },
    {
      id: "luigi", num: "09", name: "Luigi", aliases: ["weegi"], series: "Super Mario",
      archetype: "FGC / Combo", difficulty: "Technical", weight: "Middle", speed: 2, range: 2, power: 5,
      color: "#22C55E", color2: "#1E3A8A", icon: "cap", onlineThreat: true,
      traits: { projectile: true, fastOOS: true, weakRecovery: true },
      gameplan: "Fish for Tether Grab at 0% for massive 60-100% combos, Down-B Cyclone armor, and Up-B kills.",
      dangerMoves: ["Grab at 0% (0-to-death combo!)", "Down-B Cyclone (Invincible frames + kills)", "Up-B Out-of-Shield (kills at 75%!)", "Down-Throw combos"],
      weaknesses: "Awful air speed, super exploitable horizontal recovery (Side-B/Up-B), and short range.",
      stageNote: "Choose stages with platforms (Battlefield/PS2) so you aren't stuck on flat ground facing Luigi's grab!",
      counters: [
        { id: "shulk", score: 2, reason: "Shulk out-ranges Luigi's grab by miles and can Shield Art out of Luigi's 0-to-death combo!", keys: ["Activate Shield Art immediately if grabbed at 0%", "Keep Luigi locked outside with massive Fair/Nair walls", "Edgeguard Luigi's predictable Green Missile recovery"], watchOut: "Don't land directly on Luigi's shield—Up-B OOS kills Shulk." },
        { id: "samus", score: 2, reason: "Luigi's terrible air speed makes approaching Samus's Charge Shot & Missiles miserable.", keys: ["Keep Luigi full-screen with Missiles and Charge Shot", "Never jump carelessly over his grab—use bombs", "Edgeguard Luigi effortlessly with Forward-Air or Bomb"], watchOut: "Be careful at ledge—if Luigi gets inside, reset to platform." },
        { id: "min-min", score: 2, reason: "Min Min attacks from half a stage away where Luigi's grab is completely useless.", keys: ["Keep Luigi permanently outside grab distance", "Edgeguard Luigi's Side-B offstage with Ramram", "Use Up-Smash to reflect Fireballs if needed"], watchOut: "Watch out for Luigi Up-B if he sneaks underneath you." },
        { id: "lucina", score: 1, reason: "Clean sword spacing shuts down Luigi's slow movement and edgeguards him early.", keys: ["Space Forward-Tilt and Fair strictly at tip range", "Follow Luigi offstage and swat his Side-B with Nair/Counter", "Stay on platforms when Luigi fishes for 0% grabs"], watchOut: "Don't mash unsafe hits on Luigi's shield—Down-B and Up-B OOS hurt." }
      ]
    },
    {
      id: "ness", num: "10", name: "Ness", aliases: ["pk fire"], series: "EarthBound",
      archetype: "All-Rounder", difficulty: "Easy", weight: "Middle", speed: 3, range: 2, power: 4,
      color: "#EF4444", color2: "#FACC15", icon: "psi", onlineThreat: true,
      traits: { absorber: true, projectile: true, fastOOS: true, weakRecovery: true },
      gameplan: "PK Fire traps (huge online threat!), Back-Air/Fair walls, Back-Throw kills at 105%, and Yo-Yo at ledge.",
      dangerMoves: ["PK Fire spam → Grab / F-Smash", "Back-Throw (strongest kill throw)", "Down-Smash Yo-Yo hanging over ledge", "PK Thunder offstage hits"],
      weaknesses: "Stubby range vs swords, and PK Thunder recovery can be intercepted or body-blocked offstage.",
      stageNote: "Platforms help jump over PK Fire and recover safely without running straight into Yo-Yo.",
      counters: [
        { id: "lucina", score: 2, reason: "Lucina's sword out-ranges every Ness aerial, and Counter/body-blocking destroys Ness's Up-B recovery.", keys: ["Space swords outside PK Fire and Fair range", "Jump offstage and hit/Counter Ness's PK Thunder rocket", "Recover high or air-dodge to ledge to avoid Yo-Yo"], watchOut: "Hold SDI Up-and-Away if caught in PK Fire so you escape before he grabs." },
        { id: "cloud", score: 2, reason: "Cloud's huge sword beats Ness's stubby air game and easily intercepts Ness offstage.", keys: ["Wall Ness out with spaced Back-Air", "Clip Ness while he steers PK Thunder offstage", "Use Climhazzard sweetspot to avoid Yo-Yo at the ledge"], watchOut: "Don't get grabbed with your back to the edge past 95%." },
        { id: "shulk", score: 2, reason: "Ness simply cannot reach Shulk's Monado sword, and Shulk edgeguards Ness for free.", keys: ["Use huge Fair/Bair walls to shut down Ness's air drift", "Drop offstage to Counter or Nair Ness's PK Thunder", "Use Speed Art to punish PK Fire endlag"], watchOut: "Don't jump lazily into Ness's PSI Magnet combos." },
        { id: "rosalina-and-luma", score: 1, reason: "Down-B Gravitational Pull literally eats Ness's PK Thunder recovery offstage, causing instant SDs!", keys: ["Use Down-B near the ledge when Ness uses PK Thunder to steal his recovery!", "Wall Ness with Luma in front", "Eat PK Fire projectiles with Gravitational Pull"], watchOut: "Keep Luma healthy—without Luma, Ness hits hard." }
      ]
    },
    {
      id: "captain-falcon", num: "11", name: "Captain Falcon", aliases: ["falcon", "cf"], series: "F-Zero",
      archetype: "Rushdown", difficulty: "Easy", weight: "Heavy", speed: 5, range: 2, power: 4,
      color: "#3B82F6", color2: "#EF4444", icon: "falcon", onlineThreat: true,
      traits: { fastOOS: true, weakRecovery: true, bigBody: true },
      gameplan: "Explosive dash speed, Raptor Boost (Side-B) armor, Knee (Fair) kills, and Up-B command grabs.",
      dangerMoves: ["Side-B Raptor Boost → Up-Air", "Forward-Air Knee (kills at 70%)", "Down-Air spikes", "Dash Grab → combos"],
      weaknesses: "Big hurtbox, poor out-of-shield attacks against spaced hits, and very exploitable recovery.",
      stageNote: "Platforms help avoid his burst Side-B on flat ground; edgeguard him aggressively!",
      counters: [
        { id: "pikachu", score: 2, reason: "Falcon is big enough to loop effortlessly, and Thunder Jolt + edgeguarding shuts down Falcon's recovery.", keys: ["Spam Thunder Jolt to stop Falcon's dash speed", "Combo him hard off any grab or Nair", "Chase Falcon offstage—his Up-B has zero hitbox protecting him"], watchOut: "Respect Raptor Boost armor at mid percents—shield and punish it." },
        { id: "pyra-mythra", score: 2, reason: "Mythra is just as fast as Falcon WITH a sword, and Pyra hits him offstage cleanly.", keys: ["Wall out Falcon's approaches with Mythra's tilts", "Punish Falcon's Side-B with Foresight or Grab", "Edgeguard Falcon with Pyra/Mythra easily"], watchOut: "Watch your recovery—Falcon loves spiking Pyra/Mythra offstage." },
        { id: "mr-game-and-watch", score: 2, reason: "Falcon struggles to pressure G&W's shield without getting hit by Up-B OOS every single time.", keys: ["Shield Falcon's Side-B/Dash Attack and Up-B OOS", "Juggle Falcon's heavy fall speed with Up-Air", "Edgeguard Falcon offstage with Down-Air or Nair"], watchOut: "G&W dies at 60% to Knee or Up-Smash—play patient." }
      ]
    },
    {
      id: "jigglypuff", num: "12", name: "Jigglypuff", aliases: ["puff", "jiggs"], series: "Pokémon",
      archetype: "Bait & Punish", difficulty: "Intermediate", weight: "Feather", speed: 3, range: 1, power: 4,
      color: "#F9A8D4", color2: "#22D3EE", icon: "star", onlineThreat: false,
      traits: { edgeguard: true },
      gameplan: "Floaty aerial weaving, Pound shield-break setups, Sing → Rest kills, and deep offstage edgeguards.",
      dangerMoves: ["Rest (kills at 45%!)", "Sing → Rest", "Pound (destroys shields)", "Offstage Fair/Nair walls"],
      weaknesses: "Lightest weight in the game (dies at 60% to strong moves!) and loses badly to swords.",
      stageNote: "Small stages with low ceilings/walls (Town & City, Smashville) kill Puff absurdly early.",
      counters: [
        { id: "lucina", score: 2, reason: "Sword disjoints beat every single Puff aerial, and F-Smash kills Puff at 55%.", keys: ["Space Forward-Tilt and Up-Air underneath Puff", "Do NOT hold shield forever against Pound—spot-dodge or jump away", "Fish for clean F-Tilt or Shield Breaker punishments"], watchOut: "Don't swing wildly offstage where Puff can wall you out." },
        { id: "cloud", score: 2, reason: "Cloud's huge Back-Air and Cross Slash shred Puff at ridiculously low percents.", keys: ["Wall out Puff's air drift with Back-Air", "Kill Puff early with Limit Cross Slash or Up-Air", "Use Up-Tilt to anti-air Puff's floaty approaches"], watchOut: "Stay away from the edge when Cloud has no jump." },
        { id: "wolf", score: 1, reason: "Blaster forces Puff to approach, and Wolf's Back-Air/Smash attacks kill Puff very early.", keys: ["Shoot Blaster to force Puff off the air", "Anti-air with Up-Tilt and Up-Air", "Punish missed Sing/Rest with full charged Forward-Smash"], watchOut: "Careful recovering low—Puff's Fair/Nair can gimp Wolf's Up-B." }
      ]
    },
    {
      id: "peach", num: "13", name: "Peach", aliases: ["turnip"], series: "Super Mario",
      archetype: "Bait & Punish", difficulty: "Technical", weight: "Middle", speed: 3, range: 2, power: 4,
      color: "#F472B6", color2: "#FACC15", icon: "crown", onlineThreat: false,
      traits: { projectile: true, edgeguard: true },
      gameplan: "Float-cancel aerial combos, Turnip traps, Toad counters, and massive 60%+ damage strings.",
      dangerMoves: ["Turnip → Float Aerial 60% combos", "Down-Tilt combo starter", "Side-B Peach Bomber", "Back-Air / Fair kills"],
      weaknesses: "Slow ground speed and struggles against big disjointed swords that out-space her float.",
      stageNote: "Larger stages with room to out-space Turnip pulls work best.",
      counters: [
        { id: "shulk", score: 2, reason: "Massive sword hitbox beats Peach's float height, and Shield Art escapes her 60% combo trees.", keys: ["Wall Peach out with long Fair/Nair arcs", "Pop Shield Art the moment Peach lands a Down-Tilt combo", "Punish Turnip pulls from mid-range"], watchOut: "Don't drop your guard when Peach pulls a Stitch-face Turnip." },
        { id: "lucina", score: 2, reason: "Lucina's sword cleanly out-ranges Peach's float-cancel aerials.", keys: ["Hit Peach's float height with Up-Air and Forward-Tilt", "Catch Turnip pulls with Dash Attack or Fair", "Edgeguard Peach's Parasol recovery cleanly"], watchOut: "Watch out for Toad Counter if your swings become predictable." },
        { id: "cloud", score: 1, reason: "Cloud's Back-Air and Limit force Peach to respect space instead of freely pulling Turnips.", keys: ["Poke at Peach with Back-Air and Blade Beam", "Punish aggressive float approaches with Up-B OOS", "Kill Peach early with Limit moves"], watchOut: "Respect Peach's combos if she gets inside Cloud's swing." }
      ]
    },
    {
      id: "daisy", num: "13ε", name: "Daisy", aliases: ["peach"], series: "Super Mario",
      archetype: "Bait & Punish", difficulty: "Technical", weight: "Middle", speed: 3, range: 2, power: 4,
      color: "#F59E0B", color2: "#FACC15", icon: "crown", onlineThreat: false,
      traits: { projectile: true, edgeguard: true },
      gameplan: "Identical to Peach: Float-cancel aerials, Turnips, and huge combo damage.",
      dangerMoves: ["Float-cancel aerial strings", "Turnip edgeguards", "Down-Tilt confirms", "Side-B"],
      weaknesses: "Out-ranged by big swords and fast-moving zoners.",
      stageNote: "Mid-sized stages with clean space to deny Turnips.",
      counters: [
        { id: "shulk", score: 2, reason: "Monado range stops Daisy's float approaches and Shield Art ruins her combo damage.", keys: ["Keep Daisy outside with huge Nair/Fair spacing", "Use Shield Art to break out of float combos", "Punish Turnip pulls"], watchOut: "Keep track of Stitch-face Turnips." },
        { id: "lucina", score: 2, reason: "Clean sword disjoints beat Daisy's aerials head-to-head.", keys: ["Anti-air Daisy's float with Up-Air", "Space Fair safely", "Edgeguard Parasol recovery"], watchOut: "Don't mash predictably into Toad Counter." },
        { id: "cloud", score: 1, reason: "Back-Air walls and Limit pressure disrupt Turnip camping.", keys: ["Space Back-Air relentlessly", "Charge Limit when she backs up to pull Turnips", "Use Up-B OOS on unsafe landings"], watchOut: "Protect your offstage recovery vs Turnips." }
      ]
    },
    {
      id: "bowser", num: "14", name: "Bowser", aliases: ["koopa"], series: "Super Mario",
      archetype: "Heavy / Grappler", difficulty: "Easy", weight: "Superheavy", speed: 4, range: 3, power: 5,
      color: "#DC2626", color2: "#FACC15", icon: "claw", onlineThreat: true,
      traits: { armor: true, fastOOS: true, bigBody: true },
      gameplan: "Tough Guy armor ignores weak rapid hits, super-fast Up-B OOS, Side-B command grab, and massive kill power.",
      dangerMoves: ["Up-B Out-of-Shield (Frame 6 spinning shell!)", "Side-B Flying Slam (beats shield, kills at 100%)", "Fire Breath at ledge (40% damage!)", "Forward-Smash"],
      weaknesses: "Enormous combo-food body, terrible disadvantage state (struggles to land), and vulnerable to projectiles.",
      stageNote: "Pick stages with platforms (PS2, Battlefield) so you can extend juggles and avoid flat-ground Side-B.",
      counters: [
        { id: "pyra-mythra", score: 2, reason: "Mythra combos Bowser's giant body endlessly and easily baits Up-B OOS; Pyra edgeguards him early.", keys: ["Combo Bowser from 0% to 70% with Mythra", "Space tilts cleanly so Up-B OOS misses", "Juggle Bowser relentlessly when he's above you"], watchOut: "Never mash rapid jabs or sloppy hits on Bowser's shield—Side-B or Up-B will punish." },
        { id: "samus", score: 2, reason: "Bowser struggles desperately to get through Charge Shot + Missiles without taking huge damage.", keys: ["Zone Bowser with Missiles and Charge Shot", "Catch his big jumps with Up-Air and Forward-Air", "Wait out his landing Down-B/Down-Air, then punish"], watchOut: "Remember Bowser is fast on the ground—don't get sloppy in the corner." },
        { id: "steve", score: 2, reason: "Bowser's big body gets walled out by blocks and takes massive damage from Steve's combos.", keys: ["Build block walls to farm Diamond freely", "Combo Bowser with Up-Tilt chains", "Edgeguard Bowser's Up-B with Anvil or Blocks"], watchOut: "Don't let Bowser burst through blocks with Side-B." },
        { id: "palutena", score: 1, reason: "Palutena's Nair chains combo Bowser effortlessly across the stage.", keys: ["Chain Nair → Nair across stage", "Space Explosive Flame to stop Bowser's dash", "Edgeguard Bowser's linear Up-B"], watchOut: "Do not land unsafely in front of Bowser's shield (Up-B OOS)." }
      ]
    },
    {
      id: "ice-climbers", num: "15", name: "Ice Climbers", aliases: ["icies", "popo", "nana"], series: "Ice Climber",
      archetype: "FGC / Combo", difficulty: "Technical", weight: "Middle", speed: 3, range: 2, power: 4,
      color: "#60A5FA", color2: "#F472B6", icon: "hammer", onlineThreat: false,
      traits: { projectile: true, weakRecovery: true },
      gameplan: "Desync combos that deal 70–100% off one grab, Blizzard freezes, and Squall Hammer.",
      dangerMoves: ["Grab → Desync 0-to-death combo", "Side-B Squall Hammer", "Blizzard freeze traps", "Double Smash attacks"],
      weaknesses: "Separating Nana from Popo completely ruins their offense and recovery—hit them with big sweeping moves.",
      stageNote: "Large flat or wide stages help separate Popo and Nana safely.",
      counters: [
        { id: "cloud", score: 2, reason: "Cloud's massive sweeping sword hits both climbers at once and separates Nana immediately.", keys: ["Swing big Back-Airs and Forward-Tilts to split the climbers", "Focus Nana first whenever they split", "Use Up-B OOS if Squall Hammer hits your shield"], watchOut: "Never let both climbers grab you—stay outside grab range." },
        { id: "ness", score: 2, reason: "PK Fire traps both climbers easily, and big aerials separate them nonstop.", keys: ["Catch both climbers with PK Fire and Fair", "Knock Nana offstage while keeping Popo busy", "Back-Throw kills fast once Nana is gone"], watchOut: "Watch out for Blizzard stuffing your approaches." },
        { id: "hero", score: 1, reason: "Giant magic spells and sword sweeps split Popo and Nana effortlessly.", keys: ["Use Zap/Zapple and big sword swings", "Punish Squall Hammer approaches", "Focus Nana offstage whenever separated"], watchOut: "Avoid getting grabbed at low percent." }
      ]
    },
    {
      id: "sheik", num: "16", name: "Sheik", aliases: [], series: "The Legend of Zelda",
      archetype: "Rushdown", difficulty: "Technical", weight: "Feather", speed: 5, range: 2, power: 2,
      color: "#6366F1", color2: "#E2E8F0", icon: "triforce", onlineThreat: false,
      traits: { projectile: true, edgeguard: true, fastOOS: true },
      gameplan: "Ultra-fast frame data, Needles → Bouncing Fish kill confirms, and relentless edgeguarding.",
      dangerMoves: ["Needles → Bouncing Fish", "Drag-down Up-Air → Down-Smash", "Forward-Tilt combo chains", "Edgeguards"],
      weaknesses: "Very low damage per hit and struggles to KO cleanly if she misses confirms; dies super early.",
      stageNote: "Smaller stages don't help Sheik survive—heavy hitters thrive on Battlefield/Town & City.",
      counters: [
        { id: "bowser", score: 2, reason: "Sheik has to work 3x as hard for a KO while Bowser kills Sheik in 3 clean hits.", keys: ["Survive patiently—don't panic at 120% when Sheik struggles to kill", "Use Tough Guy armor and Up-B OOS against sloppy aerials", "Look for one clean Side-B or Back-Air to take her stock at 75%"], watchOut: "Keep your recovery varied—Sheik wants to edgeguard you with Needles/Fair." },
        { id: "steve", score: 2, reason: "Sheik struggles to break blocks fast enough and takes huge damage from Minecart/Diamond.", keys: ["Build walls to block Needles and mine safely", "Punish aggressive dashes with Minecart", "Take Sheik's ultra-light stock early with Diamond Smash/Bair"], watchOut: "Sheik can chase you if you run out of materials." },
        { id: "donkey-kong", score: 1, reason: "Despite getting combo'd, DK survives forever vs Sheik and kills her off a single Cargo Throw or Bair.", keys: ["Stay grounded and threaten with Back-Air and Giant Punch", "Don't burn double jump offstage", "Kill Sheik around 60-80%"], watchOut: "Be patient while getting combo'd—keep DI-ing out." }
      ]
    },
    {
      id: "zelda", num: "17", name: "Zelda", aliases: [], series: "The Legend of Zelda",
      archetype: "Zoner", difficulty: "Easy", weight: "Feather", speed: 2, range: 3, power: 4,
      color: "#A855F7", color2: "#FDE047", icon: "triforce", onlineThreat: true,
      traits: { reflector: true, projectile: true, fastOOS: true },
      gameplan: "Online terror: Neutral-B Nayru's Love reflects/invincibility, Phantom Knight walls, and Up-B teleport kills.",
      dangerMoves: ["Neutral-B Nayru's Love (invincible + reflects!)", "Phantom Knight (blocks approaches)", "Up-B Out-of-Shield teleport (kills at 95%)", "Lightning Kick (Fair/Bair) sweetspots"],
      weaknesses: "Very slow air speed, super light, and Phantom has huge lag if she gets hit before releasing it.",
      stageNote: "Platforms let you jump over Phantom cleanly and bait Neutral-B from above.",
      counters: [
        { id: "wolf", score: 2, reason: "Fast enough to bait Neutral-B and punish Zelda's slow frame data hard.", keys: ["Dash in, stop, and wait out Nayru's Love—then punish!", "Hit Zelda before Phantom finishes charging", "Juggle light Zelda cleanly with Up-Air"], watchOut: "Never throw predictable lasers into Zelda's Reflector." },
        { id: "fox", score: 2, reason: "Fox rushes past Phantom setups and kills ultra-light Zelda before she can camp.", keys: ["Rush Zelda down before Phantom is built", "Bait out Neutral-B by dashing up and shielding", "Finish stocks early with Nair → Up-Smash"], watchOut: "Respect Zelda's Up-B OOS when attacking her shield." },
        { id: "pyra-mythra", score: 2, reason: "Mythra's speed runs straight through Phantom startup and easily baits Nayru's Love.", keys: ["Bait Neutral-B with Mythra's dash dance, then punish", "Stay in Mythra to stop Phantom charges", "Kill light Zelda early with Pyra"], watchOut: "Watch for Up-B teleport if you swing unsafely on shield." }
      ]
    },
    {
      id: "dr-mario", num: "18", name: "Dr. Mario", aliases: ["doc"], series: "Super Mario",
      archetype: "Bait & Punish", difficulty: "Easy", weight: "Middle", speed: 2, range: 2, power: 5,
      color: "#F8FAFC", color2: "#EF4444", icon: "pill", onlineThreat: false,
      traits: { reflector: true, projectile: true, fastOOS: true, weakRecovery: true },
      gameplan: "Hits like a truck! Pills → grab/Up-B OOS, Down-B Tornado kills, and Back-Throw.",
      dangerMoves: ["Up-B Out-of-Shield (kills at 90%)", "Down-B Tornado", "Back-Throw", "Pills → Smash attacks"],
      weaknesses: "One of the worst recoveries and slowest speeds in the entire game—throw him offstage once and edgeguard!",
      stageNote: "Large stages like PS2 / Town & City expose his awful movement and recovery.",
      counters: [
        { id: "lucina", score: 2, reason: "Lucina out-speeds and out-ranges Doc everywhere, and one edgeguard takes his stock at 30%.", keys: ["Space swords safely outside Up-B OOS range", "Throw Doc offstage and immediately chase him down", "Don't approach into Tornado—wait it out and punish"], watchOut: "Doc hits much harder than Mario—respect his Up-B OOS." },
        { id: "samus", score: 2, reason: "Doc's slow walk speed makes getting past Charge Shot + Missiles nearly impossible.", keys: ["Zone Doc from mid/full screen", "Force him to burn jumps, then anti-air", "Edgeguard his tiny recovery with Fair or Bomb"], watchOut: "Don't shoot blindly into Doc's Cape reflector up close." },
        { id: "min-min", score: 2, reason: "Min Min out-ranges Doc's entire kit and edgeguards him offstage effortlessly.", keys: ["Keep Doc across the stage", "Snipe his low recovery with Ramram", "Punish slow Pill approaches"], watchOut: "Watch out for Tornado if he gets right next to you." }
      ]
    },
    {
      id: "pichu", num: "19", name: "Pichu", aliases: [], series: "Pokémon",
      archetype: "Rushdown", difficulty: "Technical", weight: "Feather", speed: 5, range: 1, power: 4,
      color: "#FDE047", color2: "#1E293B", icon: "bolt", onlineThreat: false,
      traits: { projectile: true, edgeguard: true },
      gameplan: "Glass cannon: hits harder than Pikachu with lightning loops, but hurts itself and dies at 50%.",
      dangerMoves: ["Lightning Loops", "Forward-Tilt (kills early!)", "Thunder Jolt", "Back-Air edgeguards"],
      weaknesses: "Lightest/most fragile character in Smash—plus takes self-damage on electric moves!",
      stageNote: "Low-ceiling or narrow-blastzone stages (Town & City, Yoshi's) kill Pichu absurdly early.",
      counters: [
        { id: "mr-game-and-watch", score: 2, reason: "G&W out-boxes Pichu, Buckets Thunder, and kills Pichu at 50% with Smash attacks.", keys: ["Bucket Thunder/Thunder Jolt", "Use Up-B OOS whenever Pichu lands on shield", "Look for Down-Smash → F-Smash at 40%"], watchOut: "Don't get caught offstage by Pichu's Back-Air." },
        { id: "mario", score: 2, reason: "Mario's big safe aerials catch tiny Pichu and Mario kills Pichu extremely early.", keys: ["Wall out with Back-Air and Nair", "Fish for Up-Smash OOS", "Edgeguard Pichu's non-hitbox Up-B"], watchOut: "Respect Pichu's speed and Thunder Jolt traps." },
        { id: "bowser", score: 1, reason: "Bowser lives to 160%+ while killing Pichu in literally two hits (Side-B/F-Air at 50%).", keys: ["Stay patient and use Tough Guy armor", "Wait for Pichu to hit your shield, then Up-B OOS", "One Back-Air or Side-B ends Pichu's stock"], watchOut: "Recover carefully so Pichu doesn't gimp your Up-B." }
      ]
    },
    {
      id: "falco", num: "20", name: "Falco", aliases: ["bird"], series: "Star Fox",
      archetype: "FGC / Combo", difficulty: "Easy", weight: "Feather", speed: 3, range: 2, power: 4,
      color: "#2563EB", color2: "#EF4444", icon: "starfox", onlineThreat: true,
      traits: { reflector: true, projectile: true, edgeguard: true, weakRecovery: true },
      gameplan: "Up-Tilt → Up-Air/Back-Air 50%+ cutscene combos, insane jump height, and Down-Air spikes.",
      dangerMoves: ["Up-Tilt combos (Watch out!)", "Back-Air (huge and fast)", "Down-Air spike offstage", "Side-B spike"],
      weaknesses: "Slow horizontal run speed, super light, and predictable linear recovery (Side-B/Up-B).",
      stageNote: "Avoid Battlefield if you struggle escaping Up-Tilt platform extensions; wide stages expose his slow run.",
      counters: [
        { id: "lucina", score: 2, reason: "Lucina out-runs Falco on the ground, walls out his big jumps, and edgeguards him effortlessly.", keys: ["Space swords outside Falco's Up-Tilt reach", "Punish his slow horizontal dash with F-Tilt", "Jump offstage to swat Falco's Side-B/Up-B with Fair/Counter"], watchOut: "Never jump lazily right above Falco—Up-Tilt reaches super high." },
        { id: "pikachu", score: 2, reason: "Too small and fast for Falco's linear Up-Tilt fishing, and edgeguards Falco at 20%.", keys: ["Spam Thunder Jolt to beat Falco's slow run", "Follow Falco offstage—one Back-Air ends him", "Pancake under Falco's high aerials"], watchOut: "Respect Falco's Up-Tilt hitbox if you land on top of him." },
        { id: "pyra-mythra", score: 2, reason: "Mythra runs circles around Falco's slow ground speed and safely out-spaces Up-Tilt.", keys: ["Whiff-punish Falco's Up-Tilt attempts with Mythra", "Edgeguard Falco's linear Up-B", "Kill light Falco early with Pyra"], watchOut: "Don't recover predictably low—Falco loves Down-Air spikes." }
      ]
    },
    {
      id: "marth", num: "21", name: "Marth", aliases: [], series: "Fire Emblem",
      archetype: "Swordie", difficulty: "Technical", weight: "Middle", speed: 4, range: 4, power: 4,
      color: "#1D4ED8", color2: "#FACC15", icon: "falchion", onlineThreat: false,
      traits: { disjoint: true, edgeguard: true },
      gameplan: "Spacing the very tip of his sword ('Tipper') for massive early KOs at 60-80%.",
      dangerMoves: ["Tipper Forward-Smash (kills at 50%!)", "Tipper Forward-Tilt", "Shield Breaker", "Down-Air spikes"],
      weaknesses: "Struggles to kill if you crowd inside his tipper range, and weak against heavy projectile walls.",
      stageNote: "Stages with room or platforms let zoners force Marth to approach awkwardly.",
      counters: [
        { id: "samus", score: 2, reason: "Marth lacks a reflector and struggles to close distance cleanly against Charge Shot + Missiles.", keys: ["Keep Marth full-screen with Missiles and Charge Shot", "Force him to approach through projectiles so he loses tipper spacing", "Use Screw Attack OOS up close"], watchOut: "Respect Marth's Tipper Forward-Tilt at mid-range." },
        { id: "pikachu", score: 2, reason: "Tiny hurtbox + Thunder Jolt crowds inside Marth's sword so he rarely gets tippers.", keys: ["Get inside Marth's swing with Thunder Jolt", "Stay right in his face where sourspots do little knockback", "Edgeguard Marth offstage"], watchOut: "Don't stand at the exact end of Marth's sword." },
        { id: "diddy-kong", score: 1, reason: "Banana Peel disrupts Marth's spacing and forces him into close scrambles.", keys: ["Use Banana to control ground spacing", "Crowd Marth's space so he misses tippers", "Edgeguard his Up-B"], watchOut: "Watch out for Marth's Up-B OOS." }
      ]
    },
    {
      id: "lucina", num: "21ε", name: "Lucina", aliases: ["marth"], series: "Fire Emblem",
      archetype: "Swordie", difficulty: "Easy", weight: "Middle", speed: 4, range: 4, power: 3,
      color: "#2563EB", color2: "#93C5FD", icon: "falchion", onlineThreat: true,
      traits: { disjoint: true, fastOOS: true, edgeguard: true },
      gameplan: "Pure fundamentals: consistent sword hitboxes (no tipper needed), fast Up-B OOS, and deadly edgeguards.",
      dangerMoves: ["Forward-Air / Back-Air walls", "Up-B Out-of-Shield (Frame 5!)", "Shield Breaker (Neutral-B)", "Run-off edgeguards"],
      weaknesses: "Zero projectiles—has to walk/jump through heavy zoning, and linear vertical recovery.",
      stageNote: "Big stages or flat hallways favor Zoners; Lucina thrives on Small Battlefield / PS2.",
      counters: [
        { id: "samus", score: 1, reason: "Lucina has no reflector or projectile, forcing her to weave patiently past Missiles and Charge Shot.", keys: ["Zone Lucina steadily with Missiles and Charge Shot", "Bait her approaches with Bomb stalls", "Use Up-B OOS if she lands on your shield"], watchOut: "Once Lucina pushes you to the corner, reset center stage fast." },
        { id: "steve", score: 1, reason: "Steve's blocks interrupt Lucina's dash-dancing and force her to swing predictably.", keys: ["Place blocks to force Lucina to jump", "Punish her landing aerials with Minecart or Up-Tilt", "Edgeguard her linear Up-B with blocks"], watchOut: "Lucina's sword breaks blocks quickly—don't get sloppy." },
        { id: "min-min", score: 2, reason: "Min Min's arms reach twice as far as Lucina's sword, forcing Lucina to play an uncomfortable rush game.", keys: ["Out-range Lucina's sword completely with Dragon/Ramram", "Snipe her linear Up-B offstage", "Keep her out of jump-in distance"], watchOut: "If Lucina gets directly above you, use Up-Smash or escape." },
        { id: "pikachu", score: 1, reason: "Thunder Jolt forces Lucina to shield/jump, and Pikachu's edgeguards beat Dolphin Slash.", keys: ["Use Thunder Jolt to win neutral", "Edgeguard Lucina's Up-B before she snaps ledge", "Stay low to avoid her high Fair arcs"], watchOut: "Lucina's sword covers huge space—don't dash recklessly." }
      ]
    },
    {
      id: "young-link", num: "22", name: "Young Link", aliases: ["ylink", "yink"], series: "The Legend of Zelda",
      archetype: "Zoner", difficulty: "Intermediate", weight: "Feather", speed: 4, range: 3, power: 2,
      color: "#16A34A", color2: "#FACC15", icon: "triforce", onlineThreat: true,
      traits: { projectile: true, fastOOS: true },
      gameplan: "Nonstop Fire Arrows + Boomerang + Bomb combos into aerials; super annoying online.",
      dangerMoves: ["Fire Arrow → Fair/Up-Air", "Boomerang traps", "Up-B Out-of-Shield", "Down-Air spike"],
      weaknesses: "Very light AND struggles to actually take stocks ('Marthritis') if you survive past 130%.",
      stageNote: "Platforms help avoid horizontal Fire Arrow spam.",
      counters: [
        { id: "wolf", score: 2, reason: "Wolf's Blaster/Reflector denies arrow spam, and Wolf kills super-light Young Link at 85%.", keys: ["Use Reflector to disrupt mindless Fire Arrow spam", "Walk forward and shield—never jump blindly into Boomerang", "KO light Young Link early with Back-Air or Forward-Tilt"], watchOut: "Young Link's projectiles chain into aerials—stay patient in shield." },
        { id: "palutena", score: 2, reason: "Palutena out-ranges Yink's tiny sword, reflects projectiles, and outlives him easily.", keys: ["Use Side-B/Neutral-B to match projectile wars", "Catch Yink's jumps with huge Nair/Fair walls", "Edgeguard his Up-B with Back-Air"], watchOut: "Respect Yink's fast Up-B out of shield up close." },
        { id: "cloud", score: 1, reason: "Cloud's huge sword cuts through Yink's arrows/jumps and kills him extremely early.", keys: ["Use Limit charge to force Yink to stop camping and approach", "Wall Yink out with spaced Back-Air", "Take early stocks with Limit Cross Slash"], watchOut: "Avoid getting stuck in the corner vs Fire Arrows." }
      ]
    },
    {
      id: "ganondorf", num: "23", name: "Ganondorf", aliases: ["ganon"], series: "The Legend of Zelda",
      archetype: "Heavy / Grappler", difficulty: "Easy", weight: "Superheavy", speed: 1, range: 3, power: 5,
      color: "#7C3AED", color2: "#F59E0B", icon: "triforce", onlineThreat: true,
      traits: { bigBody: true, weakRecovery: true },
      gameplan: "Steals games in 3 hits! Side-B Flame Choke tech chases, massive Nair, and lethal Smash attacks.",
      dangerMoves: ["Side-B Flame Choke → Down-Tilt/Smash", "Down-B Wizard's Foot (burst)", "Forward-Smash 'DORIYAH' (kills at 45%!)", "Neutral-Air"],
      weaknesses: "Worst speed and one of the worst recoveries in Smash. Any projectile or edgeguard shuts him down.",
      stageNote: "Any stage with platforms (PS2, Battlefield) or wide space makes Ganon completely helpless.",
      counters: [
        { id: "pikachu", score: 2, reason: "Widely considered one of the worst matchups in Smash—Thunder Jolt + edgeguarding makes Ganon helpless.", keys: ["Spam Thunder Jolt to force Ganon to jump or shield", "Combo giant Ganon for 60%+ per opening", "Touch Ganon once offstage—he almost never makes it back"], watchOut: "Don't get cocky and roll right into a random Forward-Smash." },
        { id: "samus", score: 2, reason: "Ganon is far too slow to cross Samus's Charge Shot and Missile wall.", keys: ["Zone Ganon from full screen—never brawl him", "Anti-air his desperate jumps with Up-Air", "Edgeguard his Up-B with Bombs or Fair"], watchOut: "Watch out for Wizard's Foot (Down-B) burst if you drop shield too early." },
        { id: "min-min", score: 2, reason: "Min Min keeps Ganon across the stage forever and kills him offstage at 20%.", keys: ["Never let Ganon within half a stage of you", "Edgeguard his Up-B effortlessly with Ramram", "Punish slow Side-B attempts"], watchOut: "Don't stand directly above Ganon's Up-Smash." },
        { id: "palutena", score: 2, reason: "Palutena's Nair juggles Ganon for free and Back-Air edgeguards him effortlessly.", keys: ["Chain Nair → Nair on Ganon's huge hurtbox", "Space Explosive Flame to stop his approaches", "Edgeguard him every time he leaves the stage"], watchOut: "Never mash on Ganon's shield or roll in on Flame Choke." }
      ]
    },
    {
      id: "mewtwo", num: "24", name: "Mewtwo", aliases: ["m2"], series: "Pokémon",
      archetype: "Bait & Punish", difficulty: "Intermediate", weight: "Feather", speed: 4, range: 3, power: 4,
      color: "#A855F7", color2: "#E2E8F0", icon: "psi", onlineThreat: false,
      traits: { reflector: true, projectile: true, bigBody: true },
      gameplan: "Shadow Ball threats, tail hitboxes, Confusion reflector, and killing Up-Throw/Fair.",
      dangerMoves: ["Full Shadow Ball → Dash Attack/Fair", "Side-B Confusion (reflects + flips)", "Forward-Air (huge kill move)", "Up-Throw"],
      weaknesses: "Bizarre paradox: huge tail hurtbox (easy to hit) combined with Featherweight class (dies at 75%!)",
      stageNote: "Small/low-ceiling stages like Town & City or Smashville kill Mewtwo shockingly early.",
      counters: [
        { id: "wolf", score: 2, reason: "Wolf's fast burst speed clips Mewtwo's huge tail hurtbox and kills him at 75%.", keys: ["Use Reflector to threaten Shadow Ball", "Attack Mewtwo's big tail hurtbox with Back-Air and Dash Attack", "Juggle Mewtwo—his floaty air drift gets caught cleanly"], watchOut: "Don't spam Blaster recklessly—Mewtwo has Confusion reflector." },
        { id: "fox", score: 2, reason: "Fox rushes down Mewtwo's tail hurtbox and finishes stocks ultra-early with Up-Smash.", keys: ["Stay in Mewtwo's face so he can't charge Shadow Ball", "Clip his tail with Dash Attack and Nair", "Finish him at 80% with Nair → Up-Smash"], watchOut: "Mewtwo's Forward-Air kills Fox early too—respect his anti-airs." },
        { id: "pyra-mythra", score: 2, reason: "Mythra easily hits Mewtwo's gigantic tail hurtbox and Pyra kills him off one hit.", keys: ["Pressure Mewtwo nonstop with Mythra", "Hit his tail when he tries to drift away", "Switch to Pyra at 65% for early kills"], watchOut: "Respect Mewtwo's edgeguarding against Pyra/Mythra's weak recovery." }
      ]
    },
    {
      id: "roy", num: "25", name: "Roy", aliases: [], series: "Fire Emblem",
      archetype: "Rushdown", difficulty: "Easy", weight: "Middle", speed: 5, range: 3, power: 5,
      color: "#EF4444", color2: "#FACC15", icon: "falchion", onlineThreat: true,
      traits: { disjoint: true, fastOOS: true, weakRecovery: true },
      gameplan: "Blazing fast rushdown swordie whose sword hits hardest AT THE HILT! Jab → Back-Air kills at 80%.",
      dangerMoves: ["Jab → Back-Air (lethal kill confirm!)", "Side-B Double-Edge Dance (kills at 75%!)", "Forward-Air/Nair pressure", "Up-B Out-of-Shield"],
      weaknesses: "Short effective range (needs hilt hits) and super vulnerable offstage recovery.",
      stageNote: "Stages with edgeguard room or walls to keep Roy out; avoid tiny stages where Jab → Bair kills at 70%.",
      counters: [
        { id: "pikachu", score: 2, reason: "Roy struggles against Thunder Jolt and loses his stock the moment Pikachu touches him offstage.", keys: ["Spam Thunder Jolt to break Roy's rush rhythm", "Wait out his aggressive landing aerials, then combo him", "Edgeguard Roy relentlessly offstage—one hit kills him"], watchOut: "Never get hit by Jab near ledge—DI down-and-out against Jab → Bair." },
        { id: "mr-game-and-watch", score: 2, reason: "Roy wants to rush right into G&W's face, walking straight into Up-B Out-of-Shield.", keys: ["Hold shield vs Roy's aerials and immediately Up-B OOS", "Juggle Roy with Up-Air", "Drop offstage and Down-Air/Nair Roy's linear Up-B"], watchOut: "G&W dies at 60% to Roy's Side-B—never shield-poke recklessly." },
        { id: "palutena", score: 1, reason: "Palutena's longer aerials out-space Roy's hilt and Back-Air edgeguards Roy's Up-B.", keys: ["Space Nair and Fair at max tip range", "Use Back-Air offstage to hit Roy out of Blazer", "Punish aggressive Double-Edge Dance swings"], watchOut: "Don't let Roy slip inside your spacing." }
      ]
    },
    {
      id: "chrom", num: "25ε", name: "Chrom", aliases: ["roy"], series: "Fire Emblem",
      archetype: "Rushdown", difficulty: "Easy", weight: "Middle", speed: 5, range: 4, power: 4,
      color: "#2563EB", color2: "#E2E8F0", icon: "falchion", onlineThreat: true,
      traits: { disjoint: true, fastOOS: true, weakRecovery: true },
      gameplan: "Like Roy, but consistent sword damage everywhere (no sweetspot needed)—with a WAY worse recovery.",
      dangerMoves: ["Jab → Back-Air", "Consistent Forward-Air/Nair walls", "Up-B suicide / OOS", "Forward-Smash"],
      weaknesses: "One of the easiest recoveries in Smash to edgeguard/counter! Vertical Up-B goes straight up with zero horizontal snap.",
      stageNote: "Any stage—the secret to beating Chrom is throwing him offstage and edgeguarding!",
      counters: [
        { id: "lucina", score: 1, reason: "Simply throw Chrom offstage and Counter or Fair his vertical Up-B for free stocks at 30%.", keys: ["Fish for throws offstage", "Use Counter directly on Chrom's Up-B rising spin!", "Match his spacing cleanly"], watchOut: "On stage, Chrom hits faster than Lucina—respect Jab → Bair." },
        { id: "pikachu", score: 2, reason: "Pikachu throws Chrom offstage once and ends his stock immediately with Thunder Jolt/Bair.", keys: ["Pressure with Thunder Jolt", "Grab Chrom near the ledge and throw him out", "Drop down and hit Chrom's Up-B before it grabs ledge"], watchOut: "Respect Chrom's Jab → Bair kill confirm on stage." },
        { id: "mr-game-and-watch", score: 2, reason: "Up-B OOS shuts down Chrom's aggression, and G&W's Chef/Down-Air makes Chrom's recovery impossible.", keys: ["Shield Chrom's aerials and Up-B OOS", "Stand at ledge and tap Neutral-B (Bacon) when Chrom recovers!", "Edgeguard with Nair/Fair"], watchOut: "Don't stand right in front of Chrom at 85% (Jab → Bair)." }
      ]
    },
    {
      id: "mr-game-and-watch", num: "26", name: "Mr. Game & Watch", aliases: ["g&w", "gnw", "game and watch"], series: "Game & Watch",
      archetype: "Bait & Punish", difficulty: "Easy", weight: "Feather", speed: 3, range: 3, power: 4,
      color: "#1E293B", color2: "#F8FAFC", icon: "gnw", onlineThreat: true,
      traits: { absorber: true, projectile: true, fastOOS: true, edgeguard: true },
      gameplan: "Best Out-of-Shield in Smash (Frame 3 invincible Up-B!), Down-Air key, Bacon ledge traps, and Down-Smash buries.",
      dangerMoves: ["Up-B Out-of-Shield (Frame 3 + invincible!)", "Down-Smash (buries → F-Smash!)", "Neutral-B Chef (Bacon) at ledge", "Judge (#9!) / Oil Panic Bucket"],
      weaknesses: "Very light (dies at 70-80% to clean hits) and struggles against giant disjointed swords that hit outside Up-B.",
      stageNote: "Avoid small/low stages if you're light; stages with platforms give you space to avoid Down-Smash.",
      counters: [
        { id: "shulk", score: 2, reason: "Shulk's huge sword cleanly hits G&W from outside Up-B OOS range, and Speed/Smash Art shred him.", keys: ["Space Fair and Nair strictly at tip range so G&W's Up-B whiffs", "Use Speed Art to whiff-punish G&W's landings", "KO super-light G&W at 60% with Smash Art!"], watchOut: "Never land high right on G&W's shield." },
        { id: "pyra-mythra", score: 2, reason: "Mythra out-speeds G&W's neutral and Pyra's huge sword easily out-ranges Up-B OOS.", keys: ["Space Mythra's Down-Tilt/Fair safely", "Switch to Pyra for massive disjoints that kill G&W at 65%", "Punish G&W's Up-B landing with Pyra Side-B or F-Smash"], watchOut: "Be careful recovering offstage—G&W's Bacon and Nair edgeguard Pyra/Mythra." },
        { id: "cloud", score: 1, reason: "Cloud's huge Back-Air hits safely outside Up-B OOS, and Cloud kills light G&W early.", keys: ["Space Back-Air cleanly—never hit right next to his shield", "Charge Limit to force G&W to drop shield", "KO G&W at 75% with Back-Air or Limit Cross Slash"], watchOut: "Do NOT throw Blade Beam into G&W's Bucket, and recover safely." },
        { id: "ike", score: 1, reason: "Ike's gigantic Neutral-Air and Forward-Air reach past Up-B OOS and kill G&W very early.", keys: ["Space Nair and Bair at tip distance", "Punish Down-B / Up-B landings hard", "Kill ultra-light G&W around 70%"], watchOut: "Recover carefully—G&W's Chef and Fair intercept Ike's Side-B." }
      ]
    },
    {
      id: "meta-knight", num: "27", name: "Meta Knight", aliases: ["mk"], series: "Kirby",
      archetype: "Bait & Punish", difficulty: "Technical", weight: "Feather", speed: 4, range: 2, power: 3,
      color: "#4338CA", color2: "#FACC15", icon: "mask", onlineThreat: false,
      traits: { edgeguard: true },
      gameplan: "Up-Air ladder → Up-B 0-to-death combos, multiple jumps, and deep offstage edgeguarding.",
      dangerMoves: ["Dash Attack / Down-Throw → Up-Air ladders", "Shuttle Loop (Up-B)", "Mach Tornado", "Offstage edgeguards"],
      weaknesses: "Very short sword range, super light weight, and struggles to cleanly pierce big safe walls.",
      stageNote: "Avoid low-ceiling stages (Yoshi's/Town & City) where MK ladders kill at 40%!",
      counters: [
        { id: "pikachu", score: 2, reason: "MK's short range can't touch Pikachu cleanly, and Thunder Jolt stops Dash Attack.", keys: ["Spam Thunder Jolt to stuff MK's Dash Attack", "Combo light MK easily", "Punish laggy Shuttle Loop / Dimensional Cape landings"], watchOut: "DI properly on MK's Up-Air ladders so you don't die early." },
        { id: "samus", score: 2, reason: "MK has no good answer to Charge Shot + Missiles and dies early to Charge Shot.", keys: ["Zone MK out—don't let him Dash Attack freely", "Use Up-B OOS against aggressive aerials", "Kill light MK early with Charge Shot"], watchOut: "Avoid burning double jump offstage—MK chases deep." },
        { id: "palutena", score: 1, reason: "Palutena's big disjointed Nair and Explosive Flame keep MK out of ladder range.", keys: ["Space Nair/Fair to beat MK's short sword", "Punish MK's Down-B and Side-B endlag", "Use Back-Air walls"], watchOut: "Don't get caught carelessly above MK." }
      ]
    },
    {
      id: "pit", num: "28", name: "Pit", aliases: ["pittoo"], series: "Kid Icarus",
      archetype: "All-Rounder", difficulty: "Easy", weight: "Middle", speed: 3, range: 3, power: 3,
      color: "#F8FAFC", color2: "#38BDF8", icon: "wings", onlineThreat: false,
      traits: { reflector: true, projectile: true, edgeguard: true },
      gameplan: "Honest fundamentals: multi-hit Nair/Fair, curved arrows, Orbitars reflector, and super long recovery.",
      dangerMoves: ["Down-Throw → Nair/Fair", "Side-B Upperdash Arm (armor)", "Arrows edgeguarding", "Back-Air"],
      weaknesses: "Struggles to take stocks cleanly (mediocre KO power) and low damage per single hit.",
      stageNote: "Wide stages expose Pit's struggle to finish stocks.",
      counters: [
        { id: "wolf", score: 2, reason: "Wolf hits way harder, wins neutral exchanges, and takes Pit's stock much earlier.", keys: ["Out-trade Pit with Back-Air and Fair", "Punish Pit's Side-B armor with shield → grab", "Close stocks cleanly around 95%"], watchOut: "Respect Pit's Orbitars—don't shoot Blaster predictably." },
        { id: "pyra-mythra", score: 2, reason: "Mythra out-boxes Pit effortlessly and Pyra solves the kill-power gap dramatically.", keys: ["Out-speed Pit in neutral with Mythra", "Avoid getting clipped by Side-B armor", "Take stocks early with Pyra"], watchOut: "Pit can edgeguard Pyra/Mythra with Arrows—mix up recovery." },
        { id: "cloud", score: 1, reason: "Cloud's bigger sword and Limit cleanly overpower Pit's honest toolkit.", keys: ["Wall Pit out with Back-Air", "Use Up-B OOS on Pit's multi-hit Nair", "Charge Limit when Pit backs away"], watchOut: "Don't burn your double jump offstage vs Pit's Arrows." }
      ]
    },
    {
      id: "dark-pit", num: "28ε", name: "Dark Pit", aliases: ["pit", "pittoo"], series: "Kid Icarus",
      archetype: "All-Rounder", difficulty: "Easy", weight: "Middle", speed: 3, range: 3, power: 3,
      color: "#312E81", color2: "#A855F7", icon: "wings", onlineThreat: false,
      traits: { reflector: true, projectile: true, edgeguard: true },
      gameplan: "Like Pit, with straight-firing stronger Arrows and Electroshock Arm (kills horizontally early).",
      dangerMoves: ["Side-B Electroshock Arm (kills early at ledge!)", "Arrows", "Down-Throw combos", "Back-Air"],
      weaknesses: "Same as Pit: honest frame data that gets out-valued by top-tier swords and explosive fighters.",
      stageNote: "Watch your back near the edge against Electroshock Arm on narrow stages.",
      counters: [
        { id: "wolf", score: 2, reason: "Stronger neutral and kill power outpaces Dark Pit consistently.", keys: ["Space Back-Air and Nair", "Shield Side-B and punish its huge endlag", "Take stocks cleanly"], watchOut: "Don't jump into Electroshock Arm near the ledge." },
        { id: "pyra-mythra", score: 2, reason: "Mythra overwhelms Dark Pit's speed and Pyra out-trades him hard.", keys: ["Pressure with Mythra tilts", "Bait Side-B and punish", "Close stocks with Pyra"], watchOut: "Watch out for Arrows offstage." },
        { id: "cloud", score: 1, reason: "Bigger disjoints and Limit overwhelm Dark Pit.", keys: ["Space Back-Air", "Punish unsafe Side-B on shield", "Charge Limit freely"], watchOut: "Save your double jump when recovering." }
      ]
    },
    {
      id: "zero-suit-samus", num: "29", name: "Zero Suit Samus", aliases: ["zss"], series: "Metroid",
      archetype: "Bait & Punish", difficulty: "Technical", weight: "Feather", speed: 5, range: 3, power: 3,
      color: "#38BDF8", color2: "#FACC15", icon: "screw", onlineThreat: true,
      traits: { projectile: true, edgeguard: true },
      gameplan: "Unhittable mobility! Down-B Flip Kick escapes & buries, Zair spacing, and Boost Kick (Up-B) kills.",
      dangerMoves: ["Down-B Flip Kick (bury → Up-B!)", "Neutral-B Paralyzer → Boost Kick", "Zair (Whip) pokes", "Up-B Out-of-Shield"],
      weaknesses: "Very light, terrible grab (slow tether!), and struggles if a tiny/low character crouches under Zair/Nair.",
      stageNote: "Platforms help ZSS escape—flat or small stages force her to engage.",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu's tiny hurtbox ducks right under ZSS's Zair, Nair, and Paralyzer, making ZSS struggle to hit him!", keys: ["Stay low and rush inside ZSS's whip range", "Spam Thunder Jolt to stuff Flip Kick", "Punish her slow tether grab cleanly"], watchOut: "Don't chase ZSS blindly—she wants to Flip Kick over you." },
        { id: "diddy-kong", score: 2, reason: "Banana Peel catches ZSS's landings, and Diddy is low/fast enough to dodge Zair.", keys: ["Drop Banana on stage to shut down ZSS's run/Flip Kick", "Use Monkey Flip to keep up with her speed", "Anti-air Flip Kick with Up-Air"], watchOut: "Respect ZSS's Boost Kick out of shield at high percent." },
        { id: "olimar", score: 1, reason: "Olimar is tiny enough that ZSS's aerials miss him frequently while Pikmin rack up huge damage.", keys: ["Stick Pikmin to ZSS to ruin her Flip Kick plans", "Stay grounded so Zair whiffs over your head", "Punish reckless landings with Up-Smash"], watchOut: "Don't hang carelessly at ledge vs Flip Kick spikes." }
      ]
    },
    {
      id: "wario", num: "30", name: "Wario", aliases: [], series: "Wario",
      archetype: "Bait & Punish", difficulty: "Intermediate", weight: "Heavy", speed: 3, range: 2, power: 4,
      color: "#FACC15", color2: "#7C3AED", icon: "wario", onlineThreat: false,
      traits: { projectile: true, bigBody: true },
      gameplan: "Insane air drift, Bike setups, and Waft (Down-B) which charges over 1:50 to KO at 45%!",
      dangerMoves: ["Down-B Waft (Up-Tilt → Waft kills at 45%!)", "Side-B Bike throws", "Neutral-B Chomp (command grab!)", "Up-Air juggles"],
      weaknesses: "Short range and struggles against big sword walls that prevent him from weaving in.",
      stageNote: "Wide stages allow you to space out Wario's short limbs and avoid Up-Tilt → Waft setups.",
      counters: [
        { id: "lucina", score: 2, reason: "Lucina's disjointed sword stops Wario's fast air drift and easily hits him off his Bike.", keys: ["Space Forward-Tilt and Back-Air so Wario can't touch you", "Break or knock Wario off his Bike cleanly", "Watch for Up-Tilt when Wario has full Waft (green belly/blinking)!"], watchOut: "Do NOT shield endlessly at high percent—Wario will Chomp you." },
        { id: "shulk", score: 2, reason: "Wario's stubby arms can't touch Shulk's Monado, and Shield Art shuts down Waft confirms.", keys: ["Keep Wario locked out with huge Fair/Nair arcs", "Pop Shield Art whenever Wario fishes for Up-Tilt → Waft", "Edgeguard Wario's Bike recovery"], watchOut: "Don't whiff slow moves right next to Wario." },
        { id: "sonic", score: 1, reason: "Sonic simply never lets slow-range Wario touch him and times out or forces risky Bike plays.", keys: ["Out-speed Wario cleanly—force him to chase", "Punish Bike landings with Homing Attack or Spin Dash", "Avoid sitting above Wario when Waft is charged"], watchOut: "Never get careless at 45%+ when Waft is ready." }
      ]
    },
    {
      id: "snake", num: "31", name: "Snake", aliases: ["solid snake"], series: "Metal Gear",
      archetype: "Trapper / Setup", difficulty: "Technical", weight: "Heavy", speed: 2, range: 3, power: 5,
      color: "#475569", color2: "#22C55E", icon: "snake", onlineThreat: true,
      traits: { projectile: true, bigBody: true },
      gameplan: "Grenade spam everywhere, hidden C4 traps, Nikita edgeguard missiles, and frame-3 Dash Attack / Up-Tilt!",
      dangerMoves: ["Grenades (blow up combos!)", "Up-Tilt (huge hitbox, kills at 105%)", "Side-B Nikita missile edgeguard", "C4 detonation"],
      weaknesses: "Poor landing options (big heavy body) and Grenades hurt Snake too if you throw/absorb them!",
      stageNote: "Platforms help avoid C4 on the ground, OR pick stages without top platforms that hide Snake's C4.",
      counters: [
        { id: "ness", score: 2, reason: "PSI Magnet absorbs Grenades, C4, and Nikita to HEAL Ness, ruining Snake's entire trap kit!", keys: ["Hold Down-B (PSI Magnet) to heal off Snake's Grenades & C4!", "Juggle Snake's heavy body with Up-Air", "Use PK Fire to punish his slow landings"], watchOut: "Snake's Up-Tilt and Dash Attack kill Ness fast—don't dash recklessly." },
        { id: "mr-game-and-watch", score: 2, reason: "Bucket absorbs explosives for instant-kill Oil Panic, and Up-B OOS beats Snake up close.", keys: ["Bucket Grenades and Nikita missiles for an instant KO Oil Panic", "Shield Snake's Dash Attack and Up-B OOS", "Juggle Snake endlessly—he hates being above you"], watchOut: "Remember C4 can't be bucketed directly unless exploding—watch where he plants it." },
        { id: "min-min", score: 1, reason: "Min Min attacks safely from outside Grenade blast range and hits Snake out of Nikita.", keys: ["Poke Snake from full stage while staying clear of Grenades", "Interrupt Snake's Nikita offstage by sniping him", "Keep Snake cornered"], watchOut: "Watch for Grenades breaking your grab or Dragon combos." },
        { id: "palutena", score: 1, reason: "Palutena's Teleport skips Nikita edgeguards, and Nair chains wreck Snake's heavy body.", keys: ["Juggle Snake relentlessly when he's high in the air", "Use Teleport cleanly to avoid Nikita offstage", "Grab and throw Snake's dropped Grenades back at him"], watchOut: "Don't mash multihit aerials directly onto a held Grenade." }
      ]
    },
    {
      id: "ike", num: "32", name: "Ike", aliases: [], series: "Fire Emblem",
      archetype: "Swordie", difficulty: "Easy", weight: "Heavy", speed: 2, range: 5, power: 5,
      color: "#DC2626", color2: "#3B82F6", icon: "falchion", onlineThreat: true,
      traits: { disjoint: true, weakRecovery: true, bigBody: true },
      gameplan: "Giant Neutral-Air walls → Up-Air/Back-Air kills at 80%! Slow but hits like a freight train.",
      dangerMoves: ["Neutral-Air → Up-Air / Back-Air", "Forward-Tilt (kills at 95%)", "Up-B Out-of-Shield", "Side-B Quick Draw"],
      weaknesses: "Very slow startup frames and super exploitable linear recoveries (Side-B & Up-B).",
      stageNote: "Wide stages or edgeguard-friendly stages destroy Ike's recovery.",
      counters: [
        { id: "fox", score: 2, reason: "Fox runs circles around Ike's slow swings, juggles him easily, and edgeguards him effortlessly.", keys: ["Dash-back Ike's big Nair and immediately punish his landing", "Juggle heavy Ike nonstop with Up-Air", "Hit Ike out of his Side-B charge offstage"], watchOut: "Never jump straight into Ike's descending Neutral-Air." },
        { id: "pyra-mythra", score: 2, reason: "Mythra is twice as fast as Ike with great range, easily whiff-punishing every big Ike swing.", keys: ["Dash-dance and whiff-punish Ike's slow Nair/Fair", "Keep pressure high so Ike never spaces comfortably", "Edgeguard Ike's Side-B/Up-B offstage"], watchOut: "Don't trade hits directly with Ike at high percent." },
        { id: "samus", score: 1, reason: "Ike's slow movement makes getting through Charge Shot and Missiles frustrating.", keys: ["Zone Ike cleanly with Missiles and Charge Shot", "Intercept Ike's Side-B recovery offstage with Bomb or Fair", "Anti-air his big jumps"], watchOut: "Keep track of Ike's sword reach if he gets in." }
      ]
    },
    {
      id: "pokemon-trainer", num: "33–35", name: "Pokémon Trainer", aliases: ["pt", "squirtle", "ivysaur", "charizard"], series: "Pokémon",
      archetype: "All-Rounder", difficulty: "Intermediate", weight: "Middle", speed: 4, range: 3, power: 4,
      color: "#EF4444", color2: "#F8FAFC", icon: "pokeball", onlineThreat: true,
      traits: { projectile: true, disjoint: true, fastOOS: true },
      gameplan: "Three characters in one! Squirtle builds 0-60% combos, Ivysaur walls & edgeguards, Charizard kills early.",
      dangerMoves: ["Squirtle combos (0–50%)", "Ivysaur Down-Air spikes & Up-Air", "Ivysaur Vine Whip (kills at 85%)", "Charizard Flare Blitz & Back-Air"],
      weaknesses: "Squirtle is ultra-light; Ivysaur has an exploitable tether recovery; Charizard is combo food.",
      stageNote: "Stages with platforms let Ivysaur shark from below—Flat or PS2 keeps things fair.",
      counters: [
        { id: "pikachu", score: 1, reason: "Pikachu matches Squirtle's speed, edgeguards Ivysaur's tether, and combos Charizard effortlessly.", keys: ["Stuff Squirtle with Thunder Jolt", "Edgeguard Ivysaur's Up-B tether before it snaps", "Combo giant Charizard for free"], watchOut: "Respect Ivysaur's giant Down-Air and Razor Leaf." },
        { id: "lucina", score: 1, reason: "Lucina's sword beats Squirtle's short limbs, contests Ivysaur, and edgeguards Charizard.", keys: ["Wall Squirtle out with Forward-Tilt and Nair", "Challenge Ivysaur's tether offstage", "Punish Charizard's big laggy hits"], watchOut: "Don't stand directly underneath Ivysaur's Down-Air." },
        { id: "wolf", score: 1, reason: "Wolf's Blaster slows down Squirtle, Back-Air out-trades Ivysaur, and Wolf feasts on Charizard.", keys: ["Shoot Blaster to force Squirtle to approach", "Punish Ivysaur's slow landings", "Juggle Charizard and kill at 95%"], watchOut: "Respect Ivysaur's Up-Air and Down-Air hitboxes." }
      ]
    },
    {
      id: "diddy-kong", num: "36", name: "Diddy Kong", aliases: ["diddy"], series: "Donkey Kong",
      archetype: "Bait & Punish", difficulty: "Technical", weight: "Middle", speed: 4, range: 2, power: 3,
      color: "#B45309", color2: "#EF4444", icon: "peanut", onlineThreat: false,
      traits: { projectile: true },
      gameplan: "Banana Peel trips into Forward-Smash or Back-Air! Monkey Flip command grab/kick mixups.",
      dangerMoves: ["Banana Peel → Forward-Smash (kills at 90%!)", "Side-B Monkey Flip (grab or kick)", "Down-Tilt confirms", "Peanut Popgun"],
      weaknesses: "Exploitable Jetbarrel recovery (knock his barrels!) and struggles if opponents catch/steal his Banana.",
      stageNote: "Avoid stages where you can't easily navigate around Banana on flat ground.",
      counters: [
        { id: "pac-man", score: 2, reason: "Pac-Man's Hydrant and Fruit completely disrupt Diddy's Banana control and trade favorably.", keys: ["Drop Hydrant to block Banana paths and Monkey Flip", "Throw Fruit when Diddy fishes for Banana", "Edgeguard Diddy's Jetbarrel cleanly"], watchOut: "Watch out for Diddy catching your own Fruit!" },
        { id: "sonic", score: 2, reason: "Sonic's speed lets him jump over or punish Banana setups and never let Diddy camp.", keys: ["Spin Dash past Banana setups", "Pick up Diddy's Banana and hold it so he can't pull another!", "Edgeguard Jetbarrel"], watchOut: "Don't run blindly onto a grounded Banana." },
        { id: "steve", score: 1, reason: "Blocks limit Monkey Flip and force Diddy to give up his Banana lane.", keys: ["Build blocks to interrupt Banana throws", "Mine whenever Diddy retreats", "Punish Monkey Flip with Minecart or Up-Tilt"], watchOut: "Diddy can steal items or trip you near blocks." }
      ]
    },
    {
      id: "lucas", num: "37", name: "Lucas", aliases: ["pk freeze"], series: "EarthBound",
      archetype: "Zoner", difficulty: "Intermediate", weight: "Middle", speed: 3, range: 3, power: 4,
      color: "#F59E0B", color2: "#EF4444", icon: "psi", onlineThreat: true,
      traits: { absorber: true, projectile: true, weakRecovery: true },
      gameplan: "PK Freeze edgeguards, Zair spacing, PK Fire knockback, and monstrous Up-Smash / Forward-Smash.",
      dangerMoves: ["PK Freeze offstage (kills early!)", "Up-Smash (huge invincible dome!)", "Back-Air / Down-Air spikes", "Zair spacing"],
      weaknesses: "Slow startup on Smash attacks and PK Thunder recovery can be intercepted offstage.",
      stageNote: "Platforms help avoid PK Fire and Zair ground camping.",
      counters: [
        { id: "lucina", score: 2, reason: "Lucina out-ranges Lucas cleanly and shuts down his PK Thunder recovery offstage.", keys: ["Space swords outside Zair and PK Fire", "Jump offstage to hit/Counter Lucas's PK Thunder", "Punish slow Smash attack whiffs"], watchOut: "Watch your air-dodge timing vs PK Freeze offstage." },
        { id: "cloud", score: 2, reason: "Cloud's massive sword and Limit speed break past Lucas's zoning comfortably.", keys: ["Wall out Lucas's stubby aerials with Back-Air", "Intercept PK Thunder offstage", "Charge Limit when Lucas fishes with PK Freeze"], watchOut: "Don't recover predictably into PK Freeze." },
        { id: "pyra-mythra", score: 2, reason: "Mythra easily dashes under PK Fire/Freeze and pressures Lucas's slow frame data.", keys: ["Stay in Mythra to shut down Lucas's zoning", "Edgeguard his PK Thunder offstage", "Punish Down-Smash/Up-Smash endlag hard"], watchOut: "Beware PK Freeze if recovering offstage as Pyra." }
      ]
    },
    {
      id: "sonic", num: "38", name: "Sonic", aliases: ["sanic"], series: "Sonic",
      archetype: "Rushdown", difficulty: "Intermediate", weight: "Middle", speed: 5, range: 2, power: 3,
      color: "#2563EB", color2: "#F8FAFC", icon: "ring", onlineThreat: true,
      traits: { edgeguard: true },
      gameplan: "Fastest character in Smash! Spin Dash mixups, Homing Attack, Back-Air edgeguards, and running away with a lead.",
      dangerMoves: ["Spin Dash / Spin Charge mixups", "Homing Attack (Neutral-B)", "Forward-Smash (long range)", "Spring → Up-Air / Back-Air edgeguards"],
      weaknesses: "Struggles against lingering armor/big active hitboxes that stuff Spin Dash, and must NOT be given a stock lead!",
      stageNote: "PICK SMALLER STAGES (Smashville, Town & City)! Never let Sonic camp on huge stages like Kalos!",
      counters: [
        { id: "yoshi", score: 2, reason: "Yoshi's Double-Jump Armor and big active Nair/Egg Lay cleanly beat Spin Dash head-on.", keys: ["Trade or interrupt Spin Dash with Nair and Double-Jump Armor", "Throw Eggs upward to control Sonic's jumps", "Hold center stage—never chase Sonic to the corner"], watchOut: "Don't burn double jump offstage vs Sonic's Spring/Fair." },
        { id: "fox", score: 1, reason: "Fox is fast enough to actually catch Sonic's Spin Dash cancel and punish his landings.", keys: ["Use Fox's dash speed to keep up and pressure Sonic", "Shield Spin Dash and chase where he jumps out", "Take early kills with Nair → Up-Smash"], watchOut: "Do NOT fall behind a stock—play patiently to get the first lead." },
        { id: "min-min", score: 2, reason: "Min Min's long active arms hit Sonic out of Spin Dash across the ground before he reaches her.", keys: ["Wall out Sonic's Spin Dash with Ramram and Dragon tilts", "Never chase Sonic into the air—keep center stage", "Snipe Sonic when he tries to land from Spring"], watchOut: "If Sonic gets directly above you, use Up-Smash or shield carefully." },
        { id: "palutena", score: 1, reason: "Palutena's big lingering Nair and Explosive Flame stuff Spin Dash approaches reliably.", keys: ["Put lingering Nair in front of Spin Dash", "Use Explosive Flame to catch Sonic charging Spin Dash", "Edgeguard Sonic with Back-Air"], watchOut: "Respect Homing Attack if you jump carelessly." }
      ]
    },
    {
      id: "king-dedede", num: "39", name: "King Dedede", aliases: ["ddd", "dedede"], series: "Kirby",
      archetype: "Heavy / Grappler", difficulty: "Easy", weight: "Superheavy", speed: 1, range: 4, power: 5,
      color: "#DC2626", color2: "#FACC15", icon: "hammer", onlineThreat: true,
      traits: { projectile: true, bigBody: true },
      gameplan: "Gordo traps at the ledge, multi-jump stalls, Inhale cheese, and super-heavy weight.",
      dangerMoves: ["Gordo Throw (hit it right back at him!)", "Inhale near the edge", "Back-Air / Forward-Tilt", "Up-B Super Armor"],
      weaknesses: "Slowest air speed in the game, giant hurtbox, and ANY hitbox over 2% knocks Gordo straight back into Dedede!",
      stageNote: "Any balanced stage—just remember you can swat Gordos back in his face!",
      counters: [
        { id: "samus", score: 2, reason: "Every Missile and Charge Shot knocks Gordo straight back into giant Dedede while zoning him out.", keys: ["Shoot weak shots/Missiles to reflect Gordos back at DDD", "Juggle his giant floaty body with Up-Air", "Use Charge Shot to punish his slow jumps"], watchOut: "Don't shoot full Charge Shot into Dedede's Inhale up close." },
        { id: "palutena", score: 2, reason: "Palutena's Nair and Explosive Flame reflect/pop Gordos back effortlessly and combo him 0–80%.", keys: ["Hit Gordos back with Nair/Fair/Explosive Flame", "Chain Nair across the stage on Dedede's giant body", "Catch his multiple jumps with Up-Air"], watchOut: "Respect Dedede's Up-B landing hitbox—shield and grab it." },
        { id: "wolf", score: 2, reason: "Wolf's Blaster reflects/returns Gordos from across the stage and Wolf out-speeds him completely.", keys: ["Use Blaster to bat Gordos straight back into DDD", "Combo Dedede's big body with Fair and Up-Air", "Punish slow landings with Smash attacks"], watchOut: "Avoid standing at the edge vs Inhale." }
      ]
    },
    {
      id: "olimar", num: "40", name: "Olimar", aliases: ["alph"], series: "Pikmin",
      archetype: "Zoner", difficulty: "Technical", weight: "Feather", speed: 2, range: 3, power: 4,
      color: "#F8FAFC", color2: "#22C55E", icon: "pikmin", onlineThreat: false,
      traits: { projectile: true, fastOOS: true },
      gameplan: "Throws Pikmin to rack up huge passive % while hitting with massive disjointed Smash attacks.",
      dangerMoves: ["Purple Pikmin Smash attacks", "Up-Smash Out-of-Shield", "Side-B Pikmin Toss (shakes off by attacking!)", "Blue Pikmin Up-Throw (kills)"],
      weaknesses: "Very light, slow movement, and struggles badly against big swords that kill Pikmin AND Olimar at once.",
      stageNote: "Platforms help avoid horizontal Pikmin Tosses and Purple Smash attacks.",
      counters: [
        { id: "cloud", score: 2, reason: "Cloud's massive sword swats away Pikmin effortlessly while hitting ultra-light Olimar early.", keys: ["Swing Back-Air and Nair to destroy latched Pikmin AND hit Olimar", "Charge Limit whenever Olimar retreats to pluck Pikmin", "Punish slow landings"], watchOut: "Do NOT shield blindly—Olimar's grab and Purple Pikmin hurt shields." },
        { id: "shulk", score: 2, reason: "Shulk's huge sword clears Pikmin automatically and kills light Olimar with Smash Art at 65%.", keys: ["Keep sweeping sword arcs out to kill Pikmin", "Use Speed Art to rush Olimar during Pikmin pluck", "Edgeguard Olimar's slow Winged Pikmin flight"], watchOut: "Watch out for Olimar's fast Up-Smash OOS." },
        { id: "hero", score: 1, reason: "Big sword swings and Bounce completely ruin Olimar's Pikmin throws.", keys: ["Use Bounce from Down-B menu to reflect Pikmin!", "Clear Pikmin with big Neutral-Air/Fair", "Punish plucking with Zap/Frizz"], watchOut: "Watch out for Purple Pikmin Smash attacks." }
      ]
    },
    {
      id: "lucario", num: "41", name: "Lucario", aliases: ["aura"], series: "Pokémon",
      archetype: "Bait & Punish", difficulty: "Intermediate", weight: "Middle", speed: 3, range: 2, power: 4,
      color: "#2563EB", color2: "#1E293B", icon: "aura", onlineThreat: false,
      traits: { projectile: true },
      gameplan: "Aura mechanic: the higher % Lucario takes, the HARDER he hits! At 130%+, Aura Sphere & Side-B kill at 50%!",
      dangerMoves: ["High-Aura Aura Sphere → Up-Smash", "Side-B Force Palm (command grab)", "Back-Air at high Aura", "Double-Team Counter"],
      weaknesses: "Super weak at 0–60% before Aura kicks in, and dies early to strong kill confirms BEFORE reaching 120%.",
      stageNote: "Low-ceiling / small blastzone stages (Town & City, Smashville) kill Lucario BEFORE max Aura!",
      counters: [
        { id: "fox", score: 2, reason: "Fox kills Lucario at 85% with Up-Smash BEFORE Aura becomes scary, and reflects Aura Sphere.", keys: ["Build percent fast—Lucario hits weakly at low %", "Fish for Nair → Up-Smash at 85% so Lucario never reaches 130%", "Reflect Aura Sphere with Down-B"], watchOut: "If Lucario DOES live to 130%, play ultra-patient—one hit kills Fox." },
        { id: "bowser", score: 1, reason: "Bowser kills Lucario at 70–85% before max Aura activates!", keys: ["Punish Lucario's weak early % damage by trading freely", "Take his stock around 75% with Side-B or Back-Air", "Use Up-B OOS against Force Palm approaches"], watchOut: "Never drop your guard if Lucario survives past 110%." },
        { id: "pyra-mythra", score: 2, reason: "Mythra beats up low-Aura Lucario, then Pyra kills him cleanly at 70% before Aura gets scary.", keys: ["Rack up 0–70% effortlessly with Mythra", "Switch to Pyra immediately at 65% to end the stock before Aura kicks in", "Edgeguard Extreme Speed"], watchOut: "Watch out for Force Palm command grabs on Pyra's shield." }
      ]
    },
    {
      id: "rob", num: "42", name: "R.O.B.", aliases: ["r.o.b", "rob"], series: "R.O.B.",
      archetype: "Zoner", difficulty: "Easy", weight: "Heavy", speed: 3, range: 4, power: 5,
      color: "#94A3B8", color2: "#EF4444", icon: "gyro", onlineThreat: true,
      traits: { reflector: true, projectile: true, bigBody: true },
      gameplan: "Top-5 meta menace: Gyro item control, massive Neutral-Air, Down-Tilt → Arm Rotor 0-to-deaths, and endless recovery.",
      dangerMoves: ["Gyro setups + Z-drop combos", "Side-B Arm Rotor (reflects + kills at 50% offstage!)", "Down-Tilt spam → Grab", "Massive Neutral-Air"],
      weaknesses: "Giant wide hurtbox (extreme combo food!), slow startup on aerials, and vulnerable if you steal his Gyro.",
      stageNote: "Platforms help avoid horizontal Laser/Gyro lanes and extend combos on R.O.B.'s big body.",
      counters: [
        { id: "mr-game-and-watch", score: 2, reason: "G&W's Up-B OOS punishes R.O.B.'s huge Nair, Bucket catches Laser/Gyro, and G&W juggles R.O.B. forever.", keys: ["Shield R.O.B.'s Nair/Down-Tilt and punish with Up-B OOS", "Juggle R.O.B.'s big body endlessly with Up-Air", "Pick up his Gyro and hold/throw it against him!"], watchOut: "Stay careful near the edge against Side-B Arm Rotor." },
        { id: "cloud", score: 2, reason: "Cloud's massive sword slices right through R.O.B.'s big hurtbox and Limit pressures Gyro camping.", keys: ["Wall out R.O.B.'s big body with spaced Back-Air", "Use Up-B OOS when R.O.B. lands with Nair", "Pick up Gyro to deny his setup"], watchOut: "Never recover lazily low—R.O.B. loves Side-B edgeguards." },
        { id: "pikachu", score: 2, reason: "R.O.B. is so wide he gets stuck in Pikachu's Back-Air/Nair loops for 70%+ per grab.", keys: ["Combo giant R.O.B. across the entire stage", "Pick up and pocket/throw R.O.B.'s Gyro", "Stay low under his slow aerial startup"], watchOut: "Respect R.O.B.'s Down-Tilt speed and Arm Rotor at ledge." },
        { id: "pyra-mythra", score: 1, reason: "Mythra combos R.O.B.'s giant hurtbox effortlessly and runs past Gyro setups.", keys: ["Stay in Mythra to combo giant R.O.B.", "Shield or jump over Down-Tilt spam", "Kill R.O.B. early offstage or with Pyra F-Smash"], watchOut: "Watch your recovery—R.O.B.'s Gyro/Side-B exploits Pyra/Mythra offstage." }
      ]
    },
    {
      id: "toon-link", num: "43", name: "Toon Link", aliases: ["tink"], series: "The Legend of Zelda",
      archetype: "Zoner", difficulty: "Easy", weight: "Feather", speed: 4, range: 3, power: 3,
      color: "#22C55E", color2: "#FDE047", icon: "triforce", onlineThreat: true,
      traits: { projectile: true, fastOOS: true },
      gameplan: "Floaty Bomb → Fair kills! Boomerang + Arrow walls and fast Up-B out of shield.",
      dangerMoves: ["Bomb → Forward-Air (kills at 105%!)", "Boomerang traps", "Up-B Out-of-Shield", "Back-Throw"],
      weaknesses: "Very light, short sword, and slower projectile rate than Young Link.",
      stageNote: "Balanced stages with platforms help dodge Boomerang angles.",
      counters: [
        { id: "cloud", score: 2, reason: "Cloud's sword out-ranges Tink's short blade and kills light Tink early.", keys: ["Wall out with Back-Air", "Charge Limit to force Tink out of Bomb camping", "Punish unsafe landings with Up-B OOS"], watchOut: "Don't get hit by Bomb → Fair at 95%+." },
        { id: "wolf", score: 2, reason: "Reflector stops Arrows/Boomerang, and Wolf out-trades Tink cleanly.", keys: ["Threaten Reflector against Boomerang/Bomb throws", "Anti-air Tink's floaty jumps with Up-Air", "Kill light Tink cleanly with Back-Air"], watchOut: "Respect Up-B OOS on your aerials." },
        { id: "palutena", score: 2, reason: "Palutena out-ranges Tink, reflects projectiles, and juggles his floaty drift.", keys: ["Reflect Arrows/Boomerangs", "Stuff his floaty jumps with Nair and Up-Air", "Edgeguard Tink's Spin Attack with Back-Air"], watchOut: "Avoid rushing straight into Bomb." }
      ]
    },
    {
      id: "wolf", num: "44", name: "Wolf", aliases: [], series: "Star Fox",
      archetype: "All-Rounder", difficulty: "Easy", weight: "Middle", speed: 4, range: 3, power: 5,
      color: "#94A3B8", color2: "#A855F7", icon: "starfox", onlineThreat: true,
      traits: { reflector: true, projectile: true, weakRecovery: true },
      gameplan: "Arguably the best high-school starter/counterpick! Blaster controls neutral, Back-Air kills at 85%, huge Smash attacks.",
      dangerMoves: ["Blaster (beats most projectiles)", "Back-Air (huge and kills early)", "Down-Smash / Forward-Smash (fast!)", "Up-Tilt / Fair combos"],
      weaknesses: "Slowish horizontal air drift when offstage and one of the easiest recoveries to edgeguard (Side-B/Up-B).",
      stageNote: "Any balanced stage—just focus on getting Wolf offstage and hitting him once!",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu runs under Wolf's Blaster/aerials and edgeguards Wolf offstage at 30%.", keys: ["Duck/jump under Blaster with Thunder Jolt", "Throw Wolf offstage and immediately intercept his Side-B/Up-B", "Combo Wolf hard—his fall speed fits loops"], watchOut: "Wolf's Down-Smash and Back-Air kill Pikachu super early—respect his shield pressure." },
        { id: "palutena", score: 1, reason: "Palutena out-ranges Wolf's claws and her Back-Air edgeguards Wolf's recovery cleanly.", keys: ["Space Nair/Bair outside Wolf's claw reach", "Chase Wolf offstage—invincible Back-Air beats Fire Wolf", "Punish Side-B approaches"], watchOut: "Don't jump lazily into Wolf's Up-Air or Back-Air." },
        { id: "lucina", score: 1, reason: "Lucina's sword out-ranges Wolf's claws and Counter/Fair destroys Wolf's recovery.", keys: ["Space Forward-Tilt and Fair outside Wolf's claw range", "Jump offstage to swat Wolf's Up-B/Side-B", "Shield Blaster patiently while walking forward"], watchOut: "Wolf's Down-Smash covers rolls—mix up ledge getups!" },
        { id: "min-min", score: 2, reason: "Min Min out-ranges Blaster battles and edgeguards Wolf offstage at low percents.", keys: ["Keep Wolf full-screen—don't let him jump in", "Snipe Wolf's linear Up-B with Ramram", "Use Up-Smash to reflect Blaster if needed"], watchOut: "If Wolf gets directly above you, use Up-Smash or escape." }
      ]
    },
    {
      id: "villager", num: "45", name: "Villager", aliases: [], series: "Animal Crossing",
      archetype: "Zoner", difficulty: "Intermediate", weight: "Middle", speed: 2, range: 3, power: 3,
      color: "#EF4444", color2: "#22C55E", icon: "leaf", onlineThreat: false,
      traits: { reflector: true, projectile: true },
      gameplan: "Slingshot (Fair/Bair) camping, Lloid Rocket walls, Bowling Ball at ledge, and Pocket (steals projectiles!).",
      dangerMoves: ["Slingshot Fair/Bair spam", "Forward-Smash Bowling Ball at ledge", "Pocket (steals your projectile!)", "Timber Tree chop"],
      weaknesses: "Zero fast Out-of-Shield moves and slow ground speed—fast rushdown or swords crush him up close.",
      stageNote: "Stages with platforms let you drop below or jump over Lloid Rocket.",
      counters: [
        { id: "palutena", score: 2, reason: "Teleport ignores Bowling Ball/Lloid edgeguards, and Palutena easily overwhelms Villager up close.", keys: ["Rush past Slingshot with Dash Attack (invincible shield!)", "Juggle Villager relentlessly—he has poor landing tools", "Use Teleport directly to stage to bypass Bowling Ball"], watchOut: "Don't throw Explosive Flame into Pocket up close." },
        { id: "fox", score: 2, reason: "Fox's speed overwhelms Slingshot walls and Reflector sends Lloid Rocket right back.", keys: ["Stay inside Slingshot range where Villager has no fast OOS", "Reflect Lloid Rocket with Shine", "Juggle Villager nonstop"], watchOut: "Watch your recovery height against Bowling Ball at the ledge." },
        { id: "pyra-mythra", score: 2, reason: "Mythra effortlessly weaves past Lloid/Slingshot and traps Villager in corners.", keys: ["Press Villager into the corner with Mythra's speed", "Punish unsafe Tree/Lloid pulls", "Avoid recovering low directly into Bowling Ball"], watchOut: "Don't feed Pyra Blazing End into Villager's Pocket!" }
      ]
    },
    {
      id: "mega-man", num: "46", name: "Mega Man", aliases: ["megaman"], series: "Mega Man",
      archetype: "Zoner", difficulty: "Technical", weight: "Heavy", speed: 2, range: 4, power: 3,
      color: "#38BDF8", color2: "#1D4ED8", icon: "buster", onlineThreat: false,
      traits: { projectile: true, bigBody: true },
      gameplan: "Lemon pellets everywhere, Metal Blade item combos, Leaf Shield, and deadly Back-Air / Up-Tilt.",
      dangerMoves: ["Metal Blade Z-drops → Up-Tilt (kills!)", "Leaf Shield grabs", "Back-Air (huge & fast)", "Crash Bomber"],
      weaknesses: "Heavy body that gets combo'd and hates reflectors/absorbers.",
      stageNote: "Platforms help avoid Lemon pellet hallways.",
      counters: [
        { id: "fox", score: 2, reason: "Fox reflects Lemons/Metal Blade and rushes inside Mega Man's comfort zone.", keys: ["Use Shine to reflect Lemons and Crash Bomber", "Rush past Metal Blade startup with Dash Attack", "Juggle heavy Mega Man cleanly"], watchOut: "Respect Mega Man's Leaf Shield and Up-Tilt up close." },
        { id: "wolf", score: 2, reason: "Wolf's Reflector disrupts Lemon spam and Wolf out-trades Mega Man up close.", keys: ["Flash Reflector to stop Lemon zoning", "Break through Leaf Shield with spaced Fair/Bair", "Kill Mega Man cleanly with Back-Air"], watchOut: "Don't get caught offstage by Mega Man's Down-Air." },
        { id: "pikachu", score: 2, reason: "Pikachu ducks under Lemon pellets and combos heavy Mega Man effortlessly.", keys: ["Stay low so Lemons fly over Pikachu's head", "Combo heavy Mega Man with Back-Air loops", "Edgeguard Rush Coil"], watchOut: "Watch out for Back-Air walls." }
      ]
    },
    {
      id: "wii-fit-trainer", num: "47", name: "Wii Fit Trainer", aliases: ["wft", "wii fit"], series: "Wii Fit",
      archetype: "Zoner", difficulty: "Intermediate", weight: "Middle", speed: 3, range: 2, power: 4,
      color: "#38BDF8", color2: "#F8FAFC", icon: "sun", onlineThreat: true,
      traits: { projectile: true },
      gameplan: "Deep Breathing boosts damage/speed, Header ball snipes, Sun Salutation heals, and weird hitboxes.",
      dangerMoves: ["Deep Breathing (makes every hit kill at 70%!)", "Header ball ledge traps", "Sun Salutation (heals + kills)", "Down-Air spikes"],
      weaknesses: "Awkward hitboxes that miss small characters, and struggles against long sword disjoints up close.",
      stageNote: "Don't let Wii Fit camp on the ledge—hold center stage and hit her off.",
      counters: [
        { id: "lucina", score: 2, reason: "Lucina's sword cleanly beats Wii Fit's awkward short-range hitboxes and punishes Deep Breathing.", keys: ["Knock Header balls back in Wii Fit's face with Fair", "Rush her whenever she tries to charge Deep Breathing", "Space swords cleanly at tip range"], watchOut: "Don't stand blindly at the ledge while Wii Fit hangs and shoots Header." },
        { id: "pikachu", score: 2, reason: "Pikachu is too small for half of Wii Fit's moves to hit cleanly!", keys: ["Stay low—many of Wii Fit's tilts/aerials whiff over Pikachu", "Pressure her before she gets Deep Breathing", "Edgeguard her linear Up-B"], watchOut: "Respect Deep Breathing Back-Air if you jump carelessly." },
        { id: "wolf", score: 1, reason: "Blaster interrupts Deep Breathing/Sun Salutation and Reflector sends Header back.", keys: ["Shoot Blaster whenever Wii Fit backs off to Deep Breathe", "Reflect Sun Salutation or Header", "Punish her offstage"], watchOut: "Beware Wii Fit's Side-B spike if recovering straight below." }
      ]
    },
    {
      id: "rosalina-and-luma", num: "48", name: "Rosalina & Luma", aliases: ["rosa", "luma"], series: "Super Mario",
      archetype: "Trapper / Setup", difficulty: "Technical", weight: "Middle", speed: 3, range: 4, power: 4,
      color: "#22D3EE", color2: "#FDE047", icon: "star", onlineThreat: false,
      traits: { absorber: true, disjoint: true, bigBody: true },
      gameplan: "Luma acts as a second fighter/shield that breaks out of combos! Down-B steals projectiles & recoveries.",
      dangerMoves: ["Luma Smash attacks & Up-Air", "Down-B Gravitational Pull (eats projectiles!)", "Luma Shot edgeguards", "Dash Attack"],
      weaknesses: "Tall, floaty, super light body—if you knock Luma offstage first, Rosalina is helpless for 9 seconds!",
      stageNote: "Low-ceiling stages kill tall, light Rosalina very early.",
      counters: [
        { id: "meta-knight", score: 2, reason: "MK's Dash Attack knocks Luma away instantly and Up-Air ladders kill tall, light Rosalina at 50%!", keys: ["Swat Luma offstage immediately with Dash Attack", "Kill tall light Rosalina early with Up-Air → Up-B ladders", "Pressure Rosalina hard during the 9s Luma respawn"], watchOut: "Don't hit Rosalina carelessly while Luma is directly behind you." },
        { id: "fox", score: 2, reason: "Fox knocks Luma away effortlessly, rushes Rosalina down, and kills her at 75% with Up-Smash.", keys: ["Hit Luma offstage first with Nair/Dash Attack", "Juggle tall, floaty Rosalina relentlessly", "Finish her early with Nair → Up-Smash"], watchOut: "Don't throw Lasers into Down-B." },
        { id: "cloud", score: 2, reason: "Cloud's huge sword swats Luma offstage in one swing and shreds Rosalina.", keys: ["Delete Luma with one Back-Air or Cross Slash", "Punish Rosalina's slow floaty landings", "Kill light Rosalina at 75%"], watchOut: "Don't throw Blade Beam near Down-B." }
      ]
    },
    {
      id: "little-mac", num: "49", name: "Little Mac", aliases: ["mac"], series: "Punch-Out!!",
      archetype: "Rushdown", difficulty: "Easy", weight: "Middle", speed: 5, range: 1, power: 5,
      color: "#16A34A", color2: "#FACC15", icon: "glove", onlineThreat: true,
      traits: { armor: true, fastOOS: true, weakRecovery: true },
      gameplan: "Ground king! Super Armor on ALL Smash attacks, blistering run speed, and unblockable KO Punch!",
      dangerMoves: ["KO Punch (goes through shield, kills at 30%!)", "Super Armor Smash Attacks (never trade on the ground!)", "Down-Tilt → Side-B", "Forward-Tilt"],
      weaknesses: "Worst air game AND worst recovery in Smash! Throw him offstage or camp platforms—NEVER box him on flat ground!",
      stageNote: "ALWAYS pick Battlefield / Small Battlefield / PS2! NEVER play Final Destination vs Little Mac!",
      counters: [
        { id: "pac-man", score: 2, reason: "Pac-Man stands on platforms/Hydrant where Little Mac literally cannot play the game.", keys: ["Drop Hydrant and stand on top of platforms", "Throw Fruit when Mac tries to rush", "Throw Mac offstage once and hit him with Fair/Hydrant"], watchOut: "Never box Little Mac on flat ground—never trade with his Smash armor!" },
        { id: "samus", score: 2, reason: "Platforms + Charge Shot + Tether Grab offstage turns Little Mac into free stocks.", keys: ["Camp platforms and force Mac to jump (he has awful aerials!)", "Grab Mac near the ledge and throw him offstage", "Tap him once offstage with Forward-Air or Bomb"], watchOut: "Do NOT try to trade hits with his Smash attack Super Armor." },
        { id: "donkey-kong", score: 2, reason: "One single Cargo Throw walks Little Mac straight off the ledge to his instant doom at 15%!", keys: ["Fish for shield grab → Cargo Throw off the edge!", "Out-range Mac slightly with Down-Tilt/Back-Air", "Use platforms to avoid KO Punch"], watchOut: "Never brawl Mac at center stage—let him hit your shield first." },
        { id: "lucina", score: 2, reason: "Platform camping + shield-grabbing offstage + one offstage tap kills Mac at 20%.", keys: ["Hold shield at the ledge, grab Mac, and back-throw him offstage", "Drop down and tap his Side-B/Up-B once with Fair", "Never try to out-smash his Super Armor on the ground"], watchOut: "Respect KO Punch—stay on platforms until you knock it out of him!" }
      ]
    },
    {
      id: "greninja", num: "50", name: "Greninja", aliases: ["frog"], series: "Pokémon",
      archetype: "Bait & Punish", difficulty: "Technical", weight: "Middle", speed: 5, range: 2, power: 3,
      color: "#1D4ED8", color2: "#F472B6", icon: "shuriken", onlineThreat: false,
      traits: { projectile: true, edgeguard: true },
      gameplan: "Ultra-high jump & dash speed, Dash Attack combos, Water Shuriken pokes, and Down-Tilt → Up-Smash.",
      dangerMoves: ["Dash Attack → Up-Air/Fair", "Down-Tilt → Up-Smash (kills at 95%)", "Shadow Sneak", "Back-Air"],
      weaknesses: "Terrible Out-of-Shield game (very slow shield drops/options), so aggressive shield pressure works great.",
      stageNote: "Smaller stages limit Greninja's Dash-Attack bait game.",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu's small hurtbox ducks Greninja's pokes and exploits his terrible OOS game.", keys: ["Pressure Greninja's shield freely—he has no fast OOS!", "Interrupt his dash with Thunder Jolt", "Edgeguard Hydro Pump"], watchOut: "Don't dash straight into Dash Attack or Down-Tilt." },
        { id: "snake", score: 2, reason: "Greninja struggles to safely approach Grenade walls and hates getting hit by Frame 3 Up-Tilt/Dash Attack.", keys: ["Hold Grenades to break Greninja's combo strings", "Force Greninja into your traps", "Use Up-Tilt when he rushes in"], watchOut: "Respect Greninja's speed around C4." },
        { id: "mario", score: 1, reason: "Mario pressures Greninja's weak shield nonstop and out-boxes him up close.", keys: ["Spam safe Back-Air/Nair on Greninja's shield", "Use Up-Smash OOS against sloppy landings", "Edgeguard with FLUDD/Fair"], watchOut: "Don't chase Greninja blindly—watch his Dash Attack range." }
      ]
    },
    {
      id: "mii-brawler", num: "51", name: "Mii Brawler", aliases: ["brawler"], series: "Mii",
      archetype: "Rushdown", difficulty: "Easy", weight: "Middle", speed: 4, range: 2, power: 4,
      color: "#EF4444", color2: "#1E293B", icon: "glove", onlineThreat: true,
      traits: { fastOOS: true, edgeguard: true },
      gameplan: "Explosive close-range combos: Nair → Thrupper (Up-B) kills at 75% on platforms! Shot Put edgeguards.",
      dangerMoves: ["Thrupper / Thrust Uppercut (kills super early!)", "Down-Throw → Up-B confirms", "Shot Put (Neutral-B) at ledge", "Feint Jump"],
      weaknesses: "Very short boxing range—swords cleanly out-space every approach.",
      stageNote: "Avoid Battlefield/Yoshi's if Brawler has Thrust Uppercut (kills at 55% off top platform!).",
      counters: [
        { id: "lucina", score: 2, reason: "Lucina's sword completely walls out Mii Brawler's tiny punches and edgeguards him cleanly.", keys: ["Space Forward-Tilt and Fair strictly at sword tip", "Never let Brawler land an easy grab on platforms", "Edgeguard his recovery with Fair/Counter"], watchOut: "Respect Feint Jump flip kicks at the ledge." },
        { id: "shulk", score: 2, reason: "Huge sword disjoint keeps Brawler permanently outside punching distance.", keys: ["Wall out Brawler with Nair/Fair", "Pop Shield Art if caught in Thrupper combos", "Space away from platforms"], watchOut: "Don't drop shield early vs multi-hit moves." },
        { id: "samus", score: 1, reason: "Shot Put gets beaten by Charge Shot + Missiles and Brawler hates chasing zoners.", keys: ["Zone with Missiles and Charge Shot", "Use Up-B OOS up close", "Anti-air Feint Jump approaches"], watchOut: "Respect Brawler's fast dash speed." }
      ]
    },
    {
      id: "mii-swordfighter", num: "52", name: "Mii Swordfighter", aliases: ["swordfighter"], series: "Mii",
      archetype: "Zoner", difficulty: "Easy", weight: "Middle", speed: 2, range: 3, power: 4,
      color: "#3B82F6", color2: "#F8FAFC", icon: "falchion", onlineThreat: false,
      traits: { reflector: true, projectile: true, disjoint: true },
      gameplan: "Tornado (Gale Strike) → Up-Air/Hero's Spin kills at 75%! Chakram traps.",
      dangerMoves: ["Tornado → Hero's Spin (kills at 75%!)", "Chakram spacing", "Reflector Cape", "Down-Tilt"],
      weaknesses: "Slow movement and weak frame data up close.",
      stageNote: "Platforms help avoid horizontal Tornado → Up-B setups.",
      counters: [
        { id: "wolf", score: 2, reason: "Wolf's speed and Reflector shut down Tornado/Chakram spam and overwhelm slow Swordfighter.", keys: ["Reflect Tornados and Chakrams right back!", "Rush inside Swordfighter's slow startup", "Kill early with Back-Air"], watchOut: "Never jump lazily straight into Tornado." },
        { id: "pyra-mythra", score: 2, reason: "Mythra runs circles around Swordfighter's slow speed and wins every sword exchange.", keys: ["Pressure nonstop with Mythra", "Punish slow Tornado startup", "Finish stocks early with Pyra"], watchOut: "Don't get hit by Tornado near ledge." },
        { id: "fox", score: 2, reason: "Fox's speed and Shine neutralize projectiles and shred slow Swordfighter.", keys: ["Reflect Chakram/Tornado with Shine", "Combo effortlessly", "Edgeguard his recovery"], watchOut: "Shield Tornado patiently." }
      ]
    },
    {
      id: "mii-gunner", num: "53", name: "Mii Gunner", aliases: ["gunner", "sans"], series: "Mii",
      archetype: "Zoner", difficulty: "Easy", weight: "Heavy", speed: 2, range: 4, power: 4,
      color: "#F97316", color2: "#1E293B", icon: "buster", onlineThreat: true,
      traits: { reflector: true, absorber: true, projectile: true, bigBody: true },
      gameplan: "Heavy online spammer: Missiles + Grenades/Flame Pillar + Charge Blast + Forward-Air spacing.",
      dangerMoves: ["Charge Blast (kills at 95%)", "Flame Pillar / Grenade Launch traps", "Forward-Air (huge retreat shot)", "Arm Rocket / Cannon Jump Kick"],
      weaknesses: "Slow movement, terrible disadvantage when pushed to the corner, and struggles against reflectors/rushdown.",
      stageNote: "Platforms (PS2/Battlefield) stop Gunner from locking down the entire floor!",
      counters: [
        { id: "wolf", score: 2, reason: "Reflector punishes careless Charge Blast/Missiles and Wolf dominates close range.", keys: ["Walk & shield Missiles, flash Reflector vs Charge Blast", "Corner Gunner and juggle his heavy body", "Punish slow rolls/landings"], watchOut: "Watch out for Gunner's reflector/absorber if shooting Blaster." },
        { id: "fox", score: 2, reason: "Fox blows past Gunner's slow projectiles with speed + Shine reflector.", keys: ["Rush Gunner down before wall is built", "Reflect Charge Blast with Down-B", "Juggle Gunner endlessly"], watchOut: "Beware Cannon Jump Kick Up-B OOS." },
        { id: "pyra-mythra", score: 2, reason: "Mythra's speed dashes straight through Flame Pillar/Missile gaps and pressures Gunner mercilessly.", keys: ["Close distance quickly with Mythra", "Punish Missile/Grenade startup lag", "Edgeguard Gunner's weak recovery"], watchOut: "Don't run blindly into Flame Pillar." }
      ]
    },
    {
      id: "palutena", num: "54", name: "Palutena", aliases: ["palu"], series: "Kid Icarus",
      archetype: "All-Rounder", difficulty: "Easy", weight: "Middle", speed: 4, range: 4, power: 3,
      color: "#22C55E", color2: "#FACC15", icon: "staff", onlineThreat: true,
      traits: { reflector: true, projectile: true, disjoint: true, edgeguard: true },
      gameplan: "Super beginner-friendly top tier! Neutral-Air chains, invincible Back-Air/Dash Attack, Explosive Flame, and Teleport.",
      dangerMoves: ["Neutral-Air chains", "Back-Air & Dash Attack (invincible shield arm!)", "Up-Air (kills at 110%)", "Explosive Flame / Autoreticle"],
      weaknesses: "Tall hurtbox, lacks fast Ground Out-of-Shield moves (Up-B doesn't hit!), and struggles vs short/low characters.",
      stageNote: "Avoid tall stages where Up-Air kills early; flat stages reduce her platform Teleport escapes.",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu's tiny hurtbox ducks right under Palutena's high Nair, Grab, and Autoreticle!", keys: ["Stay low—Palutena's rising Nair whiffs over Pikachu's head", "Pressure Palutena's shield (she has NO attacking Up-B OOS!)", "Edgeguard her Teleport if she misses ledge"], watchOut: "Respect Back-Air's invincibility—don't trade head-on." },
        { id: "pichu", score: 2, reason: "Like Pikachu, Pichu is too short for Palutena's staple moves to hit reliably.", keys: ["Dash-in low under Nair and punish", "Pressure her shield safely", "Finish stocks early with F-Tilt/F-Smash"], watchOut: "Pichu dies super early to Back-Air and Up-Air." },
        { id: "shulk", score: 1, reason: "Shulk out-ranges Palutena's staff and breaks out of Nair chains with Shield Art.", keys: ["Keep Palutena outside her Dash Attack range", "Use Shield Art to escape Nair → Nair", "Contest her landings with big Fair"], watchOut: "Watch out for Explosive Flame snipes when recovering." },
        { id: "joker", score: 1, reason: "Joker's thin hurtbox avoids rising Nair, and Arsene shreds Palutena's tall frame.", keys: ["Low-profile rising Nair with Down-Tilt/Gun", "Pressure her weak Out-of-Shield", "Capitalize hard when Arsene is active"], watchOut: "Beware Palutena's Back-Air invincibility." }
      ]
    },
    {
      id: "pac-man", num: "55", name: "Pac-Man", aliases: ["pacman"], series: "Pac-Man",
      archetype: "Trapper / Setup", difficulty: "Technical", weight: "Middle", speed: 3, range: 2, power: 3,
      color: "#FACC15", color2: "#EF4444", icon: "pacman", onlineThreat: true,
      traits: { projectile: true, fastOOS: true },
      gameplan: "Drops Hydrant walls to camp behind while charging Bonus Fruit (Bell stuns into F-Smash!) and crazy recoveries.",
      dangerMoves: ["Bell stun → Forward-Smash (kills at 75%!)", "Key / Galaxian combos", "Fire Hydrant launch traps", "Fast Nair / Grab"],
      weaknesses: "Struggles when fast characters or big swords immediately clear Hydrant and pressure his Fruit charge.",
      stageNote: "Avoid stages where Pac-Man can hide in corners—stay on top of him!",
      counters: [
        { id: "shulk", score: 2, reason: "Shulk's huge sword breaks Hydrant in two swings and hits Pac-Man safely past traps.", keys: ["Clear Hydrant immediately with Fair/Nair", "Use Speed Art to rush Pac-Man before he charges Bell", "Shield Art escapes Key/Galaxian combos"], watchOut: "Don't get hit by a launched Hydrant when charging forward." },
        { id: "cloud", score: 2, reason: "Cloud breaks Hydrant effortlessly, charges Limit if Pac-Man camps, and walls Pac-Man out.", keys: ["Break Hydrant fast with Back-Air/Cross Slash", "Charge Limit whenever Pac-Man sits behind Hydrant", "Watch carefully for Bell in Pac-Man's hand!"], watchOut: "Do NOT drop shield when Pac-Man holds Bell." },
        { id: "fox", score: 1, reason: "Fox rushes past Fruit charge and Reflects Bell/Key straight back at Pac-Man.", keys: ["Use Shine to reflect thrown Fruit (even Bell!)", "Pressure Pac-Man so he never reaches Bell/Key", "Launch Hydrant back at him"], watchOut: "Respect Pac-Man's super fast Up-B/Nair out of shield." }
      ]
    },
    {
      id: "robin", num: "56", name: "Robin", aliases: [], series: "Fire Emblem",
      archetype: "Zoner", difficulty: "Intermediate", weight: "Middle", speed: 1, range: 4, power: 4,
      color: "#7C3AED", color2: "#FACC15", icon: "tome", onlineThreat: false,
      traits: { projectile: true, disjoint: true },
      gameplan: "Arcfire traps into Levin Sword aerials! Huge damage when Levin Sword is active, limited spell ammo.",
      dangerMoves: ["Arcfire → Levin Fair/Up-Air", "Thoron snipes", "Nosferatu (heals + command grab)", "Levin Sword Back-Air"],
      weaknesses: "Slowest run speed in the game! Runs out of Levin Sword/spells and gets rushed down easily.",
      stageNote: "Smaller stages punish Robin's slow run speed mercilessly.",
      counters: [
        { id: "fox", score: 2, reason: "Robin's awful run speed cannot keep Fox out, and Shine reflects Arcfire/Thoron.", keys: ["Rush past Arcfire startup with Fox's speed", "Reflect Thoron/Elthunder with Shine", "Juggle Robin relentlessly"], watchOut: "Hold SDI up-and-out if caught in Arcfire." },
        { id: "pyra-mythra", score: 2, reason: "Mythra is massively faster than Robin and punishes every Arcfire attempt.", keys: ["Stay in Mythra to overwhelm slow Robin", "Jump over Arcfire and punish endlag", "Kill Robin early with Pyra"], watchOut: "Respect Levin Sword Up-Air if landing above Robin." },
        { id: "wolf", score: 2, reason: "Blaster interrupts spell charges and Reflector turns Arcfire/Thoron against Robin.", keys: ["Use Reflector against Thunder spells", "Out-trade Bronze Sword easily", "Pressure slow landings"], watchOut: "Don't walk into Arcfire at the ledge." }
      ]
    },
    {
      id: "shulk", num: "57", name: "Shulk", aliases: ["monado"], series: "Xenoblade Chronicles",
      archetype: "Swordie", difficulty: "Technical", weight: "Middle", speed: 3, range: 5, power: 4,
      color: "#EF4444", color2: "#38BDF8", icon: "monado", onlineThreat: false,
      traits: { disjoint: true },
      gameplan: "Biggest sword in Smash + Monado Arts (Jump, Speed, Shield, Buster, Smash) change his stats on demand!",
      dangerMoves: ["Massive Nair/Fair walls", "Smash Art (kills at 65%!)", "Buster Art (deals 50% in 2 hits)", "Shield Art (escapes any combo!)"],
      weaknesses: "Slow startup frames on attacks (vulnerable up close to fast mashers) and very poor Out-of-Shield options.",
      stageNote: "Platforms let Shulk reset Arts—compact stages help fast rushdown characters crowd him.",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu gets right inside Shulk's slow swing startup and exploits Shulk's weak OOS game.", keys: ["Rush inside Shulk's sword arc with Thunder Jolt", "Stay right on his chest where his slow moves miss/lose", "Wait out Shield Art before finishing a combo"], watchOut: "Respect Smash Art—don't get hit by Back-Air at 75%." },
        { id: "palutena", score: 1, reason: "Palutena matches Shulk's spacing better than most and punishes his slow startup.", keys: ["Bait out Shulk's slow Nair/Fair, then Dash Attack", "Punish Shield Art by grabbing and throwing him offstage", "Use Explosive Flame during Speed Art"], watchOut: "Don't challenge Shulk's sword in the air head-on." },
        { id: "snake", score: 1, reason: "Grenades trade with Shulk's slow sweeping sword, forcing Shulk into awkward scrambles.", keys: ["Hold Grenades so Shulk can't safely sweep Nair", "Wait out Buster/Smash Art defensively with Grenades", "Punish Shulk's predictable landing with Dash Attack"], watchOut: "Shulk's Shield Art survives C4—wait for it to expire!" }
      ]
    },
    {
      id: "bowser-jr", num: "58", name: "Bowser Jr.", aliases: ["koopalings", "larry", "roy", "wendy", "iggy", "morton", "lemmy", "ludwig"], series: "Super Mario",
      archetype: "Trapper / Setup", difficulty: "Easy", weight: "Heavy", speed: 3, range: 3, power: 4,
      color: "#22C55E", color2: "#FACC15", icon: "clown", onlineThreat: false,
      traits: { projectile: true, bigBody: true },
      gameplan: "Mechakoopa + Cannonball control, Side-B Clown Kart Dash combos, and big Forward-Smash.",
      dangerMoves: ["Side-B Clown Kart Dash → Up-Air/Up-B", "Mechakoopa traps", "Forward-Smash (multi-hit)", "Up-B explosion"],
      weaknesses: "Slow startup, easily shielded, and hitting Jr. out of his Up-B leaves him falling without a Clown Car!",
      stageNote: "Any stage—grab Mechakoopa and throw it back, and hit Jr. offstage after Up-B!",
      counters: [
        { id: "lucina", score: 2, reason: "Sword disjoints beat Clown Kart Dash cleanly and one tap after Up-B kills Jr. offstage.", keys: ["Poke Clown Kart Dash with Forward-Tilt or Nair", "Pick up/hit Mechakoopa", "Drop offstage and tap Jr. when he ejects with Up-B"], watchOut: "Don't drop shield early against multi-hit Forward-Smash." },
        { id: "pikachu", score: 2, reason: "Thunder Jolt beats Mechakoopa and Jr.'s bulky hurtbox gets combo'd effortlessly.", keys: ["Combo Jr. easily with Back-Air loops", "Stuff Side-B with Thunder Jolt", "Edgeguard his Up-B"], watchOut: "Respect Up-B hammer swing." },
        { id: "wolf", score: 2, reason: "Wolf's Blaster/Reflector denies Cannonball/Mechakoopa and Wolf out-trades Jr. everywhere.", keys: ["Shoot Blaster to break Mechakoopas", "Shield Side-B and punish heavily", "Kill Jr. cleanly with Back-Air"], watchOut: "Stay aware of Up-B hammer explosion." }
      ]
    },
    {
      id: "duck-hunt", num: "59", name: "Duck Hunt", aliases: ["dh"], series: "Duck Hunt",
      archetype: "Zoner", difficulty: "Technical", weight: "Middle", speed: 3, range: 4, power: 3,
      color: "#B45309", color2: "#EF4444", icon: "can", onlineThreat: false,
      traits: { projectile: true, weakRecovery: true },
      gameplan: "Trick Shot Can control (can explode anytime to break combos!), Clay Pigeon, and Wild Gunman.",
      dangerMoves: ["Can setups (breaks your combos!)", "Clay Pigeon → Smash/Aerials", "Forward-Smash (long range)", "Side-B traps"],
      weaknesses: "Struggles to take stocks cleanly, terrible vertical recovery (slow Up-B!), and weak vs reflectors.",
      stageNote: "Any stage—just hit the Can toward Duck Hunt and chase his slow Up-B offstage!",
      counters: [
        { id: "wolf", score: 2, reason: "Reflector punishes Can/Clay Pigeon and Wolf easily edgeguards Duck Hunt's helpless Up-B.", keys: ["Flash Reflector to knock the Can back at Duck Hunt!", "Hit Duck Hunt offstage—his Up-B has zero attack hitbox!", "Kill cleanly with Back-Air"], watchOut: "Be careful attacking Duck Hunt while Can is next to him." },
        { id: "fox", score: 2, reason: "Fox rushes past Can setups, reflects projectiles with Shine, and finishes stocks fast.", keys: ["Stay right in Duck Hunt's face", "Reflect Can and Clay Pigeon with Shine", "Chase Duck Hunt offstage every time"], watchOut: "Respect Can explosions breaking your Nair chains." },
        { id: "palutena", score: 1, reason: "Explosive Flame + Reflector beat Can setups and Back-Air destroys Duck Hunt offstage.", keys: ["Use Back-Air offstage to kill Duck Hunt's defenseless Up-B", "Reflect Clay Pigeon/Can", "Juggle with Up-Air"], watchOut: "Watch out for Forward-Smash range." }
      ]
    },
    {
      id: "ryu", num: "60", name: "Ryu", aliases: ["shoto"], series: "Street Fighter",
      archetype: "FGC / Combo", difficulty: "Technical", weight: "Heavy", speed: 2, range: 2, power: 5,
      color: "#F8FAFC", color2: "#EF4444", icon: "headband", onlineThreat: false,
      traits: { projectile: true, armor: true, bigBody: true },
      gameplan: "Always faces you! Focus Attack armor, Hadouken traps, and Light-Tilt → True Shoryuken kills at 85%!",
      dangerMoves: ["Light Tilt → True Shoryuken (kills at 80%!)", "Focus Attack (absorbs 1 hit!)", "Shakunetzu Hadouken (red fireball)", "Back-Air"],
      weaknesses: "Slow air drift and short range—easily walled out by long swords and projectiles!",
      stageNote: "Big stages or stages with platforms let swords and zoners avoid brawling Ryu up close.",
      counters: [
        { id: "min-min", score: 2, reason: "Ryu is far too slow to ever get past Min Min's long arms and hits almost nothing.", keys: ["Keep Ryu across the stage—never let him within jab distance", "Multi-hit Dragon/Ramram breaks Focus Attack armor", "Edgeguard his linear Up-B/Side-B"], watchOut: "If Ryu lands right next to you, roll/jump out immediately!" },
        { id: "samus", score: 2, reason: "Ryu hates chasing Charge Shot + Missiles with his slow movement.", keys: ["Zone Ryu with Missiles and Charge Shot", "Break Focus Attack with multi-hit moves or Grab", "Edgeguard Ryu offstage"], watchOut: "Never box Ryu up close—use Up-B OOS or jump away." },
        { id: "shulk", score: 2, reason: "Ryu cannot reach Shulk's giant sword, and Shield Art escapes Shoryuken confirms.", keys: ["Space Fair and Nair strictly outside Ryu's tilts", "Use Shield Art if caught in a Tilt string", "Edgeguard Ryu offstage"], watchOut: "Don't throw single slow hits straight into Focus Attack." }
      ]
    },
    {
      id: "ken", num: "60ε", name: "Ken", aliases: ["shoto"], series: "Street Fighter",
      archetype: "FGC / Combo", difficulty: "Technical", weight: "Heavy", speed: 3, range: 2, power: 5,
      color: "#EF4444", color2: "#FACC15", icon: "headband", onlineThreat: true,
      traits: { projectile: true, armor: true, bigBody: true },
      gameplan: "Faster Ryu! Heavy Jab → Crescent Kick → True Shoryuken shreds shields AND kills at 75%!",
      dangerMoves: ["Heavy Jab → True Shoryuken (kills at 75%!)", "Roundhouse / Crescent Kick (shield breaker!)", "Focus Attack armor", "Tatsu"],
      weaknesses: "Short range and linear recovery—NEVER brawl Ken up close or hold shield forever!",
      stageNote: "Platforms and wide stages keep Ken from cornering you into Shoryuken range.",
      counters: [
        { id: "min-min", score: 2, reason: "Ken literally cannot play the game from across the stage against Min Min's arms.", keys: ["Keep Ken permanently outside boxing distance", "Use rapid/double arms to break Focus Attack", "Snipe Ken's offstage recovery"], watchOut: "Escape immediately if Ken crosses you up." },
        { id: "samus", score: 2, reason: "Ken's slow air drift makes getting past Charge Shot + Missiles brutal.", keys: ["Zone with Missiles and Charge Shot", "Grab Focus Attack instead of hitting it once", "Edgeguard Ken's linear Up-B"], watchOut: "Don't hold shield vs Ken's Roundhouse Kick—it shreds shields!" },
        { id: "lucina", score: 1, reason: "Clean sword spacing walls out Ken's short punches and edgeguards him early.", keys: ["Space Forward-Tilt and Fair strictly at sword tip", "Never brawl Ken at jab range", "Edgeguard Ken offstage"], watchOut: "Respect Focus Attack when landing predictably." }
      ]
    },
    {
      id: "cloud", num: "61", name: "Cloud", aliases: ["ff7"], series: "Final Fantasy",
      archetype: "Swordie", difficulty: "Easy", weight: "Middle", speed: 4, range: 5, power: 4,
      color: "#22D3EE", color2: "#1E293B", icon: "buster_sword", onlineThreat: true,
      traits: { disjoint: true, projectile: true, fastOOS: true, weakRecovery: true },
      gameplan: "Best high-school tournament workhorse! Enormous Back-Air, fast Up-B OOS, and Limit Break kills at 85%.",
      dangerMoves: ["Back-Air spam (huge, fast, safe!)", "Up-B Out-of-Shield (Frame 7)", "Limit Cross Slash / Finishing Touch", "Forward-Air"],
      weaknesses: "Exploitable vertical recovery (Climhazzard doesn't snap cleanly without Limit) and weak grab game.",
      stageNote: "Flat or edgeguard-heavy stages help exploit Cloud's recovery; avoid letting him camp platforms for Limit.",
      counters: [
        { id: "joker", score: 2, reason: "Joker low-profiles Cloud's aerials, Rebel's Guard absorbs Limit moves, and Arsene edgeguards Cloud effortlessly!", keys: ["Use Gun and Down-Tilt to slip under Cloud's Back-Air", "Hold Rebel's Guard if Cloud throws Limit Cross Slash", "Chase Cloud offstage every time—one Fair/Bair kills him!"], watchOut: "Don't jump lazily into Cloud's giant Back-Air wall." },
        { id: "pikachu", score: 2, reason: "Pikachu's small hurtbox avoids Cloud's aerials and Thunder Jolt/edgeguarding kills Cloud at 30% offstage.", keys: ["Spam Thunder Jolt when Cloud tries to charge Limit", "Throw Cloud offstage and hit him once with Bair/Nair", "Wait out his Up-B OOS before punishing"], watchOut: "Cloud's Back-Air kills Pikachu early—stay grounded and low." },
        { id: "pyra-mythra", score: 1, reason: "Mythra out-speeds Cloud's ground game and edgeguards Climhazzard reliably with Foresight/Blazing End.", keys: ["Match Cloud's Back-Air with Mythra's speed and tilts", "Pressure Cloud so he can't freely charge Limit", "Throw Pyra Blazing End at the ledge to catch Cloud's Up-B!"], watchOut: "Cloud can edgeguard Pyra/Mythra right back—recover carefully." },
        { id: "min-min", score: 1, reason: "Min Min out-ranges Cloud's Buster Sword and snipes Climhazzard offstage at 20%.", keys: ["Hit Cloud while he charges Limit from across the stage", "Snipe Cloud's linear Up-B with Ramram/Dragon", "Keep Cloud out of Back-Air jump-in range"], watchOut: "Once Cloud gets directly above you, use Up-Smash or shield." }
      ]
    },
    {
      id: "corrin", num: "62", name: "Corrin", aliases: [], series: "Fire Emblem",
      archetype: "Swordie", difficulty: "Easy", weight: "Middle", speed: 3, range: 5, power: 4,
      color: "#38BDF8", color2: "#E2E8F0", icon: "falchion", onlineThreat: true,
      traits: { disjoint: true, projectile: true, edgeguard: true },
      gameplan: "Huge Pin (Side-B) pokes, massive Up-Air/Back-Air juggles, and Pin-kick kills at 90%.",
      dangerMoves: ["Side-B Dragon Lunge (Pin)", "Up-Air (giant arc!)", "Back-Air (huge + pushes back)", "Forward-Smash chainsaw"],
      weaknesses: "Slow run speed and struggles against super-fast rushdown or heavy projectile zoning.",
      stageNote: "Smaller stages help rushdown characters close the gap on Corrin's slow run.",
      counters: [
        { id: "fox", score: 2, reason: "Fox's ground speed easily darts around Corrin's slow run and punishes whiffed Pins.", keys: ["Dash-shield Pin and punish Corrin heavily", "Stay inside Corrin's slow swing arc", "Finish stocks early with Nair → Up-Smash"], watchOut: "Never jump lazily above Corrin—Up-Air covers the sky." },
        { id: "pikachu", score: 1, reason: "Thunder Jolt forces slow Corrin to approach awkwardly, and Pikachu combos Corrin cleanly.", keys: ["Spam Thunder Jolt to stop Corrin's Pin spacing", "Stay low and rush inside Corrin's sword tip", "Edgeguard Corrin's Up-B"], watchOut: "Corrin's Back-Air and Up-Air hit huge areas." },
        { id: "wolf", score: 1, reason: "Wolf's Blaster slows down Corrin and Wolf wins close-to-mid-range trades.", keys: ["Shoot Blaster to force slow Corrin to jump", "Punish Pin attempts on shield", "KO cleanly with Back-Air"], watchOut: "Avoid landing unsafely above Corrin." }
      ]
    },
    {
      id: "bayonetta", num: "63", name: "Bayonetta", aliases: ["bayo"], series: "Bayonetta",
      archetype: "Bait & Punish", difficulty: "Technical", weight: "Feather", speed: 3, range: 3, power: 3,
      color: "#A855F7", color2: "#EF4444", icon: "moon", onlineThreat: true,
      traits: { edgeguard: true },
      gameplan: "Heel Slide / Witch Twist 50%+ air combos, Bat Within escapes, and Witch Time counter.",
      dangerMoves: ["Side-B Heel Slide → Up-B ladder combos", "Down-B Witch Time (slows you down!)", "Down-Air / Back-Air", "Up-Tilt starter"],
      weaknesses: "Very unsafe on shield! If you shield Heel Slide or ABK, you get a HUGE free punish—and she struggles to kill cleanly.",
      stageNote: "Avoid low-ceiling stages (Yoshi's/Town & City) where Witch Twist ladders carry you off the top!",
      counters: [
        { id: "mr-game-and-watch", score: 2, reason: "Bayo's multi-hit combos get wrecked by Up-B OOS and G&W kills light Bayo at 75%.", keys: ["Hold shield vs Heel Slide/ABK and immediately Up-B OOS!", "Juggle Bayo—she has huge landing lag after specials", "Never mash into Witch Time—grab her instead!"], watchOut: "DI down-and-away if caught in Witch Twist." },
        { id: "samus", score: 2, reason: "Bayonetta hates chasing Charge Shot + Missiles and gets heavily punished for unsafe Side-Bs on shield.", keys: ["Shield Heel Slide and punish with Up-B OOS or Grab", "Force Bayo to approach through Missiles", "Take early stocks with Charge Shot"], watchOut: "Don't fire predictable Charge Shots into Witch Time." },
        { id: "pyra-mythra", score: 1, reason: "Mythra easily shields Heel Slide and punishes Bayo's huge endlag; Pyra kills Bayo early.", keys: ["Hold shield vs Bayo's burst approaches and punish hard", "Bait Witch Time by dashing up and grabbing", "Use Pyra to close stocks early"], watchOut: "DI out of Witch Twist near the top blastzone." }
      ]
    },
    {
      id: "inkling", num: "64", name: "Inkling", aliases: ["squid"], series: "Splatoon",
      archetype: "Rushdown", difficulty: "Intermediate", weight: "Middle", speed: 5, range: 2, power: 3,
      color: "#F97316", color2: "#3B82F6", icon: "squid", onlineThreat: false,
      traits: { projectile: true, edgeguard: true },
      gameplan: "Ink multiplies damage taken! Splat Roller buries into Up-Smash/F-Smash, and super-low dash animation.",
      dangerMoves: ["Side-B Splat Roller (buries → F-Smash!)", "Up-Throw → Up-Air ('Booyah' kill confirm)", "Back-Air spacing", "Splat Bomb ledge traps"],
      weaknesses: "Struggles to take stocks cleanly if you mash out of Roller/avoid Up-Throw, and weak against big swords.",
      stageNote: "Platforms help escape Splat Roller approaches.",
      counters: [
        { id: "cloud", score: 2, reason: "Cloud's massive sword walls out Inkling's short limbs and hits Inkling right out of Splat Roller.", keys: ["Wall Inkling out with Back-Air", "Use Up-B OOS against aggressive Back-Air", "Punish Splat Roller on shield heavily"], watchOut: "Mash fast if buried by Roller, and watch Booyah % (95-115%)." },
        { id: "lucina", score: 2, reason: "Lucina out-ranges Inkling cleanly and easily hits Roller out of startup.", keys: ["Space Forward-Tilt and Fair outside Roller range", "Hold shield vs Roller and jump-cancel punish", "Edgeguard Inkling's Up-B splash"], watchOut: "Inkling's low dash goes under high moves—aim low!" },
        { id: "pyra-mythra", score: 2, reason: "Mythra matches Inkling's speed with a sword, and Pyra solves the damage race.", keys: ["Out-space Inkling's short hits with Mythra", "Punish Roller approaches cleanly", "Close stocks early with Pyra"], watchOut: "Watch out for Splat Bombs offstage." }
      ]
    },
    {
      id: "ridley", num: "65", name: "Ridley", aliases: [], series: "Metroid",
      archetype: "Heavy / Grappler", difficulty: "Easy", weight: "Heavy", speed: 3, range: 4, power: 5,
      color: "#7C3AED", color2: "#EF4444", icon: "wing_claw", onlineThreat: true,
      traits: { projectile: true, disjoint: true, bigBody: true },
      gameplan: "Fast heavy with huge wings/tail! Side-B Space Pirate Rush drags across stage, and Nair edgeguards.",
      dangerMoves: ["Side-B Space Pirate Rush (command grab)", "Neutral-Air (giant wheel!)", "Down-Tilt → Fair combos", "Plasma Breath at ledge"],
      weaknesses: "Absurdly huge hurtbox yet lighter than Samus! Gets combo'd like a superheavy and dies super early.",
      stageNote: "Any balanced stage—just combo Ridley's giant hurtbox and hit his linear Up-B!",
      counters: [
        { id: "pikachu", score: 2, reason: "Giant hurtbox + lighter weight = Ridley gets combo'd from 0% to death by Pikachu.", keys: ["Combo giant Ridley effortlessly with Back-Air/Up-Air", "Stuff Side-B with Thunder Jolt", "Edgeguard Ridley's predictable Up-B"], watchOut: "Respect Ridley's giant Nair hitbox when jumping in." },
        { id: "pyra-mythra", score: 2, reason: "Mythra racks up 70% in one combo on Ridley's giant body, and Pyra kills him at 75%.", keys: ["Combo Ridley relentlessly with Mythra", "Avoid standing right next to the edge vs Side-B", "Switch to Pyra for fast kills"], watchOut: "Don't recover predictably vs Plasma Breath at the ledge." },
        { id: "palutena", score: 2, reason: "Ridley is too big to escape Palutena's Nair → Nair chains.", keys: ["Chain Nair across the stage on Ridley", "Use Explosive Flame to stop Side-B", "Edgeguard Ridley with Back-Air"], watchOut: "Watch out for Down-B Skewer reads if you hold shield carelessly." }
      ]
    },
    {
      id: "simon", num: "66", name: "Simon", aliases: ["belmont"], series: "Castlevania",
      archetype: "Zoner", difficulty: "Easy", weight: "Heavy", speed: 1, range: 5, power: 4,
      color: "#B45309", color2: "#EF4444", icon: "whip", onlineThreat: true,
      traits: { projectile: true, disjoint: true, weakRecovery: true },
      gameplan: "Wall of Axe + Cross + Holy Water + giant Whip! Almost untouchable on stage if you run straight in.",
      dangerMoves: ["Holy Water → Forward-Smash (kills at 75%!)", "Cross + Axe projectile trap", "Whip Forward-Tilt / Forward-Air", "Up-B Out-of-Shield"],
      weaknesses: "TERRIBLE recovery and slow air speed! Throw him offstage once and hit him once—he's gone!",
      stageNote: "Pick stages with platforms (Battlefield/PS2) to jump over Cross/Holy Water, and edgeguard him!",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu slips through Simon's projectile gaps, throws him offstage once, and ends his stock at 20%!", keys: ["Get inside whip range using platforms", "Throw Simon offstage—one Back-Air/Nair beats his tiny Up-B!", "Edgeguard aggressively every single stock"], watchOut: "Never jump blindly into Axe arcs at 45 degrees." },
        { id: "fox", score: 2, reason: "Fox bursts past Cross/Holy Water gaps and kills Simon offstage immediately.", keys: ["Dash-shield Cross and get inside whip range", "Never back off once you're in—keep pressure on", "Chase Simon offstage and hit him once"], watchOut: "Respect Holy Water lingering on the ground." },
        { id: "palutena", score: 2, reason: "Teleport bypasses Simon's ledge traps and Back-Air destroys Simon's helpless recovery.", keys: ["Use Teleport to get past ledge traps cleanly", "Throw Simon offstage and immediately Back-Air", "Use Reflector against Cross/Axe"], watchOut: "Don't rush straight into Whip F-Tilt." }
      ]
    },
    {
      id: "richter", num: "66ε", name: "Richter", aliases: ["belmont", "simon"], series: "Castlevania",
      archetype: "Zoner", difficulty: "Easy", weight: "Heavy", speed: 1, range: 5, power: 4,
      color: "#2563EB", color2: "#E2E8F0", icon: "whip", onlineThreat: true,
      traits: { projectile: true, disjoint: true, weakRecovery: true },
      gameplan: "Identical to Simon: Cross + Axe + Holy Water + huge Whip; Holy Water is Aura-type instead of Fire.",
      dangerMoves: ["Holy Water → F-Smash", "Cross + Axe walls", "Whip F-Tilt/Fair", "Up-B OOS"],
      weaknesses: "Terrible offstage recovery and struggles once rushdown gets inside whip distance.",
      stageNote: "Battlefield / PS2 platforms help bypass Cross and Holy Water.",
      counters: [
        { id: "pikachu", score: 2, reason: "Gets inside Richter's zone cleanly and kills his recovery at 20%.", keys: ["Use platforms to bypass Cross", "Once inside, keep pressure nonstop", "Hit Richter once offstage"], watchOut: "Respect Axe anti-air angle." },
        { id: "fox", score: 2, reason: "Too fast for Richter to reset his zoning wall, and deadly offstage.", keys: ["Dash-shield Cross", "Keep Richter cornered", "Edgeguard his Up-B/Whip recovery"], watchOut: "Avoid stepping into Holy Water." },
        { id: "palutena", score: 2, reason: "Teleport + Reflector + Back-Air edgeguarding dismantle Richter.", keys: ["Teleport past ledge traps", "Throw Richter offstage and Back-Air", "Reflect Cross"], watchOut: "Respect Whip range." }
      ]
    },
    {
      id: "king-k-rool", num: "67", name: "King K. Rool", aliases: ["krool", "k rool"], series: "Donkey Kong",
      archetype: "Heavy / Grappler", difficulty: "Easy", weight: "Superheavy", speed: 2, range: 3, power: 5,
      color: "#16A34A", color2: "#FACC15", icon: "crown", onlineThreat: true,
      traits: { armor: true, reflector: true, projectile: true, bigBody: true },
      gameplan: "Huge online menace! Belly Super Armor on moves, Crown + Blunderbuss spam, Down-Throw bury, and Back-Air spikes.",
      dangerMoves: ["Belly Armor (Side-B, Nair, Dash Attack, F-Tilt!)", "Blunderbuss suck → shoot offstage", "Down-Throw bury → Up-Tilt/F-Smash", "Back-Air spike"],
      weaknesses: "Giant combo-food body, huge endlag when projectiles miss, and his propeller Up-B is completely exposed from the side!",
      stageNote: "Any stage with platforms (PS2/Battlefield)—jump over Crown/Cannonball and hit his Up-B from the SIDE!",
      counters: [
        { id: "pyra-mythra", score: 2, reason: "Mythra combos K. Rool's huge belly for 70% per opening, and easily punishes Crown/Cannonball lag.", keys: ["Jump over Crown/Cannonball and punish his huge endlag with Mythra", "Grab K. Rool to beat Belly Armor (armor doesn't stop grabs!)", "Hit K. Rool from the SIDE when he uses Propeller Up-B"], watchOut: "Never mash attacks directly into Belly Armor—grab or wait!" },
        { id: "palutena", score: 2, reason: "Palutena's Nair loops combo giant K. Rool endlessly, and Back-Air beats Propeller Up-B cleanly.", keys: ["Chain Nair → Nair on K. Rool's giant body", "Reflect Crown/Cannonball or jump over and punish", "Edgeguard his Propeller from the side with Back-Air/Fair!"], watchOut: "Don't drop straight onto K. Rool's Up-B propeller from directly above!" },
        { id: "fox", score: 2, reason: "Fox overwhelms K. Rool's slow projectiles with Shine + speed and combos him endlessly.", keys: ["Use Shine to reflect Crown and Cannonball", "Grab K. Rool instead of trading into Belly Armor", "Juggle him endlessly—K. Rool hates being above Fox"], watchOut: "Mash fast if hit by Down-Throw bury!" },
        { id: "samus", score: 1, reason: "Charge Shot breaks Belly Armor fast, and Samus's zoning overwhelms K. Rool's slow ground speed.", keys: ["Force K. Rool to approach with Missiles and Charge Shot", "Punish Belly Armor break with free stun!", "Attack K. Rool from the side offstage"], watchOut: "Watch out for K. Rool's Down-B Gut Check reflector!" }
      ]
    },
    {
      id: "isabelle", num: "68", name: "Isabelle", aliases: ["izzy"], series: "Animal Crossing",
      archetype: "Zoner", difficulty: "Easy", weight: "Feather", speed: 2, range: 3, power: 3,
      color: "#FDE047", color2: "#22C55E", icon: "leaf", onlineThreat: true,
      traits: { reflector: true, projectile: true },
      gameplan: "Lloid Trap mines, Fishing Rod grabs, Slingshot (Fair/Bair) pokes, and Pocket.",
      dangerMoves: ["Fishing Rod (grabs across stage!)", "Lloid Trap mines on ground", "Slingshot Fair/Bair", "Pocket"],
      weaknesses: "Very light, terrible shield pressure/OOS, and Fishing Rod can be shielded cleanly for a free punish!",
      stageNote: "Platforms let you avoid Lloid Trap ground mines.",
      counters: [
        { id: "wolf", score: 2, reason: "Shield Fishing Rod and destroy Isabelle's light weight with Wolf's speed and power.", keys: ["Hold shield vs Fishing Rod—it doesn't grab through shield! Then punish!", "Trigger or jump over Lloid Trap safely", "Kill light Isabelle at 85% with Back-Air"], watchOut: "Don't fire Blaster predictably into Pocket." },
        { id: "pyra-mythra", score: 2, reason: "Mythra rushes straight through Isabelle's weak zone and destroys her poor OOS game.", keys: ["Stay right on Isabelle with Mythra", "Shield Fishing Rod and punish immediately", "Close stocks early with Pyra"], watchOut: "Don't feed Blazing End into Pocket." },
        { id: "lucina", score: 2, reason: "Lucina's sword out-ranges Slingshot and pops Lloid Trap cleanly.", keys: ["Hit Lloid Trap safely with Down-Tilt/Fair", "Space swords cleanly outside Fishing Rod", "Punish unsafe landings"], watchOut: "Shield Fishing Rod—never try to out-jump it carelessly." }
      ]
    },
    {
      id: "incineroar", num: "69", name: "Incineroar", aliases: ["cat", "incin"], series: "Pokémon",
      archetype: "Heavy / Grappler", difficulty: "Easy", weight: "Superheavy", speed: 1, range: 2, power: 5,
      color: "#DC2626", color2: "#1E293B", icon: "claw", onlineThreat: true,
      traits: { bigBody: true, weakRecovery: true },
      gameplan: "Slowest run speed in Smash, BUT Revenge doubles his damage (Side-B kills at 40%!).",
      dangerMoves: ["Down-B Revenge (absorbs hit → next hit does 40-70%!)", "Side-B Alolan Whip (command grab, beats shield!)", "Darkest Lariat (spinning armor)", "Back-Throw"],
      weaknesses: "Slowest run speed in the game AND terrible recovery—NEVER feed him Revenge or brawl him!",
      stageNote: "Any spacious stage—grab him when he fishes for Revenge, and edgeguard him!",
      counters: [
        { id: "samus", score: 2, reason: "Incineroar is the slowest runner in Smash—he hates chasing Charge Shot + Missiles!", keys: ["Zone with Missiles and Charge Shot—grab him if he spams Revenge!", "Note: Grabbing Incineroar REMOVES his Revenge buff!", "Edgeguard his linear Side-B/Up-B offstage"], watchOut: "Do NOT shoot big Charge Shots straight into Down-B Revenge!" },
        { id: "min-min", score: 2, reason: "Incineroar simply cannot reach Min Min, and grabbing removes his Revenge.", keys: ["Keep Incineroar across the stage", "Grab him if he activates Revenge!", "Snipe his Side-B/Up-B recovery cleanly"], watchOut: "Never let him get close with a Revenge charge active." },
        { id: "lucina", score: 2, reason: "Lucina out-runs and out-ranges Incineroar completely, and removes Revenge with grabs.", keys: ["Space swords outside Alolan Whip range", "If Incineroar flashes Revenge, dash up and GRAB him (clears Revenge!)", "Edgeguard him offstage at low percent"], watchOut: "Never mash predictably on his shield when he fishes for Revenge." }
      ]
    },
    {
      id: "piranha-plant", num: "70", name: "Piranha Plant", aliases: ["plant"], series: "Super Mario",
      archetype: "Trapper / Setup", difficulty: "Easy", weight: "Heavy", speed: 2, range: 3, power: 4,
      color: "#EF4444", color2: "#22C55E", icon: "plant", onlineThreat: true,
      traits: { projectile: true, armor: true, bigBody: true },
      gameplan: "Ptooie (Spiked Ball) destroys lazy jumps and edgeguards! Poison Cloud hides attacks + Long-Stem Strike armor.",
      dangerMoves: ["Neutral-B Ptooie (anti-airs & kills at 95%!)", "Side-B Poison Cloud (40% chip damage)", "Down-B Long-Stem Strike (Super Armor!)", "Up-Throw"],
      weaknesses: "Huge endlag, terrible aerial frame data, and struggles if you hit the Plant while it holds Ptooie (ball drops on Plant!).",
      stageNote: "Platforms help avoid Poison Cloud and strike Plant from the side.",
      counters: [
        { id: "fox", score: 2, reason: "Fox rushes past Ptooie startup, Reflects the ball, and juggles heavy Plant effortlessly.", keys: ["Hit Plant while holding Ptooie—the ball drops on Plant's head!", "Shine reflects Ptooie straight back", "Juggle heavy Plant nonstop"], watchOut: "Never jump straight above Plant when Ptooie is out." },
        { id: "pyra-mythra", score: 2, reason: "Mythra easily dashes inside Ptooie startup and combos Plant's heavy body.", keys: ["Stay in Mythra to punish Ptooie/Poison Cloud startup", "Avoid jumping straight down onto Ptooie", "Kill Plant cleanly offstage"], watchOut: "Respect Down-B Long-Stem Strike armor from across stage." },
        { id: "wolf", score: 1, reason: "Wolf's Blaster interrupts Ptooie, Reflector returns it, and Wolf wins neutral cleanly.", keys: ["Use Blaster/Reflector vs Ptooie", "Stay outside Poison Cloud", "Punish Plant's slow aerials"], watchOut: "Don't jump lazily into Ptooie above the ledge." }
      ]
    },
    {
      id: "joker", num: "71", name: "Joker", aliases: ["arsene", "persona"], series: "Persona",
      archetype: "Rushdown", difficulty: "Technical", weight: "Middle", speed: 5, range: 3, power: 4,
      color: "#DC2626", color2: "#1E293B", icon: "mask", onlineThreat: true,
      traits: { reflector: true, projectile: true, edgeguard: true },
      gameplan: "Thin, nimble combo machine with Gun + Eiha until Arsene arrives—then hits like Ganondorf with wings!",
      dangerMoves: ["Arsene Back-Air / Down-Air → Up-Smash (kills at 75%!)", "Down-B Rebel's Guard (charges Arsene fast!)", "Fair-1 → Up-Smash/Down-Smash", "Edgeguarding with Gun & Back-Air"],
      weaknesses: "Without Arsene, Joker struggles to kill cleanly; Rebel's Guard loses to GRABS; and hitting Joker aggressively drains Arsene's meter!",
      stageNote: "Compact stages limit Joker's Gun camping; grab Rebel's Guard!",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu's small size avoids Fair-1 confirms, and Thunder Jolt/edgeguarding exploits Tether & Arsene.", keys: ["GRAB Joker whenever he flashes Rebel's Guard!", "Pressure Joker nonstop—don't camp passively while Arsene is active, or hit him to drain meter", "Edgeguard Joker's Arsene Up-B (no hitbox!)"], watchOut: "Never throw big lazy hits into Rebel's Guard!" },
        { id: "diddy-kong", score: 1, reason: "Banana Peel catches Joker's fast dash and forces Arsene to respect the ground.", keys: ["Use Banana to stall out Arsene timer", "Grab Rebel's Guard cleanly", "Punish reckless Down-Guns"], watchOut: "Watch out for Eiha hitting Banana setups." },
        { id: "sonic", score: 1, reason: "Sonic effortlessly runs out Arsene's 30-second timer without giving Joker free Rebel's Guard hits.", keys: ["Play ultra-patient and stall out Arsene's meter when active", "Punish unsafe Gun landings", "Edgeguard Arsene's linear Up-B"], watchOut: "Don't dash predictably into Counter/Tetrakarn." }
      ]
    },
    {
      id: "hero", num: "72", name: "Hero", aliases: ["luminary", "dq", "rng"], series: "Dragon Quest",
      archetype: "Zoner", difficulty: "Easy", weight: "Heavy", speed: 2, range: 4, power: 5,
      color: "#7C3AED", color2: "#FACC15", icon: "sword_shield", onlineThreat: true,
      traits: { reflector: true, projectile: true, disjoint: true },
      gameplan: "RNG Magic Menu! Snooze, Thwack, Magic Burst, Bounce (reflects all projectiles!), and random Crits on Smash attacks!",
      dangerMoves: ["Random Critical Hit Smash Attacks (kills at 40%!)", "Menu: Snooze / Whack / Magic Burst at ledge", "Kafrizz (giant fireball, kills at 80%)", "Bounce (reflects projectiles!)"],
      weaknesses: "Very slow startup on his aerials and Smash attacks, and reading the Menu leaves him open if you rush him!",
      stageNote: "Smaller stages stop Hero from sitting back and reading his Menu safely!",
      counters: [
        { id: "fox", score: 2, reason: "Hero simply has no time to read his Menu against Fox's nonstop rushdown, plus Shine reflects Kafrizz!", keys: ["Stay right in Hero's face—NEVER let him comfortably read Down-B Menu!", "Reflect Kafrizz/Zap with Shine", "Punish his slow aerial startup cleanly"], watchOut: "Keep an eye out for Bounce before shooting Lasers, and respect random F-Smash Crits." },
        { id: "pyra-mythra", score: 2, reason: "Mythra's speed runs straight through Hero's slow frame data and stops Menu camping completely.", keys: ["Pressure Hero nonstop with Mythra so Menu is unsafe", "Punish slow Forward-Air/Back-Air swings", "Watch your edge recovery vs Magic Burst!"], watchOut: "Hold shield or stay high if Hero pulls Magic Burst at ledge." },
        { id: "wolf", score: 1, reason: "Wolf's speed and Reflector threaten Hero's big spells and punish slow swings.", keys: ["Rush Hero when he opens Down-B Menu", "Flash Reflector vs Kafrizz (unless Bounce is active!)", "Out-box Hero's slow aerials"], watchOut: "Do NOT shoot Blaster when Hero has Bounce active!" }
      ]
    },
    {
      id: "banjo-and-kazooie", num: "73", name: "Banjo & Kazooie", aliases: ["banjo"], series: "Banjo-Kazooie",
      archetype: "Zoner", difficulty: "Easy", weight: "Heavy", speed: 3, range: 3, power: 4,
      color: "#D97706", color2: "#EF4444", icon: "feather", onlineThreat: true,
      traits: { projectile: true, armor: true, bigBody: true },
      gameplan: "Rear Egg grenade setups + Side-B Wonderwing (5 invincible golden feathers per stock that beat everything!).",
      dangerMoves: ["Side-B Wonderwing (completely invincible! Shield or Grab it!)", "Down-B Grenade Egg traps", "Down-Throw bury → F-Smash", "Back-Air"],
      weaknesses: "Wonderwing only has 5 uses per stock (count them!), and Banjo struggles against swords & shields.",
      stageNote: "Platforms help avoid Wonderwing horizontal charges—remember: SHIELD OR GRAB Wonderwing!",
      counters: [
        { id: "shulk", score: 2, reason: "Shulk out-ranges Banjo's whole kit, shields Wonderwing easily, and Shield Arts out of Egg setups.", keys: ["Hold shield vs Wonderwing and punish its huge endlag", "Count his 5 Wonderwing feathers per stock!", "Keep Banjo out with huge Fair/Nair arcs"], watchOut: "Don't drop shield early on Wonderwing." },
        { id: "pikachu", score: 2, reason: "Pikachu avoids Egg traps cleanly, combos Banjo's wide body, and catches Wonderwing with Grab.", keys: ["Grab Banjo right through Side-B Wonderwing!", "Combo Banjo's heavy body easily", "Edgeguard his slow Spring Up-B"], watchOut: "Mash quickly if hit by Down-Throw bury at 110%+." },
        { id: "wolf", score: 1, reason: "Wolf wins trades cleanly and easily shields/punishes Wonderwing.", keys: ["Shield Wonderwing and punish with Smash attack", "Out-trade Banjo's slow aerials with Back-Air", "Use Blaster to disrupt Egg traps"], watchOut: "Don't jump carelessly into Wonderwing." }
      ]
    },
    {
      id: "terry", num: "74", name: "Terry", aliases: ["bogard", "go"], series: "Fatal Fury",
      archetype: "FGC / Combo", difficulty: "Intermediate", weight: "Heavy", speed: 3, range: 2, power: 5,
      color: "#EF4444", color2: "#F8FAFC", icon: "cap", onlineThreat: true,
      traits: { projectile: true, bigBody: true },
      gameplan: "Always faces you! Jab-Jab → Power Dunk at all percents, plus at 100%+ unlocks GO! moves (Buster Wolf / Power Geyser)!",
      dangerMoves: ["Jab-Jab → Power Dunk (30% every time!)", "GO! Moves at 100%+ (Buster Wolf / Power Geyser kill at 70%!)", "Back-Special Crack Shoot", "Down-Tilt confirms"],
      weaknesses: "Very exploitable horizontal/vertical recovery (Up-B doesn't snap ledge easily!) and short range vs swords.",
      stageNote: "Platforms let you avoid Power Wave; always chase Terry offstage!",
      counters: [
        { id: "min-min", score: 2, reason: "Terry cannot reach Min Min on stage, and Min Min snipes Terry's terrible recovery at 25%.", keys: ["Keep Terry across the stage—never box at Jab range", "Snipe Terry's linear Up-B/Side-B offstage with Ramram!", "Avoid getting cornered when GO! is active"], watchOut: "Don't let Terry land right next to you with Crack Shoot." },
        { id: "lucina", score: 2, reason: "Lucina out-ranges Terry's punches cleanly and destroys Terry's non-snapping Up-B offstage.", keys: ["Space Forward-Tilt and Fair strictly at sword length", "Drop offstage and Fair/Counter Terry's Up-B (he can't snap cleanly!)", "Respect GO! moves—shield Power Geyser, jump Buster Wolf"], watchOut: "Never mash on Terry's shield when he has Jab-Jab → Power Dunk ready." },
        { id: "pikachu", score: 2, reason: "Pikachu combos heavy Terry easily and edgeguards Terry offstage effortlessly.", keys: ["Use Thunder Jolt to force Terry into jumping", "Throw Terry offstage and hit him once—his recovery loses to edgeguards!", "Watch out for Power Geyser above him at 100%+"], watchOut: "Stay away from Jab range when at 80%+." }
      ]
    },
    {
      id: "byleth", num: "75", name: "Byleth", aliases: [], series: "Fire Emblem",
      archetype: "Swordie", difficulty: "Easy", weight: "Middle", speed: 1, range: 5, power: 5,
      color: "#14B8A6", color2: "#991B1B", icon: "crest", onlineThreat: true,
      traits: { disjoint: true, armor: true, projectile: true },
      gameplan: "Slow speed, MONSTER range & power! Tipped Fair/Bair, Down-Smash shield-breaks, and Up-B spikes.",
      dangerMoves: ["Forward-Air / Back-Air Spear walls", "Up-B → Side-B combos & spikes", "Down-B Aymr (Super Armor, kills at 40%!)", "Down-Smash (breaks shields!)"],
      weaknesses: "Very slow run/air speed and slow startup frames—fast rushdown characters swarm Byleth cleanly.",
      stageNote: "Compact stages or flat stages make Byleth's slow run speed easy to rush.",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu runs circles around slow Byleth, combos freely, and avoids spear spacing.", keys: ["Rush past Byleth's slow swing startup with Thunder Jolt", "Stay right in Byleth's face where spear tippers miss", "Edgeguard Byleth's Up-B tether"], watchOut: "Respect Nair OOS and Down-Smash shield breaks." },
        { id: "pyra-mythra", score: 2, reason: "Mythra is far too fast for Byleth's slow frame data and punishes every missed Spear swing.", keys: ["Dash-dance outside Spear range and whiff-punish with Mythra", "Pressure Byleth nonstop so they can't space comfortably", "Avoid holding shield vs Down-Smash or Down-B!"], watchOut: "Don't recover carelessly below Byleth's Up-B spike." },
        { id: "fox", score: 1, reason: "Fox overwhelms Byleth's slow ground speed and finishes stocks early.", keys: ["Close the gap fast before Byleth sets up Spear spacing", "Bait out Byleth's slow aerials and punish landing", "Keep pressure relentless"], watchOut: "Never mash lazily onto Byleth's shield (Up-B / Nair OOS)." }
      ]
    },
    {
      id: "min-min", num: "76", name: "Min Min", aliases: ["arms", "ramram"], series: "ARMS",
      archetype: "Zoner", difficulty: "Intermediate", weight: "Heavy", speed: 2, range: 5, power: 4,
      color: "#FACC15", color2: "#EF4444", icon: "arms", onlineThreat: true,
      traits: { reflector: true, disjoint: true, weakRecovery: true },
      gameplan: "Longest attacks in Smash! Controls the entire horizontal stage with Dragon Laser, Ramram, and Megawatt.",
      dangerMoves: ["Full-stage Dragon Laser + Ramram combos", "Megawatt (kills at 75%!)", "Up-Smash (reflects projectiles!)", "Edgeguarding from on stage"],
      weaknesses: "Awful directly above/below her, poor vertical recovery, and loses hard if fast characters jump OVER her arms!",
      stageNote: "ALWAYS pick Battlefield / Small Battlefield / PS2! Platforms let you jump right over Min Min's arms and dive on her!",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu jumps diagonally over Min Min's arms, stays right in her chest, and edgeguards her weak tether!", keys: ["Approach from a 45-degree diagonal angle above her arms!", "Once inside arm range, stay right on her—she has poor close boxing", "Throw Min Min offstage and intercept her tether recovery!"], watchOut: "Never run straight along the flat ground at Min Min!" },
        { id: "fox", score: 2, reason: "Fox jumps over Min Min's horizontal arms, dives right on top of her, and juggles her effortlessly.", keys: ["Use platforms and full-hops to dive on Min Min diagonally", "Keep pressure in her face—never back off to full screen!", "Edgeguard her linear Up-B tether"], watchOut: "Watch out for Min Min's Up-Smash anti-air if diving straight down." },
        { id: "sheik", score: 2, reason: "Sheik's speed darts past arm gaps and edgeguards Min Min offstage at low percent.", keys: ["Approach diagonally from the air", "Stick to Min Min's chest with fast tilts", "Chase Min Min offstage every time"], watchOut: "Respect Megawatt if caught at high percent." },
        { id: "joker", score: 1, reason: "Joker weaves over arms, pressures close range, and Arsene destroys Min Min offstage.", keys: ["Jump over horizontal arms using platforms", "Pressure Min Min's weak close-range shield options", "Edgeguard her tether with Gun/Back-Air"], watchOut: "Don't walk straight into Dragon laser across the floor." }
      ]
    },
    {
      id: "steve", num: "77", name: "Steve", aliases: ["alex", "zombie", "enderman", "minecraft"], series: "Minecraft",
      archetype: "Trapper / Setup", difficulty: "Technical", weight: "Middle", speed: 2, range: 2, power: 5,
      color: "#2DD4BF", color2: "#78350F", icon: "pickaxe", onlineThreat: true,
      traits: { projectile: true, disjoint: true },
      gameplan: "#1 Meta threat! Builds walls to mine Gold/Diamond, Up-Tilt 60% combos, Minecart command grab, and Anvil kills!",
      dangerMoves: ["Side-B Minecart (beats shield if jumping out, kills at 95%!)", "Down-Air Anvil (kills at 75%!)", "Up-Tilt → Up-Air 60% combos", "Diamond Back-Air / Forward-Smash"],
      weaknesses: "Very slow air speed and short jump height—big long-range weapons break his blocks cleanly and hit him while mining!",
      stageNote: "Avoid flat stages if Steve walls you out—use big swords/long arms to destroy blocks & deny mining!",
      counters: [
        { id: "sephiroth", score: 2, reason: "Sephiroth's huge sword slices cleanly through Steve's block walls and stops Steve from mining safely.", keys: ["Break Steve's block walls from afar with Fair/Tilt—never let him mine Diamond for free!", "Space cleanly outside Minecart jump-out grab range", "Edgeguard Steve's Elytra cleanly with Scintilla/Down-Air"], watchOut: "Sephiroth is light—never land directly on Steve's Up-Tilt or Anvil!" },
        { id: "min-min", score: 2, reason: "Min Min's arms punch straight through Steve's blocks and hit Steve while he tries to mine!", keys: ["Snipe Steve every single time he builds a wall to mine", "Use Ramram/Dragon to destroy blocks AND hit Steve at once", "Stay clear of Anvil when Steve recovers high"], watchOut: "Jump over Minecart cleanly rather than letting it roll into your shield." },
        { id: "cloud", score: 2, reason: "Cloud's huge Back-Air breaks blocks fast, AND if Steve camps to mine, Cloud charges Limit for free!", keys: ["Charge Limit whenever Steve backs off to mine!", "Break blocks cleanly with Back-Air and Fair", "Use Up-B OOS against aggressive Steve landings"], watchOut: "Don't recover low straight into Steve placing a block under the ledge!" },
        { id: "samus", score: 1, reason: "Charge Shot + Missiles smash Steve's blocks and force Steve to stop mining and approach.", keys: ["Fire Charge Shot/Missiles straight through Steve's block walls", "Anti-air Minecart jump-ins with Forward-Air", "Use Up-B OOS if Steve lands on your shield"], watchOut: "Watch out for Anvil when juggling Steve from below." }
      ]
    },
    {
      id: "sephiroth", num: "78", name: "Sephiroth", aliases: ["seph"], series: "Final Fantasy",
      archetype: "Swordie", difficulty: "Intermediate", weight: "Feather", speed: 3, range: 5, power: 5,
      color: "#1E293B", color2: "#A855F7", icon: "wing", onlineThreat: true,
      traits: { disjoint: true, projectile: true, armor: true },
      gameplan: "Gigantic Masamune sword! Shadow Flare traps, Scintilla counter, and One-Winged Angel boost (extra jump + Smash armor!).",
      dangerMoves: ["One-Winged Angel Smash Attacks (Super Armor + kills at 65%!)", "Side-B Shadow Flare snaps", "Down-B Scintilla (huge Counter!)", "Forward-Air / Back-Air wall"],
      weaknesses: "Very tall AND as light as Pikachu/Kirby! Slow startup frames let fast characters rush inside his long sword.",
      stageNote: "Smaller stages with low ceilings kill super-light Sephiroth BEFORE One-Winged Angel activates!",
      counters: [
        { id: "pikachu", score: 2, reason: "Pikachu ducks under Sephiroth's high sword swings, combos his tall body, and kills him super early!", keys: ["Stay low—many of Sephiroth's horizontal sword pokes whiff over Pikachu", "Rush inside his slow swing startup", "Kill ultra-light Sephiroth early before Wing kicks in"], watchOut: "Respect Scintilla counter and Winged Smash armor." },
        { id: "fox", score: 2, reason: "Fox rushes straight inside Sephiroth's slow sword startup and kills super-light Sephiroth at 75%!", keys: ["Dash right inside Sephiroth's sword tip", "Never let Sephiroth breathe or charge Megaflare", "Finish him at 75% with Nair → Up-Smash before Wing matters"], watchOut: "Hold shield carefully if Shadow Flare orbs are orbiting you." },
        { id: "diddy-kong", score: 2, reason: "Banana Peel disrupts Sephiroth's careful spacing, and Diddy ducks underneath Sephiroth's aerials.", keys: ["Use Banana to stop Sephiroth from camping at sword range", "Stay low to avoid Fair/Bair walls", "Edgeguard Octoslash cleanly"], watchOut: "Avoid hitting Scintilla carelessly." },
        { id: "sheik", score: 1, reason: "Sheik's speed runs inside Sephiroth's slow startup and Sheik actually kills light Sephiroth cleanly!", keys: ["Rush past Masamune's startup frames", "Combo tall Sephiroth relentlessly", "Edgeguard his Up-B"], watchOut: "One Winged Forward-Smash kills Sheik at 55%—play sharp!" }
      ]
    },
    {
      id: "pyra-mythra", num: "79", name: "Pyra / Mythra", aliases: ["aegis", "pyra", "mythra", "xc2"], series: "Xenoblade Chronicles",
      archetype: "Swordie", difficulty: "Easy", weight: "Middle", speed: 5, range: 4, power: 5,
      color: "#EF4444", color2: "#FACC15", icon: "aegis", onlineThreat: true,
      traits: { disjoint: true, weakRecovery: true, projectile: true },
      gameplan: "2-in-1 powerhouse! Mythra dominates neutral with blazing speed + Foresight; Pyra finishes stocks at 70% with huge fire sword!",
      dangerMoves: ["Mythra Neutral pressure & Foresight dodges", "Pyra Blazing End (spinning sword trap)", "Pyra Down-Air → Up-Smash/F-Smash", "Pyra Prominence Revolt (Up-B kills at 75%)"],
      weaknesses: "Shared HUGE weakness: terrible offstage recovery! Both Up-Bs are super linear and easy to edgeguard!",
      stageNote: "Town & City or Smashville—get Aegis offstage and edgeguard them at 30%!",
      counters: [
        { id: "wolf", score: 2, reason: "Wolf's Blaster forces Mythra to approach, Back-Air out-trades them, and Wolf destroys their weak recovery.", keys: ["Shoot Blaster to slow Mythra's dash pressure", "Throw Pyra/Mythra offstage and intercept their linear Up-B!", "Shield Pyra's Blazing End cleanly and punish"], watchOut: "Never mash sloppy hits onto Pyra's shield—Prominence Revolt OOS hurts." },
        { id: "fox", score: 2, reason: "Fox matches Mythra's speed, juggles them easily, and edgeguards their linear recovery cleanly.", keys: ["Match Mythra's pace—don't get scared into passive shielding", "Throw them offstage and hit Photon Edge/Up-B!", "Take early stocks with Nair → Up-Smash"], watchOut: "Avoid Pyra's Down-Air → Up-Smash confirms at 75%+." },
        { id: "pikachu", score: 2, reason: "One throw offstage against Pyra/Mythra gives Pikachu an almost guaranteed edgeguard KO at 25%!", keys: ["Fish for grabs near the edge", "Drop offstage immediately—Mythra's Side-B and Pyra's Up-B lose to Back-Air!", "Use Thunder Jolt to slow Mythra down"], watchOut: "Respect Mythra's huge sword speed on stage." },
        { id: "diddy-kong", score: 1, reason: "Banana Peel disrupts Mythra's speed, and Diddy punishes their linear recovery easily.", keys: ["Drop Banana to stop Mythra's dash-dance", "Punish unsafe Pyra specials on shield", "Edgeguard them aggressively"], watchOut: "Respect Pyra's massive Down-Air hitbox." }
      ]
    },
    {
      id: "kazuya", num: "80", name: "Kazuya", aliases: ["mishima", "ewgf"], series: "Tekken",
      archetype: "FGC / Combo", difficulty: "Technical", weight: "Superheavy", speed: 2, range: 2, power: 5,
      color: "#7C3AED", color2: "#F8FAFC", icon: "devil", onlineThreat: true,
      traits: { reflector: true, projectile: true, armor: true, bigBody: true },
      gameplan: "Touch-of-death monster! Electric Wind God Fist stuns you into a 0-to-death combo! Plus Tough Guy armor & Rage Drive!",
      dangerMoves: ["Electric Wind God Fist (EWGF — invincible + 0-to-death!)", "Side-B / Down-B Gates of Hell / Rage Drive (kills at 70%!)", "10-Hit Combo (hold away + shield!)", "Up-Smash / Forward-Smash armor"],
      weaknesses: "Slow movement, slow jump squat (Frame 7!), short range, and loses hard to camping/long swords!",
      stageNote: "ALWAYS pick platforms (Battlefield / PS2)! NEVER play Final Destination vs Kazuya!",
      counters: [
        { id: "min-min", score: 2, reason: "Kazuya's worst nightmare: Min Min hits him from across the stage so he NEVER gets in EWGF range!", keys: ["Keep Kazuya full-screen—never brawl him up close!", "Stay on platforms if he closes distance", "Edgeguard Kazuya's predictable Up-B cleanly"], watchOut: "Watch out for Kazuya's reflector kick (Forward-Tilt/Command Reflect) if he times it!" },
        { id: "sonic", score: 2, reason: "Sonic simply refuses to fight Kazuya up close, whiff-punishing Kazuya's slow jump squat and dash.", keys: ["Never approach Kazuya carelessly—make HIM chase you!", "Punish his slow jump/dash startup with Spin Dash", "Avoid landing in front of Kazuya"], watchOut: "One careless mistake into EWGF still deletes a stock—stay disciplined!" },
        { id: "samus", score: 2, reason: "Kazuya's slow jump squat (7 frames!) makes navigating Missiles + Charge Shot brutal.", keys: ["Zone Kazuya from afar—grab/punish when he chases", "Use platforms to stay off flat EWGF ground", "Edgeguard Kazuya offstage with Fair/Bomb"], watchOut: "Careful shooting Charge Shot right in front of Kazuya's reflector kick!" },
        { id: "lucina", score: 1, reason: "Lucina's long sword keeps Kazuya out of EWGF distance and edgeguards his Up-B.", keys: ["Space swords strictly at max tip—NEVER box inside!", "Use platforms to escape EWGF combos", "Edgeguard Kazuya aggressively"], watchOut: "Respect Kazuya's Smash armor and Rage Drive command grab at 100%." }
      ]
    },
    {
      id: "sora", num: "81", name: "Sora", aliases: ["kh", "kingdom hearts"], series: "Kingdom Hearts",
      archetype: "Bait & Punish", difficulty: "Intermediate", weight: "Feather", speed: 2, range: 4, power: 3,
      color: "#EF4444", color2: "#FACC15", icon: "keyblade", onlineThreat: true,
      traits: { projectile: true, disjoint: true },
      gameplan: "Endless floaty recovery! Loops of Nair/Fair → Up-B kills, Sonic Blade homing, and Firaga/Thundaga zoning.",
      dangerMoves: ["Side-B Sonic Blade (3 dashes)", "Nair-1/2 loops → Up-B/Up-Smash", "Neutral-B Magic (Firaga, Blizzaga, Thundaga)", "Down-B Counter (huge stun!)"],
      weaknesses: "Very slow air speed, super light weight (dies at 75%!), and Sonic Blade/Up-B has huge lag if shielded!",
      stageNote: "Low-ceiling stages (Town & City / Smashville) kill floaty, super-light Sora very early!",
      counters: [
        { id: "fox", score: 2, reason: "Fox overwhelms Sora's slow floaty air drift, reflects Magic, and kills Sora at 75% with Up-Smash!", keys: ["Punish Sora's slow floaty landings with Up-Air and Up-Smash", "Hold shield vs Sonic Blade and punish its huge endlag", "Use Shine to reflect Firaga/Blizzaga"], watchOut: "Don't chase Sora carelessly deep offstage—he recovers from anywhere." },
        { id: "wolf", score: 2, reason: "Wolf's speed, Blaster, Reflector, and early Back-Air KO power crush light, floaty Sora.", keys: ["Use Reflector against Magic spam", "Shield Sonic Blade and punish hard", "Kill light Sora early with Back-Air and Forward-Tilt"], watchOut: "Respect Sora's Counter—don't mash predictably." },
        { id: "pyra-mythra", score: 2, reason: "Mythra easily out-speeds Sora's floaty movement, and Pyra deletes ultra-light Sora at 65%!", keys: ["Pressure Sora's floaty landings with Mythra", "Hold shield vs Sonic Blade and punish", "Bring out Pyra at 65% for huge early KOs"], watchOut: "Watch your offstage recovery vs Sora's Thundaga/Nair." },
        { id: "diddy-kong", score: 1, reason: "Banana Peel trips Sora out of Sonic Blade/Magic, and Diddy out-speeds Sora completely.", keys: ["Use Banana to catch Sora's floaty landings", "Shield Sonic Blade and punish", "Avoid getting hit by Nair loops near ledge"], watchOut: "Be patient edgeguarding Sora—focus on ledge trapping instead." }
      ]
    }
  ];

  window.SSBU_DATA = {
    ARCHETYPES,
    COACH_GLOSSARY,
    STAGE_GUIDE,
    FIGHTERS
  };
})();
