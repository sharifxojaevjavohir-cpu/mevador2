const btn = document.getElementById("toggleBtn");


if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
  btn.innerText = "☀️ Light Mode";
}

btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btn.innerText = "☀️ Light Mode";
    localStorage.setItem("mode", "dark");
  } else {
    btn.innerText = "🌙 Dark Mode";
    localStorage.setItem("mode", "light");
  }
});
