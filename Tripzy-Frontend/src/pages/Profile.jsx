import { useState } from "react";
import DashboardHeading from "../components/dashboard/DashboardHeading.jsx";
import { useSession } from "../context/SessionContext.jsx";

export default function Profile() {
  const { user, updateUser } = useSession();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);

  function save(event) {
    event.preventDefault();
    if (!name.trim()) return;
    updateUser({ name: name.trim() });
    setEditing(false);
  }

  return (
    <>
      <DashboardHeading
        eyebrow="MY JOURNEY / PROFILE"
        title="Your Profile"
        subtitle="A few details that make your trips feel like yours."
      />
      <section className="db-profile-card">
        <span className="db-profile-avatar">
          {user.name.split(/\s+/).map(word => word[0]).join("").slice(0, 2).toUpperCase()}
        </span>
        <div className="db-profile-info">
          {!editing && <button className="db-outline-btn db-edit-btn" onClick={() => setEditing(true)}>Edit name</button>}
          {editing ? (
            <form className="db-profile-form" onSubmit={save}>
              <label>Name<input value={name} onChange={event => setName(event.target.value)}/></label>
              <button type="submit" className="db-solid-btn">Save changes</button>
              <button type="button" className="db-outline-btn" onClick={() => { setName(user.name); setEditing(false); }}>Cancel</button>
            </form>
          ) : (
            <>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
