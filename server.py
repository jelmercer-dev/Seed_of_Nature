from flask import Flask, redirect, send_from_directory

app = Flask(__name__)

@app.route('/')
def index():
    return redirect('/home')

@app.route('/home')
def home():
    return send_from_directory(".", 'index.html')

@app.route('/css/<path:filename>')
def css(filename):
    return send_from_directory("css", filename)

@app.route('/images/<path:filename>')
def images(filename):
    return send_from_directory("images", filename)

@app.route('/script.js')
def script():
    return send_from_directory(".", 'script.js')

@app.route('/music/<path:filename>')
def music(filename):
    return send_from_directory("music", filename)


if __name__ == '__main__':
    app.run(use_reloader=True, host = '127.0.0.1', port = 3000)