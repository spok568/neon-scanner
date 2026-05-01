let content = document.querySelector(".scene-content");
let scene = document.querySelector(".scene");

let radius = 500;

function randString(count) {
  let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
  let result = "";
  for (let i = 0; i < count; i++) {
    result += str[Math.floor(Math.random() * str.length)];
  }
  return result;
}

content.textContent = randString(1700);

scene.onmousemove = (e) => {
  content.textContent = randString(1700);
  let rect = content.getBoundingClientRect();
  content.style.setProperty("--x", e.clientX - rect.left + "px");
  content.style.setProperty("--y", e.clientY - rect.top + "px");
};

function Plus() {
  radius += 10;
  content.style.setProperty("--radius", radius + "px");
}

function Minus() {
  radius -= 10;
  content.style.setProperty("--radius", radius + "px");
}

function Reset() {
  radius = 500;
  content.style.setProperty("--radius", radius + "px");
}

window.Plus = Plus;
window.Minus = Minus;
window.Reset = Reset;