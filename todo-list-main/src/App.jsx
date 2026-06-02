// import { useState } from 'react'
import "./App.css";
import Tasks from "./components/Tasks";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Counter from "./components/Counter";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
	return (
		<BrowserRouter>
			<div className="App">
				<header>
					<Navbar />
					<h1>Todo App</h1>
					<h2>This is my first application.</h2>
				</header>
				<main>
					<Routes>
						<Route path="/" element={<Tasks />} />
						<Route path="/about" element={<About />} />
						<Route path="/counter" element={<Counter />} />
					</Routes>
				</main>
			</div>
		</BrowserRouter>
	);
}

export default App;
