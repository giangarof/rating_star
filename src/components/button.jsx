const Button = ({ rating, submission }) => {
	return (
		<button
			className="submit-button"
			disabled={rating === 0}
			onClick={submission}
		>
			Submit Feedback
		</button>
	);
};

export default Button;
