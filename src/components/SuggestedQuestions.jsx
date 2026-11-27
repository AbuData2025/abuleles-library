import { ArrowUpRight } from "lucide-react";
import { suggestions } from "../data/knowledge";

// variant "grid": large buttons on the empty chat.
// variant "chips": compact row shown above the input once chatting.
export default function SuggestedQuestions({ onAsk, disabled, variant = "grid" }) {
  const buttons = suggestions.map((text) => (
    <button key={text} type="button" disabled={disabled} onClick={() => onAsk(text)}>
      {text}
      {variant === "grid" && <ArrowUpRight size={15} />}
    </button>
  ));

  if (variant === "chips") {
    return <div className="suggestion-chips">{buttons}</div>;
  }

  return (
    <div className="suggestions">
      <span>NOT SURE WHERE TO START?</span>
      <div className="suggestion-list">{buttons}</div>
    </div>
  );
}
