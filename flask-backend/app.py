from flask import Flask, request, jsonify
app = Flask(__name__)

# @app.route("/")
# def hello_world():
#   return "Hello from Flask Backend!"

@app.route('/')
def welcome_page():
    return jsonify({"message": "Hello from Flask Backend!"})

@app.route('/process', methods=['POST'])
def process():
    data = request.json
    return jsonify({"message": f"Flask Backend received: {data.get('name')}"})

if __name__ == "__main__":
  app.run(debug=True, host="0.0.0.0", port=5000)






