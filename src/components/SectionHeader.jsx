import { Fragment } from "react";

const splitWords = (text) => text.split(/\s+/);

/* The title is split into letters and the intro into words so CSS can bring them in one
   after another; screen readers get the whole text instead of the pieces. */
const SectionHeader = ({ title, children }) => {
  const text = String(children).trim();
  let letterIndex = 0;

  return (
    <div className="section-header">
      <h2 className="section-title">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {splitWords(title).map((word, i) => (
            <Fragment key={i}>
              <span className="section-title-word">
                {Array.from(word).map((letter, j) => (
                  <span key={j} className="section-letter" style={{ "--i": letterIndex++ }}>
                    {letter}
                  </span>
                ))}
              </span>{" "}
            </Fragment>
          ))}
        </span>
      </h2>

      <p className="section-blurb">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {splitWords(text).map((word, i) => (
            <Fragment key={i}>
              <span className="section-word" style={{ "--i": i }}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </span>
      </p>
    </div>
  );
};

export default SectionHeader;
