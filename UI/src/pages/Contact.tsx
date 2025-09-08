import React from 'react';
import '../styles/Contact.scss';

const Contact: React.FC = () => {
  return (
    <div className="contact">
      <section className="contact-info">
        <h1>Contact Us</h1>
        <div className="contact-details">
          <div className="contact-method">
            <h3>Email</h3>
            <p>info@innerspacesolutions.co.uk</p>
          </div>
          <div className="contact-method">
            <h3>Phone</h3>
            <p>+44 (0) 1234 567890</p>
          </div>
        </div>
      </section>

      <section className="terms-conditions">
        <h2>Terms and Conditions</h2>
        <div className="terms-content">
          <h3>1. General</h3>
          <p>These terms and conditions govern your use of our services. By engaging our services, you agree to these terms.</p>

          <h3>2. Quotes and Estimates</h3>
          <p>All quotes are valid for 30 days from the date of issue. Prices may vary based on site conditions and requirements.</p>

          <h3>3. Project Timeline</h3>
          <p>Project timelines are estimates and may be affected by weather conditions, material availability, and other factors beyond our control.</p>

          <h3>4. Payment Terms</h3>
          <p>A deposit of 25% is required to secure your booking. Stage payments will be agreed upon before work commences.</p>

          <h3>5. Warranty</h3>
          <p>All our work comes with a 5-year warranty, subject to proper maintenance and normal use.</p>

          <h3>6. Cancellation</h3>
          <p>Cancellation terms vary depending on the stage of the project. Please contact us for specific details.</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
