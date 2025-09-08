import React from 'react';
import '../styles/About.scss';

const About: React.FC = () => {
  const testimonials = [
    {
      name: 'John Smith',
      text: 'Excellent service from start to finish. The team was professional and completed the work to a high standard.',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      text: 'Very impressed with the quality of work. The loft conversion has transformed our home.',
      rating: 5,
    },
    {
      name: 'Mike Williams',
      text: 'Great communication throughout the project. Would highly recommend to anyone looking for a loft conversion.',
      rating: 5,
    },
  ];

  return (
    <div className="about">
      <section className="about-content">
        <h1>About Innerspace Solutions</h1>
        <p>
          Innerspace Solutions is a small business that has grown to be one of the most experienced and successful loft conversion companies throughout Sussex, Surrey and Kent, with over 30 years experience in the loft industry.
        </p>
        <p>
          Our main reason for success is, we employ only specialised, qualified & professional loft tradesmen. From initial feasibility visit to the end of the build you will have a project manager who will guide you through the entire process, offer advice, answer all your questions and alleviate any hassle normally caused by having major construction work done to your property.
        </p>
        <p>
          Looking to expand your home or increase its value, why not get in touch?
        </p>
      </section>

      <section className="testimonials">
        <h2>Customer Testimonials</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <p className="testimonial-author">- {testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
