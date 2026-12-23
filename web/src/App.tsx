import { useState } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");

  const shorten = async () => {
    const request = await fetch("/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const response = await request.json();

    setShortenedUrl(response.shortened);
  };

  return (
    <>
      <section>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          type="text"
          placeholder="https://your.url.com"
        />
        <button onClick={shorten}> Shortify </button>
        {!!shortenedUrl && (
          <>
            <h3>short url: </h3>
            <p>{shortenedUrl}</p>
          </>
        )}
      </section>
    </>
  );
}

export default App;
