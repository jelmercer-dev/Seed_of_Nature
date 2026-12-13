/* It takes the object ID to select the specific element, then an array of image paths and a speed value */

function animate(objectID, all_frames, speed_of_animation) {
  /* It takes the object ID to select the specific element */
  const image_to_animate = document.getElementById(objectID);
  /* Frame set to 0 to start the animation from the first image in the array */
  let frame = 0;

  /* This is outside of the return make the images available as soon as the function is called. This was changed here because we were having issues of the image not showing immediately before. */
  image_to_animate.src = all_frames[frame];

  /* The setInterval function is used to create a loop that updates the image source at the specified speed */
  return setInterval(() => {
    /* The frame is incremented to move to the next image in the array, returning to 0 after the last one */
    frame = (frame + 1) % all_frames.length;
    /* The source of the image is updated to the current frame in the array */
    image_to_animate.src = all_frames[frame];
  }, speed_of_animation);
}

// Airplane blinking animation for when it hits an obstacle

function blink(objectID, speed_of_animation, duration) {
  const image_to_blink = document.getElementById(objectID);

  let visible = true;

  const animation = setInterval(() => {
    if (visible) {
      image_to_blink.style.opacity = "0";
      visible = false;
    } else {
      image_to_blink.style.opacity = "1";
      visible = true;
    }
  }, speed_of_animation);

  setTimeout(() => {
    // clearInterval is a built-in JavaScript function that stops the execution of a function that was set to run at specified intervals using setInterval. In this case, it stops the blinking animation after the specified duration.
    clearInterval(animation);
    image_to_blink.style.opacity = "1";
  }, duration);
}

/* All the images used for the animations and the animations themselves after the iamges */

const airplanePics = [
  "images/airplane/airplane_propeller_1.png",
  "images/airplane/airplane_propeller_2.png",
];

const airplaneSeedsPics = [
  "images/airplane/airplane-growth-1.png",
  "images/airplane/airplane-growth-2.png",
  "images/airplane/airplane-growth-3.png",
  "images/airplane/airplane-growth-4.png",
];

const birdPics = [
  "images/bird/bird_wing_down.png",
  "images/bird/bird_wing_middle.png",
  "images/bird/bird_wing_up.png",
  "images/bird/bird_wing_middle.png",
];

const kitePics = [
  "images/kite/kite_sway_left.png",
  "images/kite/kite_center.png",
  "images/kite/kite_sway_right.png",
  "images/kite/kite_center.png",
];

const balloonPics = [
  "images/balloon/balloon_sway_left.png",
  "images/balloon/balloon_center.png",
  "images/balloon/balloon_sway_right.png",
  "images/balloon/balloon_center.png",
];

const keyPics = ["images/keys/arrow-keys.png", "images/keys/wasd.png"];

animate("airplane-game", airplanePics, 150);
animate("airplane-seeds-instructions", airplaneSeedsPics, 300);

animate("bird", birdPics, 200);
animate("kite", kitePics, 200);
animate("balloon", balloonPics, 200);

animate("bird-instructions", birdPics, 200);
animate("kite-instructions", kitePics, 200);
animate("balloon-instructions", balloonPics, 200);

animate("keys", keyPics, 500);

// Gameplay

const airplane = document.querySelector(".airplane");
const kite = document.querySelector(".kite");
const bird = document.querySelector(".bird");
const balloon = document.querySelector(".balloon");
const obstacles = [kite, bird, balloon];
const lives = document.querySelectorAll(".life");

let heartsRemaining = lives.length;

