import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const response = await fetch("/api/hello");
        const data = await response.json();
        console.log("Fetched message:", data.message);
        setMessage(data.message);
      } catch (error) {
        console.error("Error fetching message:", error);
      }
    };

    fetchMessage();
  }, []);

  return (
    <div>
      <h1>Welcome to the Client App</h1>
      {message ? <p>{message}</p> : <p>Loading message...</p>}
    </div>
  );
}

export default App;
