const nav = document.querySelector(".fa-bars");
const menu = document.querySelector(".toggle-menu");
const close = document.querySelector(".close");

nav.addEventListener('click', () => {
        menu.classList.toggle('hide');
    });

close.addEventListener("click", () => {
  menu.classList.add("hide");
});
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !nav.contains(e.target)) {
    menu.classList.add("hide");
  }
});

 const button = document.querySelector(".fa-arrow-up");

  window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
      button.classList.add("show");
    } else {
      button.classList.remove("show");
    }
  };

  button.onclick = function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };