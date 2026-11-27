import { BookOpen, Sparkles } from "lucide-react";
import Librarian from "./Librarian";

export default function WelcomeScreen() {
  return (
    <section className="hero" id="welcome">
      <div className="hero-content">
        <div className="eyebrow">
          <Sparkles size={15} />
          YOUR PERSONAL DIGITAL LIBRARY
        </div>

        <h1>
          Every story has
          <br />
          a <span>place here.</span>
        </h1>

        <p className="hero-description">
          Curious about Abulele? You've come to the right place. Explore his
          journey, discover his work and get to know the person behind the
          projects.
        </p>

        <div className="welcome-note">
          <BookOpen size={18} />
          <span>One question. A whole library of answers.</span>
        </div>
      </div>

      <div className="illustration-panel">
        <div className="shelf shelf-top">
          <span>THE STORY SO FAR</span>
          <div className="shelf-books">
            <i /><i /><i /><i /><i />
          </div>
        </div>

        <Librarian />

        <div className="illustration-caption">
          <span className="online-dot" />
          Your librarian is ready to help
        </div>
      </div>
    </section>
  );
}
