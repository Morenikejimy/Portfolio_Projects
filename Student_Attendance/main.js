document.addEventListener("DOMContentLoaded", () => {
  const statusButtons = document.querySelectorAll(".status");

  statusButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("absent")) {
        button.classList.remove("absent");
        button.classList.add("present");
        button.textContent = "Present";
      } else {
        button.classList.remove("present");
        button.classList.add("absent");
        button.textContent = "Absent";
      }
    });
  });
});
