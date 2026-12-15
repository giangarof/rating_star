// react imports
import { useState } from "react";

// components
import Modal from "./modal";
import Feedback from "./feedback";
import Button from "./button";
import Header from "./Header";

// style
import "../style/star.css";

const Star = ({ title, rates, icons }) => {
	const [rating, setRating] = useState(0);
	const [hover, setHover] = useState(0);
	const [success, setSuccess] = useState(null);
	const [emoji, setEmoji] = useState(null);
	const [feedback, setFeedback] = useState("");
	const [modal, setModal] = useState(false);

	const enterEvent = (index) => {
		setHover(index);
	};

	const leaveEvent = () => {
		setHover(0);
	};

	const clicked = (index) => {
		setRating(index);
		setEmoji(icons[index - 1]);
	};

	const submission = () => {
		setModal(true);
		setSuccess("Thanks for your feedback!");
	};

	const clearAll = () => {
		setFeedback("");
		setEmoji(null);
		setModal(false);
		setSuccess(null);
		setHover(0);
		setRating(0);
	};

	return (
		<main className="rating-page">
			<section className="rating-card">
				<Header
					title={title}
					icons={icons}
					emoji={emoji}
					rating={rating}
					hover={hover}
				/>

				<div className="stars-container">
					{rates.map((index) => (
						<button
							type="button"
							className={`star-button ${
								index <= (hover || rating) ? "active" : ""
							}`}
							key={index}
							onMouseEnter={() => enterEvent(index)}
							onMouseLeave={leaveEvent}
							onClick={() => clicked(index)}
							aria-label={`Rate ${index} out of 5`}
						>
							★
						</button>
					))}
				</div>

				<Feedback feedback={feedback} setFeedback={setFeedback} />

				<Button rating={rating} submission={submission} />
			</section>

			<Modal
				modal={modal}
				success={success}
				rating={rating}
				emoji={emoji}
				feedback={feedback}
				clearAll={clearAll}
			/>
		</main>
	);
};

export default Star;
