import { useEffect, useState, useRef } from "react";
import api from "../services/api";
import "./MenuPage.css";
import ProductSidebar from "../component/ProductSidebar";
import ProductGrid from "../component/ProductGrid";

export default function MenuPage() {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [error, setError] = useState(null);

  const sectionRefs = useRef({});

  // fetch categories
  const fetchCategories = async () => {
    try {
      const res = await api.get("menu/categories");
      setCategories(res.data);
      if (res.data.length > 0) {
        setSelectedCategory(res.data[0]._id);
      }
    } catch (err) {
      setError("Failed to load categories");
      console.error(err);
    }
  };

  // fetch items
  const fetchItems = async () => {
    try {
      const res = await api.get("menu/items");
      setItems(res.data);
    } catch (err) {
      setError("Failed to load items");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchItems();
  }, []);

  // track scrolling (highlight category)
  useEffect(() => {
    if (!categories.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) {
          setSelectedCategory(visible.target.dataset.category);
        }
      },
      { rootMargin: "-50% 0px -40% 0px", threshold: 0 }
    );

    categories.forEach((cat) => {
      if (sectionRefs.current[cat._id]) {
        observer.observe(sectionRefs.current[cat._id]);
      }
    });

    return () => observer.disconnect();
  }, [categories]);

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="menu-container">
      <ProductSidebar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={(id) => {
          setSelectedCategory(id);
          sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
        }}
        onCategoryAdded={(newCat) => {
          // ✅ update sidebar instantly
          setCategories((prev) => [...prev, newCat]);
          setSelectedCategory(newCat._id);
        }}
      />

      <ProductGrid
        categories={categories}
        items={items}
        setItems={setItems}  // ✅ pass down updater
        sectionRefs={sectionRefs}
      />
    </div>
  );
}
