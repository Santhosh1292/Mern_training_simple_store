import { useState, useEffect } from "react";
import ListCard from "../components/ListCard";
import UserForm from "../components/UserForm";
import { getUsers, createUser, updateUser, deleteUser } from "../services/user.service";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setLoading(true);
    try {
      const res = await getUsers();
      setUsers(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(data) {
    try {
      if (editing) {
        await updateUser(editing._id || editing.id, data);
      } else {
        await createUser(data);
      }
      setShowForm(false);
      setEditing(null);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(item) {
    if (!confirm("Delete this customer?")) return;
    try {
      await deleteUser(item._id || item.id);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  }

  function handleEdit(item) {
    setEditing(item);
    setShowForm(true);
  }

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-description">Manage customer accounts, edit user details, and keep your sales pipeline healthy.</p>
        </div>
        <button className="button-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
          Add Customer
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="metric-card">
          <div className="metric-label">Customers</div>
          <div className="metric-value">{users.length}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Active Accounts</div>
          <div className="metric-value">{users.length}</div>
        </div>
      </div>

      {showForm && (
        <div className="form-card">
          <UserForm initial={editing || {}} onCancel={() => { setShowForm(false); setEditing(null); }} onSave={handleSave} />
        </div>
      )}

      {loading ? (
        <p className="empty-state">Loading customers...</p>
      ) : users.length === 0 ? (
        <p className="empty-state">No customers yet. Add a new customer to begin.</p>
      ) : (
        <div className="user-grid">
          {users.map((user) => (
            <ListCard key={user._id || user.id} data={user} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
}
