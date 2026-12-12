# Seed of Nature

## Project description

**Seed of Nature** is a browser-based flying game created as a Software Engineering 2 team project. 

The player controls an airplane and travels through the sky while avoiding different obstacles.

## Game idea and objective

The main idea of our game is to combine entertainment with environmental awareness.

The player needs to fly through three waves with increasing difficulty. At the beginning of the game, the player has three lives. Each collision with an obstacle removes one life. If the player loses all three lives, the game is over.

When the player successfully reaches the destination, the airplane drops seeds and the plants start to grow. The player can then enter their name in the shared winners list.

Our goal is to create a game that is simple to learn but challenging to complete.

## Main features and functionality

- Three waves with increasing difficulty
- Different obstacles: birds, kites, and balloons
- Animated airplane, obstacles, seeds, and plants
- Airplane movement using arrow keys or WASD keys
- Three-life system with heart indicators
- Collision detection and airplane blinking after a hit
- Victory and Game Over screens
- Play Again and Return Home options
- Instructions screen for new players
- Background music with adjustable volume and mute option
- Shared winners list displaying up to three player names
- Winner data management through a Flask API
- Responsive game interface with animated backgrounds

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
- Safwan MD Solaiman

## Technologies used

### Frontend

- HTML5: Game structure and screens
- CSS3: UI design, styling, and animations
- JavaScript: Game logic and user interactions

### Backend

- Python 3
- Flask
- Gunicorn
- JSON file-based data storage

### Project management and development tools

- Git and GitHub
- Trello
- Excel

## Instructions for running the application

### Live application

The deployed game is available at:

<https://seed-of-nature.onrender.com>

### Requirements

- Python 3
- `pip`
- Git
- A modern web browser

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

### Winners API
The winners API is available at:

- `GET /api/winners` - retrieves the saved winners
- `POST /api/winners` - saves a player name

Winner names are stored in `winners.json`.

## Division of work

- **Huyen Trang Duong:** Project planning, HTML structure, UI/UX design, CSS styling, game screens, testing, and gameplay ideas.

- **Karolyne Gomes da Mota:** Interface development, visual design, CSS styling, testing and gameplay ideas.

- **Denys Khliustin:** Server-side functionality, winner data storage, testing and gameplay logic.

- **Safwan MD Solaiman:** Gameplay development, obstacle behavior, performance optimization and testing. ![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)

All team members worked together on game design, development, integration, and code review.

