import React, { useState } from 'react';
import './Portfolio.css';
import { title } from 'process';

const title_1 = "Mental Health Assistant - Depression Diagnosis System";
const description_1 = (
	<>
		A web application designed to assist in the diagnosis of depression through a series of questionnaires and assessments. The system analyzes user responses to provide insights into their mental health status.
		<br /><br />
		This project showcases a user-friendly interface where individuals can answer questions related to their mental health. The application uses a scoring system to evaluate the severity of depression symptoms based on established clinical criteria. It aims to provide users with a preliminary assessment and encourage them to seek professional help if necessary.
		<br /><br />
		The project used <b>React</b> for the frontend, Node.js for the backend, and SQLite for data storage. It emphasizes user privacy and data security, ensuring that sensitive information is handled with care.
	</>
);

const title_2 = "Deep Fake Detection System";
const description_2 = (
	<>
		Python web application that detects deep fake videos using advanced machine learning algorithms. Users can upload videos, and the system analyzes them to identify signs of manipulation.
		<br /><br />
		This project leverages a convolutional neural network (CNN) trained on thousands of deep fake and real video samples. The frontend is built with <b>React</b>, the backend uses Python (Flask), and the AI model is served via TensorFlow. The app is designed to help users verify the authenticity of videos, especially in an era where misinformation is prevalent.
		<br /><br />
		The system provides a user-friendly interface for uploading videos, Images, Audios and receiving analysis results.
	</>
);

const title_3 = "Travel Agency Website";
const description_3 = (
	<>
		A comprehensive travel agency website that allows users to explore various travel packages, book trips, and manage their bookings online.
		<br /><br />
		This project features a responsive design built with <b>React</b>, enabling users to browse through different travel destinations, view package details, and make bookings directly through the site. The backend is powered by Node.js and Express, handling user authentication, booking management, and payment processing.
		<br /><br />
		The site includes features like user reviews, package filtering, and a secure payment gateway integration,
		ensuring a seamless user experience from browsing to booking. It aims to provide a one-stop solution for travel enthusiasts looking to plan their next adventure.
	</>
);

const title_4 = "UV Notepad";
const description_4 = (
	<>
		A modern, lightweight notepad app designed for quick note-taking and organization. UV Notepad features a clean interface, dark mode, and instant search.
		<br /><br />
		Built with <b>React</b> and <b>TypeScript</b> for the frontend, and <b>Electron</b> for desktop deployment. Notes are saved locally for privacy, and users can organize notes with tags and color labels.
		<br /><br />
		The app is ideal for students, developers, and anyone who needs a distraction-free writing environment with fast access to their notes.
	</>
);

const imagePaths = [
	'images/portfolio_img/3_Home.PNG',
	'/images/portfolio_img/2_Login.PNG',
	'/images/portfolio_img/1_Signup.PNG',
	'/images/portfolio_img/10_DepTask3.PNG',
	'/images/portfolio_img/13_DepTask5.PNG',
	'/images/portfolio_img/14_DepDailyTasks.PNG',
	'/images/portfolio_img/18_DepOutcomes.PNG',
	'/images/portfolio_img/25_AnxTask4.PNG',
	'/images/portfolio_img/26_StressTask1.PNG',
	'/images/portfolio_img/27_StressTask3.PNG',
	'/images/portfolio_img/28_StressTask5.PNG',
	'/images/portfolio_img/29_StressTask6.PNG',
	'/images/portfolio_img/30_StressTask7.PNG',
];

const imagePaths2 = [
	'/images/portfolio_img/2/1.png',
	'/images/portfolio_img/2/2.png',
	'/images/portfolio_img/2/3.png',
	'/images/portfolio_img/2/4.png',

];

const imagePaths3 = [
	'/images/portfolio_img/3/2.png',
	'/images/portfolio_img/3/1.png',
	'/images/portfolio_img/3/3.png',
	'/images/portfolio_img/3/4.png',
	'/images/portfolio_img/3/5.png',
	'/images/portfolio_img/3/6.png',
];

const imagePaths4 = [
	'/images/portfolio_img/4/1.png',
	'/images/portfolio_img/4/2.png',
	'/images/portfolio_img/4/3.png',
	'/images/portfolio_img/4/4.png',
	'/images/portfolio_img/4/5.png',
];

const projects = imagePaths.map(image => ({
	title: title_1,
	image,
	description: description_1,
}));

const projects2 = imagePaths2.map(image => ({
	title: title_2,
	image,
	description: description_2,
}));

const projects3 = imagePaths3.map(image => ({
	title: title_3,
	image,
	description: description_3,
}));

const projects4 = imagePaths4.map(image => ({
	title: title_4,
	image,
	description: description_4,
}));

