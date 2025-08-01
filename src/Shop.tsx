import React, { useState } from 'react';
import './Shop.css';
import { text } from 'stream/consumers';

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
		<a className="navbar-link currunt" href="/shop">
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

function Shop() {
	return (
		<div className="portfolio-page">
			<Navbar />
			<h1 className="portfolio-title" style={{textShadow: 'none', background: 'none', WebkitTextFillColor: 'unset'}}>
  Shop
</h1>
			<section className="shop-section" id="shop">
  <div className="shop-items">
    {/* Example Shop Items */}
    <div className="shop-card">
    <button className="shop-heart" title="Add to wishlist">𖹭</button>
      <img src="/model.jpg" alt="Robot 3D Model" className="shop-thumb" />
      <h3 className="shop-name">Polyquest Heroes</h3>
        <p className="shop-description">
            {"High quality 3D model for games, animation, and VR experiences."
                .split(' ').length > 8
                ? "3rd & 4th signature characters in a new line of a next generation high-quality AAA low-poly characters. Featuring refined design & aesthetics, facial expressions, customizable features & super light.".split(' ').slice(0, 20).join(' ') + "..."
                : ""
            }
        </p>
      <div className="shop-price-row">
        <div className="shop-price">$22</div>
        <div className="shop-price-d">$19</div>
        
        <button className="shop-buy">Buy</button>
      </div>
    </div>
    <div className="shop-card">
    <button className="shop-heart" title="Add to wishlist">𖹭</button>
      <img src="/model.jpg" alt="Robot 3D Model" className="shop-thumb" />
      <h3 className="shop-name">Polyquest Heroes</h3>
        <p className="shop-description">
            {"High quality 3D model for games, animation, and VR experiences."
                .split(' ').length > 8
                ? "3rd & 4th signature characters in a new line of a next generation high-quality AAA low-poly characters. Featuring refined design & aesthetics, facial expressions, customizable features & super light.".split(' ').slice(0, 20).join(' ') + "..."
                : ""
            }
        </p>
      <div className="shop-price-row">
        <div className="shop-price">$22</div>
        <div className="shop-price-d">$19</div>
        
        <button className="shop-buy">Buy</button>
      </div>
    </div>
    <div className="shop-card">
    <button className="shop-heart" title="Add to wishlist">𖹭</button>
      <img src="/model.jpg" alt="Robot 3D Model" className="shop-thumb" />
      <h3 className="shop-name">Polyquest Heroes</h3>
        <p className="shop-description">
            {"High quality 3D model for games, animation, and VR experiences."
                .split(' ').length > 8
                ? "3rd & 4th signature characters in a new line of a next generation high-quality AAA low-poly characters. Featuring refined design & aesthetics, facial expressions, customizable features & super light.".split(' ').slice(0, 20).join(' ') + "..."
                : ""
            }
        </p>
      <div className="shop-price-row">
        <div className="shop-price">$22</div>
        <div className="shop-price-d">$19</div>
        
        <button className="shop-buy">Buy</button>
      </div>
    </div>
  </div>
</section>
		</div>
	);
}

export default Shop;
