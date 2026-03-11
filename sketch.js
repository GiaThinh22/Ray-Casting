let particle;
let walls = [];

function setup() {
  createCanvas(600, 600);

  particle = new Particle();

  // random walls
  for (let i = 0; i < 6; i++) {
    walls.push(new Wall(random(width), random(height), random(width), random(height)));
  }

  // border walls
  walls.push(new Wall(0, 0, width, 0));
  walls.push(new Wall(width, 0, width, height));
  walls.push(new Wall(width, height, 0, height));
  walls.push(new Wall(0, height, 0, 0));
}

function draw() {
  background(15);

  particle.update(mouseX, mouseY);
  particle.look(walls);
  particle.show();

  for (let wall of walls) {
    wall.show();
  }
}

class Wall {
  constructor(x1, y1, x2, y2) {
    this.a = createVector(x1, y1);
    this.b = createVector(x2, y2);
  }

  show() {
    stroke(255);
    strokeWeight(2);
    line(this.a.x, this.a.y, this.b.x, this.b.y);
  }
}

class Ray {
  constructor(pos, angle) {
    this.pos = pos;
    this.dir = p5.Vector.fromAngle(radians(angle));
  }

  cast(wall) {
    const x1 = wall.a.x;
    const y1 = wall.a.y;
    const x2 = wall.b.x;
    const y2 = wall.b.y;

    const x3 = this.pos.x;
    const y3 = this.pos.y;
    const x4 = this.pos.x + this.dir.x;
    const y4 = this.pos.y + this.dir.y;

    const den = (x1-x2)*(y3-y4)-(y1-y2)*(x3-x4);

    if (den == 0) return;

    const t = ((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/den;
    const u = -((x1-x2)*(y1-y3)-(y1-y2)*(x1-x3))/den;

    if (t > 0 && t < 1 && u > 0) {
      let pt = createVector();
      pt.x = x1 + t*(x2-x1);
      pt.y = y1 + t*(y2-y1);
      return pt;
    }
  }
}

class Particle {
  constructor() {
    this.pos = createVector(width/2, height/2);
    this.rays = [];

    for (let a = 0; a < 360; a += 2) {
      this.rays.push(new Ray(this.pos, a));
    }
  }

  update(x, y) {
    this.pos.set(x, y);
  }

  look(walls) {
    for (let ray of this.rays) {

      let closest = null;
      let record = Infinity;

      for (let wall of walls) {
        const pt = ray.cast(wall);

        if (pt) {
          const d = p5.Vector.dist(this.pos, pt);
          if (d < record) {
            record = d;
            closest = pt;
          }
        }
      }

      if (closest) {
        stroke(255, 255, 150, 120);
        line(this.pos.x, this.pos.y, closest.x, closest.y);

        fill(255, 120, 120);
        noStroke();
        circle(closest.x, closest.y, 4);
      }
    }
  }

  show() {
    fill(255);
    noStroke();
    circle(this.pos.x, this.pos.y, 8);
  }
}