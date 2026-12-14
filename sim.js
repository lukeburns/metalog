// Edit this file. Each save is swapped into the running page as a new module;
// the balls live in main.js, so they keep their positions and speeds.
//
// This code cannot reach the page or the network by itself. It is handed
// `stage` (this page's stage), `others` (one object per peer in the room,
// whose methods are whatever that peer's offer() returns) and `lossy`.

export const gravity = 10; // pixels per second, per second
export const bounce = 0.9; // speed kept after hitting a wall
export const colour = '#eee';

// Moves one ball forward by dt seconds inside a width x height box.
export function update(ball, dt, width, height) {
  ball.vy += gravity * dt;
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;

  if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx) * bounce; }
  if (ball.x > width - ball.r) { ball.x = width - ball.r; ball.vx = -Math.abs(ball.vx) * bounce; }
  if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy) * bounce; }
  if (ball.y > height - ball.r) { ball.y = height - ball.r; ball.vy = -Math.abs(ball.vy) * bounce; }
}

// Draws one ball. Try ctx.fillRect(ball.x - ball.r, ball.y - ball.r, ball.r * 2, ball.r * 2).
export function draw(ctx, ball) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();
}

// What other people in the room may call here. It runs on this machine, as
// this code, with whatever they send.
export function offer({ stage }) {
  return {
    fire(ball) {
      stage.add(ball);
    },
  };
}

// The stage was clicked at `at` (x and y from 0 to 1). Add a ball here and
// fire the same ball on everyone else's stage. lossy() sends it once with no
// reply; write `other.fire(ball)` instead to have it delivered for certain
// and get a promise back.
export function click(at, { stage, others, lossy }) {
  const ball = stage.add({
    ...at,
    vx: (Math.random() - 0.5) * 500,
    vy: -Math.random() * 300,
    r: 8 + Math.random() * 14,
  });
  for (const other of others) lossy(other).fire(ball);
}
