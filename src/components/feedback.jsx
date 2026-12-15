const Feedback = ({ feedback, setFeedback }) => {
	return (
		<div className="feedback-container">
			<label htmlFor="feedback">
				Share your feedback
				<span> (optional)</span>
			</label>

			<textarea
				name="feedback"
				id="feedback"
				placeholder="Tell us about your experience..."
				value={feedback}
				onChange={(e) => setFeedback(e.target.value)}
			/>
		</div>
	);
};

export default Feedback;
