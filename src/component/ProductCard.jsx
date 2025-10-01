import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      {console.log(product.image)}
      <img
        src={product.image || "https://placehold.co/600x300"}
        alt={product.name}
      />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="price">Rs {product.price}</div>
    </div>
  );
}
