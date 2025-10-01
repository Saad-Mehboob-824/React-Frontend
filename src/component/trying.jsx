import { useState } from "react";
import CategoryCreateModal from "./AddCat.jsx";

export default function CategoryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>+ Add Category</button>

      <CategoryCreateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={(newCat) => console.log("Created:", newCat)}
      />
    </div>
  );
}
