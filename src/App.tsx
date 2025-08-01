// @ts-nocheck
import React, { useEffect, useRef, useState } from 'react';
import './App.css';
import Shop from './Shop';

const TYPEWRITER_TEXTS = [
  'Dymount Studios',
  'VFX Production',
  'Green Screen',
  '3D Animation',
  '3D Architecture Model',
  'Game Asset Creation',
  'Video Editing',
  'Flyer/Magazine',
  '3D Character Modeling',
  'Web Developing'
];

function TypewriterTitle() {
  const [textIdx, setTextIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [phase, setPhase] = useState<'typing' | 'blinking' | 'backspacing'>('typing');

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentText = TYPEWRITER_TEXTS[textIdx];
    if (phase === 'typing') {
      if (displayed.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentText.slice(0, displayed.length + 1));
        }, 90);
      } else {
        setPhase('blinking');
      }
    } else if (phase === 'blinking') {
      let blinks = 0;
      const blink = () => {
        setShowCursor((c) => !c);
        blinks++;
        if (blinks < 6) {
          timeout = setTimeout(blink, 500);
        } else {
          setShowCursor(true);
          setPhase('backspacing');
        }
      };
      if (displayed.length === currentText.length) blink();
    } else if (phase === 'backspacing') {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 60);
      } else {
        setTextIdx((idx) => (idx + 1) % TYPEWRITER_TEXTS.length);
        setPhase('typing');
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, phase, textIdx]);

  return (
    <h1 className="studio-title" style={{fontFamily: 'Mayke Regular, Orbitron, Segoe UI, Arial, sans-serif', borderRight: 'none'}}>
      {displayed}
      {showCursor && <span style={{borderRight: '0.15em solid var(--primary-accent)'}}>&nbsp;</span>}
    </h1>
  );
}

const testimonials = [
	{
		text: '“Aditha Studio brought our vision to life with jaw-dropping VFX!”',
		author: '- Film Director',
	},
	{
		text: '“Professional, creative, and always on time. Highly recommended.”',
		author: '- Agency Producer',
	},
	{
		text: '“Their 3D work elevated our brand to a new level.”',
		author: '- Marketing Lead',
	},
];

