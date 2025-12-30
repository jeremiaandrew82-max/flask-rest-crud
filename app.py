from flask import Flask, request, jsonify
from flask_cors import CORS
import bcrypt, re
from db import db, cursor

app = Flask(__name__)
CORS(app)

# STRONG PASSWORD REGEX
password_regex = re.compile(
    r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$'
)

# ---------------- CREATE (REGISTER) ----------------
@app.route('/api/users', methods=['POST'])
def create_user():
    data = request.json
    fullname = data.get('fullname')
    email = data.get('email')
    password = data.get('password')

    if not password_regex.match(password):
        return jsonify({
            "error": "Password must have uppercase, lowercase, number, special char & 8+ chars"
        }), 400

    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt())

    try:
        cursor.execute(
            "INSERT INTO users (fullname, email, password) VALUES (%s,%s,%s)",
            (fullname, email, hashed)
        )
        db.commit()
        return jsonify({"message": "User created"}), 201
    except:
        return jsonify({"error": "Email already exists"}), 400

# ---------------- READ ALL ----------------
@app.route('/api/users', methods=['GET'])
def get_users():
    cursor.execute("SELECT id, fullname, email FROM users")
    users = cursor.fetchall()
    return jsonify(users)

# ---------------- READ ONE ----------------
@app.route('/api/users/<int:id>', methods=['GET'])
def get_user(id):
    cursor.execute("SELECT id, fullname, email FROM users WHERE id=%s", (id,))
    user = cursor.fetchone()
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify(user)

# ---------------- UPDATE ----------------
@app.route('/api/users/<int:id>', methods=['PUT'])
def update_user(id):
    data = request.json
    fullname = data.get('fullname')
    email = data.get('email')

    cursor.execute(
        "UPDATE users SET fullname=%s, email=%s WHERE id=%s",
        (fullname, email, id)
    )
    db.commit()
    return jsonify({"message": "User updated"})

# ---------------- DELETE ----------------
@app.route('/api/users/<int:id>', methods=['DELETE'])
def delete_user(id):
    cursor.execute("DELETE FROM users WHERE id=%s", (id,))
    db.commit()
    return jsonify({"message": "User deleted"})

# ---------------- LOGIN ----------------
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    cursor.execute("SELECT * FROM users WHERE email=%s", (email,))
    user = cursor.fetchone()

    if user and bcrypt.checkpw(password.encode(), user['password'].encode()):
        return jsonify({"message": "Login successful"})
    return jsonify({"error": "Invalid credentials"}), 401

if __name__ == '__main__':
    app.run(debug=True)
