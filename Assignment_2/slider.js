const track = document.querySelector(".track");
const dotsBox = document.querySelector(".dots");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

const slides = document.querySelectorAll(".track img");
const total = slides.length;


track.prepend(slides[total - 1].cloneNode(true));
track.append(slides[0].cloneNode(true));

let index = 1; 


function move(withAnimation) {
  track.style.transition = withAnimation ? "transform 0.5s ease" : "none";
  track.style.transform = "translateX(-" + index * 100 + "%)";
  updateDots();
}

for (let i = 0; i < total; i++) {
  const dot = document.createElement("span");
  dot.className = "dot";
  dot.addEventListener("click", function () {
    index = i + 1;
    move(true);
  });
  dotsBox.append(dot);
}

function updateDots() {
  const dots = document.querySelectorAll(".dot");
  let real = index - 1;
  if (index === 0) real = total - 1;   
  if (index === total + 1) real = 0;   
  dots.forEach(function (dot, i) {
    dot.classList.toggle("active", i === real);
  });
}

nextBtn.addEventListener("click", function () {
  if (index > total) return; 
  index++;
  move(true);
});

prevBtn.addEventListener("click", function () {
  if (index < 1) return;
  index--;
  move(true);
});

track.addEventListener("transitionend", function () {
  if (index === 0) index = total;
  if (index === total + 1) index = 1;
  move(false);
});

move(false);
