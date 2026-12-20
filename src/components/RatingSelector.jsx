const ratings = [1, 2, 3, 4, 5];

function RatingSelector() {
  return (
    <fieldset className="rating-fieldset">
      <legend className="field-label">Rating</legend>
      <p className="rating-question">How was your experience?</p>
      <div className="rating-options">
        {ratings.map((rating) => (
          <label className="rating-option" key={rating}>
            <input
              type="radio"
              name="rating"
              value={rating}
              required={rating === 1}
            />
            <span>{rating}</span>
          </label>
        ))}
      </div>
      <div className="rating-ends" aria-hidden="true">
        <span>Needs improvement</span>
        <span>Excellent</span>
      </div>
    </fieldset>
  );
}

export default RatingSelector;