// Audio
const bgMusic = new Audio("music/bgm.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.5;

// Variables
const Xspeed = 0.4;
const Yspeed = 0.8;
const kiteSpeed = 0.5;
const birdSpeed = 0.5;
const balloonSpeed = 0.3;

const bottomY = 80;
const topY = 0;
const leftX = topY;
const rightX = bottomY;

// Initial positions of the airplane and obstacles
let planeX = 4;
let planeY = 45;

let kiteY = 100;
kite.style.left = planeX + "%";
let isKiteMoving = false;

let birdX = 100;
let isBirdMoving = false;

let balloonX = 100;
let balloonY = -20;
let isBalloonMoving = false;

let obstacle_left_x = -20;
let obstacle_right_x = 120;
let obstacle_top_y = -20;

let currentWave = 1;
let phase = 1;

let birdRepeat = 0;
let kiteRepeat = 0;
let balloonRepeat = 0;

/* BUTTONS FUNCTIONALITIES */

/* SELECTION OF BUTTONS */

const start_game_button = document.querySelector("#start-btn");
const settings_button = document.querySelector("#setting-btn");
const volume_slider = document.querySelector("#volume");
const mute_btn = document.querySelector("#mute-btn");
const max_btn = document.querySelector("#max-btn");
const go_back_settings_button = document.querySelector("#home-btn-settings");
const back_home_button = document.querySelector("#home-btn");
const play_button = document.querySelector("#play-btn");
const start_home_button = document.querySelector("#start-home-btn");
const play_again_button = document.querySelector("#restart-btn");
const home_victory_button = document.querySelector("#victory-home-btn");
const play_again_game_over_button = document.querySelector("#playagain-btn");
const home_game_over_button = document.querySelector("#exit-btn");
const home_playername_button = document.querySelector("#home-btn-playername");
const submit_name_button = document.querySelector("#submit-name-btn");
const winner_home_button = document.querySelector("#winner-home-btn");
const enter_name_button = document.querySelector("#enter-name-btn");

/* SELECTION OF SCREENS */

const game = document.querySelector("#game-screen");
const instructions = document.querySelector("#instructions");
const home_page = document.querySelector("#homepage");
const setting = document.querySelector("#settingspage");
const start_home = document.querySelector("#start-home-page");
const home_victory = document.querySelector("#victory-screen");
const game_over = document.querySelector("#game-over-screen");
const playername_screen = document.querySelector("#playername");
const winners_popup = document.querySelector("#winners-popup");
const player_input = document.querySelector("#player-input");
const winner_title = document.querySelector("#winner-title");
const winnername_list = document.querySelector("#winnername-list");
const name_save_error = document.querySelector("#name-save-error");
const winners_load_error = document.querySelector("#winners-load-error");

// the list of winner names returned by the server.
let winners = [];

// Update the displayed winner slots from the winners array.
function renderWinners() {
  const slots = winnername_list.querySelectorAll("span");

  slots.forEach((slot, index) => {
    slot.textContent = winners[index] || "-";
  });
}

// Load the shared winner list from the server.
async function loadWinners() {
// Send the name to the server and update the winners screen
  try {
    const response = await fetch("/api/winners");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error);
    }

    winners = data.winners;
    renderWinners();
  } catch (error) {
    console.error("Failed to load winners:", error);
    winners_load_error.hidden = false;
  }
}

renderWinners();
loadWinners();

// Open the name-entry screen from the victory screen.
enter_name_button.addEventListener("click", function () {
  home_victory.classList.replace("active", "inactive");
  playername_screen.classList.replace("inactive", "active");
  player_input.focus();
});

// Return to the victory screen without saving a name.
home_playername_button.addEventListener("click", function () {
  playername_screen.classList.replace("active", "inactive");
  home_victory.classList.replace("inactive", "active");
});

// Validate the entered name, save it, and show the winners screen.
async function savePlayerName() {
  /* The trim() method is used to remove any white spaces */
  const playerName = player_input.value.trim();
  name_save_error.hidden = true;

// Prompt the player to enter a name before starting the game if he tried to proceed without one.
  if (!playerName) {
    player_input.setCustomValidity("Please enter your name.");
    player_input.reportValidity();
    return;
  }

  try {
    const response = await fetch("/api/winners", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: playerName }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error);
    }

    winners = data.winners;
    renderWinners();
    winners_load_error.hidden = true;
    playername_screen.classList.replace("active", "inactive");
    winners_popup.classList.replace("inactive", "active");
    player_input.value = "";
  } catch (error) {
    console.error("Failed to save winner name:", error);
    name_save_error.hidden = false;
  }
}

