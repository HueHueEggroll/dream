// ======================================================
// PROJECT: DREAM — PROTOTYPE
// ======================================================


// ======================================================
// GAME FLOW CONFIG
// ======================================================

const TIME_PERIODS = [
  "Daytime",
  "After School",
  "Evening"
];

const SCHOOL_SKIP_GRADE_PENALTY = 8;
const OVERNIGHT_FATIGUE_RECOVERY = 3;


// ======================================================
// RANK CONFIG
// ======================================================

const RANK_CONFIG = {
  skillTargetBase: 75,
  ratingPerSkill: 55,

  tiers: [
    { name: "Bronze", min: 0, max: 100 },
    { name: "Silver", min: 100, max: 200 },
    { name: "Gold", min: 200, max: 300 },
    { name: "Platinum", min: 300, max: 400 },
    { name: "Diamond", min: 400, max: 500 },
    { name: "Master", min: 500, max: 600 }
  ]
};


// ======================================================
// ACTIVITY CONFIG
// ======================================================

const ACTIVITY_CONFIG = {
  attendSchool: {
    name: "Attend School",
    description: "Maintain Grade / apply study prep",

    effects: {
      stress: 1
    },

    fatigue: 2,
    fatigueTiming: "after",
    special: "school"
  },

  practice: {
    name: "Practice",
    description: "Improve your ability",

    effects: {
      skill: 1,
      consistency: 0.4,
      stress: 1
    },

    fatigue: 4,
    fatigueTiming: "after"
  },

  ranked: {
    name: "Play Ranked",
    description: "Test your current ability",

    effects: {
      stress: 2
    },

    fatigue: 4,
    fatigueTiming: "before",
    special: "ranked"
  },

  study: {
    name: "Study",
    description: "Prepare for school",

    effects: {
      studyPrep: 6,
      stress: 2
    },

    fatigue: 3,
    fatigueTiming: "after"
  },

  socialize: {
    name: "Socialize",
    description: "Reduce Stress",

    effects: {
      stress: -6
    },

    fatigue: 1,
    fatigueTiming: "after"
  },

  rest: {
    name: "Rest",
    description: "Reduce Fatigue",

    effects: {
      stress: -1
    },

    directFatigue: -10
  }
};


// ======================================================
// RELIABILITY CONFIG
// ======================================================

const RELIABILITY_CONFIG = {
  fatiguePenaltyPerPoint: 0.025,
  stressPenaltyPerPoint: 0.015
};


// ======================================================
// STRESS COMBAT CONFIG
// ======================================================

const STRESS_COMBAT_CONFIG = {
  maxIncomingDamageMultiplier: 1.15
};


// ======================================================
// STAMINA CONFIG
// ======================================================

const STAMINA_CONFIG = {
  max: 100,

  baseRegenPerFrame: 0.6,
  regenDelayFrames: 30,

  fatigueCostIncreasePerPoint: 0.005,
  fatigueRegenLossPerPoint: 0.006,

  minimumRegenMultiplier: 0.4,

  attackCost: 12,
  dodgeCost: 20,
  parryCost: 18,

  guardHoldDrainPerFrame: 0.08
};


// ======================================================
// SHIELD DURABILITY CONFIG
// ======================================================

const SHIELD_CONFIG = {
  maxDurability: 100,

  durabilityDamageMultiplier: 1,

  regenPerFrame: 0.18,

  regenDelayFrames: 60,

  breakRegenDelayFrames: 120,

  breakRestartThreshold: 25,

  breakRecoveryPenalty: 6
};


// ======================================================
// DEATH ANIMATION CONFIG
// ======================================================

const DEATH_CONFIG = {
  duration: 48
};


// ======================================================
// DEFENSIVE FATIGUE CONFIG
// ======================================================

const DEFENSE_FATIGUE_CONFIG = [
  {
    maxFatigue: 10,
    startupPenalty: 0,
    recoveryPenalty: 0
  },

  {
    maxFatigue: 20,
    startupPenalty: 1,
    recoveryPenalty: 0
  },

  {
    maxFatigue: 30,
    startupPenalty: 2,
    recoveryPenalty: 1
  },

  {
    maxFatigue: 40,
    startupPenalty: 3,
    recoveryPenalty: 1
  },

  {
    maxFatigue: Infinity,
    startupPenalty: 4,
    recoveryPenalty: 2
  }
];


// ======================================================
// ATTACK CONFIG
// ======================================================

const ATTACK_CONFIG = {
  baseStartup: 3,
  baseActive: 4,
  baseRecovery: 5,

  hitRange: 58,
  hitArcDegrees: 120,

  swordLength: 40
};


// ======================================================
// GUARD CONFIG
// ======================================================

const GUARD_CONFIG = {
  baseStartup: 4,
  baseRecovery: 4,

  arcDegrees: 140,

  moveMultiplier: 0.5,
  damageMultiplier: 0.5,

  guardBreakLockoutFrames: 18
};


// ======================================================
// PARRY CONFIG
// ======================================================

const PARRY_CONFIG = {
  baselineSkill: 3,

  baseStartup: 4,
  baseActive: 6,
  baseRecovery: 6,

  minStartup: 2,
  minRecovery: 3
};


// ======================================================
// DODGE CONFIG
// ======================================================

const DODGE_CONFIG = {
  distance: 80,

  stages: [
    {
      maxFatigue: 20,
      startup: 1,
      active: 5,
      recovery: 4
    },

    {
      maxFatigue: 40,
      startup: 2,
      active: 4,
      recovery: 6
    },

    {
      maxFatigue: 60,
      startup: 3,
      active: 3,
      recovery: 8
    },

    {
      maxFatigue: 80,
      startup: 4,
      active: 2,
      recovery: 10
    },

    {
      maxFatigue: Infinity,
      startup: 5,
      active: 2,
      recovery: 12
    }
  ]
};


// ======================================================
// ENEMY CONFIG
// ======================================================

const ENEMY_CONFIG = {
  size: 70,
  maxHP: 350,

  attackDamage: 20,

  cooldownDuration: 90,
  staggerDuration: 60,

  melee: {
    telegraphDuration: 45,
    attackDuration: 12,
    length: 100,
    width: 55,

    shieldDamageMultiplier: 1,
    guardBreak: false
  },

  charge: {
    telegraphDuration: 60,
    speed: 22,

    minDistance: 80,
    maxDistance: 220,

    width: 60,

    shieldDamageMultiplier: 1,
    guardBreak: true,

    guardBreakLockoutFrames:
      GUARD_CONFIG.guardBreakLockoutFrames
  },

  projectile: {
    telegraphDuration: 50,

    speed: 7,
    size: 24,
    damage: 15,

    shieldDamageMultiplier: 1,
    guardBreak: false
  }
};


// ======================================================
// INPUT CONSTANTS
// ======================================================

const KEY_W = 87;
const KEY_A = 65;
const KEY_S = 83;
const KEY_D = 68;
const KEY_F = 70;
const KEY_SHIFT = 16;


// ======================================================
// GAME STATE
// ======================================================

let phase = "real";

let day = 1;

let timePeriodIndex = 0;

let actionHistory = [];

let dreamResult = "playing";

let pendingDreamResult = "";

let deathAnimationTimer = 0;


// ======================================================
// DEBUG / HELP STATE
// ======================================================

let showRealWorldDebug = false;

let activeDebugTab = 0;

let showDreamControls = false;


// ======================================================
// INPUT STATE
// ======================================================

let guardRequested = false;


// ======================================================
// EFFECT STATE
// ======================================================

let afterimages = [];

let damageNumbers = [];

let projectiles = [];


// ======================================================
// PLAYER STATE
// ======================================================

let player = {
  rankPoints: 80,
  grade: 80,

  stress: 10,
  fatigue: 0,

  studyPrep: 0,

  skill: 3,
  consistency: 3,

  lastRankedResult: "",

  hp: 100,
  maxHP: 100,

  stamina:
    STAMINA_CONFIG.max,

  maxStamina:
    STAMINA_CONFIG.max,

  staminaRegenDelay: 0,

  shieldDurability:
    SHIELD_CONFIG.maxDurability,

  maxShieldDurability:
    SHIELD_CONFIG.maxDurability,

  shieldRegenDelay: 0,

  shieldBroken: false,

  guardBreakLockoutTimer: 0,

  x: 200,
  y: 300,

  size: 30,
  speed: 3,

  facingX: 1,
  facingY: 0,

  recentHits: [],
  maxRecentHits: 10,

  attackState: "none",
  attackTimer: 0,
  attackHasHit: false,

  guardState: "none",
  guardTimer: 0,

  parryState: "none",
  parryTimer: 0,

  dodging: false,

  dodgeTimer: 0,

  dodgeX: 0,
  dodgeY: 0,

  invulnerable: false
};


// ======================================================
// ENEMY STATE
// ======================================================

let enemy = {
  x: 650,
  y: 300,

  size:
    ENEMY_CONFIG.size,

  hp:
    ENEMY_CONFIG.maxHP,

  maxHP:
    ENEMY_CONFIG.maxHP,

  state: "idle",

  attackType: "melee",
  nextAttack: "melee",

  attackTimer: 60,

  attackX: -1,
  attackY: 0,

  attackHasHit: false,

  chargeDistance: 0,
  chargeTravelled: 0
};


// ======================================================
// SETUP
// ======================================================

function setup() {
  let canvas =
    createCanvas(
      900,
      600
    );

  canvas.elt.oncontextmenu =
    function() {
      return false;
    };
}


// ======================================================
// MAIN LOOP
// ======================================================

function draw() {
  background(150);

  if (
    phase === "real"
  ) {
    drawRealWorld();
  }

  else if (
    phase === "dream"
  ) {
    drawDreamWorld();
  }
}


// ======================================================
// GAME FLOW HELPERS
// ======================================================

function getCurrentTimePeriod() {
  if (
    timePeriodIndex >=
    TIME_PERIODS.length
  ) {
    return "Night";
  }

  return TIME_PERIODS[
    timePeriodIndex
  ];
}


function getActivitiesRemaining() {
  return max(
    TIME_PERIODS.length -
    timePeriodIndex,

    0
  );
}


function isSchoolTime() {
  return (
    getCurrentTimePeriod() ===
    "Daytime"
  );
}


// ======================================================
// RANK SYSTEM
// ======================================================

function getRankTier() {
  for (
    let tier of
    RANK_CONFIG.tiers
  ) {
    if (
      player.rankPoints >=
      tier.min &&

      player.rankPoints <
      tier.max
    ) {
      return tier;
    }
  }

  return RANK_CONFIG.tiers[
    RANK_CONFIG.tiers.length - 1
  ];
}


function getRankLabel() {
  return getRankTier().name;
}


function getRankRange() {
  let tier =
    getRankTier();

  return {
    min: tier.min,
    max: tier.max
  };
}


function getSkillRatingTarget() {
  return (
    RANK_CONFIG.skillTargetBase +

    player.skill *
    RANK_CONFIG.ratingPerSkill
  );
}


// ======================================================
// CONDITION / RELIABILITY
// ======================================================

function getConditionLabel(
  value
) {
  if (
    value < 20
  ) {
    return "Low";
  }

  if (
    value < 40
  ) {
    return "Moderate";
  }

  if (
    value < 60
  ) {
    return "High";
  }

  if (
    value < 80
  ) {
    return "Severe";
  }

  return "Extreme";
}


function getCurrentReliability() {
  let fatiguePenalty =
    player.fatigue *
    RELIABILITY_CONFIG
      .fatiguePenaltyPerPoint;

  let stressPenalty =
    player.stress *
    RELIABILITY_CONFIG
      .stressPenaltyPerPoint;

  return constrain(
    player.consistency -
    fatiguePenalty -
    stressPenalty,

    0,
    10
  );
}


// ======================================================
// STRESS COMBAT SYSTEM
// ======================================================

function getIncomingDamageMultiplier() {
  return lerp(
    1,

    STRESS_COMBAT_CONFIG
      .maxIncomingDamageMultiplier,

    constrain(
      player.stress / 100,
      0,
      1
    )
  );
}


// ======================================================
// STAMINA SYSTEM
// ======================================================

function getStaminaUsageMultiplier() {
  return (
    1 +
    player.fatigue *
    STAMINA_CONFIG
      .fatigueCostIncreasePerPoint
  );
}


function getStaminaRegenMultiplier() {
  return max(
    STAMINA_CONFIG
      .minimumRegenMultiplier,

    1 -
    player.fatigue *
    STAMINA_CONFIG
      .fatigueRegenLossPerPoint
  );
}


function getStaminaCost(
  baseCost
) {
  return (
    baseCost *
    getStaminaUsageMultiplier()
  );
}


function spendStamina(
  baseCost
) {
  let cost =
    getStaminaCost(
      baseCost
    );


  if (
    player.stamina <
    cost
  ) {
    return false;
  }


  player.stamina -=
    cost;


  player.stamina =
    max(
      player.stamina,
      0
    );


  player.staminaRegenDelay =
    STAMINA_CONFIG
      .regenDelayFrames;


  return true;
}


function updateStamina() {
  if (
    player.staminaRegenDelay >
    0
  ) {
    player.staminaRegenDelay--;

    return;
  }


  if (
    player.guardState !==
    "none"
  ) {
    return;
  }


  if (
    player.stamina >=
    player.maxStamina
  ) {
    return;
  }


  player.stamina +=
    STAMINA_CONFIG
      .baseRegenPerFrame *
    getStaminaRegenMultiplier();


  player.stamina =
    min(
      player.stamina,
      player.maxStamina
    );
}


// ======================================================
// SHIELD DURABILITY SYSTEM
// ======================================================

function damageShield(
  incomingDamage,
  shieldDamageMultiplier = 1
) {
  let durabilityDamage =
    incomingDamage *

    SHIELD_CONFIG
      .durabilityDamageMultiplier *

    shieldDamageMultiplier;


  player.shieldDurability -=
    durabilityDamage;


  player.shieldDurability =
    max(
      player.shieldDurability,
      0
    );


  player.shieldRegenDelay =
    SHIELD_CONFIG
      .regenDelayFrames;


  if (
    player.shieldDurability <=
    0
  ) {
    breakShield();

    return true;
  }


  return false;
}


function breakShield() {
  if (
    player.shieldBroken
  ) {
    return;
  }


  player.shieldBroken =
    true;


  player.shieldDurability =
    0;


  player.shieldRegenDelay =
    max(
      player.shieldRegenDelay,

      SHIELD_CONFIG
        .breakRegenDelayFrames
    );


  player.guardBreakLockoutTimer =
    0;


  player.guardState =
    "recovery";


  player.guardTimer =
    getGuardStats().recovery +
    SHIELD_CONFIG
      .breakRecoveryPenalty;
}


