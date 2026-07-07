export default function ListCard({ data, onEdit, onDelete }) {
  const isProduct = data.price !== undefined;
  return (
    <div className="list-card">
      <div className="card-header">
        <div>
          <h3 className="card-title">{data.name || data.title || "Item"}</h3>
          {isProduct ? (
            <p className="card-meta">{data.category || "Uncategorized"}</p>
          ) : (
            <p className="card-meta">{data.email || "No email available"}</p>
          )}
        </div>
        <span className="card-badge">{isProduct ? "Product" : "Customer"}</span>
      </div>

      {data.imageUrl && (
        <div className="card-image">
          <img src={data.imageUrl} alt={data.name || "Product image"} />
        </div>
      )}

      <div className="card-body">
        {isProduct ? (
          <>
            <p className="card-price">${Number(data.price || 0).toFixed(2)}</p>
            <p className="card-meta">{data.description || "No description provided."}</p>
            <p className="card-meta">Rating: {data.rating || 0} / 5</p>
          </>
        ) : (
          <>
            <p className="card-meta">Age: {data.age || "—"}</p>
            <p className="card-meta">Registered: {new Date(data.createdAt || Date.now()).toLocaleDateString()}</p>
          </>
        )}
      </div>

      <div className="card-actions">
        {onEdit && <button className="button-secondary" onClick={() => onEdit(data)}>Edit</button>}
        {onDelete && <button className="button-danger" onClick={() => onDelete(data)}>Delete</button>}
      </div>
    </div>
  );
}