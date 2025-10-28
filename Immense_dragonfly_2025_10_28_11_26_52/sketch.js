let t = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  fill(255);
}

function draw() {
  background(0);

  let spacing = 10;    // distanza tra i punti
  let wave = 40;       // intensità deformazione
  let speed = 0.02;    // velocità animazione

  translate(width / 2, height / 2);

  for (let x = -250; x <= 250; x += spacing) {
    for (let y = -200; y <= 200; y += spacing) {

      // Forma base "clessidra"
      let shape = abs(y) * 1.2 + 50;

      // Respiro creativo (deformazione morbida e costante)
      let deform = sin(y * 0.03 + t) * wave;

      if (abs(x) < shape + deform) {
        ellipse(x, y, 4, 4);
      }
    }
  }

  t += speed;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

