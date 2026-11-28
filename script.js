const screenNames = {
  dashboard: "Overview",
  schedule: "Household schedule",
  conflicts: "AI conflicts",
  suggestions: "Suggestions",
  review: "Review changes",
  explanation: "Why this suggestion?",
  preferences: "AI preferences"
};

const screens = [...document.querySelectorAll(".screen")];
const navButtons = [...document.querySelectorAll(".nav-item[data-screen]")];

function showScreen(name) {
  screens.forEach(s => s.classList.toggle("active", s.id === name));
  navButtons.forEach(b => b.classList.toggle("active", b.dataset.screen === name));
  document.getElementById("crumb").textContent = screenNames[name] || "Overview";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(b =>
  b.addEventListener("click", () => showScreen(b.dataset.screen))
);

document.querySelectorAll("[data-go]").forEach(b =>
  b.addEventListener("click", () => showScreen(b.dataset.go))
);

const toast = document.getElementById("toast");
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.getElementById("detectBtn").addEventListener("click", () => {
  notify("Demo check complete: 1 possible routine overlap found.");
  showScreen("conflicts");
});

document.getElementById("keepRoutine").addEventListener("click", () => {
  notify("Current routine kept. No changes made.");
  showScreen("dashboard");
});

function selectedChoice() {
  return document.querySelector('input[name="choice"]:checked')?.value || "delay";
}

function updateReview() {
  const choice = selectedChoice();

  const data = {
    delay: {
      title: "Delay the living-room changes",
      desc: "Proposed timing adjustment for Evening comfort",
      light: "8:00 PM",
      ac: "8:00 PM",
      reason: "Both changes are delayed until the planned study session ends."
    },
    lights: {
      title: "Adjust lighting only",
      desc: "Keep study-friendly lighting and delay the AC change",
      light: "7:00 PM · soft",
      ac: "8:00 PM",
      reason: "The lighting remains at a comfortable study level while the AC change is delayed."
    },
    keep: {
      title: "Keep the current routine",
      desc: "No changes to Evening comfort",
      light: "7:00 PM",
      ac: "7:00 PM",
      reason: "You chose to keep the existing automation. No changes will be applied."
    }
  }[choice];

  document.getElementById("reviewTitle").textContent = data.title;
  document.getElementById("reviewDescription").textContent = data.desc;
  document.getElementById("lightTime").textContent = data.light;
  document.getElementById("acTime").textContent = data.ac;
  document.getElementById("reviewReason").textContent = data.reason;
  document.getElementById("approvalMessage").textContent = "";
}

document.querySelectorAll('input[name="choice"]').forEach(input => {
  input.addEventListener("change", () => {
    document.querySelectorAll(".suggestion-card").forEach(card =>
      card.classList.toggle("selected", card.contains(input))
    );
    updateReview();
  });
});

document.querySelectorAll(".suggestion-card").forEach(card => {
  card.addEventListener("click", () => {
    const radio = card.querySelector("input");
    radio.checked = true;
    radio.dispatchEvent(new Event("change"));
  });
});

document.getElementById("editChoice").addEventListener("click", () => {
  notify("Demo edit: choose another alternative to customise the proposed change.");
});

document.getElementById("approveBtn").addEventListener("click", () => {
  const choice = selectedChoice();
  const message = choice === "keep"
    ? "You confirmed the existing routine. No changes were made."
    : "Demo approval recorded. The proposed routine would now be updated.";

  document.getElementById("approvalMessage").textContent = message;
  notify(message);
});

document.getElementById("resetDemo").addEventListener("click", () => {
  document.querySelector('input[name="choice"][value="delay"]').checked = true;

  document.querySelectorAll(".suggestion-card").forEach((card, i) =>
    card.classList.toggle("selected", i === 0)
  );

  updateReview();
  document.getElementById("approvalMessage").textContent = "";
  notify("Demo restored to its original state.");
});

document.querySelectorAll("[data-feedback]").forEach(b => {
  b.addEventListener("click", () => {
    document.getElementById("feedbackMessage").textContent =
      b.dataset.feedback === "yes"
        ? "Thank you. Your feedback is recorded in this demo."
        : "Thanks. This concept needs a clearer explanation.";

    notify("Feedback received in this demo.");
  });
});

updateReview();
