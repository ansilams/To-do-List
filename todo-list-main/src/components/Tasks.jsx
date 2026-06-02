import { useEffect, useState } from "react";
import Card from "./Card";
import Input from "./Input";

const initialTasks = [
];
const onDeleteHandler = () => {};
const Tasks = () => {
	const [tasks, setTasks] = useState([]);

	const handleGetTasks = async () => {
		try{
			const response = await fetch("http://localhost:8010");
			const data = await response.json();
			if (data){
				setTasks(data)
			}
		} catch (error){
			alert("something went wrong: ",error.message);
		}
	};

	const addTaskHandler = async (newTask) => {
		const body = {
			task_id: Math.random(),
			task_name: newTask
		}
		try{
			await fetch("http://localhost:8010/add", {
			method: "POST",
			headers: {"Content-Type": "application/json"},
			body: JSON.stringify(body)
			});
			await handleGetTasks();
		} catch (error) {
			alert("something went wrong: ", error.message);
		}
	};

	const deleteTaskHandler = async (id) => {
		try{
			await fetch(`http://localhost:8010/`+id, {
			method: "DELETE",
			});
			await handleGetTasks();
		} catch(error) {
			alert("something went wrong: ", error.message);
		}
	}

	useEffect(() => { handleGetTasks(); },[]);

	return (
		<div>
			<Input onAddTask={addTaskHandler} />
			{
			tasks.map((task) => (
				<Card 
					onDeleteTask = {deleteTaskHandler}
					text={task.task_name}
					id={task.task_id}
				/>
			))
			}
		</div>
	);
};

export default Tasks;
