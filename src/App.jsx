import React, { useState, useEffect } from "react";
import {
  FaQuoteLeft,
  FaRedo,
  FaTwitter,
  FaCopy,
  FaHistory,
  FaPlus,
  FaDownload,
  FaSearch,
  FaStar,
  FaVolumeUp,
  FaMoon,
  FaSun
} from "react-icons/fa";
import quotesData from "./quotes.json";
import "./App.css";

const colors = [
  "#FFB6C1", "#ADD8E6", "#90EE90", "#FFA07A", "#D8BFD8",
  "#F0E68C", "#E6E6FA", "#FFD700", "#98FB98", "#87CEEB",
  "#1e1e1e", "#333333", "#ffefd5", "#00bcd4", "#ffccbc"
];

function getContrastColor(hex) {
  const color = hex.replace("#", "");
  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 125 ? "#000000" : "#ffffff";
}

function App() {
  const [quote, setQuote] = useState({ text: "", author: "" });
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [userQuotes, setUserQuotes] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [bgColor, setBgColor] = useState("#ffd8a9");
  const [textColor, setTextColor] = useState("#000000");

  const allQuotes = [...quotesData, ...userQuotes];

  const getRandomQuote = () => {
    const random = allQuotes[Math.floor(Math.random() * allQuotes.length)];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const contrastColor = getContrastColor(randomColor);

    setQuote(random);
    setHistory((prev) => [random, ...prev]);
    setBgColor(randomColor);
    setTextColor(contrastColor);
  };

  const tweet = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      `"${quote.text}" — ${quote.author}`
    )}`;
    window.open(url, "_blank");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`${quote.text} — ${quote.author}`);
    alert("Copied to clipboard!");
  };

  const speakQuote = () => {
    const speech = new SpeechSynthesisUtterance(`${quote.text} by ${quote.author}`);
    window.speechSynthesis.speak(speech);
  };

  const downloadQuote = () => {
    const element = document.createElement("a");
    const file = new Blob([`${quote.text}\n\n- ${quote.author}`], {
      type: "text/plain",
    });
    element.href = URL.createObjectURL(file);
    element.download = "quote.txt";
    document.body.appendChild(element);
    element.click();
  };

  const addCustomQuote = () => {
    if (!text.trim()) return alert("Quote text is required.");
    const newQuote = { text, author: author || "Unknown" };
    setUserQuotes([...userQuotes, newQuote]);
    setText("");
    setAuthor("");
    alert("Quote added!");
  };

  const toggleFavorite = () => {
    const exists = favorites.some(
      (q) => q.text === quote.text && q.author === quote.author
    );
    if (!exists) setFavorites([...favorites, quote]);
  };

  const filteredQuotes = allQuotes.filter((q) =>
    q.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    getRandomQuote();
  }, []);

  return (
    <div
      className={`app ${isDarkMode ? "dark" : ""}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        transition: "background-color 0.5s ease, color 0.5s ease",
      }}
    >
      <div className="quote-box">
        <FaQuoteLeft size={32} className="icon" />
        <p className="quote">"{quote.text}"</p>
        <p className="author">— {quote.author}</p>

        <div className="buttons">
          <button onClick={getRandomQuote}><FaRedo /> New</button>
          <button onClick={tweet}><FaTwitter /> Tweet</button>
          <button onClick={copyToClipboard}><FaCopy /> Copy</button>
          <button onClick={speakQuote}><FaVolumeUp /> Speak</button>
          <button onClick={downloadQuote}><FaDownload /> Download</button>
          <button onClick={toggleFavorite}><FaStar /> Favorite</button>
          <button onClick={() => setShowHistory(!showHistory)}><FaHistory /> History</button>
          <button onClick={() => setShowSearch(!showSearch)}><FaSearch /> Search</button>
          <button onClick={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? <FaSun /> : <FaMoon />} Mode
          </button>
        </div>

        <div className="add-quote">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your quote"
          />
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author (optional)"
          />
          <button onClick={addCustomQuote}><FaPlus /> Add Quote</button>
        </div>

        {showSearch && (
          <div className="search-results">
            <h3>Search Quotes</h3>
            <input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <ul>
              {filteredQuotes.map((q, i) => (
                <li key={i}>
                  “{q.text}” — {q.author}
                </li>
              ))}
            </ul>
          </div>
        )}

        {showHistory && history.length > 1 && (
          <div className="history">
            <h3>Quote History</h3>
            <ul>
              {history.slice(1).map((q, i) => (
                <li key={i}>
                  “{q.text}” — {q.author}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
