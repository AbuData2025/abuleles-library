import { BookOpen } from "lucide-react";

// CSS-only placeholder. Replace with the final illustrated mascot later.
export default function Librarian() {
  return (
    <div className="mascot-scene">
      <div className="mascot-glow" />
      <div className="book-stack">
        <div />
        <div />
        <div />
      </div>

      <div className="mascot">
        <div className="antenna antenna-left" />
        <div className="antenna antenna-right" />
        <div className="worm-body">
          <div className="worm-segment segment-one" />
          <div className="worm-segment segment-two" />
          <div className="worm-segment segment-three" />
          <div className="worm-head">
            <div className="eyes">
              <span />
              <span />
            </div>
            <div className="glasses">
              <span />
              <span />
            </div>
            <div className="smile" />
          </div>
        </div>
        <div className="bowtie">◆</div>
      </div>

      <div className="desk">
        <div className="desk-top" />
        <div className="desk-front" />
        <div className="desk-book">
          <BookOpen size={27} />
        </div>
      </div>
    </div>
  );
}
