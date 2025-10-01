// AddCat.jsx
import { useState, useRef, useEffect } from "react";
import api from "../services/api"; // axios instance
import "./AddCat.css";

const INITIAL_FORM = { name: "", description: "", headerImage: "" };

export default function CategoryCreateModal({ isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef(null);

  // Reset form & message whenever modal opens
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

  // Auto-upload to Cloudinary when a file is chosen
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
        setForm((prev) => ({ ...prev, headerImage: json.secure_url }));
        console.log("Upload successful:", json.secure_url);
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

    // basic client-side validation
    if (!form.name?.trim()) {
      setMessage("⚠️ Name is required");
      return;
    }

    try {
      setMessage("⏳ Saving category...");
      const token = localStorage.getItem("token");

      // axios instance (api) will throw for non-2xx responses, so catch will handle errors
      const res = await api.post(
        "/menu/categories",
        {
          name: form.name.trim(),
          description: form.description?.trim() || "",
          headerImage: form.headerImage || "",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // success: axios resolves only for 2xx
      const created = res.data?.category ?? res.data;
      console.log("Create response:", res.status, res.data);

      // reset form before notifying parent so modal is cleaned if reopened quickly
      setForm(INITIAL_FORM);
      if (fileInputRef.current) fileInputRef.current.value = "";

      setMessage("✅ Category created!");
      // notify parent
      if (typeof onSuccess === "function") onSuccess(created);

      // close modal after short delay so user sees the success msg
      setTimeout(() => {
        setMessage("");
        onClose();
      }, 700);
    } catch (err) {
      // better error message extraction
      console.error("Create category error:", err.response ?? err);
      const serverMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "❌ Failed to create";
      setMessage(serverMessage);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Add Category</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Category Name"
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
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />

          {uploading && <p className="muted">⏳ Uploading...</p>}

          {form.headerImage && (
            <img
              src={form.headerImage}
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
                // reset on cancel as well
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
