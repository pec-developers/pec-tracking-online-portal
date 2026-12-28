import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    axios
      .get<{ message: string }>(`${API_URL}/`)
      .then((res) => setMessage(res.data.message))
      .catch(() => setMessage("Failed to connect to server"));
  }, []);

  return (
    <>
      <h1>PEC Tracking Online Portal</h1>
      <p>{message}</p>
    </>
  );
}

export default App;
