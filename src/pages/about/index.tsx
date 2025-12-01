  import React from "react";

  export default function About() {
    return (
      <div className="container-fluid p-5">
        <div className="row justify-content-center">
          {/* Left section – Story & Mission */}
          <div className="col-md-7 mb-4">
            <div className="about-box p-4 p-md-5 rounded shadow-sm">
              <span className="badge bg-primary mb-3">About Us</span>
              <h2 className="mb-3">Shopnext – Smart shopping made simple</h2>
              <p className="text-muted">
                Shopnext is a modern e-commerce experience built to help you
                discover quality products quickly and confidently. Powered by the{" "}
                <strong>FakeStore API</strong>, we showcase real product data in a
                clean and easy-to-browse interface — perfect for exploring,
                learning, and testing online shopping features.
              </p>

              <h5 className="mt-4 mb-2">What we focus on</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <strong>Simple browsing:</strong> Clear categories and clean
                  layouts so you find products without confusion.
                </li>
                <li className="mb-2">
                  <strong>Fast experience:</strong> Lightweight pages for quick
                  loading and smooth navigation.
                </li>
                <li className="mb-2">
                  <strong>Realistic data:</strong> Product information fetched
                  from a live API to simulate real-world shopping.
                </li>
              </ul>

              <h5 className="mt-4 mb-2">Our mission</h5>
              <p className="text-muted">
                We want Shopnext to be more than just a demo store. It’s a space
                where users, students, and developers can see how a modern
                shopping interface works — from product listing to cart
                management, all in one smooth experience.
              </p>

              <p className="mt-3">
                Whether you’re here to explore products, practice frontend skills,
                or get inspired for your own e-commerce project,{" "}
                <strong>Shopnext is built for you.</strong>
              </p>
            </div>
          </div>

          {/* Right section – Highlights / Quick Facts */}
          <div className="col-md-4 mb-4">
            <div className="about-box p-4 rounded shadow-sm h-100 d-flex flex-column justify-content-between">
              <div>
                <h4 className="mb-3">Why people like Shopnext</h4>
                <ul className="list-unstyled text-muted">
                  <li className="mb-2">🛒 Clean and distraction-free UI</li>
                  <li className="mb-2">📱 Mobile-friendly layout</li>
                  <li className="mb-2">🔍 Easy product discovery</li>
                  <li className="mb-2">🎓 Great for learning & demos</li>
                </ul>
              </div>

              <div className="mt-4">
                <h5 className="mb-3">Quick facts</h5>
                <div className="row text-center">
                  <div className="col-4">
                    <h6 className="mb-0">24/7</h6>
                    <small className="text-muted">Always online</small>
                  </div>
                  <div className="col-4">
                    <h6 className="mb-0">API</h6>
                    <small className="text-muted">Live products</small>
                  </div>
                  <div className="col-4">
                    <h6 className="mb-0">Next</h6>
                    <small className="text-muted">Built on Next.js</small>
                  </div>
                </div>

                <p className="mt-4 mb-0 text-muted" style={{ fontSize: "0.9rem" }}>
                  Shopnext is constantly evolving — expect smoother flows, new
                  features, and an even better shopping experience as we grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