// Clear the validation message and error text once the player starts typing.
player_input.addEventListener("input", function () {
  player_input.setCustomValidity("");
  name_save_error.hidden = true;
});

submit_name_button.addEventListener("click", savePlayerName);

// Close the winners screen and return to the home page.
winner_home_button.addEventListener("click", function () {
  winners_popup.classList.replace("active", "inactive");
  resetGame();
  home_page.classList.replace("inactive", "active");
});

/* FIRST -> HOME */

start_home_button.addEventListener("click", function () {
  start_home.classList.remove("active");
  start_home.classList.add("inactive");
  home_page.classList.remove("inactive");
  home_page.classList.add("active");
  bgMusic.play();
});

/* HOME -> START GAME -> OPENS INSTRUCTIONS */

start_game_button.addEventListener("click", function () {
  home_page.classList.remove("active");
  home_page.classList.add("inactive");
  instructions.classList.remove("inactive");
  instructions.classList.add("active");
});

/* HOME -> SETTINGS */

settings_button.addEventListener("click", function () {
  home_page.classList.remove("active");
  home_page.classList.add("inactive");
  setting.classList.remove("inactive");
  setting.classList.add("active");
});

// Audio Manipulation
mute_btn.addEventListener("click", function () {
  bgMusic.volume = 0;
  volume_slider.value = 0;
});

max_btn.addEventListener("click", function () {
  bgMusic.volume = 1;
  volume_slider.value = 100;
});

volume_slider.addEventListener("input", function () {
  bgMusic.volume = volume_slider.value / 100;
});

/* SETTINGS -> HOME */

go_back_settings_button.addEventListener("click", function () {
  setting.classList.remove("active");
  setting.classList.add("inactive");
  home_page.classList.remove("inactive");
  home_page.classList.add("active");
});

/* INSTRUCTIONS -> GO BACK TO HOME PAGE */

back_home_button.addEventListener("click", function () {
  instructions.classList.remove("active");
  instructions.classList.add("inactive");
  home_page.classList.remove("inactive");
  home_page.classList.add("active");
});

/* INSTRUCTIONS -> PLAY */

play_button.addEventListener("click", function () {
  instructions.classList.remove("active");
  instructions.classList.add("inactive");
  game.classList.remove("inactive");
  game.classList.add("active");
  

  //Hide the cursor when the game starts
  document.body.style.cursor = "none";
});

/* Needed this before the play again actions to reset the game state when the player chooses to play again. */
function resetGame() {
  // Reset the crop field, the plants and the seed to their initial state
  cropField.classList.remove("arrive");
  // forEach is a method to loop through all elements
  seeds.forEach((seed) => seed.classList.remove("falling"));

  cropPlants.classList.remove("grow");

  // Restart the background animation
  document.querySelector(".background").classList.remove("stopped");

  // RESET THE GAME STATE VARIABLES
  planeX = 4;
  planeY = 45;
  kiteY = 100;
  kite.style.left = planeX + "%";
  isKiteMoving = false;
  birdX = 100;
  isBirdMoving = false;
  balloonX = 100;
  balloonY = -20;
  isBalloonMoving = false;
  obstacle_left_x = -20;
  obstacle_right_x = 120;
  obstacle_top_y = -20;
  currentWave = 1;
  phase = 1;
  birdRepeat = 0;
  kiteRepeat = 0;
  balloonRepeat = 0;
  heartsRemaining = lives.length;
  lives.forEach((life) => {
    life.querySelector(".heart-red").classList.replace("inactive", "active");
    life.querySelector(".heart-grey").classList.replace("active", "inactive");
  });
}

