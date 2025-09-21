import React from "react";

const Contact = () => {
  return (
    <>
      <main className="py-5">
        <div className="container">
          <h1>Contact Us</h1>
          <div className="row g-4" style={{ display: "flex" }}>
            <div className="col-md-6">
              <form>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input className="form-control" type="email" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" rows="4"></textarea>
                </div>
                <button
                  className="btn"
                  style={{ backgroundColor: "#780000", color: "#fff" }}
                  type="submit"
                >
                  Send
                </button>
              </form>
            </div>
            <div
              className="col-md-6 d-flex"
              style={{ backgroundColor: "#780000", alignItems: "center", borderRadius: "10px" }}
            >
              <div style={{ width: "300px", color: "#fdf0d5" }}>
                <h5>Contact Info</h5>
                <p>Phone: +0123 456 789</p>
                <p>Email: shelves@gmail.com</p>
              </div>
              <div>
                <a
                  href="https://www.google.com/maps/place/Shelves+Bookstore/@47.4767482,-130.522269,8z/data=!4m14!1m7!3m6!1s0x8856a100a2e4dc69:0xd4f54a9e7b0468e!2sShelves+Bookstore!8m2!3d46.423669!4d-129.9427086!16s%2Fg%2F11q3d89byz!3m5!1s0x8856a100a2e4dc69:0xd4f54a9e7b0468e!8m2!3d46.423669!4d-129.9427086!16s%2Fg%2F11q3d89byz?entry=ttu&g_ep=EgoyMDI1MDkxNy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="map.PNG"
                    alt="map"
                    className="img-fluid rounded shadow-sm"
                    width={"390px"}
                  />
                </a>
                <p className="text-muted small mt-2">Click map to open Google Maps.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Contact;
