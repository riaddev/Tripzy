import { useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Mail, ArrowRight } from "lucide-react";
import Brand from "../common/Brand.jsx";
import { photoCredits } from "../../data/photos.js";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  function submit(e) { e.preventDefault(); if (email.trim()) setSubscribed(true); }
  return (
    <footer className="footer"><div className="container">
      <div className="footer-main">
        <div className="footer-brand-col">
          <Brand light/>
          <p>Discover new destinations, plan meaningful journeys, and experience Bangladesh beyond the maps.</p>
          <div className="socials">
            <a href="#facebook" aria-label="Facebook"><Facebook size={17}/></a>
            <a href="#instagram" aria-label="Instagram"><Instagram size={17}/></a>
            <a href="#youtube" aria-label="YouTube"><Youtube size={17}/></a>
          </div>
        </div>
        <div className="footer-links">
          <div><h4>EXPLORE</h4><Link to="/#destinations">Destinations</Link><Link to="/#packages">Popular trips</Link><Link to="/#ai-planner">AI planner</Link><Link to="/#about">About us</Link></div>
          <div><h4>SUPPORT</h4><Link to="/#help">Help center</Link><Link to="/#contact">Contact us</Link><Link to="/#faq">FAQs</Link><Link to="/#policy">Booking policy</Link></div>
          <div><h4>FOR PARTNERS</h4><Link to="/#partner">Become a vendor</Link><Link to="/login">Vendor login</Link><Link to="/#guidelines">Partner guidelines</Link></div>
        </div>
      </div>
      <div className="newsletter">
        <div><span className="eyebrow eyebrow-light">A GOOD THING IN YOUR INBOX</span><h3>Your next trip starts in your inbox.</h3><p>Travel ideas, destination notes and the occasional good deal.</p></div>
        <form onSubmit={submit}><Mail size={18}/><input type="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} required aria-label="Email address"/><button type="submit" aria-label="Subscribe"><ArrowRight size={18}/></button>{subscribed && <span className="subscribe-status">Thanks for subscribing!</span>}</form>
      </div>
      <div className="footer-bottom"><span>© 2026 Tripzy. All rights reserved.</span><div><Link to="/#privacy">Privacy</Link><Link to="/#terms">Terms</Link><Link to="/#cookies">Cookies</Link></div><span className="made-note">Made for curious travelers.</span></div>
      <div className="photo-credits"><span>PHOTOGRAPHY</span>{photoCredits.map(credit => <a key={credit.url} href={credit.url} target="_blank" rel="noreferrer">{credit.author} · {credit.license}</a>)}</div>
    </div></footer>
  );
}
