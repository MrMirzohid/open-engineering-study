
// OPEN ENGINEERING STUDY

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("courseSearch");
  const courseCards = document.querySelectorAll(".course-card");

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();

    courseCards.forEach((card) => {
      const content = card.textContent.toLowerCase();

      card.style.display = content.includes(query)
        ? ""
        : "none";
    });
  });

  console.log("Open Engineering Study is ready!");
});
