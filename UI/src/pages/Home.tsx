import React, { useState, useEffect } from 'react';
import '../styles/Home.scss';

const Home: React.FC = () => {
  const [messageLength, setMessageLength] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);
  const maxLength = 300;

  const images = [
    '/Boat01.jpg',
    '/Boat02.jpg',
    '/Boat03.jpg'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    if (text.length <= maxLength) {
      setMessageLength(text.length);
    }
  };
  return (
    <div className="home">
      
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="hero-left">
              <h1>Loft conversion specialists covering Sussex, Surrey and Kent</h1>
            </div>
            <div className="hero-right">
              <div className="features-panel">
                <ul>
                  <li>Over 30 years experience</li>
                  <li>Over 2,000 loft conversions completed</li>
                  <li>Innovative, fully bespoke designs</li>
                  <li>Professional, highly skilled team of tradesmen</li>
                  <li>Industry leading knowledge and advice</li>
                  <li>Full project management, throughout design, planning and build</li>
                  <li>5 year warranty</li>
                  <li>Affordable and competitive</li>
                  <li>Recommend, hundreds of available testimonials</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="background-carousel">
        {images.map((image, index) => (
          <div
            key={image}
            className={`carousel-slide ${index === currentImage ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>
      </section>

      <section className="contact-form">
        <h2>Get In Touch</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone number</label>
            <input type="tel" id="phone" required />
          </div>
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea id="address" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              required
              maxLength={maxLength}
              onChange={handleMessageChange}
            />
            <div className="character-count">
              {messageLength}/{maxLength} characters
            </div>
          </div>
          <button type="submit">Submit</button>
        </form>
      </section>
    </div>
  );
};

export default Home;
