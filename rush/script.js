const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const memberCards = document.querySelectorAll(".member-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const role = btn.dataset.role;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    memberCards.forEach((card) => {
      if (role === "all" || card.dataset.member === role) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});
