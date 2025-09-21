import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import "../../bootstrap/css/bootstrap.min.css";

const API_BASE = "http://localhost:3001";

export default function ProductPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [err, setErr] = useState("");

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  useEffect(() => {
    if (!id) {
      setErr("No product id provided in URL.");
      setProduct(null);
      return;
    }
    setErr("");
    setProduct(null);

    fetch(`${API_BASE}/products/${id}`)
      .then(async (res) => {
        if (res.ok) return res.json();

        if (res.status === 404) {
          const alt = await fetch(`${API_BASE}/products?id=${encodeURIComponent(id)}`);
          if (!alt.ok) {
            throw new Error(`Failed to fetch product (${alt.status})`);
          }
          const arr = await alt.json();
          if (Array.isArray(arr) && arr.length > 0) return arr[0];
          throw new Error("Product not found.");
        }

        throw new Error(`Failed to fetch product (${res.status})`);
      })
      .then((data) => setProduct(data))
      .catch((e) => setErr(e.message || "Something went wrong"));
  }, [id]);

  useEffect(() => {
    fetch(`${API_BASE}/products`)
      .then((r) => r.json())
      .then((all) => {
        const others = (all || []).filter((p) => String(p.id) !== String(id));
        setRelated(others.slice(0, 3));
      })
      .catch(() => {});
  }, [id]);

  const nameText = useMemo(() => {
    if (!product) return "";
    const n = product.name;
    if (typeof n === "string") return n;
    if (n && n.props && n.props.children) return String(n.props.children);
    return "";
  }, [product]);

  return (
    <div>
      <main className="py-5">
        <div className="container">
          {err && (
            <div className="alert alert-danger" role="alert">
              {err}
            </div>
          )}

          {!product && !err && <p>Loading product…</p>}

          {product && (
            <div className="row g-5 align-items-start">
              <div className="col-12 col-md-5">
                <div className="card">
                  <img
                    src={encodeURI(product?.image || "/images/placeholder.jpg")}
                    alt={nameText}
                    className="card-img-top"
                    style={{ objectFit: "contain", height: 420, background: "#fff", padding: 12 }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/placeholder.jpg";
                    }}
                  />
                </div>
              </div>

              <div className="col-12 col-md-7">
                <h2 className="fw-bold mb-2" style={{ color: "#780000" }}>
                  {nameText}
                </h2>

                <div className="d-flex align-items-center gap-3 mb-3">
                  <strong className="fs-4">{product.price}</strong>
                  <span className="text-muted">{product.rating}</span>
                </div>

                <p className="mb-4">
                  Discover details of the selected book. Add it to your cart or continue browsing
                  similar titles below.
                </p>

                <div className="d-flex align-items-center gap-3">
                  <div className="input-group" style={{ width: 140 }}>
                    <button
                      className="btn btn-outline-secondary"
                      type="button"
                      onClick={decreaseQty}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      className="form-control text-center"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    />
                    <button
                      className="btn btn-outline-secondary"
                      type="button"
                      onClick={increaseQty}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="btn btn-brand btn-lg"
                    style={{ backgroundColor: "#780000", color: "#fff" }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <section className="pb-5">
        <div
          className="container px-4 py-4"
          style={{ backgroundColor: "#780000", borderRadius: "10px" }}
        >
          <h3 className="mb-4" style={{ color: "#fdf0d5" }}>
            You may also like
          </h3>

          <div className="row g-4">
            {related.map((p) => {
              const t = typeof p.name === "string" ? p.name : p?.name?.props?.children || "";

              return (
                <div key={p.id} className="col-6 col-md-4">
                  <a
                    href={`/product?id=${p.id}`}
                    className="card product-card text-decoration-none text-dark"
                  >
                    <img
                      src={encodeURI(p.image || "/images/placeholder.jpg")}
                      alt={t}
                      className="card-img-top"
                      style={{ objectFit: "cover", height: 220 }}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/placeholder.jpg";
                      }}
                    />
                    <div className="card-body">
                      <h6 className="card-title mb-1">{t}</h6>
                      <div className="d-flex justify-content-between align-items-center">
                        <strong>{p.price}</strong>
                        <small className="text-muted">{p.rating}</small>
                      </div>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
