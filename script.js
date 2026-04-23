const pins = document.querySelectorAll(".pin");

pins.forEach((pin) => {
  pin.addEventListener("click", () => {
    pin.classList.toggle("text-mode");
  });
});

const icons = document.querySelectorAll(".floatingIcon");

// store position + speed for each icon
const states = [];

icons.forEach((icon) => {
  states.push({
    el: icon,
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    dx: (Math.random() * 4) + 2,
    dy: (Math.random() * 4) + 2
  });
});

function animate() {
  const maxX = window.innerWidth;
  const maxY = window.innerHeight;

  states.forEach((s) => {
    s.x += s.dx;
    s.y += s.dy;

    if (s.x <= 0 || s.x + s.el.offsetWidth >= maxX) {
      s.dx *= -1;
    }

    if (s.y <= 0 || s.y + s.el.offsetHeight >= maxY) {
      s.dy *= -1;
    }

    s.el.style.left = s.x + "px";
    s.el.style.top = s.y + "px";
  });

  requestAnimationFrame(animate);
}

animate();