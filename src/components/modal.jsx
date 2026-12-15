const Modal = ({ modal, success, rating, emoji, feedback, clearAll }) => {
	if (!modal) return null;

	return (
		<div className="modal-overlay">
			<div className="success-modal">
				<div className="success-icon">✓</div>

				<h2>{success}</h2>
				<p className="modal-subtitle">
					We appreciate you taking the time to rate us.
				</p>

				<div className="modal-rating">
					<span>{rating}/5</span>
					<span>{emoji}</span>
				</div>

				{feedback && (
					<div className="submitted-feedback">
						<h3>Your feedback</h3>
						<p>{feedback}</p>
					</div>
				)}

				<button className="modal-button" onClick={clearAll}>
					Done
				</button>
			</div>
		</div>
	);
};

export default Modal;
