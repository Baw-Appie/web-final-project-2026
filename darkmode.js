function setDarkMode(enabled) {
  document.documentElement.classList.toggle("dark", enabled);
  document.querySelector(".theme-toggle").textContent = enabled ? "라이트 모드" : "다크 모드";
}

const savedTheme = localStorage.getItem("theme");
setDarkMode(savedTheme === "dark");

document.querySelector(".theme-toggle").addEventListener("click", () => {
  const isDarkMode = !document.documentElement.classList.contains("dark");
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  setDarkMode(isDarkMode);
});
