"use strict";

const responses = [
  {
    id: "last-frost",
    text: "Check whether average last-frost dates have been shifting earlier over the decades.",
    correct: "strong",
    reason: "It examines a long-term pattern rather than a single season."
  },
  {
    id: "cold-events",
    text: "Note whether extreme cold events are becoming less frequent, even though they still happen.",
    correct: "strong",
    reason: "Changes in the frequency of events over time can reveal a climate trend."
  },
  {
    id: "less-snow",
    text: "Point out that it snowed less than usual last winter.",
    correct: "weak",
    reason: "One winter is weather; a single season does not establish a climate trend."
  },
  {
    id: "temperature-trends",
    text: "Look at temperature trends over the past 30+ years, not just this season.",
    correct: "strong",
    reason: "Climate is identified through long-term patterns, commonly measured across decades."
  },
  {
    id: "science-settled",
    text: "Tell them the science is settled and they’re wrong.",
    correct: "weak",
    reason: "This does not offer evidence or help the other person understand weather and climate."
  },
  {
    id: "global-trend",
    text: "Compare this winter to the global average trend, not just local conditions.",
    correct: "strong",
    reason: "A broader, long-term comparison provides stronger evidence than one local event."
  },
  {
    id: "hot-summer",
    text: "Bring up this year’s hot, dry summer as proof instead.",
    correct: "weak",
    reason: "Replacing one isolated weather event with another does not demonstrate a climate trend."
  },
  {
    id: "forecast",
    text: "Mention that next year is forecast to be warmer.",
    correct: "weak",
    reason: "A short-term forecast is not the same as evidence of a long-term climate pattern."
  }
];

const bank = document.querySelector("#card-bank");
const strongList = document.querySelector("#strong-list");
const weakList = document.querySelector("#weak-list");
const checkButton = document.querySelector("#check-button");
const resetButton = document.querySelector("#reset-button");
const feedback = document.querySelector("#feedback");
const scoreText = document.querySelector("#score-text");
const feedbackText = document.querySelector("#feedback-text");
const liveRegion = document.querySelector("#live-region");
const remainingCount = document.querySelector("#remaining-count");
const zones = [...document.querySelectorAll("[data-zone]")];
let draggedCard = null;

function cardTemplate(item) {
  const article = document.createElement("article");
  article.className = "response-card";
  article.id = `card-${item.id}`;
  article.dataset.id = item.id;
  article.draggable = true;
  article.innerHTML = `
    <p>${item.text}</p>
    <div class="card-controls">
      <label for="select-${item.id}">Place in:</label>
      <select id="select-${item.id}" aria-label="Choose a category for: ${item.text.replace(/"/g, "&quot;")}">
        <option value="unassigned">Not yet placed</option>
        <option value="strong">Strong Indicators</option>
        <option value="weak">Weak Indicators</option>
      </select>
    </div>
    <div class="status" aria-live="polite"></div>`;

  article.addEventListener("dragstart", () => {
    draggedCard = article;
    article.classList.add("dragging");
  });
  article.addEventListener("dragend", () => {
    draggedCard = null;
    article.classList.remove("dragging");
    zones.forEach(zone => zone.classList.remove("drag-over"));
  });
  article.querySelector("select").addEventListener("change", event => {
    moveCard(article, event.target.value, true);
  });
  return article;
}

function getContainer(zone) {
  if (zone === "strong") return strongList;
  if (zone === "weak") return weakList;
  return bank;
}

function moveCard(card, zone, announce = false) {
  const target = getContainer(zone);
  target.append(card);
  card.querySelector("select").value = zone;
  clearCardFeedback(card);
  feedback.hidden = true;
  updateCounts();
  if (announce) {
    const label = zone === "strong" ? "Strong Indicators" : zone === "weak" ? "Weak Indicators" : "Responses to sort";
    liveRegion.textContent = `Moved response to ${label}.`;
  }
}

function clearCardFeedback(card) {
  card.classList.remove("correct", "incorrect");
  card.querySelector(".status").textContent = "";
}

function zoneOf(card) {
  const parentId = card.parentElement.id;
  if (parentId === "strong-list") return "strong";
  if (parentId === "weak-list") return "weak";
  return "unassigned";
}

function updateCounts() {
  const remaining = bank.children.length;
  remainingCount.textContent = `${remaining} remaining`;
  document.querySelector("#strong-zone .zone-count").textContent = strongList.children.length;
  document.querySelector("#weak-zone .zone-count").textContent = weakList.children.length;
  checkButton.disabled = remaining > 0;
}

function setupDropZone(zoneElement) {
  zoneElement.addEventListener("dragover", event => {
    event.preventDefault();
    zoneElement.classList.add("drag-over");
  });
  zoneElement.addEventListener("dragleave", event => {
    if (!zoneElement.contains(event.relatedTarget)) zoneElement.classList.remove("drag-over");
  });
  zoneElement.addEventListener("drop", event => {
    event.preventDefault();
    zoneElement.classList.remove("drag-over");
    if (draggedCard) moveCard(draggedCard, zoneElement.dataset.zone, true);
  });
}

function checkAnswers() {
  let correctCount = 0;
  responses.forEach(item => {
    const card = document.querySelector(`#card-${item.id}`);
    const answer = zoneOf(card);
    const status = card.querySelector(".status");
    if (answer === item.correct) {
      correctCount += 1;
      card.classList.add("correct");
      card.classList.remove("incorrect");
      status.textContent = "Correct";
    } else {
      card.classList.add("incorrect");
      card.classList.remove("correct");
      status.textContent = `Not quite. ${item.reason}`;
    }
  });

  scoreText.textContent = `You sorted ${correctCount} of ${responses.length} responses correctly.`;
  feedbackText.textContent = correctCount === responses.length
    ? "Well done. Strong indicators rely on long-term trends and broad patterns; weak indicators rely on isolated events, short-term predictions, or an unhelpful approach."
    : "Remember: climate is described through long-term trends and patterns. A single cold winter, hot summer, or short-term forecast is weather—not enough evidence by itself.";
  feedback.hidden = false;
  feedback.focus();
  liveRegion.textContent = scoreText.textContent;
}

function resetActivity() {
  responses.forEach(item => {
    const card = document.querySelector(`#card-${item.id}`);
    moveCard(card, "unassigned");
  });
  feedback.hidden = true;
  document.querySelector("#answer-summary").open = false;
  liveRegion.textContent = "The activity has been reset.";
  bank.querySelector("select")?.focus();
}

function fillReasoning() {
  const strongSummary = document.querySelector("#strong-summary");
  const weakSummary = document.querySelector("#weak-summary");
  responses.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${item.text}</strong> ${item.reason}`;
    (item.correct === "strong" ? strongSummary : weakSummary).append(li);
  });
}

function init() {
  responses.forEach(item => bank.append(cardTemplate(item)));
  document.querySelectorAll(".drop-zone").forEach(setupDropZone);
  setupDropZone(bank);
  checkButton.addEventListener("click", checkAnswers);
  resetButton.addEventListener("click", resetActivity);
  fillReasoning();
  updateCounts();
}

init();
