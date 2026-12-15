const Header = ({ title, icons, rating, hover, emoji }) => {
	const currentRating = hover || rating;
	const currentEmoji = hover > 0 ? icons[hover - 1] : emoji;

	return (
		<div className="rating-header">
			<h1>{title}</h1>
			<p>How would you rate your experience?</p>

			<div className="rating-display">
				<span className="rating-number">
					{currentRating || 0}
					<span className="rating-total">/5</span>
				</span>

				<span className="rating-emoji">{currentEmoji || "⭐"}</span>
			</div>
		</div>
	);
};

export default Header;
