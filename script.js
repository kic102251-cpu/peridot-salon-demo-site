const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".global-nav");
const navigationLinks = document.querySelectorAll(".global-nav a");
const demoLinks = document.querySelectorAll(".demo-link");
const demoToast = document.querySelector(".demo-toast");
const year = document.querySelector("#current-year");

let toastTimer;

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "メニューを開く");
  navigation.classList.remove("is-open");
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(willOpen));
    menuButton.setAttribute(
      "aria-label",
      willOpen ? "メニューを閉じる" : "メニューを開く",
    );
    navigation.classList.toggle("is-open", willOpen);
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

demoLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("#reservation")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    if (!demoToast) return;
    demoToast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      demoToast.classList.remove("is-visible");
    }, 3200);
  });
});

if (year) {
  year.textContent = String(new Date().getFullYear());
}
