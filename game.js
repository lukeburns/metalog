// The app: bouncing balls that anyone in the room can fire onto anyone else's
// stage. Everything here is yours to change, and so is sim.js, which holds
// how a ball moves and looks. The host (main.js) knows nothing about balls.
// It calls start() and offer() below and hands them `powers`: see the top of
// main.js for what is in it.
import * as sim from './sim.js';

let balls = [];

// x and y are fractions of the stage (0 to 1), since stages differ in size.
function add(ball) {
  const { x, y, vx, vy, r } = ball;
  const canvas = document.getElementById('stage');
  if (![x, y, vx, vy, r].every(Number.isFinite) || !canvas) throw Error('A ball needs numbers for x, y, vx, vy and r.');
  if (balls.length >= 200) balls.shift();
  balls.push({ x: x * canvas.clientWidth, y: y * canvas.clientHeight, vx, vy, r: Math.min(Math.max(r, 2), 40) });
  return ball;
}

const randomBall = (x, y) => ({ x, y, vx: (Math.random() - 0.5) * 500, vy: -Math.random() * 300, r: 8 + Math.random() * 14 });

// What other people in the room may call here. It runs on this machine, as
// this code, with whatever they send.
export function offer() {
  return {
    fire(ball) {
      add(ball);
    },
  };
}

// Called when the app loads, and again after every edit to this file or to
// sim.js. `carried` is what the previous version's stop() returned: the balls,
// so they keep their positions and speeds through an edit.
export function start({ others, lossy, report }, carried) {
  balls = carried?.balls ?? [];
  let running = true;
  let last = performance.now();
  let problem = null;

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    // Looked up every frame: a morph of the page can replace the element.
    const canvas = document.getElementById('stage');
    if (!canvas) return;
    const scale = devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
    }
    if (!balls.length && width) for (let i = 0; i < 6; i++) add(randomBall(Math.random(), 1 / 3));

    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    try {
      for (const ball of balls) {
        sim.update(ball, dt, width, height);
        sim.draw(ctx, ball);
      }
    } catch (error) {
      if (problem !== error.message) {
        problem = error.message;
        report(error);
      }
    }
    canvas.dataset.balls = balls.length;
  }

  // A click adds a ball here and fires the same ball on everyone else's
  // stage. lossy() sends it once with no reply; write `other.fire(ball)`
  // instead to have it delivered for certain and get a promise back.
  function onPointerDown(event) {
    const canvas = document.getElementById('stage');
    if (event.target !== canvas) return;
    const box = canvas.getBoundingClientRect();
    const ball = add(randomBall((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height));
    for (const other of others) lossy(other).fire(ball);
  }

  document.addEventListener('pointerdown', onPointerDown);
  requestAnimationFrame(frame);

  return function stop() {
    running = false;
    document.removeEventListener('pointerdown', onPointerDown);
    return { balls };
  };
}
