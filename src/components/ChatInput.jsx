import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!value.trim() || disabled) return;
    onSend(value);
    setValue("");
  }

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Ask me anything about Abulele..."
        aria-label="Ask the librarian a question"
      />
      <button type="submit" aria-label="Send question" disabled={disabled || !value.trim()}>
        <Send size={19} />
      </button>
    </form>
  );
}
