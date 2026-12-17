// A band of large serif words that slides sideways as the page scrolls (it is
// tied to the scroll, so it never moves on its own). Decorative only.
const words = ["SwiftUI", "React Native", "TypeScript", "Figma", "App Store", "Expo", "Firebase"];

export default function WordStrip() {
  const line = [...words, ...words, ...words];

  return (
    <div data-scrub aria-hidden="true" className="word-strip">
      <div className="word-strip-track">
        {line.map((word, index) => (
          <span key={`${word}-${index}`} className={index % 2 ? "is-outline" : undefined}>
            {word}
            <span className="word-strip-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
