import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { useSession } from "../../context/SessionContext.jsx";
import AuthShell from "./AuthShell.jsx";

export default function Login() {
  const [role, setRole] = useState("traveler");
  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { signIn } = useSession();

  function update(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.email.trim()) next.email = "An email address, please.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "That doesn't look like an email.";
    if (!form.password) next.password = "And your password.";
    setErrors(next);
    if (Object.keys(next).length) return;
    signIn(form.email, role);
    navigate(role === "admin" ? "/admin" : "/dashboard");
  }

  return (
    <AuthShell
      kicker="MEMBERS / SIGN IN"
      title="Good to see you again."
      subtitle="Pick up where you left off. Sajek is still on the calendar."
      footnote={<>No account yet? <Link to="/signup">Join Tripzy</Link></>}
    >
      <div className="au-role">
        <span className="au-role-label">Entering as</span>
        <div className="au-role-tabs">
          <button type="button" className={role === "traveler" ? "active" : ""} onClick={() => setRole("traveler")}>Traveler</button>
          <button type="button" className={role === "admin" ? "active" : ""} onClick={() => setRole("admin")}>Admin</button>
        </div>
      </div>

      <form className="au-form" onSubmit={submit} noValidate>
        <div className="au-field">
          <label htmlFor="login-email">Email address</label>
          <div className={`au-input ${errors.email ? "has-error" : ""}`}>
            <input id="login-email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={update} autoComplete="email"/>
          </div>
          {errors.email && <span className="au-error">{errors.email}</span>}
        </div>
        <div className="au-field">
          <label htmlFor="login-password">Password</label>
          <div className={`au-input ${errors.password ? "has-error" : ""}`}>
            <input id="login-password" name="password" type={showPassword ? "text" : "password"} placeholder="Your password" value={form.password} onChange={update} autoComplete="current-password"/>
            <button type="button" className="au-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
              {showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}
            </button>
          </div>
          {errors.password && <span className="au-error">{errors.password}</span>}
        </div>
        <div className="au-row">
          <label className="au-check"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}/> Keep me signed in</label>
          <button type="button" className="au-minor" onClick={() => setForgot(!forgot)}>Forgot password?</button>
        </div>
        {forgot && <p className="au-inline-note">A reset link will be sent to the email on your account.</p>}
        <button type="submit" className="au-submit">Sign in <ArrowRight size={16}/></button>
      </form>
    </AuthShell>
  );
}
