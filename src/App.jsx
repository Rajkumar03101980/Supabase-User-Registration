
import { useState } from "react";
import { supabase } from "./lib/supabase";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setMessage("Please fill in all fields.");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("users")
      .insert([
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        },
      ]);

    setLoading(false);

    if (error) {
      setMessage("Registration failed: " + error.message);
      return;
    }

    setMessage("Registration successful! Your details have been saved.");
    setName("");
    setEmail("");
    setPhone("");
  };

  return (
    <main className="container">
      <section className="form-card">
        <h1>User Registration</h1>
        <p>Enter your details to register.</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Register"}
          </button>
        </form>

        {message && <p className="message">{message}</p>}
      </section>
    </main>
  );
}

export default App;
