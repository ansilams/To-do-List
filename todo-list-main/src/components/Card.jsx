const Card = (props) => {
	return (
		<div className="card">
			<p>{props.text}</p>
			<button onClick={() => props.onDeleteTask(props.id)}>Complete</button>
		</div>
	);
};
export default Card;