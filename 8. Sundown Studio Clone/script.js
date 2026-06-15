const locomotiveScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

const imageDivEl = document.getElementById("fixedImage");
const elemContainerEl = document.getElementById("elemContainer");
const elemEl = document.querySelectorAll(".elem");

elemEl.forEach((elem) => {
  elem.addEventListener("mouseenter", (e) => {
    const newImageSrc = e.target.getAttribute("data-image");
    console.log(newImageSrc);
    imageDivEl.src = newImageSrc;
    console.log(imageDivEl);
    imageDivEl.style.display = "block";
  });
});
elemContainerEl.addEventListener("mouseleave", () => {
  imageDivEl.style.display = "none";
});

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  breakpoints: {
    // 768px and up: tablets portrait
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    // 1024px and up: tablets landscape / desktops
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});