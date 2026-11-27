import { useState } from "react";
import DashboardHeading from "../../components/dashboard/DashboardHeading.jsx";
import { useSession } from "../../context/SessionContext.jsx";

export default function AdminProfile() {
  const { user, updateUser } = useSession();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const initials = user.name.split(/\s+/).map(word => word[0]).join("").slice(0, 2).toUpperCase();

  function save(event) {
    event.preventDefault();
    if (!name.trim()) return;
    updateUser({ name: name.trim() });
    setEditing(false);
  }

  return (
    <>
      <DashboardHeading
        eyebrow="ADMIN / PROFILE"
        title="Admin Profile"
        subtitle="The account currently signed in to the console."
      />
      <section className="db-profile-card">
        <span className="db-profile-avatar">{initials}</span>
        <div className="db-profile-info">
          {editing ? (
            <form className="db-profile-form" onSubmit={save}>
              <label>Display name<input value={name} onChange={event => setName(event.target.value)}/></label>
              <button type="submit" className="db-solid-btn">Save changes</button>
              <button type="button" className="db-outline-btn" onClick={() => { setName(user.name); setEditing(false); }}>Cancel</button>
            </form>
          ) : (
            <>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p className="db-muted">{user.isDemo ? "Session is stored in this browser only." : "Signed in"}</p>
              <button className="db-outline-btn db-edit-btn" onClick={() => setEditing(true)}>Edit name</button>
            </>
          )}
        </div>
      </section>
    </>
  );
}