function Portfolio() {
	const [current, setCurrent] = useState(0);
	const total = projects.length;

	const [current2, setCurrent2] = useState(0);
	const total2 = projects2.length;

	const [current3, setCurrent3] = useState(0);
	const total3 = projects3.length;

	const [current4, setCurrent4] = useState(0);
	const total4 = projects4.length;

	const nextSlide = () => setCurrent(c => (c + 1) % total);
	const prevSlide = () => setCurrent(c => (c - 1 + total) % total);

	const nextSlide2 = () => setCurrent2(c => (c + 1) % total2);
	const prevSlide2 = () => setCurrent2(c => (c - 1 + total2) % total2);

	const nextSlide3 = () => setCurrent3(c => (c + 1) % total3);
	const prevSlide3 = () => setCurrent3(c => (c - 1 + total3) % total3);

	const nextSlide4 = () => setCurrent4(c => (c + 1) % total4);
	const prevSlide4 = () => setCurrent4(c => (c - 1 + total4) % total4);

	return (
		<div className="portfolio-page">
			<nav className="navbar">
				<a className="navbar-link" href="/">
					Home
				</a>
				<a className="navbar-link currunt" href="/portfolio">
					Portfolio
				</a>
				<a className="navbar-link" href="/services">
					Services
				</a>
				<a className="navbar-link" href="/shop">
					Shop
				</a>
				<a className="navbar-link" href="/blog">
					Blog
				</a>
				<a className="navbar-link" href="/about">
					About
				</a>
				<a className="navbar-link" href="/contact">
					Contact
				</a>
				<a className="navbar-link book" href="/book">
					Book Now
				</a>
			</nav>
			<h1 className="portfolio-title">Our Portfolio</h1>
			{/* First project: description left, slideshow right */}
			<div className="portfolio-slideshow-container reverse">
				<div className="portfolio-slideshow-desc">
					<h2>{projects[current].title}</h2>
					<p>{projects[current].description}</p>
				</div>
				<div className="portfolio-slideshow-image">
					<button
						className="portfolio-slide-btn left"
						onClick={prevSlide}
						aria-label="Previous project"
					>
						&#8701;
					</button>
					<img
						src={projects[current].image}
						alt={projects[current].title}
						className="portfolio-image"
					/>
					<button
						className="portfolio-slide-btn right"
						onClick={nextSlide}
						aria-label="Next project"
					>
						&#8702;
					</button>
					<div className="portfolio-slide-indicator inside-slideshow">
						{projects.map((_, idx) => (
							<span
								key={idx}
								className={idx === current ? 'active' : ''}
							/>
						))}
					</div>
				</div>
			</div>
			{/* Second project: description left, slideshow right */}
			<div className="portfolio-slideshow-container">
				<div className="portfolio-slideshow-desc">
					<h2>{projects2[current2].title}</h2>
					<p>{projects2[current2].description}</p>
				</div>
				<div className="portfolio-slideshow-image">
					<button
						className="portfolio-slide-btn left"
						onClick={prevSlide2}
						aria-label="Previous project"
					>
						&#8701;
					</button>
					<img
						src={projects2[current2].image}
						alt={projects2[current2].title}
						className="portfolio-image"
					/>
					<button
						className="portfolio-slide-btn right"
						onClick={nextSlide2}
						aria-label="Next project"
					>
						&#8702;
					</button>
					<div className="portfolio-slide-indicator inside-slideshow">
						{projects2.map((_, idx) => (
							<span
								key={idx}
								className={idx === current2 ? 'active' : ''}
							/>
						))}
					</div>
				</div>
			</div>
			{/* Third project: slideshow left, description right */}
			<div className="portfolio-slideshow-container">
				<div className="portfolio-slideshow-image">
					<button
						className="portfolio-slide-btn left"
						onClick={prevSlide3}
						aria-label="Previous project"
					>
						&#8701;
					</button>
					<img
						src={projects3[current3].image}
						alt={projects3[current3].title}
						className="portfolio-image"
					/>
					<button
						className="portfolio-slide-btn right"
						onClick={nextSlide3}
						aria-label="Next project"
					>
						&#8702;
					</button>
					<div className="portfolio-slide-indicator inside-slideshow">
						{projects3.map((_, idx) => (
							<span
								key={idx}
								className={idx === current3 ? 'active' : ''}
							/>
						))}
					</div>
				</div>
				<div className="portfolio-slideshow-desc">
					<h2>{projects3[current3].title}</h2>
					<p>{projects3[current3].description}</p>
				</div>
			</div>
			{/* Fourth project: description left, slideshow right */}
			<div className="portfolio-slideshow-container">
				<div className="portfolio-slideshow-desc">
					<h2>{projects4[current4].title}</h2>
					<p>{projects4[current4].description}</p>
				</div>
				<div className="portfolio-slideshow-image">
					<button
						className="portfolio-slide-btn left"
						onClick={prevSlide4}
						aria-label="Previous project"
					>
						&#8701;
					</button>
					<img
						src={projects4[current4].image}
						alt={projects4[current4].title}
						className="portfolio-image"
					/>
					<button
						className="portfolio-slide-btn right"
						onClick={nextSlide4}
						aria-label="Next project"
					>
						&#8702;
					</button>
					<div className="portfolio-slide-indicator inside-slideshow">
						{projects4.map((_, idx) => (
							<span
								key={idx}
								className={idx === current4 ? 'active' : ''}
							/>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

export default Portfolio;
