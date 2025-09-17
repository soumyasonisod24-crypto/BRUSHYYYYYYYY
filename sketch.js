let x, y;       // ball position
let xspeed, yspeed; // ball speed
let r = 25;     // ball radius

function setup() {
  createCanvas(400, 400);
  x = width / 2;
  y = height / 2;
  xspeed = 3;
  yspeed = 2;
}

function draw() {
  background(220);

  // move the ball
  x += xspeed;
  y += yspeed;

  // bounce off walls
  if (x > width - r || x < r) {
    xspeed *= -1;
  }
  if (y > height - r || y < r) {
    yspeed *= -1;
  }

  // draw the ball
  fill(100, 150, 255);
  noStroke();
  ellipse(x, y, r * 2, r * 2);
}
