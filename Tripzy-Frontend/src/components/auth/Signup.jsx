import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { useSession } from "../../context/SessionContext.jsx";
import AuthShell from "./AuthShell.jsx";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [terms, setTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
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
    if (!form.name.trim()) next.name = "What should we call you?";
    if (!form.email.trim()) next.email = "An email address, please.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "That doesn't look like an email.";
    if (!form.password) next.password = "Choose a password.";
    else if (form.password.length < 6) next.password = "Six characters or more.";
    if (!form.confirm) next.confirm = "Type it once more.";
    else if (form.confirm !== form.password) next.confirm = "They don't match yet.";
    if (!terms) next.terms = "One small checkbox first.";
    setErrors(next);
    if (Object.keys(next).length) return;
    signIn(form.email, "traveler", form.name.trim());
    navigate("/dashboard");
  }

  return (
    <AuthShell
      kicker="MEMBERS / JOIN"
      title="Start your travel diary."
      subtitle="A few details and the hills are yours."
      footnote={<>Already with us? <Link to="/login">Sign in</Link></>}
    >
      <form className="au-form" onSubmit={submit} noValidate>
        <div className="au-field">
          <label htmlFor="signup-name">Your name</label>
          <div className={`au-input ${errors.name ? "has-error" : ""}`}>
            <input id="signup-name" name="name" type="text" placeholder="Ayesha Rahman" value={form.name} onChange={update} autoComplete="name"/>
          </div>
          {errors.name && <span className="au-error">{errors.name}</span>}
        </div>
        <div className="au-field">
          <label htmlFor="signup-email">Email address</label>
          <div className={`au-input ${errors.email ? "has-error" : ""}`}>
            <input id="signup-email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={update} autoComplete="email"/>
          </div>
          {errors.email && <span className="au-error">{errors.email}</span>}
        </div>
        <div className="au-field">
          <label htmlFor="signup-password">Password</label>
          <div className={`au-input ${errors.password ? "has-error" : ""}`}>
            <input id="signup-password" name="password" type={showPassword ? "text" : "password"} placeholder="Six characters or more" value={form.password} onChange={update} autoComplete="new-password"/>
            <button type="button" className="au-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
              {showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}
            </button>
          </div>
          {errors.password && <span className="au-error">{errors.password}</span>}
        </div>
        <div className="au-field">
          <label htmlFor="signup-confirm">Confirm password</label>
          <div className={`au-input ${errors.confirm ? "has-error" : ""}`}>
            <input id="signup-confirm" name="confirm" type={showPassword ? "text" : "password"} placeholder="Once more" value={form.confirm} onChange={update} autoComplete="new-password"/>
          </div>
          {errors.confirm && <span className="au-error">{errors.confirm}</span>}
        </div>
        <label className="au-check au-terms">
          <input type="checkbox" checked={terms} onChange={e => { setTerms(e.target.checked); setErrors({ ...errors, terms: "" }); }}/>
          I've read the <Link to="/#terms">terms</Link> and <Link to="/#privacy">privacy note</Link>.
        </label>
        {errors.terms && <span className="au-error">{errors.terms}</span>}
        <button type="submit" className="au-submit">Create account <ArrowRight size={16}/></button>
      </form>
    </AuthShell>
  );
}
