import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { registerUser } from "../lib/api.js";
import { useAuth } from "../lib/useAuth.js";

export default function SignUp() {
  const { session } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (session) {
    return <Navigate to={session.user.role === "admin" ? "/admin" : "/"} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const result = await registerUser({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
      });
      setForm({ name: "", email: "", password: "" });
      setSuccess(result.message || "Account created. You can now sign in.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="content-page auth-page">
      <h1>Create an account</h1>
      <p>New registrations receive the standard user role and can view portfolio content.</p>
      <form className="data-form" onSubmit={handleSubmit}>
        {error && <p className="form-feedback error" role="alert">{error}</p>}
        {success && <p className="form-feedback success" role="status">{success} <Link to="/signin">Sign in</Link>.</p>}
        <label className="form-row">
          Name
          <input
            autoComplete="name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
        </label>
        <label className="form-row">
          Email address
          <input
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
        </label>
        <label className="form-row">
          Password (at least 6 characters)
          <span className="password-input-wrap">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              minLength={6}
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
            <button
              className="password-toggle"
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </span>
        </label>
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? "Creating account..." : "Register"}
        </button>
        <p>Already registered? <Link className="auth-form-link" to="/signin">Sign in</Link>.</p>
      </form>
    </main>
  );
}
