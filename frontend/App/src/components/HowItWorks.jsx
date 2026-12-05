import { Link } from "react-router-dom";
import "./HowItWorks.css";

const steps = [
  {
    title: "Tell us about your trip",
    text: "Choose your destination, dates, budget and number of travelers.",
  },
  {
    title: "Pick your interests",
    text: "Nature, history, food, adventure and more.",
  },
  {
    title: "Get your AI itinerary",
    text: "Receive a day-by-day plan and save it to your trips.",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-section" id="how-it-works">
      <div className="container">
        <div className="how-heading">
          <span>HOW IT WORKS</span>
          <h2>Your trip, planned in three steps</h2>
        </div>

        <ol className="how-grid">
          {steps.map((step, index) => (
            <li className="how-card" key={step.title}>
              <span className="how-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <Link className="how-button" to="/plan-trip">
          Plan with AI ✨
        </Link>
      </div>
    </section>
  );
};

export default HowItWorks;
