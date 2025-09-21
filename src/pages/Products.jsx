import React, { useMemo, useState } from "react";
import "../../bootstrap/css/bootstrap.min.css";

const products = [
  { id: 1, name: <b>احببت وغدا</b>, price: "$21", rating: "4.7 ★", image: "احببت وغدا.jpg" },
  { id: 2, name: <b>أوبال</b>, price: "$25", rating: "4.9 ★", image: "اوبال.jpg" },
  { id: 3, name: <b>جلسات نفسية</b>, price: "$19", rating: "4.0 ★", image: "جلسات نفسيه.jpg" },
  {
    id: 4,
    name: "IT STARTS WITH US",
    price: "$20",
    rating: "4.3 ★",
    image: "IT STARTS WITH US.jpg",
  },
  { id: 5, name: <b>واحة يعقوب</b>, price: "$25", rating: "4.5 ★", image: "واحه اليعقوب.jpg" },
  {
    id: 6,
    name: <b>جسمك يتذكر كل شيء</b>,
    price: "$20",
    rating: "4.2 ★",
    image: "جسمك يتذكر كل شئ.jpg",
  },
  { id: 7, name: <b>ياسمين العودة</b>, price: "$18", rating: "3.9 ★", image: "ياسمين العوده.jpg" },
  {
    id: 8,
    name: <b>المريضة الصامتة</b>,
    price: "$23",
    rating: "4.0 ★",
    image: "المريضه الصامته.jpg",
  },
  {
    id: 9,
    name: <b>تعلّم كأنك أينشتاين</b>,
    price: "$12",
    rating: "3.7 ★",
    image: "تعلم كأنك اينشتين.jpg",
  },
];

function getNameText(name) {
  if (typeof name === "string") return name;
  if (name && name.props && name.props.children) return String(name.props.children);
  return "";
}

export default function Products() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => getNameText(p.name).toLowerCase().includes(q));
  }, [search]);

  return (
    <main className="py-5">
      <div
        className="container px-5 py-4"
        style={{ backgroundColor: "#780000", borderRadius: "10px" }}
      >
        <h1 className="mb-4" style={{ color: "#fdf0d5" }}>
          Shop
        </h1>

        <div className="row mb-4">
          <div className="col-12 col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search by product name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="row g-5 d-flex">
          {filtered.map((product) => (
            <div key={product.id} className="col-6 col-md-4 ">
              <a
                href={`/product?id=${product.id}`}
                className="card product-card text-decoration-none text-dark"
              >
                <div>
                  <img
                    src={encodeURI(product.image)}
                    className="card-img-top"
                    alt={getNameText(product.name)}
                  />
                </div>

                <div className="card-body">
                  <h6 className="card-title mb-1">{product.name}</h6>
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>{product.price}</strong>
                    <small className="text-muted">{product.rating}</small>
                  </div>
                </div>
              </a>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-12">
              <p className="text-light">No products found.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
