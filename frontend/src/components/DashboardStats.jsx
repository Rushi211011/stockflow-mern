export default function DashboardStats({ items }) {
  const totalSkus = items.length;
  const lowStockCount = items.filter((item) => item.quantity <= item.reorderLevel).length;
  const pendingCount = items.filter((item) => item.status === 'Pending Approval').length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Total SKUs</span>
        <strong className="stat-value">{totalSkus}</strong>
      </div>
      <div className="stat-card stat-warning">
        <span className="stat-label">Low Stock Alerts</span>
        <strong className="stat-value">{lowStockCount}</strong>
      </div>
      <div className="stat-card stat-info">
        <span className="stat-label">Pending Approval</span>
        <strong className="stat-value">{pendingCount}</strong>
      </div>
    </div>
  );
}