function knockPlayerOutOfGuard(
  lockoutFrames =
    GUARD_CONFIG
      .guardBreakLockoutFrames
) {
  if (
    player.shieldBroken
  ) {
    return;
  }


  player.guardState =
    "none";


  player.guardTimer =
    0;


  player.guardBreakLockoutTimer =
    max(
      player.guardBreakLockoutTimer,
      lockoutFrames
    );
}


function updateShieldDurability() {
  if (
    player.guardState !==
    "none"
  ) {
    return;
  }


  if (
    player.shieldRegenDelay >
    0
  ) {
    player.shieldRegenDelay--;

    return;
  }


  if (
    player.shieldDurability <
    player.maxShieldDurability
  ) {
    player.shieldDurability +=
      SHIELD_CONFIG
        .regenPerFrame;


    player.shieldDurability =
      min(
        player.shieldDurability,
        player.maxShieldDurability
      );
  }


  if (
    player.shieldBroken &&

    player.shieldDurability >=
    SHIELD_CONFIG
      .breakRestartThreshold
  ) {
    player.shieldBroken =
      false;
  }
}


// ======================================================
// SHARED DEFENSIVE FATIGUE
// ======================================================

function getDefenseFatigueTimingPenalty() {
  for (
    let stage of
    DEFENSE_FATIGUE_CONFIG
  ) {
    if (
      player.fatigue <
      stage.maxFatigue
    ) {
      return {
        startup:
          stage.startupPenalty,

        recovery:
          stage.recoveryPenalty
      };
    }
  }

  return {
    startup: 0,
    recovery: 0
  };
}


// ======================================================
// FATIGUE HELPERS
// ======================================================

function getFatigueGain(
  baseAmount,
  stressValue = player.stress
) {
  return (
    baseAmount *
    (
      1 +
      stressValue / 100
    )
  );
}


function addFatigue(
  baseAmount
) {
  player.fatigue +=
    getFatigueGain(
      baseAmount
    );
}


function reduceFatigue(
  amount
) {
  player.fatigue -=
    amount;
}


// ======================================================
// ACTIVITY LOOKUP
// ======================================================

function getActivityConfigByName(
  name
) {
  for (
    let key in
    ACTIVITY_CONFIG
  ) {
    let config =
      ACTIVITY_CONFIG[key];


    if (
      config.name ===
      name
    ) {
      return {
        key: key,
        config: config
      };
    }
  }


  return null;
}


// ======================================================
// ACTIVITY AVAILABILITY
// ======================================================

function isActivityAvailable(
  activityName
) {
  if (
    activityName ===
    ACTIVITY_CONFIG
      .attendSchool
      .name
  ) {
    return isSchoolTime();
  }


  return true;
}


// ======================================================
// ACTIVITY LIST
// ======================================================

function getAvailableActivities() {
  return [
    ACTIVITY_CONFIG.attendSchool,
    ACTIVITY_CONFIG.practice,
    ACTIVITY_CONFIG.ranked,
    ACTIVITY_CONFIG.study,
    ACTIVITY_CONFIG.socialize,
    ACTIVITY_CONFIG.rest
  ];
}


// ======================================================
// ACTIVITY EFFECTS
// ======================================================

function applyBasicActivityEffects(
  config
) {
  if (
    config.fatigue !==
    undefined &&

    config.fatigueTiming ===
    "before"
  ) {
    addFatigue(
      config.fatigue
    );
  }


  if (
    config.effects
  ) {
    for (
      let stat in
      config.effects
    ) {
      player[stat] +=
        config.effects[stat];
    }
  }


  if (
    config.fatigue !==
    undefined &&

    config.fatigueTiming !==
    "before"
  ) {
    addFatigue(
      config.fatigue
    );
  }


  if (
    config.directFatigue !==
    undefined
  ) {
    player.fatigue +=
      config.directFatigue;
  }
}


// ======================================================
// SCHOOL SYSTEM
// ======================================================

function applySchoolAttendance() {
  let prepUsed =
    player.studyPrep;


  let gradeBefore =
    player.grade;


  player.grade +=
    prepUsed;


  player.studyPrep =
    0;


  let actualGradeGain =
    constrain(
      player.grade,
      0,
      100
    ) -
    gradeBefore;


  return {
    prepUsed:
      prepUsed,

    gradeGain:
      actualGradeGain
  };
}


// ======================================================
// RANKED SYSTEM
// ======================================================

function playRankedSession() {
  let skillTarget =
    getSkillRatingTarget();


  let fatiguePenalty =
    player.fatigue *
    1.1;


  let stressPenalty =
    player.stress *
    0.55;


  let performanceCenter =
    skillTarget -
    fatiguePenalty -
    stressPenalty;


  let currentReliability =
    getCurrentReliability();


  let performanceVariance =
    map(
      currentReliability,
      0,
      10,
      55,
      20
    );


  let sessionPerformance =
    randomGaussian(
      performanceCenter,
      performanceVariance
    );


  let difference =
    sessionPerformance -
    player.rankPoints;


  let won =
    difference >= 0;


  let magnitude =
    constrain(
      round(
        16 +
        abs(difference) *
        0.10
      ),

      16,
      30
    );


  let ratingChange =
    won
    ? magnitude
    : -magnitude;


  player.rankPoints +=
    ratingChange;


  player.rankPoints =
    max(
      player.rankPoints,
      0
    );


  player.lastRankedResult =
    (
      won
      ? "WIN"
      : "LOSS"
    ) +
    " (" +
    (
      ratingChange > 0
      ? "+"
      : ""
    ) +
    ratingChange +
    ")";


  return {
    won: won,

    ratingChange:
      ratingChange,

    sessionPerformance:
      sessionPerformance,

    performanceCenter:
      performanceCenter
  };
}


// ======================================================
// ACTIVITY CHOICE
// ======================================================

function chooseActivity(
  activityName
) {
  if (
    timePeriodIndex >=
    TIME_PERIODS.length
  ) {
    return;
  }


  if (
    !isActivityAvailable(
      activityName
    )
  ) {
    return;
  }


  let activityData =
    getActivityConfigByName(
      activityName
    );


  if (
    !activityData
  ) {
    return;
  }


  let config =
    activityData.config;


  let period =
    getCurrentTimePeriod();


  let skippedSchool =
    period === "Daytime" &&

    config.special !==
    "school";


  let historyText =
    period +
    " — " +
    config.name;


  if (
    config.special ===
    "school"
  ) {
    let schoolResult =
      applySchoolAttendance();


    applyBasicActivityEffects(
      config
    );


    if (
      schoolResult.prepUsed >
      0
    ) {
      historyText +=
        " — Study payoff +" +
        round(
          schoolResult.gradeGain
        ) +
        " Grade";
    }
  }


  else if (
    config.special ===
    "ranked"
  ) {
    let rankedResult =
      playRankedSession();


    applyBasicActivityEffects(
      config
    );


    historyText +=
      " — " +
      (
        rankedResult.won
        ? "Win "
        : "Loss "
      ) +
      (
        rankedResult.ratingChange >
        0
        ? "+"
        : ""
      ) +
      rankedResult.ratingChange;
  }


  else {
    applyBasicActivityEffects(
      config
    );
  }


  if (
    skippedSchool
  ) {
    player.grade -=
      SCHOOL_SKIP_GRADE_PENALTY;


    historyText +=
      " (skipped school)";
  }


  clampRealWorldStats();


  actionHistory.push(
    historyText
  );


  timePeriodIndex++;
}


// ======================================================
// REAL-WORLD STAT CLAMPING
// ======================================================

function clampRealWorldStats() {
  player.rankPoints =
    max(
      player.rankPoints,
      0
    );


  player.grade =
    constrain(
      player.grade,
      0,
      100
    );


  player.stress =
    constrain(
      player.stress,
      0,
      100
    );


  player.fatigue =
    constrain(
      player.fatigue,
      0,
      100
    );


  player.consistency =
    constrain(
      player.consistency,
      0,
      10
    );
}


// ======================================================
// ACTIVITY DEBUG HELPERS
// ======================================================

function signedValue(
  value,
  decimals = 1
) {
  let rounded =
    Number(
      value.toFixed(
        decimals
      )
    );


  if (
    abs(rounded) <
    0.0001
  ) {
    rounded = 0;
  }


  return (
    rounded > 0
    ? "+"
    : ""
  ) +
  rounded;
}


function getProjectedClampedDelta(
  currentValue,
  change,
  minimum,
  maximum
) {
  let projected =
    constrain(
      currentValue +
      change,

      minimum,
      maximum
    );


  return (
    projected -
    currentValue
  );
}


function getDebugStatLabel(
  stat
) {
  if (
    stat === "skill"
  ) {
    return "Skill";
  }


  if (
    stat ===
    "consistency"
  ) {
    return "Cons.";
  }


  if (
    stat === "stress"
  ) {
    return "Stress";
  }


  if (
    stat ===
    "studyPrep"
  ) {
    return "Prep";
  }


  return stat;
}


function getStatMinimum(
  stat
) {
  if (
    stat === "grade" ||

    stat === "stress" ||

    stat === "fatigue"
  ) {
    return 0;
  }


  if (
    stat ===
    "consistency"
  ) {
    return 0;
  }


  return null;
}


function getStatMaximum(
  stat
) {
  if (
    stat === "grade" ||

    stat === "stress" ||

    stat === "fatigue"
  ) {
    return 100;
  }


  if (
    stat ===
    "consistency"
  ) {
    return 10;
  }


  return null;
}


function getActivityDebugLines(
  activityName
) {
  let activityData =
    getActivityConfigByName(
      activityName
    );


  if (
    !activityData
  ) {
    return [];
  }


  let config =
    activityData.config;


  let lines = [];


  let sim = {
    grade:
      player.grade,

    stress:
      player.stress,

    fatigue:
      player.fatigue,

    skill:
      player.skill,

    consistency:
      player.consistency,

    studyPrep:
      player.studyPrep
  };


  if (
    config.special ===
    "school"
  ) {
    let gradeGain =
      getProjectedClampedDelta(
        sim.grade,
        sim.studyPrep,
        0,
        100
      );


    lines.push(
      "Grade " +
      signedValue(
        gradeGain
      ) +
      " | Prep -" +
      sim.studyPrep.toFixed(1)
    );


    sim.studyPrep = 0;
  }


  if (
    config.special ===
    "ranked"
  ) {
    lines.push(
      "Rating ±16–30"
    );
  }


  if (
    config.fatigue !==
    undefined &&

    config.fatigueTiming ===
    "before"
  ) {
    let fatigueGain =
      getFatigueGain(
        config.fatigue,
        sim.stress
      );


    let actualGain =
      getProjectedClampedDelta(
        sim.fatigue,
        fatigueGain,
        0,
        100
      );


    sim.fatigue +=
      fatigueGain;


    lines.push(
      "Fatigue " +
      signedValue(
        actualGain
      )
    );
  }


  let effectText = [];


  if (
    config.effects
  ) {
    for (
      let stat in
      config.effects
    ) {
      let amount =
        config.effects[stat];


      let label =
        getDebugStatLabel(
          stat
        );


      let minimum =
        getStatMinimum(
          stat
        );


      let maximum =
        getStatMaximum(
          stat
        );


      let actualChange =
        amount;


      if (
        minimum !== null &&

        maximum !== null
      ) {
        actualChange =
          getProjectedClampedDelta(
            sim[stat],
            amount,
            minimum,
            maximum
          );
      }


      sim[stat] +=
        amount;


      effectText.push(
        label +
        " " +
        signedValue(
          actualChange
        )
      );
    }
  }


  if (
    effectText.length >
    0
  ) {
    lines.push(
      effectText.join(
        " | "
      )
    );
  }


  if (
    config.fatigue !==
    undefined &&

    config.fatigueTiming !==
    "before"
  ) {
    let fatigueGain =
      getFatigueGain(
        config.fatigue,
        sim.stress
      );


    let actualGain =
      getProjectedClampedDelta(
        sim.fatigue,
        fatigueGain,
        0,
        100
      );


    sim.fatigue +=
      fatigueGain;


    lines.push(
      "Fatigue " +
      signedValue(
        actualGain
      )
    );
  }


  if (
    config.directFatigue !==
    undefined
  ) {
    let actualChange =
      getProjectedClampedDelta(
        sim.fatigue,
        config.directFatigue,
        0,
        100
      );


    lines.push(
      "Fatigue " +
      signedValue(
        actualChange
      )
    );
  }


  let skippedSchool =
    isSchoolTime() &&

    config.special !==
    "school";


  if (
    skippedSchool
  ) {
    let gradeChange =
      getProjectedClampedDelta(
        player.grade,
        -SCHOOL_SKIP_GRADE_PENALTY,
        0,
        100
      );


    lines.push(
      "Skip: Grade " +
      signedValue(
        gradeChange
      )
    );
  }


  return lines;
}


// ======================================================
// REAL WORLD
// ======================================================

function drawRealWorld() {
  background(210);


  drawRealWorldHeader();

  drawActionHistory();

  drawRealWorldStats();

  drawActivityChoices();

  drawRealWorldScene();


  if (
    showRealWorldDebug
  ) {
    drawRealWorldDebug();
  }


  drawRealWorldDebugHint();
}


// ======================================================
// REAL WORLD HEADER
// ======================================================

function drawRealWorldHeader() {
  push();


  fill(0);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(30);


  text(
    "DAY " + day,
    25,
    18
  );


  textSize(20);


  text(
    getCurrentTimePeriod(),
    25,
    58
  );


  textSize(15);


  text(
    "Activities remaining: " +
    getActivitiesRemaining(),

    25,
    88
  );


  pop();
}


// ======================================================
// REAL WORLD SCHEDULE
// ======================================================

function drawActionHistory() {
  let x = 25;
  let y = 122;


  push();


  fill(0);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(15);


  text(
    "Today's schedule",
    x,
    y
  );


  textSize(12);


  if (
    actionHistory.length ===
    0
  ) {
    fill(80);


    text(
      "Nothing yet.",
      x,
      y + 24
    );
  }


  else {
    for (
      let i = 0;
      i < actionHistory.length;
      i++
    ) {
      fill(0);


      text(
        actionHistory[i],

        x,
        y +
        24 +
        i * 20
      );
    }
  }


  pop();
}


// ======================================================
// STATUS BARS
// ======================================================

function drawStatusBar(
  x,
  y,
  w,
  h,
  value,
  label,
  r,
  g,
  b
) {
  let progress =
    constrain(
      value / 100,
      0,
      1
    );


  push();


  fill(0);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(14);


  text(
    label,
    x,
    y
  );


  textAlign(
    RIGHT,
    TOP
  );


  text(
    getConditionLabel(value),

    x + w,
    y
  );


  fill(175);

  stroke(80);


  rect(
    x,
    y + 21,
    w,
    h,
    3
  );


  fill(
    r,
    g,
    b
  );


  noStroke();


  rect(
    x,
    y + 21,
    w * progress,
    h,
    3
  );


  pop();
}


