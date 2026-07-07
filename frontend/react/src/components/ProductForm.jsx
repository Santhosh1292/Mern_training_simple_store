import { useState, useEffect } from "react";

export default function ProductForm({ initial = {}, onCancel, onSave }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (initial) {
      setName(initial.name || "");
      setPrice(initial.price || 0);
      setDescription(initial.description || "");
      setCategory(initial.category || "");
      setImageUrl(initial.imageUrl || "");
    }
  }, [initial]);

  function handleSubmit(e) {
    e.preventDefault();
    onSave({ name, price: Number(price), description, category, imageUrl });
  }

  return (
    <form onSubmit={handleSubmit} className="form-grid">
      <div className="form-field">
        <label>Name</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="form-field">
        <label>Price</label>
        <input required type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
      </div>
      <div className="form-field">
        <label>Description</label>
        <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
      </div>
      <div className="form-field">
        <label>Category</label>
        <input value={category} onChange={(e) => setCategory(e.target.value)} />
      </div>
      <div className="form-field">
        <label>Image URL</label>
        <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
      </div>
      <div className="form-actions">
        <button type="submit" className="button-primary">Save Product</button>
        <button type="button" onClick={onCancel} className="button-secondary">Cancel</button>
      </div>
    </form>
  );
}
