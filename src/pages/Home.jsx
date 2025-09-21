import React from "react";
import "../../bootstrap/css/bootstrap.min.css";
import "../App";

const Home = () => {
  return (
    <>
      <header className="py-5" style={{ backgroundColor: "#FDF0D5" }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-5 fw-bold">📚Your Next Chapter Starts Here.</h1>
              <p className="text-muted">
                Step inside our bookstore, where stories inspire, knowledge grows, and every page
                invites imagination to flourish.
              </p>
              <div className="d-flex gap-2">
                <a href="/About" className="btn btn-outline-secondary btn-lg">
                  About us
                </a>
                <a href="/products" className="btn btn-brand btn-lg">
                  Shop Now
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <img
                src="/hero.jpg"
                alt="hero"
                className="img-fluid rounded-2xl shadow-sm"
                style={{ borderRadius: "10px" }}
              />
            </div>
          </div>
        </div>
      </header>

      <section className="py-4 bg-light">
        <div className="container">
          <h4 className="mb-3">
            <b>Shop By Category</b>
          </h4>
          <div className="row g-3">
            {[
              { name: "Books", img: "/books.jpg" },
              { name: "Shelves", img: "/shelves.jpg" },
              { name: "Book Accesories", img: "/book accesories.jpg" },
              { name: "Reading Lamps", img: "/reading lamps.jpg" },
            ].map((cat, i) => (
              <div className="col-6 col-md-3" key={i}>
                <div
                  className="text-center p-3 rounded-2xl shadow-sm"
                  style={{ backgroundColor: "#780000", borderRadius: "10px" }}
                >
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="img-fluid mb-2"
                    style={{
                      borderRadius: "10px",
                      objectFit: "cover",
                      transition: "0.3s ease",
                    }}
                  />
                  <div style={{ color: "#FDF0D5" }}>{cat.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-4">
        <div className="container">
          <div className="row g-3">
            <div className="col-md-6">
              <div
                className="p-4 rounded-2xl shadow-sm"
                style={{ backgroundColor: "#780000", borderRadius: "10px", color: "#fdf0d5" }}
              >
                <h3>
                  <strong>Special Book Deals</strong>
                </h3>
                <p>Big adventures, small prices — grab your favorite titles on sale now.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div
                className="p-4 rounded-2xl shadow-sm"
                style={{ backgroundColor: "#780000", borderRadius: "10px", color: "#fdf0d5" }}
              >
                <h3>
                  <strong>Save Big on Book Accesories</strong>
                </h3>
                <p>Seasonal discounts on highlights and bookmarks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h3 style={{ color: "#780000" }}>
                <strong>Our Journey to Imagination</strong>
              </h3>
              <p className="text-muted">
                At Shelves we celebrate the timeless magic of books, inspiring curiosity, sparking
                imagination, and guiding every reader toward stories that truly matter.
              </p>
              <ul className="list-unstyled" style={{ color: "#780000" }}>
                <li>240+ Book Collections</li>
                <li>2500+ Happy Customers</li>
                <li>98% Positive Reviews</li>
              </ul>
            </div>
            <div className="col-md-6">
              <img
                src="/about preveiw.jpg"
                alt="about preview"
                className="img-fluid rounded-2xl shadow-sm"
                style={{ borderRadius: "10px" }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
