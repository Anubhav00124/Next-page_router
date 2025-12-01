import React, { useState } from "react";

export default function Contact() {
  const [rating, setRating] = useState(0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Thank you for your feedback! Your rating: ${rating} ⭐`);
  };

  return (
    <div className="container-fluid p-5">
      <div className="row justify-content-center">

        {/* Contact Info */}
        <div className="col-md-5 mb-4">
          <div className="contact-box p-4 rounded shadow-sm">
            <h2 className="mb-3">Contact Us</h2>
            <p>
              We’d love to hear from you! Whether you have a question about our
              products or need support, we’re here to help.
            </p>

            <div className="info my-3">
              <p><strong>Email:</strong> info@shopnext.com</p>
              <p><strong>Phone:</strong> +91 8413853678</p>
              <p><strong>Location:</strong> Kerala, India</p>
            </div>

            <p>
              Our team will get back to you as soon as possible.
              Thank you for choosing <strong>Shopnext</strong>!
            </p>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="col-md-5 mb-4">
          <div className="contact-box p-4 rounded shadow-sm">
            <h3 className="mb-3">We value your feedback</h3>
            <p>Help us improve your experience by sharing your thoughts.</p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="Enter your email" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input type="tel" className="form-control" placeholder="Enter your phone number" />
              </div>

              <div className="mb-3">
                <label className="form-label">Address</label>
                <input type="text" className="form-control" placeholder="Enter your address" />
              </div>

              {/* Rating stars */}
              <div className="mb-3">
                <label className="form-label">Rate your experience</label>
                <div>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      style={{
                        fontSize: "25px",
                        cursor: "pointer",
                        color: rating >= star ? "gold" : "gray",
                      }}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Your Feedback</label>
                <textarea className="form-control" rows={4} placeholder="Write your feedback here..." required></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Submit Feedback
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
