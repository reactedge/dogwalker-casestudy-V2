import { Sunrise, Dog, Waves } from "lucide-react";

const benefits = [
  { icon: Sunrise, title: "Early starts", text: "First walks of the day, while the world is still waking up." },
  { icon: Dog, title: "Every dog welcome", text: "Big or small, bouncy or shy, I walk at your dog’s pace." },
  { icon: Waves, title: "Outdoor adventures", text: "Beach runs, coastal trails and plenty of time to sniff and play." },
];

export default function Benefits() {
  return (
    <ul className="wrap benefits">
      {benefits.map(({ icon: Icon, title, text }) => (
        <li key={title}>
          <div className="badge"><Icon size={42} strokeWidth={1.7} /></div>
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
