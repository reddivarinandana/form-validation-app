const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(cors());

const FILE_PATH = "./users.json";

// 📌 Helper: Read users
const readUsers = () => {
  const data = fs.readFileSync(FILE_PATH);
  return JSON.parse(data);
};

// 📌 Helper: Write users
const writeUsers = (data) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};

// 🚀 Register API
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    let users = readUsers();

    // Check duplicate email
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // New user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password: hashedPassword,
    };

    users.push(newUser);
    writeUsers(users);

    res.json({ message: "User registered successfully ✅" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 Get all users (optional)
app.get("/api/users", (req, res) => {
  const users = readUsers();
  res.json(users);
});

app.listen(5000, () => console.log("Server running on port 5000"));