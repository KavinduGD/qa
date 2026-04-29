import { useState } from "react";

function App() {
  // State = stores data inside the component
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // Function to handle login
  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // tells server we send JSON
        },
        body: JSON.stringify({ name, password }), // convert JS → JSON
      });

      const data = await response.json();

      // Update message based on response
      setMessage(data.message);
    } catch (err) {
      console.log(err);
      setMessage("Error connecting to server " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      {/* Input for name */}
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />

      {/* Input for password */}
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <br />

      {/* Button */}
      <button onClick={handleLogin}>Login</button>

      {/* Message display */}
      <p>{message}</p>
    </div>
  );
}

export default App;
