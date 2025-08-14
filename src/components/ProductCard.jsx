import "./ProductCard.css";

export default function ProductCard({ product, onSelect }) {
  const { title, price, rating, brand, thumbnail } = product;

  return (
    <button onClick={() => onSelect(product)} className="product-card">
      <img src={thumbnail} alt={title} className="product-card-image" />
      <h3 className="product-card-title">{title}</h3>
      <p className="product-card-brand">{brand}</p>
      <div className="product-card-footer">
        <span className="product-card-price">${price}</span>
        <span className="product-card-rating">⭐ {rating}</span>
      </div>
    </button>
  );
}
