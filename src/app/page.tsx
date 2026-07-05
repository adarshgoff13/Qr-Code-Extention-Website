"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="landing-container">
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
        {theme === "dark" ? "☀️" : "🌙"}
      </button>

      {/* Hero Section */}
      <header className="hero section-animate">
        <div className="hero-content">
          <div className="badge">New Extension Available</div>
          <h1 className="title">QR Code Creator</h1>
          <p className="subtitle">Generate standard and custom QR codes instantly with our premium browser extension. Completely free and runs entirely in your browser.</p>
          
          <div className="hero-buttons">
            <a href="/qr-code-extension.zip" download className="primary-btn pulse-anim">
              <span className="icon">↓</span> Download Extension
            </a>
            <a href="https://github.com/your-username/qr-code-extension" target="_blank" rel="noopener noreferrer" className="secondary-btn github-btn">
              <svg height="20" width="20" viewBox="0 0 16 16" fill="currentColor" style={{ marginRight: '8px' }}>
                <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.46-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path>
              </svg>
              View on GitHub
            </a>
          </div>

          <div className="store-buttons">
            <a href="#" className="store-btn">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="21.17" y1="8" x2="12" y2="8"></line><line x1="3.95" y1="6.06" x2="8.54" y2="14"></line><line x1="10.88" y1="21.94" x2="15.46" y2="14"></line></svg>
              Chrome Web Store
            </a>
            <a href="#" className="store-btn">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6.67 13.33A8 8 0 1 1 12 4a8.05 8.05 0 0 1 5.67 2.33 7.82 7.82 0 0 0-4-1.66A6.16 6.16 0 0 0 8 8.67c0 2 1.33 4 3.33 4.66a2.53 2.53 0 0 1-1.33-2 3.16 3.16 0 0 1 .67-2.66c1.33 1.33 4 1.33 5.33 3.33a4.7 4.7 0 0 1 .67 3.33z" />
              </svg>
              Firefox Add-ons
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper floating">
          <Image 
            src="/mockup.png" 
            alt="QR Code Extension Interface" 
            width={350} 
            height={350} 
            className="hero-image"
            priority
          />
        </div>
      </header>

      {/* Showcase Section */}
      <section className="showcase section-animate delay-1">
        <div className="showcase-content">
          <h2>Scan to see our code</h2>
          <p>This QR code was generated using our own extension! Try scanning it with your phone to view the project on GitHub, or customize it to your liking.</p>
          <a href="#how-it-works" className="secondary-btn" style={{marginTop: '20px'}}>Learn More</a>
        </div>
        <div className="showcase-qr">
          <div className="qr-wrapper">
             <Image src="/website_qr.png" alt="Website QR Code" width={300} height={300} className="qr-image" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section-animate delay-2">
        <div className="section-header">
          <h2>Powerful Features</h2>
          <p>Everything you need to create the perfect QR code.</p>
        </div>
        <div className="feature-grid">
          <div className="feature-card hover-lift">
            <div className="icon-wrapper">
              <Image src="/icon128.png" alt="Color icon" width={48} height={48} />
            </div>
            <h3>Custom Colors</h3>
            <p>Style your QR codes to match your brand's unique colors and stand out from the crowd.</p>
          </div>
          <div className="feature-card hover-lift">
            <div className="icon-wrapper" style={{ fontSize: '32px' }}>✨</div>
            <h3>Multiple Styles</h3>
            <p>Choose from standard square, elegantly rounded, or modern dotted patterns.</p>
          </div>
          <div className="feature-card hover-lift">
            <div className="icon-wrapper" style={{ fontSize: '32px' }}>⚡</div>
            <h3>Instant Download</h3>
            <p>Export your designs in high-quality PNG or vector SVG formats immediately.</p>
          </div>
        </div>
      </section>

      {/* Extension Visual Showcase */}
      <section className="extension-visuals section-animate delay-2">
        <div className="section-header">
          <h2>The Extension in Action</h2>
          <p>Generate QR codes instantly without leaving your active tab.</p>
        </div>
        <div className="visuals-grid">
          <div className="visual-card">
             <Image src="/mockup.png" alt="Extension Square Style" width={400} height={400} className="visual-img" />
             <div className="visual-caption">Standard UI</div>
          </div>
          <div className="visual-card">
             <Image src="/mockup.png" alt="Extension Rounded Style" width={400} height={400} className="visual-img" />
             <div className="visual-caption">Popup Mode</div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="how-it-works section-animate delay-2">
        <div className="section-header">
          <h2>How It Works</h2>
        </div>
        <div className="steps">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Install Extension</h3>
            <p>Download the zip, extract it, and load it unpacked in your Chrome/Edge browser extensions page.</p>
          </div>
          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Click the Icon</h3>
            <p>Click the QR code icon in your toolbar to instantly generate a code for your current tab.</p>
          </div>
          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Customize & Save</h3>
            <p>Adjust colors, size, and style, then copy to clipboard or download as PNG/SVG.</p>
          </div>
        </div>
      </section>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} QR Code Creator. Elevate your links.</p>
      </footer>
    </div>
  );
}
