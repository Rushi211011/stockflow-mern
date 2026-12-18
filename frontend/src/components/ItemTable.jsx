export default function ItemTable({ items, onEdit, onDelete, onAdjust }) {
  if (items.length === 0) {
    return <div className="empty-state">No inventory items found. Click "+ Add Item" to get started.</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="item-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Quick Adjust</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const isLow = item.quantity <= item.reorderLevel;
            return (
              <tr key={item._id} className={isLow ? 'row-low-stock' : ''}>
                <td><strong>{item.sku}</strong></td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>
                  <span className={isLow ? 'qty-low' : ''}>
                    {item.quantity} {item.unit}
                  </span>
                  {isLow && <span className="badge badge-low">Low</span>}
                </td>
                <td>
                  <span className={`badge status-${item.status.replace(/\s+/g, '-').toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
                <td className="adjust-cell">
                  <button
                    className="btn-sm btn-in"
                    onClick={() => onAdjust(item._id, 'IN', 5)}
                    title="Add 5 units"
                  >
                    +5 IN
                  </button>
                  <button
                    className="btn-sm btn-out"
                    onClick={() => onAdjust(item._id, 'OUT', 5)}
                    title="Dispatch 5 units"
                  >
                    -5 OUT
                  </button>
                </td>
                <td className="action-cell">
                  <button className="btn-sm btn-edit" onClick={() => onEdit(item)}>
                    Edit
                  </button>
                  <button className="btn-sm btn-delete" onClick={() => onDelete(item._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}