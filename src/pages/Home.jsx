import { useEffect, useRef, useState } from "react";
import { BookOpen, Library, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import WelcomeScreen from "../components/WelcomeScreen";
import ChatWindow from "../components/ChatWindow";
import { getResponse } from "../data/knowledge";

const REPLY_DELAY_MS = 900;

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const nextId = useRef(0);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function ask(text) {
    const question = text.trim();
    if (!question || isTyping) return;

    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, sender: "visitor", text: question },
    ]);
    setIsTyping(true);

    timer.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, sender: "librarian", text: getResponse(question) },
      ]);
      setIsTyping(false);
    }, REPLY_DELAY_MS);
  }

  return (
    <main className="library-app">
      <Navbar />
      <WelcomeScreen />

      <section className="chat-section" id="discover">
        <div className="chat-heading">
          <span className="section-icon">
            <Library size={20} />
          </span>
          <div>
            <h2>Ask the librarian</h2>
            <p>What would you like to discover today?</p>
          </div>
        </div>

        <ChatWindow messages={messages} isTyping={isTyping} onAsk={ask} />

        <p className="chat-disclaimer">
          <Sparkles size={13} />
          Your curiosity is always welcome. The library is still growing.
        </p>
      </section>

      <footer id="about">
        <div className="footer-brand">
          <BookOpen size={17} />
          ABULELE'S LIBRARY
        </div>
        <span>A little curiosity goes a long way.</span>
        <span>© 2026 Abulele Mndini</span>
      </footer>
    </main>
  );
}
