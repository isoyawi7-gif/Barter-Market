document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.querySelector(".wrapper");
  const menuBtn = document.querySelector(".menu-btn");
  const menu = document.getElementById("MenuItems");

  const setMenu = (open) => {
    menu.classList.toggle("active", open);
    menuBtn.setAttribute("aria-expanded", open);
  };

  const closeLogin = () => {
    wrapper.classList.remove("open", "active");
    wrapper.querySelectorAll("form").forEach((f) => f.reset());
  };

  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("active")));

  document.addEventListener("click", (e) => {
    if (!menuBtn.contains(e.target) && !menu.contains(e.target)) setMenu(false);
  });

  document.getElementById("loginBtn").addEventListener("click", () => {
    setMenu(false);
    wrapper.classList.add("open");
  });

  wrapper.querySelector(".icon-close").addEventListener("click", closeLogin);

  // click on the dark background closes the popup
  wrapper.addEventListener("click", (e) => {
    if (e.target === wrapper) closeLogin();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLogin();
  });

  wrapper.querySelector(".register-link").addEventListener("click", (e) => {
    e.preventDefault();
    wrapper.classList.add("active");
  });

  wrapper.querySelector(".login-link").addEventListener("click", (e) => {
    e.preventDefault();
    wrapper.classList.remove("active");
  });

  // Demo only: no account is checked or saved yet
  wrapper.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert(form.id === "loginForm" ? "Logged in! (demo)" : "Registered! (demo)");
      closeLogin();
    });
  });
});