function drawRankProgressBar(
  x,
  y,
  w,
  h
) {
  let range =
    getRankRange();


  let progress =
    (
      player.rankPoints -
      range.min
    ) /
    (
      range.max -
      range.min
    );


  progress =
    constrain(
      progress,
      0,
      1
    );


  push();


  fill(170);

  stroke(0);


  rect(
    x,
    y,
    w,
    h
  );


  fill(
    80,
    150,
    230
  );


  noStroke();


  rect(
    x,
    y,
    w * progress,
    h
  );


  pop();
}


// ======================================================
// REAL WORLD STATUS PANEL
// ======================================================

function drawRealWorldStats() {
  let x = 615;
  let y = 18;

  let w = 260;
  let h = 255;


  push();


  fill(
    255,
    255,
    255,
    225
  );


  stroke(0);


  rect(
    x,
    y,
    w,
    h,
    6
  );


  fill(0);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(17);


  text(
    "STATUS",
    x + 14,
    y + 11
  );


  textSize(16);


  text(
    "Rank: " +
    getRankLabel(),

    x + 14,
    y + 42
  );


  drawRankProgressBar(
    x + 14,
    y + 68,

    w - 28,
    15
  );


  textSize(12);

  fill(80);


  text(
    "Rating: " +
    round(
      player.rankPoints
    ),

    x + 14,
    y + 89
  );


  fill(0);

  textSize(15);


  text(
    "Grade: " +
    round(
      player.grade
    ),

    x + 14,
    y + 116
  );


  pop();


  drawStatusBar(
    x + 14,
    y + 145,

    w - 28,
    12,

    player.stress,

    "Stress",

    220,
    125,
    70
  );


  drawStatusBar(
    x + 14,
    y + 190,

    w - 28,
    12,

    player.fatigue,

    "Fatigue",

    80,
    145,
    210
  );


  if (
    player.lastRankedResult !==
    ""
  ) {
    push();


    fill(0);

    noStroke();


    textAlign(
      LEFT,
      TOP
    );


    textSize(11);


    text(
      "Last Ranked: " +
      player.lastRankedResult,

      x + 14,
      y + 235
    );


    pop();
  }
}


// ======================================================
// VISUAL-NOVEL DIALOGUE BOX
// ======================================================

function drawRealWorldScene() {
  let x = 2;
  let y = 500;

  let w = width - 4;
  let h = 98;


  push();


  fill(
    20,
    20,
    25,
    235
  );


  stroke(255);

  strokeWeight(2);


  rect(
    x,
    y,
    w,
    h
  );


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(16);


  text(
    "YOU",
    20,
    y + 10
  );


  textSize(17);


  let period =
    getCurrentTimePeriod();


  if (
    period ===
    "Daytime"
  ) {
    text(
      "It's a school day. What should I do?",
      20,
      y + 38
    );
  }


  else if (
    period ===
    "After School"
  ) {
    text(
      "School's over for the day. How should I spend the afternoon?",
      20,
      y + 38
    );
  }


  else if (
    period ===
    "Evening"
  ) {
    text(
      "I've got some time left this evening.",
      20,
      y + 38
    );
  }


  else {
    text(
      "That's enough for today. Time to go to sleep.",
      20,
      y + 30
    );


    textSize(13);


    text(
      "Press ENTER to enter the Dream World.",
      20,
      y + 58
    );
  }


  pop();
}


// ======================================================
// ACTIVITY BUTTON LAYOUT
// ======================================================

function getActivityButtons() {
  let activities =
    getAvailableActivities();


  let columns = 3;

  let buttonWidth = 245;

  let buttonHeight =
    showRealWorldDebug
    ? 100
    : 76;


  let gapX = 16;

  let gapY = 10;


  let startY =
    showRealWorldDebug
    ? 280
    : 312;


  let buttons = [];


  let totalRows =
    ceil(
      activities.length /
      columns
    );


  for (
    let row = 0;
    row < totalRows;
    row++
  ) {
    let rowStartIndex =
      row * columns;


    let rowItemCount =
      min(
        columns,

        activities.length -
        rowStartIndex
      );


    let rowWidth =
      rowItemCount *
      buttonWidth +

      (
        rowItemCount - 1
      ) *
      gapX;


    let rowStartX =
      width / 2 -
      rowWidth / 2;


    for (
      let column = 0;
      column < rowItemCount;
      column++
    ) {
      let index =
        rowStartIndex +
        column;


      let activity =
        activities[index];


      buttons.push({
        name:
          activity.name,

        description:
          activity.description,

        key:
          String(index + 1),

        disabled:
          !isActivityAvailable(
            activity.name
          ),

        x:
          rowStartX +
          column *
          (
            buttonWidth +
            gapX
          ),

        y:
          startY +
          row *
          (
            buttonHeight +
            gapY
          ),

        w:
          buttonWidth,

        h:
          buttonHeight
      });
    }
  }


  return buttons;
}


// ======================================================
// ACTIVITY CHOICES
// ======================================================

function drawActivityChoices() {
  let buttons =
    getActivityButtons();


  let finished =
    timePeriodIndex >=
    TIME_PERIODS.length;


  push();


  fill(0);

  noStroke();


  textAlign(
    CENTER,
    TOP
  );


  textSize(17);


  if (
    !finished
  ) {
    text(
      getCurrentTimePeriod() +
      " activity",

      width / 2,

      showRealWorldDebug
      ? 254
      : 284
    );
  }


  else {
    text(
      "Today's activities are complete.",

      width / 2,
      405
    );
  }


  pop();


  if (
    finished
  ) {
    return;
  }


  for (
    let button of
    buttons
  ) {
    drawActivityButton(
      button
    );
  }
}


// ======================================================
// ACTIVITY BUTTON DRAWING
// ======================================================

function drawActivityButton(
  button
) {
  let finished =
    timePeriodIndex >=
    TIME_PERIODS.length;


  let disabled =
    finished ||
    button.disabled;


  let hovering =
    !disabled &&

    mouseX >= button.x &&

    mouseX <=
    button.x +
    button.w &&

    mouseY >= button.y &&

    mouseY <=
    button.y +
    button.h;


  push();


  if (
    disabled
  ) {
    fill(165);
  }


  else if (
    hovering
  ) {
    fill(248);
  }


  else {
    fill(228);
  }


  stroke(
    disabled
    ? 105
    : 0
  );

  strokeWeight(2);


  rect(
    button.x,
    button.y,
    button.w,
    button.h,
    7
  );


  fill(
    disabled
    ? 105
    : 0
  );


  noStroke();


  textAlign(
    CENTER,
    TOP
  );


  textSize(16);


  text(
    "[" +
    button.key +
    "] " +
    button.name,

    button.x +
    button.w / 2,

    button.y + 7
  );


  textSize(12);


  text(
    button.description,

    button.x + 12,

    button.y + 29,

    button.w - 24,

    25
  );


  if (
    showRealWorldDebug &&

    !finished
  ) {
    if (
      button.disabled
    ) {
      textSize(11);


      fill(105);


      text(
        "Unavailable at this time",

        button.x +
        button.w / 2,

        button.y + 50
      );
    }


    else {
      let debugLines =
        getActivityDebugLines(
          button.name
        );


      textSize(11);


      fill(
        90,
        20,
        20
      );


      for (
        let i = 0;
        i < debugLines.length;
        i++
      ) {
        text(
          debugLines[i],

          button.x +
          button.w / 2,

          button.y +
          48 +
          i * 13
        );
      }
    }
  }


  pop();
}


// ======================================================
// REAL WORLD DEBUG
// ======================================================

