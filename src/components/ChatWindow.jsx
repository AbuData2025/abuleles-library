import { useEffect, useRef } from "react";
import { BookOpen } from "lucide-react";
import ChatInput from "./ChatInput";
import SuggestedQuestions from "./SuggestedQuestions";

function Avatar() {
  return (
    <div className="chat-avatar" aria-hidden="true">
      <BookOpen size={18} />
    </div>
  );
}

export default function ChatWindow({ messages, isTyping, onAsk }) {
  const endRef = useRef(null);
  const hasStarted = messages.length > 0;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isTyping]);

  return (
    <div className="chat-window">
      {!hasStarted ? (
        <div className="empty-chat">
          <Avatar />
          <div className="librarian-message">
            <span className="message-author">Your Librarian</span>
            <p>
              Well, hello there! Welcome to Abulele's Library. What can I help
              you with today?
            </p>
            <SuggestedQuestions onAsk={onAsk} disabled={isTyping} />
          </div>
        </div>
      ) : (
        <div className="message-list" aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={`message-row ${message.sender}`}>
              {message.sender === "librarian" && <Avatar />}
              <div className="message-bubble">{message.text}</div>
            </div>
          ))}

          {isTyping && (
            <div className="message-row librarian">
              <Avatar />
              <div className="message-bubble typing" aria-label="The librarian is typing">
                <span /><span /><span />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      )}

      {hasStarted && (
        <SuggestedQuestions onAsk={onAsk} disabled={isTyping} variant="chips" />
      )}

      <ChatInput onSend={onAsk} disabled={isTyping} />
    </div>
  );
}
