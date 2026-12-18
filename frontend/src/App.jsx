import { useState, useEffect, useCallback } from 'react';
import { getItems, createItem, updateItem, adjustStock, deleteItem } from './api/itemApi';
import DashboardStats from './components/DashboardStats';
import ItemTable from './components/ItemTable';
import ItemFormModal from './components/ItemFormModal';
import './App.css';

export default function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getItems({
        search: search || undefined,
        status: statusFilter !== 'All' ? statusFilter : undefined,
        lowStock: lowStockOnly ? 'true' : undefined,
      });
      setItems(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to connect to backend server.');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, lowStockOnly]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleSave = async (formData) => {
    try {
      if (editingItem) {
        await updateItem(editingItem._id, formData);
      } else {
        await createItem(formData);
      }
      setIsModalOpen(false);
      setEditingItem(null);
      fetchItems();
      return null;
    } catch (err) {
      return err.response?.data?.message || 'Operation failed.';
    }
  };

  const handleAdjust = async (id, type, amount) => {
    setError('');
    try {
      await adjustStock(id, { type, amount });
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Stock adjustment failed.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    setError('');
    try {
      await deleteItem(id);
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete item.');
    }
  };

  return (
    <div className="container">
      <header className="app-header">
        <div>
          <h1>StockFlow</h1>
          <p className="subtitle">Inventory & Dispatch Tracker (MERN Stack)</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingItem(null);
            setIsModalOpen(true);
          }}
        >
          + Add Item
        </button>
      </header>

      <DashboardStats items={items} />

      <div className="filters-bar">
        <input
          type="text"
          placeholder="Search by SKU or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Statuses</option>
          <option value="Pending Approval">Pending Approval</option>
          <option value="Approved">Approved</option>
          <option value="Dispatched">Dispatched</option>
        </select>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={lowStockOnly}
            onChange={(e) => setLowStockOnly(e.target.checked)}
          />
          Low Stock Only
        </label>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <div className="loading">Loading inventory...</div>
      ) : (
        <ItemTable
          items={items}
          onEdit={(item) => {
            setEditingItem(item);
            setIsModalOpen(true);
          }}
          onDelete={handleDelete}
          onAdjust={handleAdjust}
        />
      )}

      <ItemFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
        editingItem={editingItem}
      />
    </div>
  );
}