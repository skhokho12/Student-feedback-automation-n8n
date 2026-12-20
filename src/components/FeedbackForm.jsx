import { useState } from "react";
import RatingSelector from "./RatingSelector.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import SuccessMessage from "./SuccessMessage.jsx";

function FeedbackForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const feedback = {
      studentName: formData.get("studentName").trim(),
      email: formData.get("email").trim(),
      courseName: formData.get("courseName").trim(),
      rating: Number(formData.get("rating")),
      feedbackMessage: formData.get("feedbackMessage").trim(),
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(feedback.email)) {
      setStatus({ type: "error", message: "Enter a valid email address." });
      return;
    }

    if (feedback.rating < 1 || feedback.rating > 5) {
      setStatus({ type: "error", message: "Choose a rating from 1 to 5." });
      return;
    }

    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      setStatus({
        type: "error",
        message:
          "The webhook URL is not configured. Copy .env.example to .env, add your URL, and restart the development server.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedback),
      });
      const responseText = await response.text();
      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok || result.success !== true) {
        throw new Error(
          result.message ||
            `The webhook returned an error (${response.status}).`,
        );
      }

      form.reset();
      setStatus({
        type: "success",
        message: result.message || "Thank you. Your feedback was submitted.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: `We could not submit your feedback. Check the webhook URL and n8n status, then try again. ${error.message}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="form-panel" aria-labelledby="feedback-title">
      <div className="form-heading">
        <p className="eyebrow">Course feedback</p>
        <h2 id="feedback-title">Tell us what you think</h2>
        <p>Your answers help us understand what to keep and what to improve.</p>
      </div>

      <form
        className="feedback-form"
        onSubmit={handleSubmit}
        aria-busy={isSubmitting}
      >
        {status?.type === "success" && (
          <SuccessMessage message={status.message} />
        )}
        {status?.type === "error" && <ErrorMessage message={status.message} />}
        <div className="form-row">
          <div className="field">
            <label htmlFor="studentName">Student name</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Alex Morgan"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="courseName">Course name</label>
          <input
            id="courseName"
            name="courseName"
            type="text"
            placeholder="Which course are you reviewing?"
            required
          />
        </div>

        <RatingSelector />

        <div className="field">
          <label htmlFor="feedbackMessage">Feedback message</label>
          <textarea
            id="feedbackMessage"
            name="feedbackMessage"
            placeholder="Share what stood out to you..."
            rows="4"
            required
          />
        </div>

        <button className="submit-button" type="submit" disabled={isSubmitting}>
          <span>
            {isSubmitting ? "Sending feedback..." : "Submit feedback"}
          </span>
          <span className="submit-arrow" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}

export default FeedbackForm;
