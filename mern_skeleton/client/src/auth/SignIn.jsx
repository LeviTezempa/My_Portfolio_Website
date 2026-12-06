import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { signIn as signInRequest } from "../lib/api.js";
import { useAuth } from "../lib/useAuth.js";

export default function SignIn({ entry = false, onViewAsGuest }) {
  const { session, signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (session) {
    return <Navigate to={session.user.role === "admin" ? "/admin" : "/"} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const signedInSession = signIn(await signInRequest(form));
      const destination = location.state?.from?.pathname;
      const safeDestination =
        destination?.startsWith("/") && !destination.startsWith("//")
          ? destination
          : null;
      navigate(
        signedInSession.user.role === "admin"
          ? safeDestination || "/admin"
          : safeDestination || "/",
        { replace: true },
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="content-page auth-page">
      <h1 id={entry ? "entry-signin-title" : undefined}>Sign in</h1>
      <p>Sign in to your portfolio account. Admin accounts can manage portfolio content.</p>
      <form className="data-form" onSubmit={handleSubmit}>
        {error && <p className="form-feedback error" role="alert">{error}</p>}
        <label className="form-row">
          Email address
          <input
            type="email"
            autoComplete="email"
            autoFocus={entry}
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
        </label>
        <label className="form-row">
          Password
          <span className="password-input-wrap">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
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
          {submitting ? "Signing in..." : "Sign in"}
        </button>
        <div className={entry ? "entry-form-options" : undefined}>
          <p>Need an account? <Link className="auth-form-link" to="/signup">Register</Link>.</p>
          {entry && (
            <button
              className="entry-guest-button"
              type="button"
              onClick={onViewAsGuest}
            >
              View as guest
            </button>
          )}
        </div>
      </form>
    </main>
  );
}
