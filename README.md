# form-validation-app
# 📝 Full Stack Form Validation App

A **Full Stack Registration Form** built using **React (Frontend)** and **Node.js + Express (Backend)** with data stored in a **JSON file** (no database).

---

## 🚀 Features

*  Form validation (Frontend + Backend)
*  Strong password validation 🔐
*  Error messages for each field
*  Prevent duplicate email registration
*  Password hashing using bcrypt
*  Data stored in `users.json` (persistent storage)
*  Clean and responsive UI
*  Form reset after successful submission

---

## 🧩 Tech Stack

### Frontend

* React.js
* Axios
* CSS

### Backend

* Node.js
* Express.js
* bcryptjs
* File System (fs)

---

## 📁 Project Structure

```
form-validation-app/
│
├── client/
│   └── src/
│       ├── App.js
│       ├── Form.js
│       └── form.css
│
├── server/
│   ├── server.js
│   └── users.json
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone Repository

```
git clone <your-repo-link>
cd form-validation-app
```

---

### 🔹 2. Setup Backend

```
cd server
npm init -y
npm install express cors bcryptjs
node server.js
```

Server runs on:
👉 `http://localhost:5000`

---

### 🔹 3. Setup Frontend

```
cd client
npx create-react-app .
npm install axios
npm start
```

Frontend runs on:
👉 `http://localhost:3000`

---

## 📡 API Endpoints

### 🔸 Register User

```
POST /api/register
```

### Request Body:

```
{
  "name": "Nandana",
  "email": "nandana@gmail.com",
  "password": "Password@123",
  "confirmPassword": "Password@123"
}
```

---

## 💾 Data Storage

* User data is stored in:

```
server/users.json
```

* Example:

```
[
  {
    "id": 1714123456789,
    "name": "Nandana",
    "email": "nandana@gmail.com",
    "password": "$2a$10$hashedpassword..."
  }
]
```

---


## 👩‍💻 Author

**Nandana**
Frontend Developer

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
