// ======================
// CANVAS SETUP
// ======================
const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = 1024;
canvas.height = 576;
const gravity = 0.5;

// ======================
// HERO OPTIONS
// ======================
const HEROES = [
  { name: 'Samurai', color: 'red' },
  { name: 'Ninja', color: 'blue' }
];

// Store clickable boxes
HEROES.forEach((hero, index) => {
  hero.box = { x: 200 + index * 300, y: 200, width: 100, height: 150 };
});

// ======================
// PLAYER CLASS
// ======================
class Player {
  constructor({ x, y, color }) {
    this.position = { x, y };
    this.width = 50;
    this.height = 150;
    this.color = color;
    this.velocity = { x: 0, y: 0 };
  }
  update() {
    if (this.position.y + this.height + this.velocity.y < canvas.height) {
      this.velocity.y += gravity;
    } else {
      this.velocity.y = 0;
      this.position.y = canvas.height - this.height;
    }
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
    this.draw();
  }
  draw() {
    c.fillStyle = this.color;
    c.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}

// ======================
// GAME STATE
// ======================
let gameStarted = false;
let selectedPlayer1 = null;
let selectedPlayer2 = null;
let player, enemy;

// ======================
// DRAW CHARACTER SELECT
// ======================
function drawCharacterSelect() {
  c.fillStyle = '#333';
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.fillStyle = 'white';
  c.font = '30px Arial';
  c.fillText('Click a hero for Player 1 then Player 2', 220, 100);

  HEROES.forEach(hero => {
    c.fillStyle = hero.color;
    c.fillRect(hero.box.x, hero.box.y, hero.box.width, hero.box.height);
    c.fillStyle = 'white';
    c.fillText(hero.name, hero.box.x, hero.box.y + hero.box.height + 20);
  });
}

// ======================
// HANDLE CLICK SELECTION
// ======================
canvas.addEventListener('click', (e) => {
  if (gameStarted) return; // ignore clicks after game starts
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  HEROES.forEach(hero => {
    if (
      mouseX >= hero.box.x &&
      mouseX <= hero.box.x + hero.box.width &&
      mouseY >= hero.box.y &&
      mouseY <= hero.box.y + hero.box.height
    ) {
      if (!selectedPlayer1) selectedPlayer1 = hero;
      else if (!selectedPlayer2) selectedPlayer2 = hero;
    }
  });

  if (selectedPlayer1 && selectedPlayer2) startGame();
});

// ======================
// START GAME
// ======================
function startGame() {
  gameStarted = true;
  player = new Player({ x: 100, y: 0, color: selectedPlayer1.color });
  enemy = new Player({ x: 700, y: 0, color: selectedPlayer2.color });
}

// ======================
// INPUT
// ======================
const keys = {};
window.addEventListener('keydown', e => {
  keys[e.key] = true;
});
window.addEventListener('keyup', e => {
  keys[e.key] = false;
});

// ======================
// GAME LOOP
// ======================
function animate() {
  requestAnimationFrame(animate);
  c.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameStarted) {
    drawCharacterSelect();
    return;
  }

  // movement
  player.velocity.x = 0;
  enemy.velocity.x = 0;
  if (keys.a) player.velocity.x = -5;
  if (keys.d) player.velocity.x = 5;
  if (keys.j) enemy.velocity.x = -5;
  if (keys.l) enemy.velocity.x = 5;

  // update players
  player.update();
  enemy.update();
}

animate();
