let health = 15;
let armor = 2;
let ap = 3;
let startingAP = 3;
let activeProfile = "selene";
let rollHistory = [];

const championProfiles = {
  selene: {
    name: "Selene",
    icon: "☾",
    health: 15,
    armor: 2,
    ap: 3,
    attributes: {
      might: 1,
      speed: 4,
      resolve: 2,
      focus: 5,
      influence: 3
    },
    passiveTitle: "Passive — Calculated Future",
    passiveText: "Once per turn, after a D20 roll, you may increase or decrease the result by 1.",
    basic: "Basic Attack: 1 AP → 1 Damage",
    signatureName: "Command Reality",
    signatureAttribute: "focus",
    signatureDifficulty: 17,
    signatureCost: 2
  },
  mark: {
    name: "Mark",
    icon: "⚔",
    health: 18,
    armor: 2,
    ap: 2,
    attributes: {
      might: 5,
      speed: 2,
      resolve: 4,
      focus: 1,
      influence: 3
    },
    passiveTitle: "Passive — Berserker Spirit",
    passiveText: "When Mark is below half health, gain +1 AP and add +2 Might to all Might checks.",
    basic: "Basic Attack: 1 AP → 1 Damage",
    signatureName: "Rage Surge",
    signatureAttribute: "might",
    signatureDifficulty: 18,
    signatureCost: 2
  },
  custom: {
    name: "Custom Champion",
    icon: "♙",
    health: 20,
    armor: 0,
    ap: 6,
    attributes: {
      might: 3,
      speed: 3,
      resolve: 3,
      focus: 3,
      influence: 3
    },
    passiveTitle: "Passive — Custom",
    passiveText: "Use this slot for testing a custom Champion.",
    basic: "Basic Attack: 1 AP → 1 Damage",
    signatureName: "Signature Ability",
    signatureAttribute: "focus",
    signatureDifficulty: 17,
    signatureCost: 2
  }
};

let attributes = { ...championProfiles.selene.attributes };

function setText(id, value) {
  document.getElementById(id).innerText = value;
}

function getActiveProfile() {
  return championProfiles[activeProfile];
}

function loadChampionProfile() {
  activeProfile = document.getElementById("championSelect").value;
  resetGame();
}

function updateChampionInfo() {
  const profile = getActiveProfile();
  setText("championIcon", profile.icon);
  setText("championPassiveTitle", profile.passiveTitle);
  setText("championPassiveText", profile.passiveText);
  setText("championBasic", profile.basic);
  setText("signatureName", profile.signatureName);
  setText("signatureText", profile.signatureCost + " AP • " + capitalize(profile.signatureAttribute) + " " + profile.signatureDifficulty);
}

function updateDisplay() {
  setText("health", health);
  setText("armor", armor);
  setText("ap", ap);
  for (const attribute in attributes) {
    setText(attribute, attributes[attribute]);
  }

  updateChampionInfo();
}

function clearRoll() {
  const resultBox = document.getElementById("rollResult");
  const formulaBox = document.getElementById("rollFormula");

  resultBox.className = "";
  resultBox.innerText = "Tap an attribute to roll";
  formulaBox.innerText = "d20 + attribute = total";
}

function changeHealth(amount) {
  health += amount;
  if (health < 0) health = 0;
  setText("health", health);
}

function changeArmor(amount) {
  armor += amount;
  if (armor < 0) armor = 0;
  setText("armor", armor);
}

function changeAP(amount) {
  ap += amount;
  if (ap < 0) ap = 0;
  setText("ap", ap);
}

