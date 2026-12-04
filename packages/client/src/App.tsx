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
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1>Welcome to the Client App</h1>
      {message ? (
        <p className="font-bold">{message}</p>
      ) : (
        <p>Loading message...</p>
      )}
    </div>
  );
}

export default App;
