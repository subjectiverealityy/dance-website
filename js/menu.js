function toggleMenu() {
  let menuIcon = document.querySelector(".menu-icon");
  let mobileMenu = document.querySelector(".menu-content ul")

  if (mobileMenu.style.display === "flex") {
    mobileMenu.style.display = "none";
  } else {
    mobileMenu.style.display = "flex";
  }
}
