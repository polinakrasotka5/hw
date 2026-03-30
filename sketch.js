/* =========================
   GLOBAL
========================= */

let dx1, dy1;
let x1, y1, x2, y2;
let t1, t2;

const texts = [
  'kreativnyj koding — eto pro estetiku pravil: strogo, no zhivo. ty ogranichivaesh sebe ruki, chtoby pojavilas magiya. ty zadaesh ramku, chtoby random ne razvalil vse v pylnuyu improvizaciyu. i kogda rabotaet — ty smotrish na ekran, kak na malenkuyu vselennuyu, kotoruyu ty ne pridumal, a razreshil ej sluchitsya. tipo tak, ponimaesh?',
  'samoe haipovoe v generativnom — kogda ty ne risuesh kartinku, a stroish sistemu, kotoraya umeyet delat kartinki. segodnya ona delikatnaya, zavtra — agressivnaya, poslezavtra — sdelala vid, chto ona glitch, a na samom dele prosto zadumalas. ty krutish parametry, kak ruchek na radiopriemnike: seed, freq, amplitude, step, easing. i vdrug najden tot samyj moment, kogda forma perestaet byt formoj i stanovitsya "o, vot eto ono".'
];


/* =========================
   SETUP
========================= */

function setup() {
  createCanvas(667.79, 945);
  frameRate(30);

  // выбираем один раз
  t1 = random(texts);
  t2 = random(texts);

  x1 = random(20, 200);
  y1 = random(20, 200);

  x2 = random(200, 380);
  y2 = random(200, 420);
  
  dx1 = random(-2, 2);
  dy1 = random(-2, 2);

}


/* =========================
   HELPERS
========================= */


function greenBlockText(x, y, w, h, str) {

  push();
  noFill();
  stroke('#00A303');
  strokeWeight(3);
  rect(x, y, w, h);

  fill('#FF5CFC');
  noStroke();
  textSize(16);
  textLeading(14)
  textAlign(LEFT, TOP);
  text(str, x + 10, y + 10, w - 20);
  pop();
}


function yellowThingies(x, y, mirror = false, axisX = width) {
  push();

  if (mirror) {
    translate(axisX * 2, 0);
    scale(-1, 1);
  }

  for (let i = 0; i < 15; i++) {

    let baseSize = 120 + i * 200;
    let size = map(mouseX, 0, width, 50, baseSize);

    let start = i * 10;
    size = constrain(size, 0, baseSize);

    noFill();
    stroke('#1FD5DC');
    strokeWeight(10);
    ellipse(x + baseSize, y, size, 120);

    stroke('#FFEE00');
    strokeWeight(7);
    ellipse(x + baseSize, y, size, 120);
  }

  pop();
}

function connectClosestCorners(x1, y1, w1, h1, x2, y2, w2, h2) {

  stroke('#00A303');
  strokeWeight(2);
  noFill();

  let r1 = [
    {x: x1, y: y1},
    {x: x1 + w1, y: y1},
    {x: x1 + w1, y: y1 + h1},
    {x: x1, y: y1 + h1}
  ];

  let r2 = [
    {x: x2, y: y2},
    {x: x2 + w2, y: y2},
    {x: x2 + w2, y: y2 + h2},
    {x: x2, y: y2 + h2}
  ];

  let minDist = Infinity;   
  let closestA;
  let closestB;

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {

      let d = dist(r1[i].x, r1[i].y, r2[j].x, r2[j].y);

      if (d < minDist) {
        minDist = d;
        closestA = r1[i];
        closestB = r2[j];
      }
    }
  }

  line(closestA.x, closestA.y, closestB.x, closestB.y);
}


/* =========================
   DRAW
========================= */

function draw() {

  background('#DBDBDB');
  x1 += dx1;
  y1 += dy1;

  if (x1 <= 0 || x1 + 380 >= width) {
  dx1 *= -1;
}

  if (y1 <= 0 || y1 + 267 >= height) {
  dy1 *= -1;
}

  greenBlockText(x1, y1, 380, 267, t1);
  greenBlockText(x2, y2, 248.03, 370.37, t2);

  textFont('sans-serif');
  textSize(97);
  textLeading(90);
  textAlign(LEFT, TOP);

  stroke('#543333');
  strokeWeight(15);
  fill('#FF5CFC');
  text('ジェネレー ティブアート', 40, 720, 30);

  noStroke();
  fill('#FF5CFC');
  text('ジェネレー ティブアート', 40, 720, 30);

  let wave = sin(frameCount * 0.05)
  let yOffset = wave * 100

  yellowThingies(frameCount * 2 - 650, 300 + yOffset);
  yellowThingies(800, 560, true, width);
  yellowThingies(800, 620, true, width);
  
  connectClosestCorners(
  x1, y1, 380, 267,
  x2, y2, 248.03, 370.37
);

}