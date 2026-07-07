import { useState, useEffect } from "react";

export default function UserForm({ initial = {}, onCancel, onSave }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(0);

  useEffect(() => {
    if (initial) {
      setName(initial.name || "");
      setEmail(initial.email || "");
      setAge(initial.age || 0);
    }
  }, [initial]);

  function handleSubmit(e) {
    e.preventDefault();
    onSave({ name, email, age: Number(age) });
  }

  return (
    <form onSubmit={handleSubmit} className="form-grid">
      <div className="form-field">
        <label>Name</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="form-field">
        <label>Email</label>
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="form-field">
        <label>Age</label>
        <input required type="number" value={age} onChange={(e) => setAge(e.target.value)} />
      </div>
      <div className="form-actions">
        <button type="submit" className="button-primary">Save Customer</button>
        <button type="button" onClick={onCancel} className="button-secondary">Cancel</button>
      </div>
    </form>
  );
}
