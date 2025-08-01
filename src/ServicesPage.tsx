import React, { useState } from 'react';
import './Services.css';

const Navbar = () => (
	<nav className="navbar">
		<a className="navbar-link" href="/">
			Home
		</a>
		<a className="navbar-link" href="/portfolio">
			Portfolio
		</a>
		<a className="navbar-link" href="/services">
			Services
		</a>
		<a className="navbar-link" href="#shop">
			Shop
		</a>
		<a className="navbar-link" href="#blog">
			Blog
		</a>
		<a className="navbar-link" href="#about">
			About
		</a>
		<a className="navbar-link" href="#contact">
			Contact
		</a>
		<a className="navbar-link book" href="#book">
			Book Now
		</a>
	</nav>
);

const projects = [
	{
		id: 1,
		title: 'Green Screen Magic',
		category: 'Green Screen',
		videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
		beforeImg: '/portfolio/greenscreen-before.jpg',
		afterImg: '/portfolio/greenscreen-after.jpg',
		description:
			'Seamless green screen replacement for a commercial spot. Notice the lighting and edge detail.',
	},
	{
		id: 2,
		title: 'Epic VFX Shot',
		category: 'VFX Edits',
		videoUrl: 'https://www.youtube.com/embed/ysz5S6PUM-U',
		beforeImg: '/portfolio/vfx-before.jpg',
		afterImg: '/portfolio/vfx-after.jpg',
		description: 'Explosion and environment transformation for a sci-fi short film.',
	},
	{
		id: 3,
		title: '3D Logo Animation',
		category: '3D Design',
		videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
		beforeImg: '/portfolio/3d-before.jpg',
		afterImg: '/portfolio/3d-after.jpg',
		description: 'Brand logo brought to life with 3D animation and dynamic lighting.',
	},
];

const categories = ['All', 'Green Screen', 'VFX Edits', '3D Design'];

type BeforeAfterSliderProps = {
	before: string;
	after: string;
};

function BeforeAfterSlider({ before, after }: BeforeAfterSliderProps) {
	const [slider, setSlider] = useState(50);
	return (
		<div className="ba-slider">
			<img src={before} alt="Before" className="ba-img" />
			<div
				className="ba-img ba-img-after"
				style={{ width: `${slider}%` }}
			>
				<img src={after} alt="After" />
			</div>
			<input
				type="range"
				min="0"
				max="100"
				value={slider}
				onChange={e => setSlider(Number(e.target.value))}
				className="ba-range"
				aria-label="Before After Slider"
			/>
		</div>
	);
}

function Portfolio() {
	const [selected, setSelected] = useState('All');
	const filtered =
		selected === 'All'
			? projects
			: projects.filter(p => p.category === selected);

	return (
		<div className="portfolio-page">
			<Navbar />
			<h1 className="portfolio-title">Portfolio</h1>
			<div className="portfolio-categories">
				{categories.map(cat => (
					<button
						key={cat}
						className={`portfolio-cat-btn${
							selected === cat ? ' active' : ''
						}`}
						onClick={() => setSelected(cat)}
					>
						{cat}
					</button>
				))}
			</div>
			<div className="portfolio-grid">
				{filtered.map(project => (
					<div className="portfolio-card" key={project.id}>
						<div className="portfolio-media">
							<iframe
								src={project.videoUrl}
								title={project.title}
								frameBorder="0"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
								allowFullScreen
								className="portfolio-video"
							></iframe>
							<BeforeAfterSlider
								before={project.beforeImg}
								after={project.afterImg}
							/>
						</div>
						<div className="portfolio-info">
							<h2>{project.title}</h2>
							<span className="portfolio-category">
								{project.category}
							</span>
							<p>{project.description}</p>
							<a
								href="#book"
								className="portfolio-book-btn"
							>
								Want similar work? → Book Me
							</a>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

export default Portfolio;
