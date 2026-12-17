
const articles = Array.from(document.getElementsByClassName("carouselArt"));
const btnLeft = document.getElementById("carouselBtnLeft");
const btnRight = document.getElementById("carouselBtnRight");

let artInFocus = articles.findIndex((art) =>
  art.classList.contains("inFocusArt")
);

if (artInFocus === -1) {
  artInFocus = 0;
}

const featureArt = (index) => {
  articles.forEach((art, i) => {
    art.classList.toggle("inFocusArt", i === index);
    art.classList.toggle("outOfFocusArt", i !== index);
  });

  btnLeft.disabled = index === 0;
  btnRight.disabled = index === articles.length - 1;

  btnLeft.classList.toggle("btnDisabled", btnLeft.disabled);
  btnRight.classList.toggle("btnDisabled", btnRight.disabled);
};

if (btnLeft && btnRight && articles.length > 0) {
  btnLeft.addEventListener("click", () => {
    if (artInFocus > 0) {
      artInFocus--;
      featureArt(artInFocus);
    }
  });

  btnRight.addEventListener("click", () => {
    if (artInFocus < articles.length - 1) {
      artInFocus++;
      featureArt(artInFocus);
    }
  });

  featureArt(artInFocus);
}
