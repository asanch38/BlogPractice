import {useState} from "react";

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
  };

  return(
    <div className="contact-box">
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" placeholder="Your name" />
        </label>

        <label>
          Email:
          <input type="email" placeholder="Your email" />
        </label>

        <label>
          Message: 
          <textarea placeholder="Your message" rows={5} />
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  )
};