function changeAttribute(attribute, amount) {
  attributes[attribute] += amount;
  if (attributes[attribute] < 0) attributes[attribute] = 0;
  setText(attribute, attributes[attribute]);
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function rollAttribute(attribute, difficulty = null, label = null) {
  const roll = Math.floor(Math.random() * 20) + 1;
  const bonus = attributes[attribute];
  const total = roll + bonus;
  const name = label || capitalize(attribute);
  const resultBox = document.getElementById("rollResult");
  const formulaBox = document.getElementById("rollFormula");

  resultBox.className = "";

  let status = "";
  if (roll === 20) {
    resultBox.classList.add("nat20");
    status = "NAT 20!";
  } else if (roll === 1) {
    resultBox.classList.add("nat1");
    status = "NAT 1!";
  } else if (difficulty !== null && total >= difficulty) {
    resultBox.classList.add("success");
    status = "SUCCESS!";
  } else if (difficulty !== null) {
    resultBox.classList.add("fail");
    status = "FAIL";
  }

  resultBox.innerText = (status ? status + " " : "") + name + " Total: " + total;
  formulaBox.innerText = "d20 roll " + roll + " + " + capitalize(attribute) + " " + bonus + " = " + total + (difficulty ? " vs " + difficulty : "");

  addRollHistory(name + ": " + roll + " + " + bonus + " = " + total + (difficulty ? " vs " + difficulty : ""));
}

function rollSignature() {
  const profile = getActiveProfile();

  if (ap < profile.signatureCost) {
    const resultBox = document.getElementById("rollResult");
    resultBox.className = "fail";
    resultBox.innerText = "Not enough AP for " + profile.signatureName;
    document.getElementById("rollFormula").innerText = "Need " + profile.signatureCost + " AP";
    return;
  }

  ap -= profile.signatureCost;
  setText("ap", ap);
  rollAttribute(profile.signatureAttribute, profile.signatureDifficulty, profile.signatureName);
}

function addRollHistory(entry) {
  rollHistory.unshift(entry);
  rollHistory = rollHistory.slice(0, 3);
  document.getElementById("rollHistory").innerHTML = rollHistory.join("<br>");
}

function nextTurn() {
  ap = startingAP;
  updateDisplay();
}

function resetGame() {
  const profile = getActiveProfile();

  health = profile.health;
  armor = profile.armor;
  ap = profile.ap;
  startingAP = profile.ap;
  attributes = { ...profile.attributes };
  rollHistory = [];

  updateDisplay();
  clearRoll();
  setText("rollHistory", "No rolls yet.");
}

function newGame() {
  resetGame();
}

function toggleMenu(){
 const menu = document.getElementById("menuDropdown");
 menu.style.display = menu.style.display === "block" ? "none" : "block";
}



const cardDatabase = [
  { name: "Selene", type: "Champion", cost: "Champion", attribute: "Focus", text: "Health 15 • Armor 2 • AP 3. Might 1, Speed 4, Resolve 2, Focus 5, Influence 3. Passive — Calculated Future: Once per turn, after a D20 roll, you may increase or decrease the result by 1. Basic Attack: 1 AP → 1 Damage." },
  { name: "Mark", type: "Champion", cost: "Champion", attribute: "Might", text: "Health 18 • Armor 2 • AP 2. Might 5, Speed 2, Resolve 4, Focus 1, Influence 3. Passive — Berserker Spirit: When Mark is below half health, gain +1 AP and add +2 Might to all Might checks. Basic Attack: 1 AP → 1 Damage." },
  { name: "Influence Champion", type: "Champion", cost: "Champion Concept", attribute: "Influence", text: "Leadership and Ally synergy archetype. Locked passive: Your Ally limit is increased by 1." },
  { name: "Resolve Champion", type: "Champion", cost: "Champion Concept", attribute: "Resolve", text: "Defensive archetype concept focused on armor, protection, endurance, and stabilizing after damage." },
  { name: "Speed Champion", type: "Champion", cost: "Champion Concept", attribute: "Speed", text: "Tempo archetype concept focused on quick actions, evasive plays, and extra movement-style advantages." },

  { name: "Arcane Surge", type: "Signature Technique", cost: "1 AP", attribute: "Focus 12", text: "Success: Gain +2 AP until end of turn. Nat 20: Gain +3 AP until end of turn and draw 1 card. Nat 1: Exhaust 1 AP." },
  { name: "Arcane Calculation", type: "Signature Technique", cost: "1 AP", attribute: "Focus 14", text: "Success: Look at the top 3 cards of your deck. Add 1 to your hand and put the rest on the bottom. Nat 20: Draw 2 cards and your next Technique costs 1 less AP. Nat 1: Exhaust 1 AP." },
  { name: "Foresight Mastery", type: "Signature Technique", cost: "2 AP", attribute: "Focus 15", text: "Success: Draw 1 card. Your next D20 roll this turn gains +3. Nat 20: Draw 2 cards and you may change one D20 result by +3 or -3. Nat 1: Exhaust 1 AP." },
  { name: "Berserker Rampage", type: "Signature Technique", cost: "3 AP", attribute: "Might 16", text: "Success: Make 2 Basic Attacks. The second attack gains +1 damage. Nat 20: Make 3 Basic Attacks and gain +1 AP. Nat 1: Take 2 damage." },
  { name: "Titan Strike", type: "Signature Technique", cost: "2 AP", attribute: "Might 14", text: "Success: Deal Basic Attack +2 damage. Nat 20: Deal Basic Attack +4 damage that cannot be reduced. Nat 1: Your Basic Attack deals -2 damage until end of next turn." },
  { name: "Unbreakable Will", type: "Signature Technique", cost: "1 AP", attribute: "Might 12", text: "Success: Gain +2 Armor until your next turn. Your next Basic Attack gains +1 damage. Nat 20: Gain +3 Armor and make a Basic Attack for 0 AP. Nat 1: Armor is reduced to 0 until your next turn." },
  { name: "Command Reality", type: "Signature Technique", cost: "2 AP", attribute: "Focus 17", text: "A high-difficulty Focus finisher used by Selene. Roll Focus to bend the outcome of the turn." },
  { name: "Rage Surge", type: "Signature Technique", cost: "2 AP", attribute: "Might 18", text: "A high-difficulty Might finisher used by Mark. Roll Might to push through explosive combat damage." },
  { name: "Signature Ability Template", type: "Signature Technique", cost: "2 AP", attribute: "Any Attribute 17", text: "Template card for testing new Champion signature effects with Success, Nat 20, and Nat 1 panels." },

  { name: "Archmage’s Staff", type: "Weapon", cost: "5 AP", attribute: "Legendary Weapon • +3 Focus", text: "When you succeed on a Focus Technique, your next Technique this turn costs 0 AP." },
  { name: "Spellweaver Wand", type: "Weapon", cost: "4 AP", attribute: "+2 Focus", text: "After you use a Signature Technique, draw 1 card." },
  { name: "Runebound Blade", type: "Weapon", cost: "3 AP", attribute: "+1 Basic • +1 Focus", text: "Once per turn, you may look at the top card of your deck." },
  { name: "Arcane Dagger", type: "Weapon", cost: "2 AP", attribute: "+1 Focus", text: "After you win a Focus check, draw 1 card then discard 1 card." },
  { name: "Bloodfang Blade", type: "Weapon", cost: "3 AP", attribute: "+1 Basic", text: "When you defeat an Ally, heal 2 Health." },
  { name: "Titan Hammer", type: "Weapon", cost: "4 AP", attribute: "+2 Might", text: "Your Might Signature Techniques deal +1 damage." },
  { name: "Warrior’s Gauntlets", type: "Weapon", cost: "2 AP", attribute: "+1 Might", text: "After you win a Might check, gain +1 AP until end of turn." },
  { name: "Champion’s Greatblade", type: "Weapon", cost: "5 AP", attribute: "Legendary Weapon • +3 Basic", text: "After you succeed on a Might Technique, make one Basic Attack for 0 AP." },

  { name: "Third Eye", type: "Relic", cost: "2 AP", attribute: "+1 Focus", text: "Passive: Your maximum hand size is increased by 1." },
  { name: "Archmage’s Tome", type: "Relic", cost: "5 AP", attribute: "Legendary Relic • +3 Focus", text: "Passive: At the start of your turn, draw 1 card." },
  { name: "Probability Engine", type: "Relic", cost: "5 AP", attribute: "Legendary Relic", text: "Passive: Once per turn, before making a Focus roll, declare a number. If the D20 lands on that number, treat it as a natural 20." },
  { name: "Mindblade Crystal", type: "Relic", cost: "3 AP", attribute: "+1 Focus", text: "Passive: Your Basic Attack gains +1 damage for every 2 cards in your hand." },
  { name: "Might Relic Concept", type: "Relic", cost: "Varies", attribute: "Might", text: "Placeholder for Might-focused relics that increase attack pressure, power checks, or combat rewards." },
  { name: "Universal Relic Concept", type: "Relic", cost: "Varies", attribute: "Universal", text: "Placeholder for relics that can support any Champion without requiring a specific attribute identity." },
  { name: "Legendary Relic Template", type: "Relic", cost: "5+ AP", attribute: "Legendary", text: "Template for powerful build-around relics. Usually high AP cost with a once-per-turn or passive game-shaping effect." },
  { name: "Passive Relic Template", type: "Relic", cost: "Varies", attribute: "Passive", text: "Template for relics that sit in play and continuously modify stats, hand size, dice rolls, or AP economy." },

  { name: "Inspiring Bard", type: "Ally", cost: "2 AP", attribute: "Health 2", text: "Once per turn, after you succeed on a roll, gain 1 AP." },
  { name: "Royal Advisor", type: "Ally", cost: "3 AP", attribute: "Health 3", text: "Your Signature Technique difficulties are reduced by 1." },
  { name: "Scout", type: "Ally", cost: "1 AP", attribute: "Health 1", text: "When Scout enters play, draw 1 card then discard 1 card." },
  { name: "Oracle", type: "Ally", cost: "3 AP", attribute: "Health 2", text: "At the start of your turn, look at the top 2 cards of your deck. You may reorder them." },
  { name: "Time Mage", type: "Ally", cost: "3 AP", attribute: "Health 2", text: "Support Ally concept focused on tempo, AP timing, and roll manipulation." },

  { name: "Universal Technique 1", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 2", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 3", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 4", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 5", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 6", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 7", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 8", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 9", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Universal Technique 10", type: "Technique", cost: "Varies", attribute: "Universal", text: "General-use Technique concept for any Champion. Use this slot for simple AP, draw, or combat effects." },
  { name: "Focus Technique 1", type: "Technique", cost: "Varies", attribute: "Focus", text: "Focus Technique concept for card draw, filtering, roll adjustment, or AP setup." },
  { name: "Focus Technique 2", type: "Technique", cost: "Varies", attribute: "Focus", text: "Focus Technique concept for card draw, filtering, roll adjustment, or AP setup." },
  { name: "Focus Technique 3", type: "Technique", cost: "Varies", attribute: "Focus", text: "Focus Technique concept for card draw, filtering, roll adjustment, or AP setup." },
  { name: "Focus Technique 4", type: "Technique", cost: "Varies", attribute: "Focus", text: "Focus Technique concept for card draw, filtering, roll adjustment, or AP setup." },
  { name: "Focus Technique 5", type: "Technique", cost: "Varies", attribute: "Focus", text: "Focus Technique concept for card draw, filtering, roll adjustment, or AP setup." },
  { name: "Might Technique 1", type: "Technique", cost: "Varies", attribute: "Might", text: "Might Technique concept for damage, armor breaking, Basic Attack bonuses, or combat momentum." },
  { name: "Might Technique 2", type: "Technique", cost: "Varies", attribute: "Might", text: "Might Technique concept for damage, armor breaking, Basic Attack bonuses, or combat momentum." },
  { name: "Might Technique 3", type: "Technique", cost: "Varies", attribute: "Might", text: "Might Technique concept for damage, armor breaking, Basic Attack bonuses, or combat momentum." },
  { name: "Might Technique 4", type: "Technique", cost: "Varies", attribute: "Might", text: "Might Technique concept for damage, armor breaking, Basic Attack bonuses, or combat momentum." },
  { name: "Might Technique 5", type: "Technique", cost: "Varies", attribute: "Might", text: "Might Technique concept for damage, armor breaking, Basic Attack bonuses, or combat momentum." },

  { name: "Focus Reaction 1", type: "Reaction", cost: "Varies", attribute: "Focus", text: "Focus Reaction concept for rerolls, prevention, timing tricks, or modifying a D20 result." },
  { name: "Focus Reaction 2", type: "Reaction", cost: "Varies", attribute: "Focus", text: "Focus Reaction concept for rerolls, prevention, timing tricks, or modifying a D20 result." },
  { name: "Focus Reaction 3", type: "Reaction", cost: "Varies", attribute: "Focus", text: "Focus Reaction concept for rerolls, prevention, timing tricks, or modifying a D20 result." },
  { name: "Focus Reaction 4", type: "Reaction", cost: "Varies", attribute: "Focus", text: "Focus Reaction concept for rerolls, prevention, timing tricks, or modifying a D20 result." },
  { name: "Focus Reaction 5", type: "Reaction", cost: "Varies", attribute: "Focus", text: "Focus Reaction concept for rerolls, prevention, timing tricks, or modifying a D20 result." },
  { name: "Influence Card 1", type: "Technique", cost: "Varies", attribute: "Influence", text: "Influence card concept for Ally synergy, leadership bonuses, or enabling Allies to attack through Champion identity." },
  { name: "Influence Card 2", type: "Technique", cost: "Varies", attribute: "Influence", text: "Influence card concept for Ally synergy, leadership bonuses, or enabling Allies to attack through Champion identity." },
  { name: "Influence Card 3", type: "Technique", cost: "Varies", attribute: "Influence", text: "Influence card concept for Ally synergy, leadership bonuses, or enabling Allies to attack through Champion identity." },
  { name: "Removal Action 1", type: "Action", cost: "Varies", attribute: "Universal", text: "Removal action concept for defeating, exhausting, bouncing, or weakening an opposing card." },
  { name: "Removal Action 2", type: "Action", cost: "Varies", attribute: "Universal", text: "Removal action concept for defeating, exhausting, bouncing, or weakening an opposing card." },
  { name: "Removal Action 3", type: "Action", cost: "Varies", attribute: "Universal", text: "Removal action concept for defeating, exhausting, bouncing, or weakening an opposing card." }
];

let diceHistory = [];

function pageIds() {
  return ["trackerPage", "rulesPage", "cardDatabasePage", "championLibraryPage", "diceTrayPage"];
}

function showPage(pageId) {
  pageIds().forEach(id => {
    const page = document.getElementById(id);
    if (!page) return;
    if (id === pageId) {
      page.style.display = page.classList.contains("rules-page") && window.matchMedia("(orientation: landscape)").matches ? "grid" : "block";
    } else {
      page.style.display = "none";
    }
  });
  document.getElementById("menuDropdown").style.display = "none";
}

function showTracker(){
  showPage("trackerPage");
}

function showRules(){
  showPage("rulesPage");
}

function showCardDatabase(){
  showPage("cardDatabasePage");
  renderCardDatabase();
}

function showChampionLibrary(){
  showPage("championLibraryPage");
  renderChampionLibrary();
}

function showDiceTray(){
  showPage("diceTrayPage");
}

function renderCardDatabase() {
  const list = document.getElementById("cardDatabaseList");
  if (!list) return;

  const search = (document.getElementById("cardSearch")?.value || "").toLowerCase();
  const filter = document.getElementById("cardTypeFilter")?.value || "all";

  const matches = cardDatabase.filter(card => {
    const text = (card.name + " " + card.type + " " + card.attribute + " " + card.text).toLowerCase();
    return (filter === "all" || card.type === filter) && text.includes(search);
  });

  list.innerHTML = matches.map(card => `
    <article class="database-card" onclick="selectCard('${card.name.replace(/'/g, "\\'")}')">
      <div class="card-thumb-wrap">${card.image ? `<img src="${card.image}" alt="${card.name} card image" />` : ""}</div>
      <div class="card-topline"><span>${card.cost}</span><b>${card.type}</b></div>
      <h3>${card.name}</h3>
      <small>${card.attribute}</small>
      <p>${card.text}</p>
    </article>
  `).join("") || `<p class="empty-state">No cards found.</p>`;
}

function selectCard(cardName) {
  const card = cardDatabase.find(item => item.name === cardName);
  const preview = document.getElementById("selectedCardView");
  if (!card || !preview) return;

  preview.innerHTML = `
    <div class="selected-card-layout text-only-card-layout">
      <div class="selected-card-details">
        <div class="card-topline"><span>${card.cost}</span><b>${card.type}</b></div>
        <h3>${card.name}</h3>
        <small>${card.attribute}</small>
        <p>${card.text}</p>
      </div>
    </div>
  `;
  preview.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderChampionLibrary() {
  const list = document.getElementById("championLibraryList");
  if (!list) return;

  list.innerHTML = Object.entries(championProfiles).map(([key, champ]) => `
    <article class="champion-library-card">
      <div class="library-champion-head">
        <span>${champ.icon}</span>
        <div><h3>${champ.name}</h3><small>${champ.signatureName}</small></div>
      </div>
      <div class="mini-stat-line"><b>Health</b><span>${champ.health}</span><b>Armor</b><span>${champ.armor}</span><b>AP</b><span>${champ.ap}</span></div>
      <div class="mini-attributes">
        <span>✊ ${champ.attributes.might}</span>
        <span>➤ ${champ.attributes.speed}</span>
        <span>⬟ ${champ.attributes.resolve}</span>
        <span>◉ ${champ.attributes.focus}</span>
        <span>♛ ${champ.attributes.influence}</span>
      </div>
      <strong>${champ.passiveTitle}</strong>
      <p>${champ.passiveText}</p>
      <button onclick="loadChampionFromLibrary('${key}')">Load Champion</button>
    </article>
  `).join("");
}

function loadChampionFromLibrary(profileKey) {
  activeProfile = profileKey;
  document.getElementById("championSelect").value = profileKey;
  resetGame();
  showTracker();
}

function rollDie(sides) {
  const roll = Math.floor(Math.random() * sides) + 1;
  const result = `D${sides}: ${roll}`;
  setText("diceResult", result);
  setText("diceFormula", `Rolled 1d${sides}`);
  addDiceHistory(result);
}

function rollDiceTrayAttribute() {
  const attribute = document.getElementById("diceAttribute").value;
  const difficultyValue = document.getElementById("diceDifficulty").value;
  const difficulty = difficultyValue ? Number(difficultyValue) : null;
  const roll = Math.floor(Math.random() * 20) + 1;
  const bonus = attributes[attribute] || 0;
  const total = roll + bonus;
  let status = "";

  if (roll === 20) status = "NAT 20! ";
  else if (roll === 1) status = "NAT 1! ";
  else if (difficulty !== null) status = total >= difficulty ? "SUCCESS! " : "FAIL. ";

  const result = `${status}${capitalize(attribute)} Total: ${total}`;
  setText("diceResult", result);
  setText("diceFormula", `d20 roll ${roll} + ${capitalize(attribute)} ${bonus} = ${total}${difficulty !== null ? " vs " + difficulty : ""}`);
  addDiceHistory(`${capitalize(attribute)}: ${roll} + ${bonus} = ${total}${difficulty !== null ? " vs " + difficulty : ""}`);
}

function addDiceHistory(entry) {
  diceHistory.unshift(entry);
  diceHistory = diceHistory.slice(0, 5);
  document.getElementById("diceHistory").innerHTML = diceHistory.join("<br>");
}

window.onload = function() {
  document.getElementById("championSelect").value = activeProfile;
  resetGame();
  renderCardDatabase();
  renderChampionLibrary();
  showTracker();
};
