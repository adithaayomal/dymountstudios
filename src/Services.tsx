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
		<a className="navbar-link currunt" href="/services">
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
);

function Services() {
	return (
		<div className="portfolio-page">
			<Navbar />
			<h1 className="portfolio-title">Services</h1>
			<section className="services-section" id="services">
				<div className="services-cards" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', justifyItems: 'center', width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem', background: 'transparent', zIndex: 1}}>
					<div className="service-card">
						<div className="service-icon">🎬</div>
						<h3>VFX Production</h3>
						<p>High-end visual effects for film, TV, and digital media.</p>
					</div>
					<div className="service-card">
						<div className="service-icon">🟩</div>
						<h3>Green Screen</h3>
						<p>Professional green screen shooting and compositing for seamless backgrounds.</p>
					</div>
					<div className="service-card">
						<div className="service-icon">🧑‍💻</div>
						<h3>3D Animation</h3>
						<p>Stunning 3D animation and motion graphics for any project.</p>
					</div>
					<div className="service-card">
						<div className="service-icon">🏛️</div>
						<h3>3D Architecture Model</h3>
						<p>Detailed 3D architectural models for visualization and presentations.</p>
					</div>
					<div className="service-card">
						<div className="service-icon">🕹️</div>
						<h3>Game Asset Creation</h3>
						<p>Custom 3D models, textures, and assets for games and AR/VR.</p>
					</div>
					<div className="service-card">
						<div className="service-icon">🎥</div>
						<h3>Video Editing</h3>
						<p>Expert video editing for commercials, social media, and film.</p>
					</div>
					<div className="service-card">
						<div className="service-icon">📰</div>
						<h3>Flyer/Magazine</h3>
						<p>Creative flyer and magazine design for impactful marketing.</p>
					</div>
					<div className="service-card">
						<div className="service-icon">🧑‍🎨</div>
						<h3>3D Character Modeling</h3>
						<p>Realistic and stylized 3D character modeling for games, films, and marketing.</p>
					</div>
					<div className="service-card">
						<div className="service-icon">🌐</div>
						<h3>Web Developing</h3>
						<p>Modern, responsive web development for creative portfolios and business sites.</p>
					</div>
				</div>
			</section>
		</div>
	);
}

export default Services;