/* VICTORY -> PLAY AGAIN */

play_again_button.addEventListener("click", function () {
  resetGame();

  home_victory.classList.remove("active");
  home_victory.classList.add("inactive");

  game.classList.remove("inactive");
  game.classList.add("active");

  //Hide the cursor when the game starts
  document.body.style.cursor = "none";
});

/* VICTORY -> HOME */

home_victory_button.addEventListener("click", function () {
  resetGame();

  home_victory.classList.remove("active");
  home_victory.classList.add("inactive");

  home_page.classList.remove("inactive");
  home_page.classList.add("active");
});

/* GAME OVER -> PLAY AGAIN */

play_again_game_over_button.addEventListener("click", function () {
  resetGame();

  game_over.classList.remove("active");
  game_over.classList.add("inactive");

  game.classList.remove("inactive");
  game.classList.add("active");

  //Hide the cursor when the game starts
  document.body.style.cursor = "none";
});

/* GAME OVER -> HOME */

home_game_over_button.addEventListener("click", function () {
  resetGame();

  game_over.classList.remove("active");
  game_over.classList.add("inactive");

  home_page.classList.remove("inactive");
  home_page.classList.add("active");
});

/* VICTORY */

const cropField = document.getElementById("cropField");

function cropFieldAnimation() {
  cropField.classList.add("arrive");
}

/* DROP SEED */

const seeds = document.querySelectorAll(".seed");

// forEach is a method to loop through all elements
function dropSeed() {
  seeds.forEach((seed) => {
    seed.classList.add("falling");
  });
}

/* VICTORY SCREEN */

const gameScreen = document.getElementById("game-screen");
const victoryScreen = document.getElementById("victory-screen");
const cropPlants = document.getElementById("cropPlants");

function showVictory() {
  gameScreen.classList.remove("active");
  gameScreen.classList.add("inactive");

  victoryScreen.classList.remove("inactive");
  victoryScreen.classList.add("active");

  cropPlants.classList.add("grow");

  document.querySelector(".background").classList.add("stopped");

  // appear the cursor when the game is over
  document.body.style.cursor = "default";
}

/* GAME OVER SCREEN */

/* GAME OVER SCREEN */

const gameOverScreen = document.getElementById("game-over-screen");

function showGameOver() {
  gameScreen.classList.remove("active");
  gameScreen.classList.add("inactive");

  gameOverScreen.classList.remove("inactive");
  gameOverScreen.classList.add("active");

  document.querySelector(".background").classList.add("stopped");

  // appear the cursor when the game is over
  document.body.style.cursor = "default";
}

// Randomizer

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Collision, hitboxes and life management

