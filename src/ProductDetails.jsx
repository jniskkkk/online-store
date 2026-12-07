import "./ProductDetails.css";

function ProductDetails({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="details-overlay" onClick={onClose}>
      <div className="details-box" onClick={(e) => e.stopPropagation()}>
        <button className="details-close" onClick={onClose} aria-label="Close">✕</button>
        <img src={product.image} alt={product.name} />
        <h2>{product.name}</h2>
        <h3>Rs. {product.price}</h3>
        <p>{product.description || "No description available."}</p>
        <button
          className="details-add"
          onClick={() => {
            onAddToCart(product);
            onClose();
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;