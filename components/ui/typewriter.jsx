// speed is the delay between characters in milliseconds. Lower values type faster.
export function Typewriter({
  lines,
  speed = 55,
  as: Component = "span",
  style,
  ...props
}) {
  const interval = Number.isFinite(speed) && speed >= 0 ? speed : 55;
  const length = lines.reduce(
    (total, line) => total + [...line.text].length,
    0,
  );
  let position = 0;

  function character(letter) {
    const index = position++;
    return (
      <span
        key={index}
        className={`type-character ${index === length - 1 ? "is-final" : ""}`}
        style={{ "--type-delay": `${300 + index * interval}ms` }}
      >
        {letter}
      </span>
    );
  }

  return (
    <Component {...props} style={{ ...style, "--type-speed": `${interval}ms` }}>
      <span className="sr-only">{lines.map((line) => line.text).join(" ")}</span>
      <span aria-hidden="true">
        {lines.map((line) => {
          const content = line.text.split(" ").map((word, index) => (
            <span key={index}>
              {index > 0 && character(" ")}
              <span className="whitespace-nowrap">
                {[...word].map(character)}
              </span>
            </span>
          ));
          return (
            <span key={line.text} className="block">
              {line.accent ? <em>{content}</em> : content}
            </span>
          );
        })}
      </span>
    </Component>
  );
}