function checkCollisions() {
  let airplaneRect = airplane.getBoundingClientRect();
  let airplane_percentX = airplaneRect.width * 0.1;
  let airplane_percentY = airplaneRect.height * 0.3;

// Shrink the airplane hitbox by the X and Y percentage offsets
  airplaneRect = {
    left: airplaneRect.left + airplane_percentX,
    right: airplaneRect.right - airplane_percentX,
    top: airplaneRect.top + airplane_percentY,
    bottom: airplaneRect.bottom - airplane_percentY,
  };

// Check each obstacle against the custom airplane hitbox
  for (const obstacle of obstacles) {
    if (obstacle.dataset.hit === "true") {
      continue;
    }

    const obstacleBounds = obstacle.getBoundingClientRect();
    let obstacle_percentX = 0;
    let obstacle_percentY = 0;

// Apply custom hitbox offsets for each obstacle type.
    if (obstacle === kite) {
      obstacle_percentX = obstacleBounds.width * 0.25;
      obstacle_percentY = obstacleBounds.height * 0;
    } else if (obstacle === bird) {
      obstacle_percentX = obstacleBounds.width * 0.05;
      obstacle_percentY = obstacleBounds.height * 0.05;
    } else if (obstacle === balloon) {
      obstacle_percentX = obstacleBounds.width * 0.2;
      obstacle_percentY = obstacleBounds.height * 0;
    }

    if (
      airplaneRect.left < obstacleBounds.right - obstacle_percentX &&
      airplaneRect.right > obstacleBounds.left + obstacle_percentX &&
      airplaneRect.top < obstacleBounds.bottom - obstacle_percentY &&
      airplaneRect.bottom > obstacleBounds.top + obstacle_percentY
    ) {
      obstacle.dataset.hit = "true";

      // Remove one heart after a hit and end the game if no lives remain
      if (heartsRemaining > 0) {
        const life = lives[lives.length - heartsRemaining];
        life
          .querySelector(".heart-red")
          .classList.replace("active", "inactive");
        life
          .querySelector(".heart-grey")
          .classList.replace("inactive", "active");
        heartsRemaining--;

        if (heartsRemaining === 0) {
          showGameOver();
        }
        // Makes the airplane blink when it hits an obstacle, but only if there are still lives remaining.
        else {
          blink("airplane-game", 150, 1500);
        }
      }

      break;
    }
  }
}

// Dictionary to track the state of each key (pressed or not pressed)
const keys = {
  up: false,
  down: false,
  left: false,
  right: false,
};

// Read movement keys and block movement after the player wins
function keyHit(e, isDown) {
  if (currentWave === 0 && isDown) {
    return;
  }

  switch (e.code) {
    case "ArrowUp":
    case "KeyW":
      keys.up = isDown;
      e.preventDefault();
      break;

    case "ArrowDown":
    case "KeyS":
      keys.down = isDown;
      e.preventDefault();
      break;

    case "ArrowLeft":
    case "KeyA":
      keys.left = isDown;
      e.preventDefault();
      break;

    case "ArrowRight":
    case "KeyD":
      keys.right = isDown;
      e.preventDefault();
      break;
  }
}

// Add event listener when someone presses or leaves a key
document.addEventListener("keydown", (e) => keyHit(e, true));
document.addEventListener("keyup", (e) => keyHit(e, false));

// Runs when the window loses focus (let's say user switches to another tab)
window.addEventListener("blur", () => {
  keys.up = false;
  keys.down = false;
  keys.left = false;
  keys.right = false;
});

// Position reset for obstacles at the end of the wave

function resetObstacles() {
  birdX = 100;
  kiteY = 100;
}

// Restting the kite's horizontal position matching the plane's position
function resetKiteX() {
  kite.dataset.hit = "false"; // Allow the kite to hit again on its next pass.
  kite.style.left = planeX + "%";
}

// Resetting bird's vertical position depending on the wave so either comes at the plane or comes randomly
function resetBirdY() {
  bird.dataset.hit = "false"; // Allow the bird to hit again on its next pass.
  if (currentWave !== 3) {
    bird.style.top = planeY + "%";
  } else {
    bird.style.top = rand(topY + 20, bottomY) + "%";
  }
}

// Resetting balloon's vertical position depending on the wave so either comes from the top or from right towards the opposite
function resetBalloonY() {
  balloon.dataset.hit = "false"; // Allow the balloon to hit again on its next pass.
  currentWave === 3 ? (balloonY = -30) : (balloonY = rand(topY + 10, bottomY));
}

// Resetting balloon's horizontal position depending on the wave
function resetBalloonX() {
  currentWave === 3
    ? (balloonX = rand(obstacle_left_x + 35, obstacle_right_x - 35))
    : (balloonX = 100);
}

// Movers
// Multiplier is to increase or decrease speed according to our waves
// dt is how much slow a device is compared to 60fps generation time, so if it's 3 times slow we increase speed by 3 times. (Works the same for faster devices, would make the speed slower for faster devices as the ratio would become < 1)
function moveBird(dt, multiplier) {
  birdX -= birdSpeed * multiplier * dt;
}

