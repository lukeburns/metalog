// How a ball moves and how it looks. Edit this file: each save is swapped
// into the running page, and the balls (kept by game.js) carry on from where
// they were.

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
