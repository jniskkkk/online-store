import { useState } from "react";

function ProductCarousel({ products, addToCart }) {
  const [current, setCurrent] = useState(0);

  const nextProduct = () => {
    setCurrent((prev) => (prev + 1) % products.length);
  };

  const previousProduct = () => {
    setCurrent((prev) =>
      prev === 0 ? products.length - 1 : prev - 1
    );
  };

  const product = products[current];

  return (
    <section className="carousel-section">
      <h2>Featured Products</h2>

      <div className="carousel">
        <button className="carousel-arrow" onClick={previousProduct}>
          ←
        </button>

        <div className="carousel-card">
          <img src={product.image} alt={product.name} />

          <div className="carousel-info">
            <h3>{product.name}</h3>
            <p>${product.price}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        </div>

        <button className="carousel-arrow" onClick={nextProduct}>
          →
        </button>
      </div>

      <div className="carousel-dots">
        {products.map((item, index) => (
          <button
            key={item.id}
            className={index === current ? "active-dot" : ""}
            onClick={() => setCurrent(index)}
          >
            ●
          </button>
        ))}
      </div>
    </section>
  );
}

export default ProductCarousel;m