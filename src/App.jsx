import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Helmet } from "react-helmet";
import { ThemeProvider } from "./ThemeContext";

// Import Modular Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";

import Security from "./components/Security";
import Stats from "./components/stats";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

const AppContent = () => {
  const mainRef = useRef(null);

  useEffect(() => {
    // gsap.context handles cleanup automatically on unmount
    let ctx = gsap.context(() => {

      // 2. Hero Entrance Timeline
      const heroTl = gsap.timeline();
      heroTl
        .from(".hero-title", {
          y: 60,
          // opacity: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.2,
        })
        .from(".hero-p", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".hero-btns", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(
          ".hero-img",
          { x: 80, opacity: 0, duration: 1.2, ease: "expo.out" },
          "0.2",
        );

      // 3. Services Stagger Reveal
      gsap.from(".feature-card", {
        y: 80,
        // opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#services",
          start: "top 75%",
        },
      });

      // 4. Security Section Reveal
      gsap.from(".security-text", {
        x: -100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: "#about",
          start: "top 70%",
        },
      });

      gsap.from(".security-image", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: "#about",
          start: "top 70%",
        },
      });

      // 5. Seamless Testimonial Slider Loop
      gsap.to(".testimonial-track", {
        x: "-50%",
        ease: "none",
        duration: 30,
        repeat: -1,
      });

      // 6. CTA Container Entrance
      gsap.from(".cta-container", {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cta-container",
          start: "top 85%",
        },
      });

      // 7. Footer Links Entrance
      gsap.from("footer .grid > div", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        scrollTrigger: {
          trigger: "footer",
          start: "top 90%",
        },
      });

      gsap.from(".stat-item", {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stat-item",
          start: "top 90%",
        },
      });
    }, mainRef);

    // Cleanup function
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={mainRef}
      className="antialiased selection:bg-[#1565C0] selection:text-white"
    >
      <Helmet>
        <title>Secure Banking Landing Page | Open Account Today</title>
        <meta name="description" content="Experience hassle-free online banking with military-grade security and AI-driven personalized insights. Join 2M+ users building their financial future." />
        <meta name="keywords" content="online banking, secure banking, digital finance, investment tools, mobile banking" />
      </Helmet>

      <Navbar />

      <main className="text-gray-900 dark:text-gray-100">
        <Hero />
        <Services />
        <Security />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
      </div>
    // </HelmetProvider>
  );
};

const App = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;

