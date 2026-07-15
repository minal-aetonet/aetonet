/* Services page FAQ accordion. */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const answer = document.getElementById(button.getAttribute("aria-controls"));
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      if (answer) answer.style.maxHeight = expanded ? "0px" : `${answer.scrollHeight}px`;
    });
  });
});
