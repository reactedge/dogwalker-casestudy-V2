import CardContent from "@/components/CardContent";

const walks = [
  ["First light", "I’ll take your dog out first thing so they can stretch their legs before your working day begins."],
  ["Run and play", "For dogs with energy to spare, we’ll mix a brisk walk with short runs, games and water breaks."],
  ["Gentle rambles", "A quieter route with time to sniff and rest, especially for older dogs and those finding their confidence."],
];

export default function Walks() {
  return (
    <section id="walks" aria-labelledby="options">
      <div className="wrap">
        <h2 id="options">My walks</h2>
        <div className="choices">
          {walks.map(([name, text]) => (
            <CardContent key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
              <a className="link" href="#contact">Ask about {name.toLowerCase()} →</a>
            </CardContent>
          ))}
        </div>
      </div>
    </section>
  );
}
