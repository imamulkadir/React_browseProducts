import "./ProductModal.css";

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  const img = product.images?.[0] || product.thumbnail;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={img} alt={product.title} className="modal-image" />
        <div className="modal-content">
          <div className="modal-header">
            <h2>{product.title}</h2>
            <button onClick={onClose} className="modal-close">
              ✕
            </button>
          </div>
          <p>{product.description}</p>
          <div className="modal-footer">
            <span className="modal-price">${product.price}</span>
            <span className="modal-rating">⭐ {product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
