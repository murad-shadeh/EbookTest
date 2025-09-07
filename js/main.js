document.addEventListener("DOMContentLoaded", () => {
  // correct answers
  const correctAnswers = { q1: "c", q2: "b", q3: "c" };
  document.querySelectorAll(".hotspot").forEach((spot) => {
    const top = spot.dataset.top;
    const left = spot.dataset.left;
    if (top && left) {
      spot.style.top = `${top}%`;
      spot.style.left = `${left}%`;
    }
  });
  document.querySelectorAll(".hotspot").forEach((spot) => {
    spot.addEventListener("click", (e) => {
      const q = spot.dataset.question;
      const a = spot.dataset.answer;

      if (a === correctAnswers[q]) {
        spot.classList.remove("wrong");
        spot.classList.add("correct");
        showFeedback(spot, "Correct Answer");
      } else {
        spot.classList.remove("correct");
        spot.classList.add("wrong");
        showFeedback(spot, "Wrong Answer");
      }
    });
  });
});

function showFeedback(spot, text) {
  const rect = spot.getBoundingClientRect();
  const tip = document.createElement("div");
  tip.className = "feedback";
  tip.textContent = text;
  document.body.appendChild(tip);

  tip.style.left = rect.left + rect.width / 2 + "px";
  tip.style.top = rect.top - 10 + "px";

  setTimeout(() => {
    tip.remove();
  }, 1000);
}
