import { useCallback, useEffect, useState } from "react";
import {
  createContact,
  createProject,
  createQualification,
  createService,
  deleteContact,
  deleteProject,
  deleteQualification,
  deleteService,
  getContacts,
  getProjects,
  getQualifications,
  getServices,
  updateContact,
  updateProject,
  updateQualification,
  updateService,
} from "../lib/api.js";
import { useAuth } from "../lib/useAuth.js";
import { useLocation } from "react-router-dom";

const resources = [
  {
    id: "projects",
    title: "Projects",
    singular: "project",
    fields: [
      { name: "name", label: "Project name", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "role", label: "My role" },
      { name: "outcome", label: "Outcome", type: "textarea" },
      { name: "image", label: "Image URL or path" },
    ],
    list: (token, signal) => getProjects(signal),
    create: createProject,
    update: updateProject,
    remove: deleteProject,
    label: (item) => item.name,
  },
  {
    id: "qualifications",
    title: "Education",
    singular: "qualification",
    fields: [
      { name: "school", label: "School", required: true },
      { name: "program", label: "Program" },
      { name: "years", label: "Years" },
      { name: "location", label: "Location" },
      { name: "description", label: "Description", type: "textarea" },
    ],
    list: (token, signal) => getQualifications(signal),
    create: createQualification,
    update: updateQualification,
    remove: deleteQualification,
    label: (item) => item.school,
  },
  {
    id: "services",
    title: "Services",
    singular: "service",
    fields: [
      { name: "title", label: "Service title", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
    list: (_token, signal) => getServices(signal),
    create: createService,
    update: updateService,
    remove: deleteService,
    label: (item) => item.title,
  },
  {
    id: "contacts",
    title: "Contact messages",
    singular: "contact message",
    fields: [
      { name: "firstname", label: "First name", required: true },
      { name: "lastname", label: "Last name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone" },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
    list: getContacts,
    create: createContact,
    update: updateContact,
    remove: deleteContact,
    label: (item) => `${item.firstname} ${item.lastname}`,
  },
];

const emptyForm = (fields) =>
  Object.fromEntries(fields.map(({ name }) => [name, ""]));

function ResourceManager({ resource, token, initialEditId }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(() => emptyForm(resource.fields));
  const [editingId, setEditingId] = useState(null);
  const [pendingEditId, setPendingEditId] = useState(initialEditId);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const startEditing = useCallback((item) => {
    setForm(Object.fromEntries(
      resource.fields.map(({ name }) => [name, item[name] ?? ""]),
    ));
    setEditingId(item._id);
    setError("");
    setNotice("");
  }, [resource.fields]);

  const loadItems = useCallback(async (signal) => {
    setLoading(true);
    setError("");
    try {
      const data = await resource.list(token, signal);
      if (!Array.isArray(data)) {
        throw new Error("The server returned an invalid list.");
      }
      if (!signal?.aborted) setItems(data);
    } catch (requestError) {
      if (!signal?.aborted) setError(requestError.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [resource, token]);

  useEffect(() => {
    const controller = new AbortController();
    loadItems(controller.signal);
    return () => controller.abort();
  }, [loadItems]);

  useEffect(() => {
    if (!pendingEditId || loading) return;

    const item = items.find(({ _id }) => _id === pendingEditId);
    if (item) {
      startEditing(item);
      document.getElementById(`admin-${resource.id}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setPendingEditId(null);
  }, [items, loading, pendingEditId, resource.id, startEditing]);

  const resetForm = () => {
    setForm(emptyForm(resource.fields));
    setEditingId(null);
    setError("");
    setNotice("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const payload = Object.fromEntries(
      resource.fields.map(({ name }) => [
        name,
        typeof form[name] === "string" ? form[name].trim() : form[name],
      ]),
    );

    try {
      if (editingId) {
        await resource.update(editingId, payload, token);
      } else {
        await resource.create(payload, token);
      }
      resetForm();
      setNotice(`${resource.singular} ${editingId ? "updated" : "created"}.`);
      await loadItems();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete this ${resource.singular}?`)) return;
    setError("");
    setNotice("");
    try {
      await resource.remove(item._id, token);
      setItems((current) => current.filter(({ _id }) => _id !== item._id));
      if (editingId === item._id) resetForm();
      setNotice(`${resource.singular} deleted.`);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <section className="admin-section" id={`admin-${resource.id}`}>
      <div className="admin-section-heading">
        <div>
          <p className="eyebrow">ADMIN MANAGEMENT</p>
          <h2>{resource.title}</h2>
        </div>
        <span>{items.length} {items.length === 1 ? "record" : "records"}</span>
      </div>

      {error && <p className="form-feedback error" role="alert">{error}</p>}
      {notice && <p className="form-feedback success" role="status">{notice}</p>}

      <form className="data-form admin-form" onSubmit={handleSubmit}>
        <h3>{editingId ? `Edit ${resource.singular}` : `Add ${resource.singular}`}</h3>
        {resource.fields.map((field) => (
          <label className="form-row" key={field.name}>
            {field.label}
            {field.type === "textarea" ? (
              <textarea
                value={form[field.name]}
                onChange={(event) => setForm({ ...form, [field.name]: event.target.value })}
                required={field.required}
                rows={3}
              />
            ) : (
              <input
                type={field.type || "text"}
                value={form[field.name]}
                onChange={(event) => setForm({ ...form, [field.name]: event.target.value })}
                required={field.required}
              />
            )}
          </label>
        ))}
        <div className="admin-actions">
          <button className="button button-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Save changes" : `Add ${resource.singular}`}
          </button>
          {editingId && (
            <button className="button button-secondary" type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="admin-record-list">
        {loading ? <p>Loading {resource.title.toLowerCase()}...</p> : items.length === 0 ? (
          <p>No {resource.title.toLowerCase()} found.</p>
        ) : items.map((item) => (
          <article className="admin-record" key={item._id}>
            <div>
              <h3>{resource.label(item)}</h3>
              {resource.id === "contacts" && (
                <p>{item.email} · {item.message}</p>
              )}
              {resource.id === "projects" && <p>{item.description}</p>}
              {resource.id === "qualifications" && <p>{item.program} · {item.years}</p>}
            </div>
            <div className="admin-actions">
              <button className="button button-secondary" type="button" onClick={() => startEditing(item)}>
                Edit
              </button>
              <button className="button button-danger" type="button" onClick={() => handleDelete(item)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  const { session } = useAuth();
  const location = useLocation();
  const editTarget = location.state?.editTarget;

  return (
    <main className="content-page admin-page">
      <p className="eyebrow">SIGNED IN AS {session.user.email}</p>
      <h1>Portfolio admin</h1>
      <p>Create, update, and remove portfolio entries and manage contact messages.</p>
      <nav className="admin-nav" aria-label="Admin sections">
        {resources.map(({ id, title }) => (
          <a key={id} href={`#admin-${id}`}>{title}</a>
        ))}
      </nav>
      {resources.map((resource) => (
        <ResourceManager
          key={resource.id}
          resource={resource}
          token={session.token}
          initialEditId={editTarget?.resource === resource.id ? editTarget.id : null}
        />
      ))}
    </main>
  );
}
