const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const frame = document.querySelector(".game-frame");
const gameUi = document.querySelector("#game-ui");
const startButton = document.querySelector("#start-button");
const status = document.querySelector("#game-status");

function drawFoundry() {
  const { width, height } = canvas;
  const wall = context.createLinearGradient(0, 0, 0, height);
  wall.addColorStop(0, "#252a27");
  wall.addColorStop(0.66, "#34312a");
  wall.addColorStop(1, "#171b19");
  context.fillStyle = wall;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#151918";
  context.fillRect(0, 0, width, 105);
  context.fillStyle = "#473d2e";
  context.fillRect(0, 100, width, 8);

  for (let x = 70; x < width; x += 190) {
    context.fillStyle = "#202522";
    context.fillRect(x, 108, 16, 345);
    context.fillStyle = "#514734";
    context.fillRect(x - 5, 108, 26, 7);
    context.fillRect(x - 5, 444, 26, 7);
  }

  context.fillStyle = "#111514";
  context.fillRect(0, 455, width, 265);

  const glow = context.createRadialGradient(width * 0.5, 560, 15, width * 0.5, 560, 280);
  glow.addColorStop(0, "rgb(255 129 40 / 72%)");
  glow.addColorStop(0.28, "rgb(195 68 23 / 48%)");
  glow.addColorStop(1, "rgb(62 28 16 / 0%)");
  context.fillStyle = glow;
  context.fillRect(width * 0.17, 430, width * 0.66, 290);

  context.fillStyle = "#482718";
  context.fillRect(width * 0.29, 510, width * 0.42, 210);
  context.fillStyle = "#da6c2f";
  context.fillRect(width * 0.32, 532, width * 0.36, 188);
  context.fillStyle = "#ffb65c";
  context.fillRect(width * 0.35, 538, width * 0.3, 10);

  context.strokeStyle = "#88754e";
  context.lineWidth = 12;
  context.beginPath();
  context.moveTo(40, 205);
  context.lineTo(220, 205);
  context.lineTo(220, 150);
  context.lineTo(420, 150);
  context.moveTo(width - 40, 265);
  context.lineTo(width - 255, 265);
  context.lineTo(width - 255, 190);
  context.lineTo(width - 470, 190);
  context.stroke();

  for (const x of [220, width - 255]) {
    context.fillStyle = "#b08e54";
    context.beginPath();
    context.arc(x, x === 220 ? 205 : 265, 13, 0, Math.PI * 2);
    context.fill();
  }

  context.fillStyle = "rgb(246 164 83 / 78%)";
  for (const [x, y, radius] of [
    [300, 385, 2], [389, 330, 1.5], [width - 330, 375, 2.5],
    [width - 420, 345, 1.5], [width * 0.5, 410, 2]
  ]) {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
}

drawFoundry();

startButton.addEventListener("click", () => {
  frame.classList.add("is-started");
  gameUi.hidden = false;
  status.textContent = "Bridge alignment deck online. Filter controls arrive in Phase 04.";
});