function moveKite(dt, multiplier) {
  kiteY -= kiteSpeed * multiplier * dt;
}

// As the balloon's movement pattern changes according to wave
function moveBalloon(dt, multiplier) {
  currentWave === 3
    ? (balloonY += balloonSpeed * multiplier * dt)
    : (balloonX -= balloonSpeed * multiplier * dt);
}

// Waves
// Simple if statement structure with boolean flags to trigger abstracted functions necessary for the obstacles to move as per the wave demands
function wave1(dt) {
  if (isBirdMoving === false) {
    resetBirdY();
    isBirdMoving = true;
  }

  if (isBirdMoving === true) {
    moveBird(dt, 1);
    if (birdX < obstacle_left_x) {
      isBirdMoving = false;
    }
  }

  if (isBirdMoving === false) {
    if (isKiteMoving === false) {
      resetKiteX();
      isKiteMoving = true;
    }
    if (isKiteMoving === true) {
      moveKite(dt, 1);
    }

    if (kiteY < obstacle_top_y) {
      isKiteMoving = false;
    }
  }

  if (isBirdMoving === false && isKiteMoving === false) {
    if (isBalloonMoving === false) {
      resetBalloonY();
      isBalloonMoving = true;
    }

    if (isBalloonMoving === true) {
      moveBalloon(dt, 1);
    }

    if (balloonX < obstacle_left_x) {
      isBalloonMoving = false;
      currentWave = 2;
      resetObstacles();
      resetBalloonX();
    }
  }
}

function wave2(dt) {
  if (phase === 1) {
    if (isBirdMoving === false) {
      resetBirdY();
      isBirdMoving = true;
    }

    if (isBirdMoving === true) {
      moveBird(dt, 1.4);
    }

    if (isKiteMoving === false) {
      resetKiteX();
      isKiteMoving = true;
    }

    if (isKiteMoving === true) {
      moveKite(dt, 1.5);
    }

    if (birdX < obstacle_left_x) {
      isBirdMoving = false;
    }

    if (kiteY < obstacle_top_y) {
      isKiteMoving = false;
      resetObstacles();
      bird.dataset.hit = "false"; // The bird starts another pass in phase 2.
      resetBalloonX();
      phase = 2;
    }
  }

  if (phase === 2) {
    isBirdMoving = true;

    if (isBirdMoving === true) {
      moveBird(dt, 1.5);
    }

    if (birdX < obstacle_left_x) {
      isBirdMoving = false;
    }

    if (isBalloonMoving === false) {
      resetBalloonY();
      isBalloonMoving = true;
    }
    if (isBalloonMoving === true) {
      moveBalloon(dt, 1.5);
    }

    if (balloonX < obstacle_left_x) {
      isBalloonMoving = false;
      resetObstacles();
      resetBalloonX();
      phase = 3;
    }
  }

  if (phase === 3) {
    if (isKiteMoving === false) {
      resetKiteX();
      isKiteMoving = true;
    }

    if (isKiteMoving === true) {
      moveKite(dt, 1.5);
    }

    if (kiteY < obstacle_top_y) {
      isKiteMoving = false;
    }

    if (isBalloonMoving === false) {
      resetBalloonY();
      isBalloonMoving = true;
    }
    if (isBalloonMoving === true) {
      moveBalloon(dt, 1.5);
    }

    if (balloonX < obstacle_left_x) {
      isBalloonMoving = false;
      phase = 1;
      currentWave = 3;
      resetObstacles();
      resetBalloonY();
      resetBalloonX();
    }
  }
}

