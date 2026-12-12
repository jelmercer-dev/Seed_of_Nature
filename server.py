import json
from pathlib import Path

from flask import Flask, jsonify, redirect, request, send_from_directory

# Create the app and locate the winners file
app = Flask(__name__)
WINNERS_FILE = Path(__file__).with_name("winners.json")


# Send visitors to the main page
@app.route('/')
def index():
    return redirect('/home')

# Serve the game's HTML page
@app.route('/home')
def home():
    return send_from_directory(".", 'index.html')

# Serve stylesheet files
@app.route('/css/<path:filename>')
def css(filename):
    return send_from_directory("css", filename)

# Serve image files
@app.route('/images/<path:filename>')
def images(filename):
    return send_from_directory("images", filename)

# Serve the game JavaScript file
@app.route('/script.js')
def script():
    return send_from_directory(".", 'script.js')

# Serve music files
@app.route('/music/<path:filename>')
def music(filename):
    return send_from_directory("music", filename)


@app.route('/api/winners', methods=['GET', 'POST'])
def api_winners():
# Load the saved winner names
    with WINNERS_FILE.open('r', encoding='utf-8') as winners_file:
        winners = json.load(winners_file)

    if request.method == 'GET':
        return jsonify({'winners': winners})

# Validate the submitted player name
    player_name = request.get_json().get('name', '').strip()
    if not player_name:
        return jsonify({'error': 'Name cannot be empty.'}), 400

# Move the player to the top and keep only three names
    winners = [player_name, *[name for name in winners if name != player_name]][:3]
    with WINNERS_FILE.open('w', encoding='utf-8') as winners_file:
        json.dump(winners, winners_file, ensure_ascii=False, indent=2)

# Return the updated winner list
    return jsonify({'winners': winners})


if __name__ == '__main__':
    app.run(use_reloader=True, host = '127.0.0.1', port = 3000)
