# Seed of Nature

## Project description

**Seed of Nature** is a browser-based flying game created as a Software Engineering 2 team project. The player controls an airplane and travels through the sky while avoiding different obstacles.

## Game idea and objective

The mission is to fly safely through three increasingly difficult waves and spread seeds across the land. The player begins with three lives. Colliding with an obstacle removes one life, and losing all three lives ends the game. Completing the final wave plants a crop field, shows the victory screen, and allows the player to add their name to the shared winners list.

## Main features and functionality

- Three waves of increasing difficulty
- Animated airplane, bird, kite, balloon, seed, and plant sprites
- Movement with either the arrow keys or WASD keys
- Three-life system with heart indicators
- Collision detection and temporary airplane blinking after a hit
- Victory and game-over screens with play-again and return-home options
- Instructions screen explaining the controls and obstacles
- Adjustable background music volume, mute, and maximum-volume controls
- Shared top-three winners list saved through a Flask API
- Responsive full-page game environment with animated background elements

## Controls

| Action | Keyboard controls |
|---|---|
| Move up | `Arrow Up` or `W` |
| Move down | `Arrow Down` or `S` |
| Move left | `Arrow Left` or `A` |
| Move right | `Arrow Right` or `D` |

## Team members

- Karolyne Gomes da Mota
- Huyen Trang Duong
- Denys Khliustin
- Safwan Solaiman

## Technologies used

- HTML5
- CSS3
- JavaScript
- Python 3
- Flask
- Gunicorn
- JSON file-based data storage
- Git and GitHub

## Instructions for running the application

### Live application

The deployed game is available at:

<https://seed-of-nature.onrender.com>

### Requirements

- Python 3
- `pip`

### Start the local server

1. Clone the repository:

   ```bash
   git clone https://github.com/karolynegomesdamota/Software-2-Game-Project.git
   cd Software-2-Game-Project
   ```

2. Create and activate a virtual environment:

   ```bash
   python -m venv .venv
   ```

   On Windows:

   ```bash
   .venv\Scripts\activate
   ```

   On macOS or Linux:

   ```bash
   source .venv/bin/activate
   ```

3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Run the Flask application:

   ```bash
   python server.py
   ```

5. Open <http://127.0.0.1:3000> in a browser.

The winners API is available at:

- `GET /api/winners` - retrieves the saved winners
- `POST /api/winners` - saves a player name

Winner names are stored in `winners.json`.

## Division of work

The team shared the design and implementation of the game. Karolyne Gomes da Mota contributed to interface work and game presentation. Huyen Trang Duong contributed to game screens and player/winner-facing content. Denys Khliustin contributed to server-side functionality, winner persistence, and gameplay logic. Safwan Solaiman contributed to gameplay behavior and bug fixes. The team integrated and reviewed the finished HTML, CSS, JavaScript, and Python components together.

