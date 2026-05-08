function AddProductModal({
  isOpen,
  onClose,
  onSave,
  form,
  onChange,
  saving,
  isEditing,
  defaultCategories,
}) {
  if (!isOpen) return null;

  return (
    <div className="product-modal-overlay">
      <div className="product-modal">
        <div className="product-modal-header">
          <div>
            <h2>{isEditing ? "Edit Product" : "Add New Product"}</h2>
            <p>
              {isEditing
                ? "Update the product details below."
                : "Fill in the product details below."}
            </p>
          </div>

          <button className="secondary-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="product-modal-body">
          <div className="form-row">
            <input
              type="text"
              placeholder="Item name"
              value={form.name}
              onChange={(e) => onChange("name", e.target.value)}
            />

            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => onChange("price", e.target.value)}
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              placeholder="Image link"
              value={form.image}
              onChange={(e) => onChange("image", e.target.value)}
            />

            <input
              type="text"
              placeholder="Categories: Drinks, Cold, Dessert"
              list="categoryOptions"
              value={form.categories}
              onChange={(e) => onChange("categories", e.target.value)}
            />
          </div>

          <datalist id="categoryOptions">
            {defaultCategories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>

          <p className="hint">
            Separate multiple categories with commas. Example: Drinks, Cold,
            Dessert
          </p>
        </div>

        <div className="product-modal-footer">
          <button className="secondary-btn" onClick={onClose}>
            Cancel
          </button>

          <button onClick={onSave} disabled={saving}>
            {saving
              ? "Saving..."
              : isEditing
              ? "Save Changes"
              : "Add Product"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddProductModal;