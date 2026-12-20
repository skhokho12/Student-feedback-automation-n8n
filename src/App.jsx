import FeedbackForm from "./components/FeedbackForm.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import "./style.css";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-layout" aria-labelledby="page-title">
        <section className="intro-panel">
          <p className="eyebrow intro-eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Learner notes / 01
          </p>
          <h1 id="page-title">
            Help us make <em>learning</em> work better.
          </h1>
          <p className="intro-copy">
            A few honest words can shape a better class for everyone. Tell us
            what worked, what didn’t, and what you’d change.
          </p>
          <div className="impact-note">
            <span className="impact-number" aria-hidden="true">
              01
            </span>
            <div>
              <h2>Small notes. Real impact.</h2>
              <p>
                Your feedback helps instructors improve the learning experience.
              </p>
            </div>
          </div>
        </section>
        <FeedbackForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
