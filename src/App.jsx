import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Star from "./components/star";

function App() {
	

	const rates = [1, 2, 3, 4, 5];
	const icons = ["🤮", "☹️", "🙂", "😊", "😎"];

	return (
		<>
			<Star title='Star rating system' rates={rates} icons={icons} />
		</>
	);
}

export default App;
