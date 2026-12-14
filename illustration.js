"use strict";

// A schematic of two encoders feeding a shared interaction model.
function drawArchitecture(canvas) {
  const ctx = canvas.getContext("2d");
  const navy = "#143c70";
  const blue = "#246bb3";
  const amber = "#b7791a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  function line(points, color) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  function node(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }

  function label(text, x, y, color = navy) {
    ctx.fillStyle = color;
    ctx.font = "500 44px Segoe UI, sans-serif";
    ctx.fillText(text, x, y);
  }

  const inputs = [
    { x: 320, name: "RNA", color: blue, fill: "#e6f3ff" },
    { x: 880, name: "Ligand", color: amber, fill: "#fff3da" }
  ];
  for (const { x, name, color, fill } of inputs) {
    label(name, x, 218);
    line([[x, 270], [x, 485], [600, 485], [600, 570]], "#98aec8");
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x - 200, 305, 400, 120, 23);
    ctx.fill();
    label(name + " encoder", x, 365, color);
  }

  const chain = Array.from({ length: 16 }, (_, i) => [185 + i * 18, 112 + 42 * Math.sin(i * .6)]);
  line(chain, blue);
  chain.forEach(([x, y], i) => node(x, y, 13, i % 3 ? blue : "#53a6bc"));
  const ring = Array.from({ length: 6 }, (_, i) => [
    850 + 67 * Math.cos(i * Math.PI / 3),
    113 + 67 * Math.sin(i * Math.PI / 3)
  ]);
  line([...ring, ring[0], [977, 76]], amber);
  for (const [x, y] of ring) node(x, y, 13, amber);
  node(977, 76, 13, blue);

  ctx.fillStyle = navy;
  ctx.beginPath();
  ctx.roundRect(420, 540, 360, 110, 23);
  ctx.fill();
  label("Feature fusion", 600, 595, "white");
  line([[600, 656], [600, 695]], "#98aec8");
  label("Interaction score", 600, 742);
}

const architecture = document.querySelector("#architecture");
if (architecture) drawArchitecture(architecture);
