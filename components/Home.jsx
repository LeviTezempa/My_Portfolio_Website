import { Link } from 'react-router-dom';
import portrait from '../me.png';

export default function Home() {
	return (
		<main className="home">
			<section className="hero" aria-labelledby="hero-title">
				<div className="hero-copy">
					<p className="eyebrow">SOFTWARE ENGINEERING &amp; AI</p>
					<h1 id="hero-title">
						Building digital
						<span>experiences</span>
						that matter.
					</h1>
					<p className="hero-description">
						Hi, I&apos;m <strong>Levi Tezempa</strong>. I&apos;m a software
						engineering student creating clean, thoughtful, and useful
						digital products for the modern web.
					</p>
					<div className="hero-actions">
						<Link className="button button-primary" to="/projects">
							Explore my work <span aria-hidden="true">↗</span>
						</Link>
						<Link className="button button-secondary" to="/about">
							More about me
						</Link>
					</div>
					<div className="hero-meta" aria-label="Availability">
						<span className="status-dot" />
						<span>Open to opportunities</span>
					</div>
				</div>

				<div className="hero-visual">
					<div className="portrait-halo" />
					<div className="portrait-frame">
						{/* The portrait is kept separate from the layout so it can be replaced easily. */}
						<img src={portrait} alt="Portrait of Levi Tezempa" />
					</div>
					<div className="floating-card floating-card-top">
						<span className="card-label">Currently learning</span>
						<strong>Intelligent systems</strong>
					</div>
					<div className="floating-card floating-card-bottom">
						<span className="card-number">01</span>
						<span>Scroll to explore</span>
						<span aria-hidden="true">↓</span>
					</div>
				</div>
			</section>

			<section className="home-intro" aria-label="Introduction">
				<p>From first idea to final interface, I turn problems into simple solutions.</p>
				<Link to="/contact" className="text-link">
					Let&apos;s work together <span aria-hidden="true">↗</span>
				</Link>
			</section>
		</main>
	);
}
