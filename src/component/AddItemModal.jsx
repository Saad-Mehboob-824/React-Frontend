// AddItemModal.jsx
import { useState, useRef, useEffect } from "react";
import api from "../services/api"; // axios instance
import "./AddItem.css";

const INITIAL_FORM = { name: "", description: "", price: "", image: "" };

export default function AddItemModal({ isOpen, onClose, categoryId, onSuccess }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef(null);

  // Reset form each time modal opens
  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL_FORM);
      setMessage("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Auto-upload to Cloudinary
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage("⏳ Uploading image...");
    try {
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "Restaurant"); // your unsigned preset

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/duugxwfu3/image/upload",
        { method: "POST", body: data }
      );
      const json = await res.json();

      if (json.secure_url) {
        setForm((prev) => ({ ...prev, image: json.secure_url }));
        setMessage("✅ Image uploaded!");
      } else {
        console.error("Cloudinary response error:", json);
        setMessage("❌ Failed to upload image");
      }
    } catch (err) {
      console.error("Upload error:", err);
      setMessage("❌ Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name?.trim() || !form.price?.trim()) {
      setMessage("⚠️ Name and Price are required");
      return;
    }

    try {
      setMessage("⏳ Saving item...");
      const token = localStorage.getItem("token");

      const res = await api.post(
        "/menu/items",
        {
          name: form.name.trim(),
          description: form.description?.trim() || "",
          price: Number(form.price),
          image: form.image || "",
          category: categoryId, // send backend category id
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const created = res.data?.item ?? res.data;

      // ✅ Normalize category so ProductGrid filtering works
      const normalized = {
        ...created,
        category:
          typeof created.category === "string"
            ? { _id: created.category }
            : created.category,
      };

      // Reset form
      setForm(INITIAL_FORM);
      if (fileInputRef.current) fileInputRef.current.value = "";

      setMessage("✅ Item created!");
      if (typeof onSuccess === "function") onSuccess(normalized);

      // close modal after short delay
      setTimeout(() => {
        setMessage("");
        onClose();
      }, 700);
    } catch (err) {
      console.error("Create item error:", err.response ?? err);
      const serverMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "❌ Failed to create item";
      setMessage(serverMessage);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Add Item</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Item Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />

          {uploading && <p className="muted">⏳ Uploading...</p>}

          {form.image && (
            <img
              src={form.image}
              alt="Preview"
              width="120"
              style={{ marginTop: 10, borderRadius: 8, objectFit: "cover" }}
            />
          )}

          <div className="actions">
            <button type="submit" disabled={uploading}>
              Create
            </button>
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_FORM);
                if (fileInputRef.current) fileInputRef.current.value = "";
                setMessage("");
                onClose();
              }}
            >
              Cancel
            </button>
          </div>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