function App() {
	// Carousel logic
	const [activeTestimonial, setActiveTestimonial] = useState(0);
	const intervalRef = useRef<NodeJS.Timeout | null>(null);

	useEffect(() => {
		intervalRef.current = setInterval(() => {
			setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
		}, 4000);
		return () => {
			if (intervalRef.current) clearInterval(intervalRef.current);
		};
	}, []);

	const [videoFade, setVideoFade] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setVideoFade(window.scrollY > 80);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	useEffect(() => {
		const cards = document.querySelectorAll('.service-card');
		const observer = new window.IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
					} else {
						entry.target.classList.remove('visible');
					}
				});
			},
			{ threshold: 0.2 }
		);
		cards.forEach((card) => observer.observe(card));
		return () => observer.disconnect();
	}, []);

	return (
		<div className="App">
			{/* Navbar */}
			<nav className="navbar">
				<a className="navbar-link currunt" href="/">
					Home
				</a>
				<a className="navbar-link" href="/portfolio">
					Portfolio
				</a>
				<a className="navbar-link" href="services">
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

			{/* Hero Section */}
			<section className="hero-section">
				<video
					className={`hero-video${videoFade ? ' fade-out' : ''}`}
					autoPlay
					loop
					muted
					poster="/logo.mp4"
				>
					<source src="/logo.mp4" type="video/mp4" />
					Your browser does not support the video tag.
				</video>
				<div className="hero-overlay">
					<TypewriterTitle />
					<p className="studio-tagline">Creative VFX, 3D Solutions & all your studio needs.</p>
					<div className="hero-cta">
						<a href="#book" className="cta-btn">
							Book a Project
						</a>
						<a
							href="#portfolio"
							className="cta-btn secondary"
						>
							View Portfolio
						</a>
					</div>
				</div>
			</section>

			{/* Services Overview */}
			<section className="services-section" id="services">
				<h2 className="services-title">Our Services</h2>
				<div className="services-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem', justifyItems: 'center', padding: '0 20rem' }}>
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

			{/* Co-Founders Section */}
			<section className="cofounders-section">
				<h2 className="cofounders-title">Our Crew</h2>
				<div className="cofounders-cards">
					<div className="cofounder-card">
						<img src="images/aditha.jpeg" alt="Co-Founder 1" className="cofounder-img" />
						<h2>Co-Founder</h2>
						<h3>Aditha Ayomal</h3>
						<p><b>Development Lead & Technical Director</b><br/>brings 12+ years of experience in VFX, animation, and creative direction for global brands and studios.</p>
						<div className="cofounder-social">
							<a href="https://linkedin.com/in/adithakumar" target="_blank" rel="noopener noreferrer" className="cofounder-linkedin">LinkedIn</a>
							<a href="https://facebook.com/adithakumar" target="_blank" rel="noopener noreferrer" className="cofounder-facebook">Facebook</a>
						</div>
					</div>
					<div className="cofounder-card">
						<img src="images/malitha.jpeg" alt="Co-Founder 2" className="cofounder-img" />
						<h2>Co-Founder</h2>
						<h3>Malitha Harshamal</h3>
						<p><b>VFX Supervisor & 3D Lead</b><br/>specializes in 3D asset creation, pipeline automation, and technical artistry, with a decade in the industry.</p>
						<div className="cofounder-social">
							<a href="https://linkedin.com/in/ravisharma" target="_blank" rel="noopener noreferrer" className="cofounder-linkedin">LinkedIn</a>
							<a href="https://facebook.com/ravisharma" target="_blank" rel="noopener noreferrer" className="cofounder-facebook">Facebook</a>
						</div>
					</div>
				</div>
			</section>

			{/* Vision and Mission Section */}
			
			<section className="vision-mission-section">
  <div className="vision-mission-titles" style={{ display: 'flex', justifyContent: 'center', gap: '4rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
    <div style={{ flex: '1 1 320px', minWidth: '260px', maxWidth: '420px', display: 'flex', justifyContent: 'center' }}>
      <h2 className="vision-title">Our Vision</h2>
    </div>
    <div style={{ flex: '1 1 320px', minWidth: '260px', maxWidth: '420px', display: 'flex', justifyContent: 'center' }}>
      <h2 className="mission-title">Our Mission</h2>
    </div>
  </div>
  <div className="vision-mission-container">
    <div className="vision-block">
      <p className="vision-text">
        To be a global leader in creative visual storytelling, empowering brands and creators with innovative VFX, 3D, and digital solutions that inspire, engage, and transform audiences worldwide.
      </p>
    </div>
    <div className="mission-block">
      <p className="mission-text">
        We deliver world-class visual effects, animation, and digital content by combining artistic excellence, technical mastery, and a passion for innovation. Our mission is to help clients realize their boldest ideas, foster creative collaboration, and set new standards in the digital media industry.
      </p>
    </div>
  </div>
</section>

			{/* Testimonials Carousel */}
			<section className="testimonials-section">
				<h2>What Our Clients Say</h2>
				<div className="testimonials-carousel">
					{testimonials.map((t, idx) => (
						<div
							key={idx}
							className={`testimonial${
								idx === activeTestimonial ? ' active' : ''
							}`}
							style={{
								opacity: idx === activeTestimonial ? 1 : 0.5,
								transition: 'opacity 0.5s',
							}}
						>
							<p>{t.text}</p>
							<span>{t.author}</span>
						</div>
					))}
				</div>
			</section>

			{/* Social Links - Official */}
			<section className="social-section">
  <h2 className="social-title">Social</h2>
  <div className="social-cards">
    <a
      href="https://youtube.com/officialdymount"
      target="_blank"
      rel="noopener noreferrer"
      className="social-card youtube"
      aria-label="Official YouTube"
    >
      <img className="social-icon" src="/images/social/youtube.png" alt="YouTube" width="40" height="40" />
      <span className="social-label">youtube.com/dymount studios</span>
    </a>
    <a
      href="https://facebook.com/officialdymount"
      target="_blank"
      rel="noopener noreferrer"
      className="social-card facebook"
      aria-label="Official Facebook"
    >
      <img className="social-icon" src="/images/social/facebook.png" alt="Facebook" width="40" height="40" />
      <span className="social-label">facebook.com/dymount studios</span>
    </a>
    <a
      href="https://x.com/officialdymount"
      target="_blank"
      rel="noopener noreferrer"
      className="social-card x"
      aria-label="Official X"
    >
      <img className="social-icon" src="/images/social/x.png" alt="X" width="40" height="40" />
      <span className="social-label">x.com/dymount studios</span>
    </a>
    <a
      href="https://linkedin.com/company/dymountstudios"
      target="_blank"
      rel="noopener noreferrer"
      className="social-card linkedin"
      aria-label="Official LinkedIn"
    >
      <img className="social-icon" src="/images/social/linkedin.png" alt="LinkedIn" width="40" height="40" />
      <span className="social-label">linkedin.cm/dymount studios</span>
    </a>
  </div>
</section>

{/* View Portfolio Button */}
<div style={{ display: 'flex', justifyContent: 'center', margin: '2.5rem 0 3.5rem 0' }}>
	<a
		href="/book"
		className="portfolio-btn"
		style={{
			background: 'linear-gradient(90deg, #00ccff 0%, #0A66C2 100%)',
			color: '#fff',
			fontWeight: 800,
			fontSize: '1.3rem',
			border: 'none',
			borderRadius: '32px',
			padding: '1em 3.2em',
			boxShadow: '0 6px 32px 0 rgba(0,204,255,0.18)',
			textDecoration: 'none',
			letterSpacing: '1.5px',
			transition: 'background 0.2s, color 0.2s, box-shadow 0.2s, transform 0.2s, opacity 0.3s',
			textAlign: 'center',
			display: 'inline-block',
			position: 'relative',
			zIndex: 2,
			cursor: 'pointer',
			opacity: 1,
		}}
		onMouseOver={e => {
			e.currentTarget.style.background = 'linear-gradient(90deg, #0A66C2 0%, #00ccff 100%)';
			e.currentTarget.style.opacity = '1';
		}}
		onMouseOut={e => {
			e.currentTarget.style.background = 'linear-gradient(90deg, #00ccff 0%, #0A66C2 100%)';
			e.currentTarget.style.opacity = '0.8';
		}}
	>
		Book a Project
	</a>
	<a
		href="/portfolio"
		style={{
			marginLeft: '2rem',
			alignSelf: 'center',
			color: '#0A66C2',
			fontWeight: 600,
			fontSize: '1.1rem',
			textDecoration: 'underline',
			background: 'none',
			border: 'none',
			cursor: 'pointer',
		}}
	>
		View our portfolio
	</a>
</div>

			{/* Footer */}
			<footer className="footer">
				<div className="footer-content">
					<div className="footer-contact">
						<h4>Contact</h4>
						<p>Email: info@adithastudio.com</p>
						<p>Phone: +1 234 567 8901</p>
					</div>
					<div className="footer-links">
						<h4>Quick Links</h4>
						<a href="#home">Home</a>
						<a href="#portfolio">Portfolio</a>
						<a href="#services">Services</a>
						<a href="#contact">Contact</a>
					</div>
				</div>
				<div className="footer-bottom">
					&copy; {new Date().getFullYear()} Aditha Studio. All rights
					reserved.
				</div>
			</footer>
			{window.location.pathname === '/shop' ? <Shop /> : (
				<div>
					{/* Other sections/components for different paths */}
				</div>
			)}
		</div>
	);
}

export default App;
