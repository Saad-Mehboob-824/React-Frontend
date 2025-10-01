import { useState } from "react";
import "./ProductGrid.css";
import ProductCard from "./ProductCard";
import AddItemModal from "./AddItemModal";

export default function ProductGrid({ categories, items, setItems, sectionRefs }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleItemAdded = (newItem) => {
    if (!newItem) return;
    setItems((prev) => [...prev, newItem]); // ✅ update immediately
  };

  return (
    <div className="product-grid">
      {categories.map((cat) => {
        const filtered = items.filter((item) => item.category._id === cat._id);

        return (
          <div
            key={cat._id}
            className="category-section"
            ref={(el) => (sectionRefs.current[cat._id] = el)}
            data-category={cat._id}
          >
            <h2 className="category-title">{cat.name}</h2>
            <div className="grid">
              {filtered.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}

              {/* Add Item Card */}
              <div
                className="product-card add-item-card"
                onClick={() => {
                  setSelectedCategory(cat._id);
                  setIsModalOpen(true);
                }}
              >
                <div className="add-item-content">+ Add Item</div>
              </div>
            </div>
            <hr className="category-divider" />
          </div>
        );
      })}

      {/* Modal */}
      <AddItemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        categoryId={selectedCategory}
        onSuccess={handleItemAdded}
      />
    </div>
  );
}