function wave3(dt) {
  if (birdRepeat !== 3) {
    if (isBirdMoving === false) {
      resetBirdY();
      isBirdMoving = true;
    }

    if (isBirdMoving === true) {
      moveBird(dt, 2);
    }

    if (birdX < obstacle_left_x) {
      isBirdMoving = false;
      birdRepeat += 1;
    }
  }

  if (kiteRepeat !== 3) {
    if (isKiteMoving === false) {
      resetKiteX();
      isKiteMoving = true;
    }

    if (isKiteMoving === true) {
      moveKite(dt, 2);
    }

    if (kiteY < obstacle_top_y) {
      isKiteMoving = false;
      resetObstacles();
      kiteRepeat += 1;
    }
  }

  if (balloonRepeat !== 3) {
    if (isBalloonMoving === false) {
      resetBalloonY();
      isBalloonMoving = true;
    }

    if (isBalloonMoving === true) {
      moveBalloon(dt, 2.5);
    }

    if (balloonY > bottomY + 40) {
      isBalloonMoving = false;
      resetBalloonY();
      resetBalloonX();
      balloonRepeat += 1;
    }
  }

  // Current Wave 0 means the user won
  if (birdRepeat === 3 && kiteRepeat === 3 && balloonRepeat === 3) {
    currentWave = 0;
    cropFieldAnimation();
    setTimeout(dropSeed, 3000); // Added delay before calling the function with setTimeout
    setTimeout(showVictory, 5000);
  }
}

// Frame manipulation and game engine
const target_ms = 1000 / 60; // time for each frame in 60fps
let last_time = null;

// Main game logic which triggers movement, checks boundaries and runs waves
function gameRun(dt) {
  if (currentWave !== 0) {
    if (keys.up && !keys.down) {
      planeY -= Yspeed * dt;
    }

    if (keys.down && !keys.up) {
      planeY += Yspeed * dt;
    }

    if (keys.left && !keys.right) {
      planeX -= Xspeed * dt;
    }

    if (keys.right && !keys.left) {
      planeX += Xspeed * dt;
    }
  }

  if (planeY <= topY) {
    planeY = topY;
  }

  if (planeY >= bottomY) {
    planeY = bottomY;
  }

  if (planeX <= leftX) {
    planeX = leftX;
  }

  if (planeX >= rightX) {
    planeX = rightX;
  }

  switch (currentWave) {
    case 1:
      wave1(dt);
      break;
    case 2:
      wave2(dt);
      break;
    case 3:
      wave3(dt);
      break;
  }

  // Assigning positions to the css properties for objects to move
  airplane.style.top = planeY + "%";
  airplane.style.left = planeX + "%";
  kite.style.top = kiteY + "%";
  bird.style.left = birdX + "%";
  balloon.style.left = balloonX + "%";
  balloon.style.top = balloonY + "%";
}

// Main game loop runner which passes the speed balancing variable to keep the game running consistently across all types of configurations
function gameloop(currentTime) {
  if (last_time === null) {
    last_time = currentTime;
    // Assigning first frame load time as last load time as it is the first frame and the time gap still remains unknown

  }

  // Nothing happens on the first frame load as the time gap is still 0 but just after the second frame load,
  // the first frame load time would be last time and the current frame loading time stamp would be current time
  let dt = (currentTime - last_time) / target_ms; // The ratio between each frame loading time and 60 fps frame loading time would give us how much slow/fast user's device is. (i.e. 20fps would need 3x time so dt=3, 120 fps would take 1/2 x time to load a frame so dt=1/2)
  dt = Math.min(dt, 3); // Ceiling for maximum dt to be 3. If dt is allowed to be any number and somehow the user's device stops a frame load for too much time making dt>3, then the objects would teleport quickly instead of moving slowly, so the consistency is from 20fps devices to maximum

  last_time = currentTime; // After logic is run, we set the current time to be the last time to determine the next time gap

  // Running the game logic when the game is active.
  if (game.classList.contains("active")) {
    gameRun(dt);
    checkCollisions();
  }

  requestAnimationFrame(gameloop); // Passes the time stamp of starting of a frame loading
}

requestAnimationFrame(gameloop);
