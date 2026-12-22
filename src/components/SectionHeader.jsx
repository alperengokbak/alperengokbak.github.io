import { Fragment } from "react";

/* The intro is split into words so CSS can light them up in turn; screen readers get the
   whole sentence instead of the pieces. */
const SectionHeader = ({ title, children }) => {
  const text = String(children).trim();

  return (
    <div className="section-header">
      <h2 className="section-title">{title}</h2>

      <p className="section-blurb">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {text.split(/\s+/).map((word, i) => (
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
