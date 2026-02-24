//*** NAVBAR JS ***//
/***** FINAL CLEAN NAVBAR JS *****/

const navbar = document.getElementById("navbar");
const toggle = document.getElementById("menu-toggle");
const navLinksBox = document.getElementById("nav-links");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

/* TOGGLE MOBILE MENU */
toggle.addEventListener("click", () => {
  navLinksBox.classList.toggle("open");
  toggle.classList.toggle("active");
});

/* SCROLL EFFECT */
window.addEventListener("scroll", () => {

  /* close mobile menu */
  navLinksBox.classList.remove("open");
  toggle.classList.remove("active");

  /* navbar shrink */
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  /* active link highlight */
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

});
//*** NAVBAR JS END ***//


//*** HERO SECTION JS ***//

// HERO STAGGER REVEAL

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".hero-item");

  items.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add("show");
    }, index * 140);
  });
});

//*** HERO SECTION JS END***//

//*** ABOUT ME SECTION JS ***//

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".about-item");

  items.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add("show");
    }, index * 120);
  });
});
//*** ABOUT ME SECTION JS END***//



//*** SELECTED PROJECT SECTION JS ***//

// SELECTED PROJECTS REVEAL
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".project-item");

  items.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add("show");
    }, i * 140);
  });
});

//*** SELECTED PROJECT SECTION JS END ***//


/* MOBILE TAP HOVER EFFECT */
document.querySelectorAll(".tap-hover").forEach(card => {

  card.addEventListener("touchstart", () => {
    card.classList.add("tap-active");
  });

  card.addEventListener("touchend", () => {
    setTimeout(() => card.classList.remove("tap-active"), 180);
  });

});



