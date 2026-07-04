const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const galerieBilder = document.querySelectorAll(".galerie img");

galerieBilder.forEach(function (bild) {
  bild.addEventListener("click", function () {
    lightboxImg.src = bild.src;
    lightbox.classList.add("aktiv");
  });
});

lightbox.addEventListener("click", function () {
  lightbox.classList.remove("aktiv");
});