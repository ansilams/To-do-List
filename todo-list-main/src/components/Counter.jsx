import { useState } from "react";
import { useEffect } from "react";

const Counter = () => {
	const [count, setCount] = useState(0);
	const [isValid, setIsValid] = useState(false);
	const increment = () => {
		setCount(count + 1);
		console.log(count);
	};
	const decrement = () => {
		setCount(count - 1);
		console.log(count);
	};
	useEffect(() => {
		if (count == 0) {
			setIsValid(true);
		} else {
			setIsValid(false);
		}
	});
	return (
		<div>
			<h2>{count}</h2>
			<button class="counterBtn" onClick={increment}>
				Increment
			</button>
			<button disabled={isValid} class="counterBtn" onClick={decrement}>
				Decrement
			</button>
		</div>
	);
};
export default Counter;
