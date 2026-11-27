import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/sections/Hero.jsx";
import Features from "../components/sections/Features.jsx";
import Destinations from "../components/sections/Destinations.jsx";
import Packages from "../components/sections/Packages.jsx";
import AIPlanner from "../components/sections/AIPlanner.jsx";
import HowItWorks from "../components/sections/HowItWorks.jsx";
import WhyTripzy from "../components/sections/WhyTripzy.jsx";
import Testimonial from "../components/sections/Testimonial.jsx";
import Partner from "../components/sections/Partner.jsx";

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
  }, [hash]);

  return (
    <main>
      <Hero />
      <Features />
      <Destinations />
      <Packages />
      <AIPlanner />
      <HowItWorks />
      <WhyTripzy />
      <Testimonial />
      <Partner />
    </main>
  );
}
