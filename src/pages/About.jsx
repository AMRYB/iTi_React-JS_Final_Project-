import React from "react";

export default function About() {
  return (
    <>
      <section style={{ backgroundImage: "url(bg.jpg)", backgroundAttachment: "fixed" }}>
        <main>
          <div className="container" style={{ color: "#780000" }}>
            <h1 className="mb-3">
              <b>About Shelves</b>
            </h1>
            <p style={{ color: "#780000" }}>
              <b>
                More than a bookstore, Shelves is a home for stories, ideas, and the people who love
                them.
              </b>
            </p>

            <div className="row g-4">
              <div className="col-md-6">
                <div
                  className="card p-3 rounded-2xl"
                  style={{ backgroundColor: "#780000", color: "#fdf0d5", borderRadius: "10px" }}
                >
                  <h5>
                    <b>Our Story</b>
                  </h5>
                  <p>
                    Our journey began with the simple belief that every story deserves a home. From
                    those early days to today, Shelves has grown into a bookstore where inspiration
                    lives on every page. We’re here to celebrate the magic of books and the readers
                    who bring them to life.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div
                  className="card p-3 rounded-2xl"
                  style={{ backgroundColor: "#780000", color: "#fdf0d5", borderRadius: "10px" }}
                >
                  <h5>
                    <b>Our Mission</b>
                  </h5>
                  <p>
                    At Shelves, we aim to make books accessible and meaningful, creating a community
                    where stories connect us all.
                  </p>
                </div>
              </div>
            </div>

            <hr className="my-5" />

            <h3 className="mb-3">
              <b>FAQs</b>
            </h3>
            <div className="accordion" id="faqs">
              <div className="accordion-item">
                <h2 className="accordion-header" id="q1">
                  <button
                    className="accordion-button"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#ans1"
                  >
                    How can I place an order?
                  </button>
                </h2>
                <div id="ans1" className="accordion-collapse collapse show" data-bs-parent="#faqs">
                  <div className="accordion-body">
                    Add items to cart and follow the checkout steps.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="q2">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#ans2"
                  >
                    What payment methods do you accept?
                  </button>
                </h2>
                <div id="ans2" className="accordion-collapse collapse" data-bs-parent="#faqs">
                  <div className="accordion-body">Credit card, debit card, and PayPal.</div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="q3">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#ans3"
                  >
                    What is your return policy?
                  </button>
                </h2>
                <div id="ans3" className="accordion-collapse collapse" data-bs-parent="#faqs">
                  <div className="accordion-body">
                    Returns accepted within 14 days of delivery for unopened products.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
  );
}
