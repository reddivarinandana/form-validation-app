import { useState } from "react";
import axios from "axios";
import "./form.css";

function Form() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const validate = () => {
  let err = {};

  // ✅ Name validation (letters + spaces, min 2 chars)
  const nameRegex = /^[A-Za-z ]{2,}$/;
  if (!form.name.trim()) {
    err.name = "Name is required";
  } else if (!nameRegex.test(form.name.trim())) {
    err.name = "Enter valid name (only letters)";
  }

  // ✅ Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.email) {
    err.email = "Email is required";
  } else if (!emailRegex.test(form.email)) {
    err.email = "Enter valid email";
  }

  // ✅ Strong password validation
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!form.password) {
    err.password = "Password is required";
  } else if (!passwordRegex.test(form.password)) {
    err.password =
      "Min 8 chars, include upper, lower, number & special char";
  }

  // ✅ Confirm password
  if (!form.confirmPassword) {
    err.confirmPassword = "Confirm your password";
  } else if (form.password !== form.confirmPassword) {
    err.confirmPassword = "Passwords do not match";
  }

  return err;
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/register",
        form
      );

      setMessage(res.data.message);
      setErrors({});

      // ✅ Clear form
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <span className="error">{errors.name}</span>

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <span className="error">{errors.email}</span>

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <span className="error">{errors.password}</span>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
        />
        <span className="error">{errors.confirmPassword}</span>

        <button type="submit">Submit</button>

        {message && <p className="success">{message}</p>}
      </form>
    </div>
  );
}

export default Form;