function drawRealWorldDebug() {
  let x = 290;
  let y = 18;

  let w = 305;
  let h = 212;


  let defensePenalty =
    getDefenseFatigueTimingPenalty();


  push();


  fill(
    0,
    0,
    0,
    210
  );


  stroke(
    255,
    255,
    255,
    115
  );


  rect(
    x,
    y,
    w,
    h,
    6
  );


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(17);


  text(
    "REAL-WORLD DEBUG",
    x + 14,
    y + 11
  );


  textSize(12);


  let textX =
    x + 14;


  let lineY =
    y + 40;


  let lineGap =
    15;


  text(
    "Stress: " +
    nf(
      player.stress,
      1,
      1
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Incoming damage: ×" +
    nf(
      getIncomingDamageMultiplier(),
      1,
      3
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Fatigue: " +
    nf(
      player.fatigue,
      1,
      1
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Study Prep: " +
    nf(
      player.studyPrep,
      1,
      1
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Skill: " +
    nf(
      player.skill,
      1,
      2
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Consistency: " +
    nf(
      player.consistency,
      1,
      2
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Reliability: " +
    nf(
      getCurrentReliability(),
      1,
      2
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Defense Fatigue: +" +
    defensePenalty.startup +
    " startup / +" +
    defensePenalty.recovery +
    " recovery",

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Stamina cost: ×" +
    nf(
      getStaminaUsageMultiplier(),
      1,
      2
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Stamina regen: ×" +
    nf(
      getStaminaRegenMultiplier(),
      1,
      2
    ),

    textX,
    lineY
  );


  lineY += lineGap;


  text(
    "Skill-supported rating: ~" +
    round(
      getSkillRatingTarget()
    ),

    textX,
    lineY
  );


  pop();
}


// ======================================================
// REAL WORLD DEBUG HINT
// ======================================================

function drawRealWorldDebugHint() {
  let w = 170;
  let h = 28;

  let x =
    width - w - 10;

  let y =
    height - h - 8;


  push();


  fill(
    0,
    0,
    0,
    190
  );


  stroke(
    255,
    255,
    255,
    80
  );


  rect(
    x,
    y,
    w,
    h,
    4
  );


  fill(255);

  noStroke();


  textAlign(
    CENTER,
    CENTER
  );


  textSize(12);


  text(
    "[D] Debug Stats",

    x + w / 2,
    y + h / 2
  );


  pop();
}


// ======================================================
// DAMAGE DISTRIBUTION
// ======================================================

function getDamageDistributionForConsistency(
  consistency
) {
  consistency =
    constrain(
      consistency,
      0,
      10
    );


  let lowWeights = [
    0.20,
    0.35,
    0.35,
    0.10
  ];


  let mediumWeights = [
    0.00,
    0.30,
    0.50,
    0.20
  ];


  let highWeights = [
    0.00,
    0.00,
    0.70,
    0.30
  ];


  let weights = [];


  if (
    consistency <= 5
  ) {
    let amount =
      consistency / 5;


    for (
      let i = 0;
      i < 4;
      i++
    ) {
      weights[i] =
        lerp(
          lowWeights[i],
          mediumWeights[i],
          amount
        );
    }
  }


  else {
    let amount =
      (
        consistency - 5
      ) / 5;


    for (
      let i = 0;
      i < 4;
      i++
    ) {
      weights[i] =
        lerp(
          mediumWeights[i],
          highWeights[i],
          amount
        );
    }
  }


  return [
    {
      damage: 8,
      weight: weights[0]
    },

    {
      damage: 9,
      weight: weights[1]
    },

    {
      damage: 10,
      weight: weights[2]
    },

    {
      damage: 11,
      weight: weights[3]
    }
  ];
}


function getPlayerDamageDistribution() {
  return getDamageDistributionForConsistency(
    getCurrentReliability()
  );
}


function rollPlayerDamage() {
  let distribution =
    getPlayerDamageDistribution();


  let roll =
    random();


  let cumulative = 0;


  let damage = 11;


  for (
    let outcome of
    distribution
  ) {
    cumulative +=
      outcome.weight;


    if (
      roll <=
      cumulative
    ) {
      damage =
        outcome.damage;


      break;
    }
  }


  addRecentHit(
    damage
  );


  return damage;
}


function addRecentHit(
  damage
) {
  player.recentHits.push(
    damage
  );


  if (
    player.recentHits.length >
    player.maxRecentHits
  ) {
    player.recentHits.shift();
  }
}


// ======================================================
// PARRY SKILL SYSTEM
// ======================================================

function getParrySkillStage() {
  return max(
    0,

    floor(
      player.skill -
      PARRY_CONFIG.baselineSkill
    )
  );
}


function getParrySkillStatsForStage(
  stage
) {
  let startup =
    PARRY_CONFIG.baseStartup;


  let active =
    PARRY_CONFIG.baseActive;


  let recovery =
    PARRY_CONFIG.baseRecovery;


  let stagePoints =
    stage;


  let useStartupNext =
    true;


  while (
    stagePoints > 0 &&

    (
      startup >
      PARRY_CONFIG.minStartup ||

      recovery >
      PARRY_CONFIG.minRecovery
    )
  ) {
    if (
      useStartupNext &&

      startup >
      PARRY_CONFIG.minStartup
    ) {
      startup--;

      active++;

      stagePoints--;
    }


    else if (
      !useStartupNext &&

      recovery >
      PARRY_CONFIG.minRecovery
    ) {
      recovery--;

      active++;

      stagePoints--;
    }


    else if (
      startup >
      PARRY_CONFIG.minStartup
    ) {
      startup--;

      active++;

      stagePoints--;
    }


    else if (
      recovery >
      PARRY_CONFIG.minRecovery
    ) {
      recovery--;

      active++;

      stagePoints--;
    }


    useStartupNext =
      !useStartupNext;
  }


  active +=
    stagePoints;


  return {
    startup: startup,
    active: active,
    recovery: recovery,

    total:
      startup +
      active +
      recovery
  };
}


function getSkillAdjustedParryStats() {
  return getParrySkillStatsForStage(
    getParrySkillStage()
  );
}


function getParryStats() {
  let skillStats =
    getSkillAdjustedParryStats();


  let fatiguePenalty =
    getDefenseFatigueTimingPenalty();


  let startup =
    skillStats.startup +
    fatiguePenalty.startup;


  let active =
    skillStats.active;


  let recovery =
    skillStats.recovery +
    fatiguePenalty.recovery;


  return {
    startup: startup,
    active: active,
    recovery: recovery,

    total:
      startup +
      active +
      recovery
  };
}


// ======================================================
// DODGE FRAME SYSTEM
// ======================================================

function getDodgeStats() {
  for (
    let stage of
    DODGE_CONFIG.stages
  ) {
    if (
      player.fatigue <
      stage.maxFatigue
    ) {
      return {
        startup:
          stage.startup,

        active:
          stage.active,

        recovery:
          stage.recovery,

        total:
          stage.startup +
          stage.active +
          stage.recovery
      };
    }
  }
}


function getDodgePhase() {
  if (
    !player.dodging
  ) {
    return "none";
  }


  let stats =
    getDodgeStats();


  let elapsed =
    stats.total -
    player.dodgeTimer;


  if (
    elapsed <
    stats.startup
  ) {
    return "startup";
  }


  if (
    elapsed <
    stats.startup +
    stats.active
  ) {
    return "active";
  }


  return "recovery";
}


// ======================================================
// ATTACK FRAME SYSTEM
// ======================================================

function getAttackStats() {
  let fatigueStage =
    floor(
      player.fatigue /
      20
    );


  fatigueStage =
    constrain(
      fatigueStage,
      0,
      5
    );


  let startup =
    ATTACK_CONFIG.baseStartup +
    fatigueStage;


  let active =
    ATTACK_CONFIG.baseActive;


  let recovery =
    ATTACK_CONFIG.baseRecovery +
    floor(
      fatigueStage / 2
    );


  return {
    startup: startup,
    active: active,
    recovery: recovery,

    total:
      startup +
      active +
      recovery
  };
}


// ======================================================
// GUARD FRAME SYSTEM
// ======================================================

function getGuardStats() {
  let fatiguePenalty =
    getDefenseFatigueTimingPenalty();


  return {
    startup:
      GUARD_CONFIG.baseStartup +
      fatiguePenalty.startup,

    recovery:
      GUARD_CONFIG.baseRecovery +
      fatiguePenalty.recovery
  };
}


// ======================================================
// DREAM WORLD MAIN LOOP
// ======================================================

function drawDreamWorld() {
  if (
    dreamResult ===
    "playing"
  ) {
    updatePlayer();

    updateEnemy();

    updateProjectiles();

    updateStamina();

    updateShieldDurability();
  }


  else if (
    dreamResult ===
    "deathAnimation"
  ) {
    updateDeathAnimation();
  }


  drawArena();

  drawAfterimages();


  if (
    dreamResult ===
    "playing"
  ) {
    if (
      enemy.attackType ===
      "charge" &&

      enemy.state ===
      "telegraph"
    ) {
      drawChargeTelegraph();
    }


    if (
      enemy.attackType ===
      "projectile" &&

      enemy.state ===
      "telegraph"
    ) {
      drawProjectileTelegraph();
    }
  }


  drawProjectiles();

  drawPlayer();

  drawEnemy();


  if (
    dreamResult ===
    "playing" &&

    enemy.attackType ===
    "melee" &&

    (
      enemy.state ===
      "telegraph" ||

      enemy.state ===
      "attack"
    )
  ) {
    drawEnemyMeleeAttack();
  }


  if (
    dreamResult ===
    "playing" &&

    enemy.attackType ===
    "projectile" &&

    enemy.state ===
    "telegraph"
  ) {
    drawEnemyProjectileTimingIndicator();
  }


  if (
    player.attackState !==
    "none"
  ) {
    drawAttack();


    if (
      dreamResult ===
      "playing" &&

      player.attackState ===
      "active"
    ) {
      checkAttackHit();
    }
  }


  drawDamageNumbers();

  drawCombatHUD();

  drawDebugDrawer();

  drawDebugTabLegend();


  if (
    showDreamControls
  ) {
    drawDreamControls();
  }


  drawDreamControlsHint();


  if (
    dreamResult ===
    "victory" ||

    dreamResult ===
    "defeat"
  ) {
    drawDreamResultScreen();
  }
}


// ======================================================
// PLAYER UPDATE
// ======================================================

function updatePlayer() {
  updateFacing();

  updateGuard();


  if (
    player.parryState !==
    "none"
  ) {
    updateParry();
  }


  else if (
    player.dodging
  ) {
    updateDodge();
  }


  else {
    updateAttack();


    if (
      player.attackState ===
      "none"
    ) {
      updatePlayerMovement();
    }
  }


  player.x =
    constrain(
      player.x,
      20,
      width - 20
    );


  player.y =
    constrain(
      player.y,
      20,
      height - 20
    );
}


function updatePlayerMovement() {
  let moveX =
    Number(
      keyIsDown(KEY_D)
    ) -
    Number(
      keyIsDown(KEY_A)
    );


  let moveY =
    Number(
      keyIsDown(KEY_S)
    ) -
    Number(
      keyIsDown(KEY_W)
    );


  if (
    moveX === 0 &&

    moveY === 0
  ) {
    return;
  }


  let magnitude =
    sqrt(
      moveX * moveX +
      moveY * moveY
    );


  moveX /= magnitude;

  moveY /= magnitude;


  let currentSpeed =
    player.speed;


  if (
    player.guardState !==
    "none"
  ) {
    currentSpeed *=
      GUARD_CONFIG
        .moveMultiplier;
  }


  player.x +=
    moveX *
    currentSpeed;


  player.y +=
    moveY *
    currentSpeed;
}


// ======================================================
// FACING
// ======================================================

function updateFacing() {
  let dx =
    mouseX -
    player.x;


  let dy =
    mouseY -
    player.y;


  let magnitude =
    sqrt(
      dx * dx +
      dy * dy
    );


  if (
    magnitude > 0
  ) {
    player.facingX =
      dx / magnitude;


    player.facingY =
      dy / magnitude;
  }
}


// ======================================================
// ATTACK
// ======================================================

function startAttack() {
  if (
    dreamResult !==
    "playing" ||

    player.attackState !==
    "none" ||

    player.dodging ||

    player.parryState !==
    "none" ||

    player.guardState !==
    "none"
  ) {
    return;
  }


  if (
    !spendStamina(
      STAMINA_CONFIG
        .attackCost
    )
  ) {
    return;
  }


  let stats =
    getAttackStats();


  player.attackState =
    "startup";


  player.attackTimer =
    stats.startup;


  player.attackHasHit =
    false;
}


function updateAttack() {
  if (
    player.attackState ===
    "none"
  ) {
    return;
  }


  player.attackTimer--;


  if (
    player.attackTimer >
    0
  ) {
    return;
  }


  let stats =
    getAttackStats();


  if (
    player.attackState ===
    "startup"
  ) {
    player.attackState =
      "active";


    player.attackTimer =
      stats.active;
  }


  else if (
    player.attackState ===
    "active"
  ) {
    player.attackState =
      "recovery";


    player.attackTimer =
      stats.recovery;
  }


  else {
    player.attackState =
      "none";


    player.attackTimer =
      0;


    if (
      guardRequested
    ) {
      startGuard();
    }
  }
}


function getAttackPhaseProgress() {
  let stats =
    getAttackStats();


  if (
    player.attackState ===
    "startup"
  ) {
    return constrain(
      1 -
      player.attackTimer /
      stats.startup,

      0,
      1
    );
  }


  if (
    player.attackState ===
    "active"
  ) {
    return constrain(
      1 -
      player.attackTimer /
      stats.active,

      0,
      1
    );
  }


  if (
    player.attackState ===
    "recovery"
  ) {
    return constrain(
      1 -
      player.attackTimer /
      stats.recovery,

      0,
      1
    );
  }


  return 0;
}


function getAttackData() {
  let aimAngle =
    atan2(
      player.facingY,
      player.facingX
    );


  let progress =
    getAttackPhaseProgress();


  let angle =
    aimAngle;


  let swordLength =
    ATTACK_CONFIG
      .swordLength;


  if (
    player.attackState ===
    "startup"
  ) {
    angle =
      aimAngle -
      HALF_PI;


    swordLength =
      lerp(
        12,

        ATTACK_CONFIG
          .swordLength,

        progress
      );
  }


  else if (
    player.attackState ===
    "active"
  ) {
    angle =
      aimAngle +
      lerp(
        -HALF_PI,
        HALF_PI,
        progress
      );
  }


  else if (
    player.attackState ===
    "recovery"
  ) {
    angle =
      aimAngle +
      lerp(
        HALF_PI,

        HALF_PI +
        PI / 5,

        progress
      );


    swordLength =
      lerp(
        ATTACK_CONFIG
          .swordLength,

        22,

        progress
      );
  }


  return {
    aimAngle:
      aimAngle,

    angle:
      angle,

    swordLength:
      swordLength,

    swordX:
      player.x +
      cos(angle) *
      swordLength,

    swordY:
      player.y +
      sin(angle) *
      swordLength
  };
}


function drawAttack() {
  if (
    player.attackState ===
    "active"
  ) {
    drawAttackHitbox();
  }


  drawSwordTrail();


  let attack =
    getAttackData();


  push();


  stroke(215);

  strokeWeight(6);


  line(
    player.x,
    player.y,

    attack.swordX,
    attack.swordY
  );


  pop();
}


// ======================================================
// SWORD TRAIL
// ======================================================

function drawSwordTrail() {
  let stats =
    getAttackStats();


  let aimAngle =
    atan2(
      player.facingY,
      player.facingX
    );


  let swingStart =
    aimAngle -
    HALF_PI;


  let swingEnd =
    aimAngle +
    HALF_PI;


  let trailStart;

  let trailEnd;

  let alpha = 185;


  if (
    player.attackState ===
    "active"
  ) {
    let progress =
      constrain(
        1 -
        player.attackTimer /
        stats.active,

        0,
        1
      );


    let trailLag =
      0.35;


    let tailProgress =
      max(
        0,
        progress -
        trailLag
      );


    trailStart =
      lerp(
        swingStart,
        swingEnd,
        tailProgress
      );


    trailEnd =
      lerp(
        swingStart,
        swingEnd,
        progress
      );
  }


  else if (
    player.attackState ===
    "recovery"
  ) {
    let recoveryProgress =
      constrain(
        1 -
        player.attackTimer /
        stats.recovery,

        0,
        1
      );


    let collapseDuration =
      0.45;


    if (
      recoveryProgress >=
      collapseDuration
    ) {
      return;
    }


    let collapseProgress =
      recoveryProgress /
      collapseDuration;


    let trailWidth =
      PI * 0.35;


    trailStart =
      lerp(
        swingEnd -
        trailWidth,

        swingEnd,

        collapseProgress
      );


    trailEnd =
      swingEnd;


    alpha =
      lerp(
        185,
        0,
        collapseProgress
      );
  }


  else {
    return;
  }


  let trailRadius =
    ATTACK_CONFIG
      .swordLength +
    5;


  push();


  fill(
    255,
    255,
    255,
    alpha
  );


  noStroke();


  arc(
    player.x,
    player.y,

    trailRadius * 2,
    trailRadius * 2,

    trailStart,
    trailEnd,

    PIE
  );


  pop();
}


// ======================================================
// ATTACK HITBOX
// ======================================================

function drawAttackHitbox() {
  let facingAngle =
    atan2(
      player.facingY,
      player.facingX
    );


  let halfArc =
    radians(
      ATTACK_CONFIG
        .hitArcDegrees /
      2
    );


  push();


  fill(
    255,
    220,
    0,
    50
  );


  stroke(
    255,
    220,
    0,
    150
  );


  strokeWeight(2);


  arc(
    player.x,
    player.y,

    ATTACK_CONFIG
      .hitRange *
    2,

    ATTACK_CONFIG
      .hitRange *
    2,

    facingAngle -
    halfArc,

    facingAngle +
    halfArc,

    PIE
  );


  pop();
}


function isEnemyInsideAttackHitbox() {
  let dx =
    enemy.x -
    player.x;


  let dy =
    enemy.y -
    player.y;


  let distance =
    sqrt(
      dx * dx +
      dy * dy
    );


  let maxDistance =
    ATTACK_CONFIG
      .hitRange +
    enemy.size / 2;


  if (
    distance >
    maxDistance
  ) {
    return false;
  }


  if (
    distance <= 0
  ) {
    return true;
  }


  dx /= distance;

  dy /= distance;


  let dot =
    player.facingX *
    dx +

    player.facingY *
    dy;


  dot =
    constrain(
      dot,
      -1,
      1
    );


  let angle =
    degrees(
      acos(dot)
    );


  return (
    angle <=
    ATTACK_CONFIG
      .hitArcDegrees /
    2
  );
}


function checkAttackHit() {
  if (
    player.attackHasHit ||

    player.attackState !==
    "active"
  ) {
    return;
  }


  if (
    isEnemyInsideAttackHitbox()
  ) {
    damageEnemy(
      rollPlayerDamage()
    );


    player.attackHasHit =
      true;
  }
}


// ======================================================
// GUARD
// ======================================================

function startGuard() {
  if (
    dreamResult !==
    "playing" ||

    player.guardState !==
    "none" ||

    player.attackState !==
    "none" ||

    player.dodging ||

    player.parryState !==
    "none" ||

    player.shieldBroken ||

    player.guardBreakLockoutTimer >
    0
  ) {
    return;
  }


  if (
    player.shieldDurability <=
    0
  ) {
    return;
  }


  let stats =
    getGuardStats();


  player.guardState =
    "startup";


  player.guardTimer =
    stats.startup;
}


function beginGuardRecovery() {
  if (
    player.guardState ===
    "none" ||

    player.guardState ===
    "recovery"
  ) {
    return;
  }


  let stats =
    getGuardStats();


  player.guardState =
    "recovery";


  player.guardTimer =
    stats.recovery;
}


function updateGuard() {
  if (
    player.guardBreakLockoutTimer >
    0
  ) {
    player.guardBreakLockoutTimer--;


    player.guardState =
      "none";


    player.guardTimer =
      0;


    return;
  }


  if (
    player.guardState ===
    "none"
  ) {
    if (
      guardRequested
    ) {
      startGuard();
    }


    return;
  }


  if (
    player.guardState ===
    "active"
  ) {
    if (
      !guardRequested
    ) {
      beginGuardRecovery();

      return;
    }


    let hasStamina =
      spendStamina(
        STAMINA_CONFIG
          .guardHoldDrainPerFrame
      );


    if (
      !hasStamina
    ) {
      beginGuardRecovery();

      return;
    }


    return;
  }


  player.guardTimer--;


  if (
    player.guardTimer >
    0
  ) {
    return;
  }


  if (
    player.guardState ===
    "startup"
  ) {
    if (
      guardRequested
    ) {
      player.guardState =
        "active";


      player.guardTimer =
        0;
    }


    else {
      beginGuardRecovery();
    }


    return;
  }


  if (
    player.guardState ===
    "recovery"
  ) {
    player.guardState =
      "none";


    player.guardTimer =
      0;


    return;
  }
}


function isGuardActive() {
  return (
    player.guardState ===
    "active" &&

    player.guardBreakLockoutTimer <=
    0
  );
}


function isSourceInsideGuardCone(
  sourceX,
  sourceY
) {
  if (
    !isGuardActive()
  ) {
    return false;
  }


  let dx =
    sourceX -
    player.x;


  let dy =
    sourceY -
    player.y;


  let magnitude =
    sqrt(
      dx * dx +
      dy * dy
    );


  if (
    magnitude <= 0
  ) {
    return true;
  }


  dx /= magnitude;

  dy /= magnitude;


  let dot =
    player.facingX *
    dx +

    player.facingY *
    dy;


  dot =
    constrain(
      dot,
      -1,
      1
    );


  let angle =
    degrees(
      acos(dot)
    );


  return (
    angle <=
    GUARD_CONFIG
      .arcDegrees /
    2
  );
}


// ======================================================
// PARRY
// ======================================================

function startParry() {
  if (
    dreamResult !==
    "playing" ||

    player.parryState !==
    "none" ||

    player.attackState !==
    "none" ||

    player.dodging
  ) {
    return;
  }


  if (
    !spendStamina(
      STAMINA_CONFIG
        .parryCost
    )
  ) {
    return;
  }


  player.guardState =
    "none";


  player.guardTimer =
    0;


  let stats =
    getParryStats();


  player.parryState =
    "startup";


  player.parryTimer =
    stats.startup;
}


function updateParry() {
  player.parryTimer--;


  if (
    player.parryTimer >
    0
  ) {
    return;
  }


  let stats =
    getParryStats();


  if (
    player.parryState ===
    "startup"
  ) {
    player.parryState =
      "active";


    player.parryTimer =
      stats.active;
  }


  else if (
    player.parryState ===
    "active"
  ) {
    player.parryState =
      "recovery";


    player.parryTimer =
      stats.recovery;
  }


  else {
    player.parryState =
      "none";


    player.parryTimer =
      0;


    if (
      guardRequested
    ) {
      startGuard();
    }
  }
}


// ======================================================
// DODGE
// ======================================================

function startDodge() {
  if (
    dreamResult !==
    "playing" ||

    player.dodging ||

    player.attackState !==
    "none" ||

    player.parryState !==
    "none"
  ) {
    return;
  }


  if (
    !spendStamina(
      STAMINA_CONFIG
        .dodgeCost
    )
  ) {
    return;
  }


  player.guardState =
    "none";


  player.guardTimer =
    0;


  let moveX =
    Number(
      keyIsDown(KEY_D)
    ) -
    Number(
      keyIsDown(KEY_A)
    );


  let moveY =
    Number(
      keyIsDown(KEY_S)
    ) -
    Number(
      keyIsDown(KEY_W)
    );


  if (
    moveX === 0 &&

    moveY === 0
  ) {
    moveX =
      player.facingX;


    moveY =
      player.facingY;
  }


  else {
    let magnitude =
      sqrt(
        moveX * moveX +
        moveY * moveY
      );


    moveX /= magnitude;

    moveY /= magnitude;
  }


  player.dodgeX =
    moveX;


  player.dodgeY =
    moveY;


  let stats =
    getDodgeStats();


  player.dodging =
    true;


  player.invulnerable =
    false;


  player.dodgeTimer =
    stats.total;
}


function updateDodge() {
  let dodgePhase =
    getDodgePhase();


  let stats =
    getDodgeStats();


  player.invulnerable =
    dodgePhase ===
    "active";


  if (
    frameCount % 2 ===
    0
  ) {
    afterimages.push({
      x: player.x,
      y: player.y,
      alpha: 120
    });
  }


  let movementPerFrame =
    DODGE_CONFIG.distance /
    stats.total;


  player.x +=
    player.dodgeX *
    movementPerFrame;


  player.y +=
    player.dodgeY *
    movementPerFrame;


  player.dodgeTimer--;


  if (
    player.dodgeTimer <=
    0
  ) {
    player.dodging =
      false;


    player.invulnerable =
      false;


    if (
      guardRequested
    ) {
      startGuard();
    }
  }
}


// ======================================================
// DEATH SEQUENCE
// ======================================================

function startDeathSequence(
  result
) {
  if (
    dreamResult !==
    "playing"
  ) {
    return;
  }


  pendingDreamResult =
    result;


  dreamResult =
    "deathAnimation";


  deathAnimationTimer =
    DEATH_CONFIG.duration;


  guardRequested =
    false;


  player.attackState =
    "none";


  player.attackTimer =
    0;


  player.guardState =
    "none";


  player.guardTimer =
    0;


  player.guardBreakLockoutTimer =
    0;


  player.parryState =
    "none";


  player.parryTimer =
    0;


  player.dodging =
    false;


  player.invulnerable =
    false;


  enemy.state =
    result === "victory"
    ? "dead"
    : "paused";
}


function updateDeathAnimation() {
  deathAnimationTimer--;


  if (
    deathAnimationTimer <=
    0
  ) {
    dreamResult =
      pendingDreamResult;


    pendingDreamResult =
      "";


    deathAnimationTimer =
      0;
  }
}


function getDeathAnimationProgress() {
  if (
    dreamResult !==
    "deathAnimation"
  ) {
    return 0;
  }


  return constrain(
    1 -
    deathAnimationTimer /
    DEATH_CONFIG.duration,

    0,
    1
  );
}


function drawDeathEffect(
  x,
  y,
  baseSize,
  progress
) {
  push();


  noFill();


  stroke(
    255,
    255,
    255,
    180 *
    (
      1 -
      progress
    )
  );


  strokeWeight(3);


  circle(
    x,
    y,

    baseSize +
    progress * 70
  );


  pop();
}


// ======================================================
// PLAYER DRAWING
// ======================================================

function drawPlayer() {
  if (
    dreamResult ===
    "defeat"
  ) {
    return;
  }


  let deathProgress = 0;


  if (
    dreamResult ===
    "deathAnimation" &&

    pendingDreamResult ===
    "defeat"
  ) {
    deathProgress =
      getDeathAnimationProgress();
  }


  let renderAlpha =
    255 *
    (
      1 -
      deathProgress
    );


  let renderSize =
    player.size *
    lerp(
      1,
      0.15,
      deathProgress
    );


  push();


  let dodgePhase =
    getDodgePhase();


  if (
    player.parryState ===
    "active"
  ) {
    fill(
      255,
      220,
      0,
      renderAlpha
    );
  }


  else if (
    dodgePhase ===
    "active"
  ) {
    fill(
      255,
      220,
      0,
      renderAlpha
    );
  }


  else if (
    player.guardState ===
    "active"
  ) {
    fill(
      170,
      80,
      255,
      renderAlpha
    );
  }


  else {
    fill(
      0,
      100,
      255,
      renderAlpha
    );
  }


  noStroke();


  circle(
    player.x,
    player.y,
    renderSize
  );


  if (
    player.parryState !==
    "none"
  ) {
    drawParryWedge();
  }


  if (
    player.guardState !==
    "none"
  ) {
    drawGuardShield();

    drawShieldDurabilityWheel();
  }


  stroke(
    255,
    renderAlpha
  );


  strokeWeight(3);


  line(
    player.x,
    player.y,

    player.x +
    player.facingX *
    25,

    player.y +
    player.facingY *
    25
  );


  pop();


  if (
    deathProgress >
    0
  ) {
    drawDeathEffect(
      player.x,
      player.y,
      player.size,
      deathProgress
    );
  }
}


// ======================================================
// PARRY INDICATOR
// ======================================================

function drawParryWedge() {
  let stats =
    getParryStats();


  let wedgeSize =
    player.size *
    0.72;


  let topAngle =
    -HALF_PI;


  let startAngle;

  let endAngle;


  if (
    player.parryState ===
    "startup"
  ) {
    let progress =
      1 -
      player.parryTimer /
      stats.startup;


    progress =
      constrain(
        progress,
        0,
        1
      );


    startAngle =
      topAngle;


    endAngle =
      topAngle +
      TWO_PI *
      progress;
  }


  else if (
    player.parryState ===
    "active"
  ) {
    startAngle =
      topAngle;


    endAngle =
      topAngle +
      TWO_PI;
  }


  else if (
    player.parryState ===
    "recovery"
  ) {
    let progress =
      1 -
      player.parryTimer /
      stats.recovery;


    progress =
      constrain(
        progress,
        0,
        1
      );


    startAngle =
      topAngle +
      TWO_PI *
      progress;


    endAngle =
      topAngle +
      TWO_PI;
  }


  else {
    return;
  }


  push();


  fill(
    255,
    255,
    255,
    225
  );


  noStroke();


  arc(
    player.x,
    player.y,

    wedgeSize,
    wedgeSize,

    startAngle,
    endAngle,

    PIE
  );


  pop();
}


// ======================================================
// GUARD VISUAL
// ======================================================

function drawGuardShield() {
  let facingAngle =
    atan2(
      player.facingY,
      player.facingX
    );


  let halfArc =
    radians(
      GUARD_CONFIG
        .arcDegrees /
      2
    );


  let leftAngle =
    facingAngle -
    halfArc;


  let rightAngle =
    facingAngle +
    halfArc;


  let visibleStart =
    leftAngle;


  let visibleEnd =
    rightAngle;


  if (
    player.guardState ===
    "startup"
  ) {
    let stats =
      getGuardStats();


    let progress =
      1 -
      player.guardTimer /
      stats.startup;


    progress =
      constrain(
        progress,
        0,
        1
      );


    visibleEnd =
      lerp(
        leftAngle,
        rightAngle,
        progress
      );
  }


  else if (
    player.guardState ===
    "recovery"
  ) {
    let normalRecovery =
      getGuardStats()
        .recovery;


    let duration =
      player.shieldBroken
      ? normalRecovery +
        SHIELD_CONFIG
          .breakRecoveryPenalty
      : normalRecovery;


    let progress =
      1 -
      player.guardTimer /
      duration;


    progress =
      constrain(
        progress,
        0,
        1
      );


    visibleStart =
      lerp(
        leftAngle,
        rightAngle,
        progress
      );
  }


  let radius =
    player.size / 2 +
    13;


  push();


  noFill();


  if (
    player.guardState ===
    "active"
  ) {
    stroke(
      220,
      170,
      255
    );


    strokeWeight(6);
  }


  else {
    stroke(
      245,
      245,
      255,
      220
    );


    strokeWeight(5);
  }


  arc(
    player.x,
    player.y,

    radius * 2,
    radius * 2,

    visibleStart,
    visibleEnd
  );


  pop();
}


// ======================================================
// SHIELD DURABILITY WHEEL
// ======================================================

function drawShieldDurabilityWheel() {
  if (
    player.guardState ===
    "none"
  ) {
    return;
  }


  let progress =
    constrain(
      player.shieldDurability /
      player.maxShieldDurability,

      0,
      1
    );


  let ringX =
    player.x +
    28;


  let ringY =
    player.y -
    28;


  let diameter =
    16;


  push();


  noFill();


  stroke(
    45,
    45,
    55,
    190
  );


  strokeWeight(3);


  circle(
    ringX,
    ringY,
    diameter
  );


  stroke(
    190,
    120,
    255,
    245
  );


  strokeWeight(3);


  arc(
    ringX,
    ringY,

    diameter,
    diameter,

    -HALF_PI,

    -HALF_PI +
    TWO_PI *
    progress
  );


  pop();
}


// ======================================================
// AFTERIMAGES
// ======================================================

function drawAfterimages() {
  push();


  for (
    let image of
    afterimages
  ) {
    fill(
      0,
      100,
      255,
      image.alpha
    );


    noStroke();


    circle(
      image.x,
      image.y,
      player.size
    );


    if (
      dreamResult ===
      "playing" ||

      dreamResult ===
      "deathAnimation"
    ) {
      image.alpha -=
        15;
    }
  }


  afterimages =
    afterimages.filter(
      image =>
      image.alpha >
      0
    );


  pop();
}


// ======================================================
// ENEMY UPDATE
// ======================================================

function updateEnemy() {
  if (
    enemy.state ===
    "idle"
  ) {
    enemy.attackTimer--;


    if (
      enemy.attackTimer <=
      0
    ) {
      startEnemyTelegraph();
    }
  }


  else if (
    enemy.state ===
    "telegraph"
  ) {
    enemy.attackTimer--;


    if (
      enemy.attackTimer <=
      0
    ) {
      startEnemyAttack();
    }
  }


  else if (
    enemy.state ===
    "attack"
  ) {
    if (
      enemy.attackType ===
      "melee"
    ) {
      updateMeleeAttack();
    }


    else if (
      enemy.attackType ===
      "charge"
    ) {
      updateChargeAttack();
    }
  }


  else if (
    enemy.state ===
    "stagger"
  ) {
    enemy.attackTimer--;


    if (
      enemy.attackTimer <=
      0
    ) {
      startEnemyCooldown();
    }
  }


  else if (
    enemy.state ===
    "cooldown"
  ) {
    enemy.attackTimer--;


    if (
      enemy.attackTimer <=
      0
    ) {
      enemy.state =
        "idle";


      enemy.attackTimer =
        30;
    }
  }
}


// ======================================================
// ENEMY ATTACK STATE CHANGES
// ======================================================

function startEnemyTelegraph() {
  enemy.attackType =
    enemy.nextAttack;


  if (
    enemy.nextAttack ===
    "melee"
  ) {
    enemy.nextAttack =
      "charge";
  }


  else if (
    enemy.nextAttack ===
    "charge"
  ) {
    enemy.nextAttack =
      "projectile";
  }


  else {
    enemy.nextAttack =
      "melee";
  }


  let dx =
    player.x -
    enemy.x;


  let dy =
    player.y -
    enemy.y;


  let magnitude =
    sqrt(
      dx * dx +
      dy * dy
    );


  if (
    magnitude > 0
  ) {
    enemy.attackX =
      dx / magnitude;


    enemy.attackY =
      dy / magnitude;
  }


  enemy.attackHasHit =
    false;


  enemy.state =
    "telegraph";


  if (
    enemy.attackType ===
    "melee"
  ) {
    enemy.attackTimer =
      ENEMY_CONFIG
        .melee
        .telegraphDuration;
  }


  else if (
    enemy.attackType ===
    "charge"
  ) {
    enemy.chargeDistance =
      getChargeDistance();


    enemy.chargeTravelled =
      0;


    enemy.attackTimer =
      ENEMY_CONFIG
        .charge
        .telegraphDuration;
  }


  else {
    enemy.attackTimer =
      ENEMY_CONFIG
        .projectile
        .telegraphDuration;
  }
}


function startEnemyAttack() {
  enemy.state =
    "attack";


  enemy.attackHasHit =
    false;


  if (
    enemy.attackType ===
    "melee"
  ) {
    enemy.attackTimer =
      ENEMY_CONFIG
        .melee
        .attackDuration;
  }


  else if (
    enemy.attackType ===
    "charge"
  ) {
    enemy.chargeTravelled =
      0;
  }


  else {
    fireProjectile();


    startEnemyCooldown();
  }
}


function startEnemyCooldown() {
  enemy.state =
    "cooldown";


  enemy.attackTimer =
    ENEMY_CONFIG
      .cooldownDuration;
}


function startEnemyStagger() {
  enemy.state =
    "stagger";


  enemy.attackTimer =
    ENEMY_CONFIG
      .staggerDuration;
}


// ======================================================
// MELEE
// ======================================================

function updateMeleeAttack() {
  checkEnemyMeleeHit();


  enemy.attackTimer--;


  if (
    enemy.attackTimer <=
    0
  ) {
    startEnemyCooldown();
  }
}


function checkEnemyMeleeHit() {
  if (
    enemy.attackHasHit
  ) {
    return;
  }


  let centerX =
    enemy.x +

    enemy.attackX *
    (
      enemy.size / 2 +

      ENEMY_CONFIG
        .melee
        .length / 2
    );


  let centerY =
    enemy.y +

    enemy.attackY *
    (
      enemy.size / 2 +

      ENEMY_CONFIG
        .melee
        .length / 2
    );


  let angle =
    atan2(
      enemy.attackY,
      enemy.attackX
    );


  let dx =
    player.x -
    centerX;


  let dy =
    player.y -
    centerY;


  let localX =
    dx *
    cos(-angle) -

    dy *
    sin(-angle);


  let localY =
    dx *
    sin(-angle) +

    dy *
    cos(-angle);


  let radius =
    player.size / 2;


  let touching =
    abs(localX) <

    ENEMY_CONFIG
      .melee
      .length / 2 +
    radius &&

    abs(localY) <

    ENEMY_CONFIG
      .melee
      .width / 2 +
    radius;


  if (
    !touching
  ) {
    return;
  }


  if (
    player.parryState ===
    "active"
  ) {
    enemy.attackHasHit =
      true;


    startEnemyStagger();


    return;
  }


  if (
    player.invulnerable
  ) {
    enemy.attackHasHit =
      true;


    return;
  }


  damagePlayer(
    ENEMY_CONFIG
      .attackDamage,

    enemy.x,
    enemy.y,

    ENEMY_CONFIG
      .melee
  );


  enemy.attackHasHit =
    true;
}


// ======================================================
// CHARGE
// ======================================================

function getChargeDistance() {
  let arenaLeft =
    20 +
    enemy.size / 2;


  let arenaRight =
    width -
    20 -
    enemy.size / 2;


  let arenaTop =
    20 +
    enemy.size / 2;


  let arenaBottom =
    height -
    20 -
    enemy.size / 2;


  let distanceX =
    Infinity;


  let distanceY =
    Infinity;


  if (
    enemy.attackX >
    0
  ) {
    distanceX =
      (
        arenaRight -
        enemy.x
      ) /
      enemy.attackX;
  }


  else if (
    enemy.attackX <
    0
  ) {
    distanceX =
      (
        arenaLeft -
        enemy.x
      ) /
      enemy.attackX;
  }


  if (
    enemy.attackY >
    0
  ) {
    distanceY =
      (
        arenaBottom -
        enemy.y
      ) /
      enemy.attackY;
  }


  else if (
    enemy.attackY <
    0
  ) {
    distanceY =
      (
        arenaTop -
        enemy.y
      ) /
      enemy.attackY;
  }


  let available =
    min(
      distanceX,
      distanceY
    );


  let distance =
    min(
      available,

      ENEMY_CONFIG
        .charge
        .maxDistance
    );


  if (
    available >=
    ENEMY_CONFIG
      .charge
      .minDistance
  ) {
    distance =
      max(
        distance,

        ENEMY_CONFIG
          .charge
          .minDistance
      );
  }


  return max(
    distance,
    0
  );
}


function updateChargeAttack() {
  let remaining =
    enemy.chargeDistance -
    enemy.chargeTravelled;


  let movement =
    min(
      ENEMY_CONFIG
        .charge
        .speed,

      remaining
    );


  enemy.x +=
    enemy.attackX *
    movement;


  enemy.y +=
    enemy.attackY *
    movement;


  enemy.chargeTravelled +=
    movement;


  checkChargeHit();


  if (
    enemy.chargeTravelled >=
    enemy.chargeDistance
  ) {
    startEnemyCooldown();
  }
}


function checkChargeHit() {
  if (
    enemy.attackHasHit
  ) {
    return;
  }


  let distance =
    dist(
      player.x,
      player.y,

      enemy.x,
      enemy.y
    );


  let touching =
    distance <

    player.size / 2 +
    enemy.size / 2;


  if (
    !touching
  ) {
    return;
  }


  if (
    player.parryState ===
    "active"
  ) {
    enemy.attackHasHit =
      true;


    return;
  }


  if (
    player.invulnerable
  ) {
    enemy.attackHasHit =
      true;


    return;
  }


  damagePlayer(
    ENEMY_CONFIG
      .attackDamage,

    enemy.x,
    enemy.y,

    ENEMY_CONFIG
      .charge
  );


  enemy.attackHasHit =
    true;
}


// ======================================================
// PROJECTILES
// ======================================================

function fireProjectile() {
  let projectileConfig =
    ENEMY_CONFIG
      .projectile;


  let offset =
    enemy.size / 2 +

    projectileConfig.size / 2 +

    5;


  projectiles.push({
    x:
      enemy.x +
      enemy.attackX *
      offset,

    y:
      enemy.y +
      enemy.attackY *
      offset,

    directionX:
      enemy.attackX,

    directionY:
      enemy.attackY,

    speed:
      projectileConfig.speed,

    size:
      projectileConfig.size,

    damage:
      projectileConfig.damage,

    shieldDamageMultiplier:
      projectileConfig
        .shieldDamageMultiplier,

    guardBreak:
      projectileConfig
        .guardBreak,

    active:
      true
  });
}


function updateProjectiles() {
  for (
    let i =
      projectiles.length - 1;

    i >= 0;

    i--
  ) {
    let projectile =
      projectiles[i];


    projectile.x +=
      projectile.directionX *
      projectile.speed;


    projectile.y +=
      projectile.directionY *
      projectile.speed;


    checkProjectileHit(
      projectile
    );


    if (
      projectile.x <
      -projectile.size ||

      projectile.x >
      width +
      projectile.size ||

      projectile.y <
      -projectile.size ||

      projectile.y >
      height +
      projectile.size ||

      !projectile.active
    ) {
      projectiles.splice(
        i,
        1
      );
    }
  }
}


function checkProjectileHit(
  projectile
) {
  let distance =
    dist(
      player.x,
      player.y,

      projectile.x,
      projectile.y
    );


  if (
    distance >=

    player.size / 2 +
    projectile.size / 2
  ) {
    return;
  }


  if (
    player.invulnerable
  ) {
    projectile.active =
      false;


    return;
  }


  if (
    player.parryState ===
    "active"
  ) {
    projectile.active =
      false;


    return;
  }


  damagePlayer(
    projectile.damage,

    projectile.x,
    projectile.y,

    projectile
  );


  projectile.active =
    false;
}


// ======================================================
// DAMAGE
// ======================================================

function damagePlayer(
  baseDamage,
  sourceX,
  sourceY,
  attackProperties = {}
) {
  if (
    dreamResult !==
    "playing"
  ) {
    return;
  }


  let incomingMultiplier =
    getIncomingDamageMultiplier();


  let stressedDamage =
    baseDamage *
    incomingMultiplier;


  let finalDamage =
    stressedDamage;


  let blockedDamage =
    0;


  let blocked =
    isSourceInsideGuardCone(
      sourceX,
      sourceY
    );


  if (
    blocked
  ) {
    finalDamage *=
      GUARD_CONFIG
        .damageMultiplier;


    blockedDamage =
      stressedDamage -
      finalDamage;


    let shieldDamageMultiplier =
      attackProperties
        .shieldDamageMultiplier !==
      undefined

      ? attackProperties
          .shieldDamageMultiplier

      : 1;


    let shieldFullyBroke =
      damageShield(
        baseDamage,
        shieldDamageMultiplier
      );


    if (
      attackProperties
        .guardBreak &&

      !shieldFullyBroke
    ) {
      let lockoutFrames =
        attackProperties
          .guardBreakLockoutFrames !==
        undefined

        ? attackProperties
            .guardBreakLockoutFrames

        : GUARD_CONFIG
            .guardBreakLockoutFrames;


      knockPlayerOutOfGuard(
        lockoutFrames
      );
    }
  }


  finalDamage =
    round(
      finalDamage
    );


  blockedDamage =
    round(
      blockedDamage
    );


  player.hp -=
    finalDamage;


  player.hp =
    max(
      player.hp,
      0
    );


  if (
    blocked
  ) {
    addDamageNumber(
      player.x,
      player.y - 20,

      "-" +
      finalDamage +
      " (" +
      blockedDamage +
      " blocked)",

      100,
      220,
      255
    );
  }


  else {
    addDamageNumber(
      player.x,
      player.y - 20,

      "-" +
      finalDamage,

      255,
      80,
      80
    );
  }


  if (
    player.hp <=
    0
  ) {
    startDeathSequence(
      "defeat"
    );
  }
}


function damageEnemy(
  damage
) {
  if (
    dreamResult !==
    "playing"
  ) {
    return;
  }


  enemy.hp -=
    damage;


  enemy.hp =
    max(
      enemy.hp,
      0
    );


  addDamageNumber(
    enemy.x,
    enemy.y - 35,

    "-" +
    damage,

    255,
    230,
    120
  );


  if (
    enemy.hp <=
    0
  ) {
    startDeathSequence(
      "victory"
    );
  }
}


// ======================================================
// DAMAGE NUMBERS
// ======================================================

function addDamageNumber(
  x,
  y,
  label,
  r,
  g,
  b
) {
  damageNumbers.push({
    x: x,
    y: y,

    text: label,

    r: r,
    g: g,
    b: b,

    alpha: 255,

    life: 45
  });
}


function drawDamageNumbers() {
  push();


  textAlign(
    CENTER
  );


  textSize(18);


  for (
    let i =
      damageNumbers.length - 1;

    i >= 0;

    i--
  ) {
    let number =
      damageNumbers[i];


    fill(
      number.r,
      number.g,
      number.b,
      number.alpha
    );


    stroke(
      0,
      number.alpha
    );


    strokeWeight(2);


    text(
      number.text,
      number.x,
      number.y
    );


    if (
      dreamResult ===
      "playing" ||

      dreamResult ===
      "deathAnimation"
    ) {
      number.y -=
        0.6;


      number.life--;


      if (
        number.life <
        15
      ) {
        number.alpha -=
          17;
      }


      if (
        number.life <=
        0
      ) {
        damageNumbers.splice(
          i,
          1
        );
      }
    }
  }


  pop();
}


// ======================================================
// ARENA
// ======================================================

function drawArena() {
  push();


  noFill();


  stroke(0);

  strokeWeight(3);


  rect(
    10,
    10,

    width - 20,
    height - 20
  );


  pop();
}


// ======================================================
// ENEMY DRAWING
// ======================================================

function drawEnemy() {
  if (
    dreamResult ===
    "victory"
  ) {
    return;
  }


  let deathProgress = 0;


  if (
    dreamResult ===
    "deathAnimation" &&

    pendingDreamResult ===
    "victory"
  ) {
    deathProgress =
      getDeathAnimationProgress();
  }


  let renderAlpha =
    255 *
    (
      1 -
      deathProgress
    );


  let renderSize =
    enemy.size *
    lerp(
      1,
      0.12,
      deathProgress
    );


  push();


  if (
    enemy.state ===
    "stagger"
  ) {
    fill(
      230,
      180,
      80,
      renderAlpha
    );
  }


  else if (
    enemy.state ===
    "telegraph" &&

    enemy.attackType ===
    "charge"
  ) {
    fill(
      230,
      120,
      40,
      renderAlpha
    );
  }


  else if (
    enemy.state ===
    "telegraph" &&

    enemy.attackType ===
    "projectile"
  ) {
    fill(
      170,
      70,
      220,
      renderAlpha
    );
  }


  else if (
    enemy.state ===
    "telegraph"
  ) {
    fill(
      255,
      120,
      80,
      renderAlpha
    );
  }


  else {
    fill(
      200,
      50,
      50,
      renderAlpha
    );
  }


  noStroke();


  circle(
    enemy.x,
    enemy.y,
    renderSize
  );


  pop();


  if (
    enemy.state ===
    "stagger"
  ) {
    drawStaggerIndicator();
  }


  if (
    deathProgress >
    0
  ) {
    drawDeathEffect(
      enemy.x,
      enemy.y,
      enemy.size,
      deathProgress
    );
  }
}


function drawStaggerIndicator() {
  let x =
    enemy.x +
    enemy.size / 2 +
    10;


  let y =
    enemy.y -
    enemy.size / 2 -
    10;


  let size = 16;


  let progress =
    enemy.attackTimer /

    ENEMY_CONFIG
      .staggerDuration;


  push();


  fill(60);

  noStroke();


  circle(
    x,
    y,
    size
  );


  fill(
    255,
    220,
    0
  );


  arc(
    x,
    y,

    size,
    size,

    -HALF_PI,

    -HALF_PI +
    TWO_PI *
    progress,

    PIE
  );


  pop();
}


// ======================================================
// ENEMY ATTACK VISUALS
// ======================================================

function drawEnemyMeleeAttack() {
  let angle =
    atan2(
      enemy.attackY,
      enemy.attackX
    );


  push();


  translate(
    enemy.x,
    enemy.y
  );


  rotate(angle);


  rectMode(
    CORNER
  );


  if (
    enemy.state ===
    "telegraph"
  ) {
    fill(
      255,
      80,
      80,
      75
    );


    stroke(
      180,
      0,
      0
    );


    strokeWeight(2);
  }


  else {
    fill(
      255,
      0,
      0,
      150
    );


    stroke(
      120,
      0,
      0
    );


    strokeWeight(3);
  }


  rect(
    enemy.size / 2,

    -ENEMY_CONFIG
      .melee
      .width / 2,

    ENEMY_CONFIG
      .melee
      .length,

    ENEMY_CONFIG
      .melee
      .width
  );


  pop();


  drawEnemyMeleeTimingIndicator();
}


function drawEnemyMeleeTimingIndicator() {
  if (
    enemy.attackType !==
    "melee"
  ) {
    return;
  }


  if (
    enemy.state !==
    "telegraph" &&

    enemy.state !==
    "attack"
  ) {
    return;
  }


  let progress = 1;


  if (
    enemy.state ===
    "telegraph"
  ) {
    progress =
      1 -

      enemy.attackTimer /

      ENEMY_CONFIG
        .melee
        .telegraphDuration;


    progress =
      constrain(
        progress,
        0,
        1
      );
  }


  let indicatorDiameter =
    lerp(
      8,
      enemy.size,
      progress
    );


  push();


  noFill();


  stroke(
    255,
    255,
    255,
    245
  );


  strokeWeight(3);


  circle(
    enemy.x,
    enemy.y,
    indicatorDiameter
  );


  pop();
}


function drawChargeTelegraph() {
  let angle =
    atan2(
      enemy.attackY,
      enemy.attackX
    );


  let progress =
    1 -

    enemy.attackTimer /

    ENEMY_CONFIG
      .charge
      .telegraphDuration;


  push();


  translate(
    enemy.x,
    enemy.y
  );


  rotate(angle);


  fill(
    255,
    140,
    0,
    35
  );


  stroke(
    180,
    90,
    0
  );


  rect(
    enemy.size / 2,

    -ENEMY_CONFIG
      .charge
      .width / 2,

    enemy.chargeDistance,

    ENEMY_CONFIG
      .charge
      .width
  );


  fill(
    255,
    190,
    80,
    100
  );


  noStroke();


  rect(
    enemy.size / 2,

    -ENEMY_CONFIG
      .charge
      .width / 2,

    enemy.chargeDistance *
    progress,

    ENEMY_CONFIG
      .charge
      .width
  );


  pop();
}


function drawProjectileTelegraph() {
  let projectileConfig =
    ENEMY_CONFIG
      .projectile;


  let progress =
    1 -

    enemy.attackTimer /

    projectileConfig
      .telegraphDuration;


  progress =
    constrain(
      progress,
      0,
      1
    );


  let offset =
    enemy.size / 2 +
    16;


  let x =
    enemy.x +

    enemy.attackX *
    offset;


  let y =
    enemy.y +

    enemy.attackY *
    offset;


  push();


  stroke(
    160,
    70,
    220,
    100
  );


  strokeWeight(3);


  line(
    enemy.x,
    enemy.y,

    enemy.x +
    enemy.attackX *
    120,

    enemy.y +
    enemy.attackY *
    120
  );


  fill(
    200,
    100,
    255,
    120
  );


  noStroke();


  circle(
    x,
    y,

    enemy.size *
    0.75 *
    progress
  );


  pop();
}


function drawEnemyProjectileTimingIndicator() {
  if (
    enemy.attackType !==
    "projectile" ||

    enemy.state !==
    "telegraph"
  ) {
    return;
  }


  let progress =
    1 -

    enemy.attackTimer /

    ENEMY_CONFIG
      .projectile
      .telegraphDuration;


  progress =
    constrain(
      progress,
      0,
      1
    );


  let indicatorDiameter =
    lerp(
      8,
      enemy.size,
      progress
    );


  push();


  noFill();


  stroke(
    255,
    255,
    255,
    245
  );


  strokeWeight(3);


  circle(
    enemy.x,
    enemy.y,
    indicatorDiameter
  );


  pop();
}


function drawProjectiles() {
  push();


  for (
    let projectile of
    projectiles
  ) {
    fill(
      200,
      100,
      255
    );


    stroke(
      100,
      30,
      150
    );


    circle(
      projectile.x,
      projectile.y,
      projectile.size
    );
  }


  pop();
}


// ======================================================
// COMBAT HUD
// ======================================================

function drawCombatResourceBar(
  x,
  y,
  w,
  h,
  value,
  maximum,
  label,
  r,
  g,
  b
) {
  let progress =
    constrain(
      value / maximum,
      0,
      1
    );


  push();


  fill(0);

  noStroke();


  textAlign(
    LEFT,
    BOTTOM
  );


  textSize(11);


  text(
    label +
    ": " +
    round(value) +
    "/" +
    round(maximum),

    x,
    y - 2
  );


  fill(70);

  stroke(0);


  rect(
    x,
    y,
    w,
    h,
    2
  );


  fill(
    r,
    g,
    b
  );


  noStroke();


  rect(
    x,
    y,
    w * progress,
    h,
    2
  );


  pop();
}


function drawCombatHUD() {
  push();


  fill(0);

  noStroke();


  textSize(16);


  textAlign(
    LEFT,
    TOP
  );


  text(
    "HP: " +
    max(
      player.hp,
      0
    ) +
    "/" +
    player.maxHP,

    22,
    20
  );


  textAlign(
    RIGHT,
    TOP
  );


  text(
    "Boss HP: " +
    max(
      enemy.hp,
      0
    ) +
    "/" +
    enemy.maxHP,

    width - 22,
    20
  );


  pop();


  drawCombatResourceBar(
    22,
    62,

    220,
    11,

    player.stamina,
    player.maxStamina,

    "Stamina",

    70,
    190,
    100
  );


  drawCombatResourceBar(
    22,
    94,

    220,
    11,

    player.shieldDurability,
    player.maxShieldDurability,

    player.shieldBroken
    ? "Guard Durability — BROKEN"
    : "Guard Durability",

    170,
    90,
    230
  );
}


// ======================================================
// DREAM WORLD CONTROLS WINDOW
// ======================================================

function drawDreamControls() {
  let w = 210;
  let h = 190;

  let x =
    width - w - 12;

  let y =
    height - h - 48;


  push();


  fill(
    0,
    0,
    0,
    215
  );


  stroke(
    255,
    255,
    255,
    120
  );


  strokeWeight(1);


  rect(
    x,
    y,
    w,
    h,
    5
  );


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(17);


  text(
    "CONTROLS",
    x + 14,
    y + 12
  );


  textSize(13);


  let textX =
    x + 14;


  let valueX =
    x + 94;


  let lineY =
    y + 45;


  let lineGap =
    21;


  fill(210);


  text(
    "WASD",
    textX,
    lineY
  );


  fill(255);


  text(
    "Move",
    valueX,
    lineY
  );


  lineY +=
    lineGap;


  fill(210);


  text(
    "Mouse",
    textX,
    lineY
  );


  fill(255);


  text(
    "Aim",
    valueX,
    lineY
  );


  lineY +=
    lineGap;


  fill(210);


  text(
    "Left Click",
    textX,
    lineY
  );


  fill(255);


  text(
    "Attack",
    valueX,
    lineY
  );


  lineY +=
    lineGap;


  fill(210);


  text(
    "Right Click",
    textX,
    lineY
  );


  fill(255);


  text(
    "Guard",
    valueX,
    lineY
  );


  lineY +=
    lineGap;


  fill(210);


  text(
    "F",
    textX,
    lineY
  );


  fill(255);


  text(
    "Parry",
    valueX,
    lineY
  );


  lineY +=
    lineGap;


  fill(210);


  text(
    "Shift",
    textX,
    lineY
  );


  fill(255);


  text(
    "Dodge",
    valueX,
    lineY
  );


  pop();
}


function drawDreamControlsHint() {
  let w = 150;
  let h = 28;

  let x =
    width - w - 12;

  let y =
    height - h - 8;


  push();


  fill(
    0,
    0,
    0,
    190
  );


  stroke(
    255,
    255,
    255,
    90
  );


  rect(
    x,
    y,
    w,
    h,
    4
  );


  fill(255);

  noStroke();


  textAlign(
    CENTER,
    CENTER
  );


  textSize(12);


  text(
    showDreamControls
    ? "[H] Hide Controls"
    : "[H] Controls",

    x + w / 2,
    y + h / 2
  );


  pop();
}


// ======================================================
// COMBAT RESET
// ======================================================

function resetCombatState() {
  player.hp =
    player.maxHP;


  player.stamina =
    player.maxStamina;


  player.staminaRegenDelay =
    0;


  player.shieldDurability =
    player.maxShieldDurability;


  player.shieldRegenDelay =
    0;


  player.shieldBroken =
    false;


  player.guardBreakLockoutTimer =
    0;


  player.x = 200;

  player.y = 300;


  player.attackState =
    "none";


  player.attackTimer = 0;

  player.attackHasHit = false;


  player.guardState =
    "none";


  player.guardTimer = 0;


  player.parryState =
    "none";


  player.parryTimer = 0;


  player.dodging =
    false;


  player.dodgeTimer =
    0;


  player.invulnerable =
    false;


  player.recentHits =
    [];


  guardRequested =
    false;


  enemy.x = 650;

  enemy.y = 300;


  enemy.hp =
    enemy.maxHP;


  enemy.state =
    "idle";


  enemy.attackType =
    "melee";


  enemy.nextAttack =
    "melee";


  enemy.attackTimer =
    60;


  enemy.attackHasHit =
    false;


  enemy.chargeDistance =
    0;


  enemy.chargeTravelled =
    0;


  afterimages = [];

  damageNumbers = [];

  projectiles = [];


  pendingDreamResult =
    "";


  deathAnimationTimer =
    0;


  activeDebugTab = 0;

  showDreamControls = false;
}


// ======================================================
// DREAM WORLD FLOW
// ======================================================

function startDreamWorld() {
  phase =
    "dream";


  dreamResult =
    "playing";


  resetCombatState();
}


function returnToRealWorld() {
  phase =
    "real";


  day++;


  reduceFatigue(
    OVERNIGHT_FATIGUE_RECOVERY
  );


  player.fatigue =
    constrain(
      player.fatigue,
      0,
      100
    );


  timePeriodIndex = 0;


  actionHistory = [];


  dreamResult =
    "playing";


  resetCombatState();
}


function drawDreamResultScreen() {
  push();


  fill(
    0,
    0,
    0,
    160
  );


  noStroke();


  rect(
    0,
    0,
    width,
    height
  );


  let panelWidth = 360;

  let panelHeight = 170;


  let panelX =
    width / 2 -
    panelWidth / 2;


  let panelY =
    height / 2 -
    panelHeight / 2;


  fill(
    30,
    30,
    35
  );


  stroke(255);

  strokeWeight(2);


  rect(
    panelX,
    panelY,
    panelWidth,
    panelHeight,
    8
  );


  fill(255);

  noStroke();


  textAlign(
    CENTER,
    CENTER
  );


  textSize(30);


  text(
    dreamResult ===
    "victory"

    ? "VICTORY"

    : "DEFEAT",

    width / 2,
    panelY + 48
  );


  textSize(14);


  text(
    "Night " +
    day +
    " complete",

    width / 2,
    panelY + 92
  );


  textSize(12);


  text(
    "Press ENTER to continue to the next day",

    width / 2,
    panelY + 128
  );


  pop();
}


// ======================================================
// DEBUG
// ======================================================

function drawDebugDrawer() {
  if (
    activeDebugTab ===
    0
  ) {
    return;
  }


  if (
    activeDebugTab ===
    1
  ) {
    drawHiddenStatsDebug();
  }


  else if (
    activeDebugTab ===
    2
  ) {
    drawCombatFramesDebug();
  }


  else if (
    activeDebugTab ===
    3
  ) {
    drawBossDebug();
  }
}


function drawDebugPanel(
  x,
  y,
  w,
  h
) {
  push();


  fill(
    0,
    0,
    0,
    195
  );


  stroke(
    255,
    255,
    255,
    100
  );


  rect(
    x,
    y,
    w,
    h,
    5
  );


  pop();
}


// ======================================================
// HIDDEN STATS DEBUG
// ======================================================

function drawHiddenStatsDebug() {
  let x = 20;
  let y = 65;

  let w = 405;
  let h = 500;


  drawDebugPanel(
    x,
    y,
    w,
    h
  );


  let reliability =
    getCurrentReliability();


  let defensePenalty =
    getDefenseFatigueTimingPenalty();


  push();


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(17);


  text(
    "HIDDEN STATS",
    x + 15,
    y + 14
  );


  textSize(12);


  text(
    "Skill: " +
    nf(
      player.skill,
      1,
      2
    ),

    x + 15,
    y + 47
  );


  text(
    "Consistency: " +
    nf(
      player.consistency,
      1,
      2
    ),

    x + 15,
    y + 68
  );


  text(
    "Current reliability: " +
    nf(
      reliability,
      1,
      2
    ),

    x + 15,
    y + 89
  );


  text(
    "Stress: " +
    nf(
      player.stress,
      1,
      1
    ),

    x + 15,
    y + 110
  );


  text(
    "Incoming damage: ×" +
    nf(
      getIncomingDamageMultiplier(),
      1,
      3
    ),

    x + 15,
    y + 131
  );


  text(
    "Fatigue: " +
    nf(
      player.fatigue,
      1,
      1
    ),

    x + 15,
    y + 152
  );


  text(
    "Defense Fatigue: +" +
    defensePenalty.startup +
    " startup / +" +
    defensePenalty.recovery +
    " recovery",

    x + 15,
    y + 173
  );


  text(
    "Stamina cost multiplier: ×" +
    nf(
      getStaminaUsageMultiplier(),
      1,
      2
    ),

    x + 15,
    y + 194
  );


  text(
    "Stamina regen multiplier: ×" +
    nf(
      getStaminaRegenMultiplier(),
      1,
      2
    ),

    x + 15,
    y + 215
  );


  text(
    "Guard-break lockout: " +
    player.guardBreakLockoutTimer +
    "f",

    x + 15,
    y + 236
  );


  textSize(10);


  fill(205);


  text(
    "Reliability = Consistency - Fatigue×0.025 - Stress×0.015",
    x + 15,
    y + 261
  );


  fill(255);

  textSize(12);


  text(
    "DAMAGE OUTPUT PROBABILITY",
    x + 15,
    y + 289
  );


  pop();


  drawDamageProbabilityGraph(
    x + 20,
    y + 315
  );


  drawRecentHits(
    x + 225,
    y + 315
  );
}


function drawDamageProbabilityGraph(
  x,
  y
) {
  let current =
    getPlayerDamageDistribution();


  let baseline =
    getDamageDistributionForConsistency(
      0
    );


  let graphHeight = 125;

  let barWidth = 30;

  let gap = 16;


  push();


  stroke(
    220,
    220,
    220,
    100
  );


  line(
    x,
    y + graphHeight,

    x + 180,
    y + graphHeight
  );


  for (
    let i = 0;
    i < current.length;
    i++
  ) {
    let barX =
      x +
      i *
      (
        barWidth +
        gap
      );


    let currentHeight =
      current[i].weight *
      180;


    let baselineHeight =
      baseline[i].weight *
      180;


    stroke(
      170,
      170,
      170
    );


    strokeWeight(2);


    line(
      barX - 3,

      y +
      graphHeight -
      baselineHeight,

      barX +
      barWidth +
      3,

      y +
      graphHeight -
      baselineHeight
    );


    fill(
      255,
      220,
      0
    );


    stroke(0);


    rect(
      barX,

      y +
      graphHeight -
      currentHeight,

      barWidth,
      currentHeight
    );


    fill(255);

    noStroke();


    textAlign(
      CENTER,
      BOTTOM
    );


    textSize(9);


    text(
      round(
        current[i].weight *
        100
      ) +
      "%",

      barX +
      barWidth / 2,

      y +
      graphHeight -
      currentHeight -
      3
    );


    textAlign(
      CENTER,
      TOP
    );


    textSize(10);


    text(
      current[i].damage,

      barX +
      barWidth / 2,

      y +
      graphHeight +
      5
    );
  }


  fill(190);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(9);


  text(
    "Damage",
    x,
    y +
    graphHeight +
    22
  );


  text(
    "Gray line = Consistency 0 reference",
    x,
    y +
    graphHeight +
    39
  );


  pop();
}


function drawRecentHits(
  x,
  y
) {
  push();


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(11);


  text(
    "RECENT HITS",
    x,
    y
  );


  textSize(10);


  if (
    player.recentHits.length ===
    0
  ) {
    fill(180);


    text(
      "No hits yet",
      x,
      y + 23
    );
  }


  else {
    for (
      let i = 0;
      i < player.recentHits.length;
      i++
    ) {
      let index =
        player.recentHits.length -
        1 -
        i;


      fill(255);


      text(
        player.recentHits[index] +
        " dmg",

        x,
        y +
        23 +
        i * 18
      );
    }
  }


  pop();
}


// ======================================================
// COMBAT FRAME DEBUG
// ======================================================

function drawCombatFramesDebug() {
  let x = 20;
  let y = 55;

  let w = 470;
  let h = 485;


  drawDebugPanel(
    x,
    y,
    w,
    h
  );


  push();


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(17);


  text(
    "COMBAT FRAME DATA",
    x + 15,
    y + 12
  );


  textSize(10);


  fill(205);


  text(
    "Reference = original timing   |   Current = after Skill/Fatigue",
    x + 15,
    y + 37
  );


  pop();


  let parry =
    getParryStats();


  let dodge =
    getDodgeStats();


  let attack =
    getAttackStats();


  let guard =
    getGuardStats();


  drawParryFrameSection(
    x + 15,
    y + 67,

    parry.startup,
    parry.active,
    parry.recovery
  );


  drawCombatFrameSection(
    x + 15,
    y + 165,

    "DODGE",

    1,
    5,
    4,

    dodge.startup,
    dodge.active,
    dodge.recovery,

    "I-FRAMES"
  );


  drawCombatFrameSection(
    x + 15,
    y + 263,

    "ATTACK",

    ATTACK_CONFIG
      .baseStartup,

    ATTACK_CONFIG
      .baseActive,

    ATTACK_CONFIG
      .baseRecovery,

    attack.startup,
    attack.active,
    attack.recovery,

    "ACTIVE"
  );


  drawGuardFrameSection(
    x + 15,
    y + 361,

    GUARD_CONFIG
      .baseStartup,

    GUARD_CONFIG
      .baseRecovery,

    guard.startup,
    guard.recovery
  );
}


function drawParryFrameSection(
  x,
  y,

  currentStartup,
  currentActive,
  currentRecovery
) {
  let baseStartup =
    PARRY_CONFIG
      .baseStartup;


  let baseActive =
    PARRY_CONFIG
      .baseActive;


  let baseRecovery =
    PARRY_CONFIG
      .baseRecovery;


  let baseTotal =
    baseStartup +
    baseActive +
    baseRecovery;


  let currentTotal =
    currentStartup +
    currentActive +
    currentRecovery;


  let boxWidth = 13;

  let boxHeight = 14;

  let gap = 2;


  push();


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(12);


  text(
    "PARRY",
    x,
    y
  );


  textSize(9);


  fill(190);


  text(
    "Reference " +
    baseStartup +
    " / " +
    baseActive +
    " / " +
    baseRecovery +
    " (" +
    baseTotal +
    " total)",

    x + 65,
    y + 1
  );


  fill(255);


  text(
    "Current " +
    currentStartup +
    " / " +
    currentActive +
    " / " +
    currentRecovery +
    " (" +
    currentTotal +
    " total)",

    x + 230,
    y + 1
  );


  pop();


  drawColoredFrameStripWithCustomDividers(
    x,
    y + 22,

    baseStartup,
    baseActive,
    baseRecovery,

    boxWidth,
    9,
    gap,

    170,

    baseStartup,

    baseStartup +
    baseActive
  );


  drawColoredFrameStripWithCustomDividers(
    x,
    y + 40,

    currentStartup,
    currentActive,
    currentRecovery,

    boxWidth,
    boxHeight,
    gap,

    255,

    currentStartup,

    currentStartup +
    currentActive
  );


  push();


  fill(205);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(8);


  text(
    "Startup          ACTIVE          Recovery",

    x,
    y + 62
  );


  pop();
}


function drawCombatFrameSection(
  x,
  y,

  title,

  baseStartup,
  baseActive,
  baseRecovery,

  currentStartup,
  currentActive,
  currentRecovery,

  activeLabel
) {
  let boxWidth = 13;

  let boxHeight = 14;

  let gap = 2;


  let baseTotal =
    baseStartup +
    baseActive +
    baseRecovery;


  let currentTotal =
    currentStartup +
    currentActive +
    currentRecovery;


  push();


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(12);


  text(
    title,
    x,
    y
  );


  textSize(9);


  fill(190);


  text(
    "Reference " +
    baseStartup +
    " / " +
    baseActive +
    " / " +
    baseRecovery +
    " (" +
    baseTotal +
    " total)",

    x + 65,
    y + 1
  );


  fill(255);


  text(
    "Current " +
    currentStartup +
    " / " +
    currentActive +
    " / " +
    currentRecovery +
    " (" +
    currentTotal +
    " total)",

    x + 230,
    y + 1
  );


  pop();


  drawColoredFrameStrip(
    x,
    y + 22,

    baseStartup,
    baseActive,
    baseRecovery,

    boxWidth,
    9,
    gap,

    170
  );


  drawColoredFrameStrip(
    x,
    y + 40,

    currentStartup,
    currentActive,
    currentRecovery,

    boxWidth,
    boxHeight,
    gap,

    255
  );


  push();


  fill(205);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(8);


  text(
    "Startup          " +
    activeLabel +
    "          Recovery",

    x,
    y + 62
  );


  pop();
}


function drawColoredFrameStrip(
  x,
  y,

  startup,
  active,
  recovery,

  boxWidth,
  boxHeight,
  gap,

  alpha
) {
  drawColoredFrameStripWithCustomDividers(
    x,
    y,

    startup,
    active,
    recovery,

    boxWidth,
    boxHeight,
    gap,

    alpha,

    startup,

    startup +
    active
  );
}


function drawColoredFrameStripWithCustomDividers(
  x,
  y,

  startup,
  active,
  recovery,

  boxWidth,
  boxHeight,
  gap,

  alpha,

  firstDividerFrame,
  secondDividerFrame
) {
  let total =
    startup +
    active +
    recovery;


  push();


  for (
    let i = 0;
    i < total;
    i++
  ) {
    let frameX =
      x +

      i *
      (
        boxWidth +
        gap
      );


    if (
      i <
      startup
    ) {
      fill(
        20,
        100,
        120,
        alpha
      );
    }


    else if (
      i <
      startup +
      active
    ) {
      fill(
        255,
        220,
        0,
        alpha
      );
    }


    else {
      fill(
        60,
        140,
        155,
        alpha
      );
    }


    stroke(
      0,
      alpha
    );


    rect(
      frameX,
      y,

      boxWidth,
      boxHeight
    );
  }


  let firstBoundary =
    x +

    firstDividerFrame *
    (
      boxWidth +
      gap
    ) -

    gap / 2;


  let secondBoundary =
    x +

    secondDividerFrame *
    (
      boxWidth +
      gap
    ) -

    gap / 2;


  stroke(
    255,
    255,
    255,
    alpha
  );


  strokeWeight(3);


  line(
    firstBoundary,
    y - 3,

    firstBoundary,
    y +
    boxHeight +
    3
  );


  line(
    secondBoundary,
    y - 3,

    secondBoundary,
    y +
    boxHeight +
    3
  );


  pop();
}


function drawGuardFrameSection(
  x,
  y,

  baseStartup,
  baseRecovery,

  currentStartup,
  currentRecovery
) {
  let baseFixedTotal =
    baseStartup +
    baseRecovery;


  let currentFixedTotal =
    currentStartup +
    currentRecovery;


  push();


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(12);


  text(
    "BLOCK / GUARD",
    x,
    y
  );


  textSize(9);


  fill(190);


  text(
    "Reference " +
    baseStartup +
    " / HOLD / " +
    baseRecovery +
    " (" +
    baseFixedTotal +
    " + hold)",

    x + 95,
    y + 1
  );


  fill(255);


  text(
    "Current " +
    currentStartup +
    " / HOLD / " +
    currentRecovery +
    " (" +
    currentFixedTotal +
    " + hold)",

    x + 245,
    y + 1
  );


  pop();


  drawGuardFrameStrip(
    x,
    y + 22,

    baseStartup,
    baseRecovery,

    9,
    170
  );


  drawGuardFrameStrip(
    x,
    y + 40,

    currentStartup,
    currentRecovery,

    14,
    255
  );


  push();


  fill(205);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(8);


  text(
    "Startup        Active while held        Recovery",
    x,
    y + 62
  );


  pop();
}


function drawGuardFrameStrip(
  x,
  y,

  startup,
  recovery,

  height,
  alpha
) {
  let boxWidth = 13;

  let gap = 2;

  let currentX = x;


  push();


  for (
    let i = 0;
    i < startup;
    i++
  ) {
    fill(
      20,
      100,
      120,
      alpha
    );


    stroke(
      0,
      alpha
    );


    rect(
      currentX,
      y,

      boxWidth,
      height
    );


    currentX +=
      boxWidth +
      gap;
  }


  let startupBoundary =
    currentX -
    gap / 2;


  let holdWidth = 75;


  fill(
    170,
    80,
    255,
    alpha
  );


  stroke(
    0,
    alpha
  );


  rect(
    currentX,
    y,

    holdWidth,
    height
  );


  if (
    height >=
    12
  ) {
    fill(
      255,
      alpha
    );


    noStroke();


    textAlign(
      CENTER,
      CENTER
    );


    textSize(8);


    text(
      "HOLD",

      currentX +
      holdWidth / 2,

      y +
      height / 2
    );
  }


  currentX +=
    holdWidth +
    gap;


  let recoveryBoundary =
    currentX -
    gap / 2;


  for (
    let i = 0;
    i < recovery;
    i++
  ) {
    fill(
      60,
      140,
      155,
      alpha
    );


    stroke(
      0,
      alpha
    );


    rect(
      currentX,
      y,

      boxWidth,
      height
    );


    currentX +=
      boxWidth +
      gap;
  }


  stroke(
    255,
    255,
    255,
    alpha
  );


  strokeWeight(3);


  line(
    startupBoundary,
    y - 3,

    startupBoundary,
    y +
    height +
    3
  );


  line(
    recoveryBoundary,
    y - 3,

    recoveryBoundary,
    y +
    height +
    3
  );


  pop();
}


// ======================================================
// BOSS DEBUG
// ======================================================

function drawBossDebug() {
  let x = 20;
  let y = 65;

  let w = 290;
  let h = 215;


  drawDebugPanel(
    x,
    y,
    w,
    h
  );


  push();


  fill(255);

  noStroke();


  textAlign(
    LEFT,
    TOP
  );


  textSize(17);


  text(
    "BOSS DEBUG",
    x + 15,
    y + 15
  );


  textSize(13);


  text(
    "State: " +
    enemy.state,

    x + 15,
    y + 55
  );


  text(
    "Current attack: " +
    enemy.attackType,

    x + 15,
    y + 80
  );


  text(
    "Next attack: " +
    enemy.nextAttack,

    x + 15,
    y + 105
  );


  text(
    "State timer: " +
    enemy.attackTimer,

    x + 15,
    y + 130
  );


  text(
    "Hit registered: " +
    enemy.attackHasHit,

    x + 15,
    y + 155
  );


  pop();
}


function drawDebugTabLegend() {
  push();


  let y =
    height - 27;


  fill(
    0,
    0,
    0,
    165
  );


  noStroke();


  rect(
    175,
    y - 6,
    550,
    26,
    4
  );


  fill(255);


  textAlign(
    CENTER,
    CENTER
  );


  textSize(12);


  text(
    "[1] Hidden Stats   [2] Combat Frames   [3] Boss Debug",

    width / 2,
    y + 7
  );


  pop();
}


// ======================================================
// INPUT
// ======================================================

function mousePressed(
  event
) {
  if (
    phase ===
    "real"
  ) {
    handleRealWorldMousePress();


    return;
  }


  if (
    phase !==
    "dream" ||

    dreamResult !==
    "playing"
  ) {
    return;
  }


  if (
    event.button ===
    0
  ) {
    startAttack();
  }


  if (
    event.button ===
    2
  ) {
    guardRequested =
      true;


    if (
      player.guardState ===
      "none"
    ) {
      startGuard();
    }
  }
}


function mouseReleased(
  event
) {
  if (
    event.button ===
    2
  ) {
    guardRequested =
      false;


    if (
      phase ===
      "dream" &&

      dreamResult ===
      "playing"
    ) {
      if (
        player.guardState ===
        "startup" ||

        player.guardState ===
        "active"
      ) {
        beginGuardRecovery();
      }
    }
  }
}


function handleRealWorldMousePress() {
  if (
    timePeriodIndex >=
    TIME_PERIODS.length
  ) {
    return;
  }


  let buttons =
    getActivityButtons();


  for (
    let button of
    buttons
  ) {
    if (
      button.disabled
    ) {
      continue;
    }


    if (
      mouseX >=
      button.x &&

      mouseX <=
      button.x +
      button.w &&

      mouseY >=
      button.y &&

      mouseY <=
      button.y +
      button.h
    ) {
      chooseActivity(
        button.name
      );


      return;
    }
  }
}


function keyPressed() {
  if (
    phase ===
    "real"
  ) {
    if (
      key === "d" ||

      key === "D"
    ) {
      showRealWorldDebug =
        !showRealWorldDebug;


      return;
    }


    if (
      timePeriodIndex <
      TIME_PERIODS.length
    ) {
      let buttons =
        getActivityButtons();


      let number =
        Number(key);


      if (
        number >= 1 &&

        number <=
        buttons.length
      ) {
        let button =
          buttons[
            number - 1
          ];


        if (
          !button.disabled
        ) {
          chooseActivity(
            button.name
          );
        }
      }
    }


    else if (
      keyCode ===
      ENTER
    ) {
      startDreamWorld();
    }


    return;
  }


  if (
    key === "h" ||

    key === "H"
  ) {
    showDreamControls =
      !showDreamControls;


    return;
  }


  if (
    dreamResult ===
    "deathAnimation"
  ) {
    return;
  }


  if (
    dreamResult ===
    "victory" ||

    dreamResult ===
    "defeat"
  ) {
    if (
      keyCode ===
      ENTER
    ) {
      returnToRealWorld();
    }


    return;
  }


  if (
    keyCode ===
    KEY_SHIFT
  ) {
    startDodge();
  }


  if (
    keyCode ===
    KEY_F
  ) {
    startParry();
  }


  if (
    key === "1"
  ) {
    toggleDebugTab(1);
  }


  if (
    key === "2"
  ) {
    toggleDebugTab(2);
  }


  if (
    key === "3"
  ) {
    toggleDebugTab(3);
  }
}


function toggleDebugTab(
  tab
) {
  activeDebugTab =
    activeDebugTab === tab

    ? 0

    : tab;
}