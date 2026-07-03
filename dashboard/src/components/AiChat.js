import { useState } from "react";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  // 👇 YE FUNCTION YAHAN ADD HOGA
  const sendMessage = async () => {
    const res = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();

    setResponse(
  data?.choices?.[0]?.message?.content || "No response from AI"
);
  };

  return (
    <div>
      <h2>AI Chat Page</h2>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask AI..."
      />

      <button onClick={sendMessage}>Send</button>

      <div>
        <h3>Response:</h3>
        <p>{response}</p>
      </div>
    </div>
  );
}