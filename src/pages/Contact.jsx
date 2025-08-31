import React from "react";

const Contact = () => {
  const handleFormSubmit = (formData) => {
    const formInputData = Object.fromEntries(formData);
    console.log("Contact Form Data:", formInputData);
  };

  return (
    <>
      <div className="container">
        <section className="contact-section">
          <div className="contact-header">
            <h1>Contact Us</h1>
          </div>
          <div className="contact-form">
            <form action={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message:</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Enter your message"
                  required></textarea>
              </div>
              <button type="submit" className="contact-btn">
                Send
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
