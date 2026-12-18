import { useState, useEffect } from 'react';

const initialForm = {
  sku: '',
  name: '',
  category: 'Raw Material',
  quantity: 0,
  unit: 'pcs',
  reorderLevel: 10,
  status: 'Pending Approval',
};

export default function ItemFormModal({ isOpen, onClose, onSave, editingItem }) {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingItem) {
      setFormData({
        sku: editingItem.sku,
        name: editingItem.name,
        category: editingItem.category,
        quantity: editingItem.quantity,
        unit: editingItem.unit,
        reorderLevel: editingItem.reorderLevel,
        status: editingItem.status,
      });
    } else {
      setFormData(initialForm);
    }
    setError('');
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'quantity' || name === 'reorderLevel' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.sku.trim() || !formData.name.trim()) {
      setError('SKU and Item Name are required.');
      return;
    }
    if (formData.quantity < 0 || formData.reorderLevel < 0) {
      setError('Quantity and Reorder Level cannot be negative.');
      return;
    }
    const errMsg = await onSave(formData);
    if (errMsg) setError(errMsg);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>{editingItem ? 'Edit Inventory Item' : 'Add New Item'}</h2>
        {error && <div className="alert-error">{error}</div>}
        <form onSubmit={handleSubmit} className="item-form">
          <label>
            SKU *
            <input
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              placeholder="e.g. KRAFT-01"
              required
            />
          </label>
          <label>
            Item Name *
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Kraft Paper Roll"
              required
            />
          </label>
          <div className="form-row">
            <label>
              Category
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="Raw Material">Raw Material</option>
                <option value="Packaging">Packaging</option>
                <option value="Finished Goods">Finished Goods</option>
              </select>
            </label>
            <label>
              Status
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="Pending Approval">Pending Approval</option>
                <option value="Approved">Approved</option>
                <option value="Dispatched">Dispatched</option>
              </select>
            </label>
          </div>
          <div className="form-row">
            <label>
              Quantity *
              <input
                type="number"
                name="quantity"
                min="0"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Unit
              <select name="unit" value={formData.unit} onChange={handleChange}>
                <option value="pcs">pcs</option>
                <option value="kg">kg</option>
                <option value="boxes">boxes</option>
                <option value="rolls">rolls</option>
              </select>
            </label>
            <label>
              Reorder Level
              <input
                type="number"
                name="reorderLevel"
                min="0"
                value={formData.reorderLevel}
                onChange={handleChange}
              />
            </label>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editingItem ? 'Save Changes' : 'Create Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}