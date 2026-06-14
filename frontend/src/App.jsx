import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert("Button Clicked")

    const res = await fetch("http://localhost:5000/api/enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
      }),
    });

    const data = await res.json();

    alert(data.message);
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      {/* Hero Section */}
      <div
        style={{
          background: "blue",
          color: "white",
          padding: "50px",
        }}
      >
        <h1>AI & Robotics Summer Workshop</h1>
        <p>Learn AI, Coding and Robotics in a fun way!</p>
        <button>Enroll Now</button>
      </div>

      {/* Workshop Details */}
      <h2>Workshop Details</h2>
      <p>Age Group: 8-14 Years</p>
      <p>Duration: 4 Weeks</p>
      <p>Mode: Online</p>
      <p>Fee: ₹2,999</p>
      <p>Start Date: 15 July 2026</p>

      {/* Learning Outcomes */}
      <h2>Learning Outcomes</h2>
      <p>Learn AI Basics</p>
      <p>Understand Robotics</p>
      <p>Programming Fundamentals</p>
      <p>Build Mini Projects</p>
      <p>Problem Solving Skills</p>

      {/* FAQs */}
      <h2>FAQs</h2>

      <h3>Do I need coding knowledge?</h3>
      <p>No, beginners are welcome.</p>

      <h3>Will I get a certificate?</h3>
      <p>Yes, all participants receive a certificate.</p>

      <h3>Are classes live?</h3>
      <p>Yes, the workshop is conducted online live.</p>

      {/* Registration Form */}
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <br />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;