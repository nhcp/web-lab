console.log("JS is connected! 🚀");

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("theme-btn");
  btn.addEventListener("click", () => {
    const current = document.body.getAttribute("data-theme");
    document.body.setAttribute("data-theme", current === "dark" ? "light" : "dark");
  });
});