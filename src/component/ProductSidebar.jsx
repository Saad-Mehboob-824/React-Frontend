import { useState } from "react";
import "./ProductSidebar.css";
import CategoryCreateModal from "./AddCat.jsx";

export default function ProductSidebar({
  categories,
  selectedCategory,
  onSelect,
  onCategoryAdded,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="product-sidebar">
      {categories.map((cat) => (
        <button
          key={cat._id}
          className={`sidebar-btn ${selectedCategory === cat._id ? "active" : ""}`}
          onClick={() => onSelect(cat._id)}
        >
          {cat.name}
        </button>
      ))}

      <div className="add-category-container">
        <button className="add-category-btn" onClick={() => setIsModalOpen(true)}>
          + Add Category
        </button>

        <CategoryCreateModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={(newCat) => {
            onCategoryAdded(newCat); // 🔥 tell parent about new category
            setIsModalOpen(false);   // close modal
          }}
        />
      </div>
    </div>
  );
}
