import { useState } from "react";
import { useDispatch } from "react-redux";
import { login, register } from "../redux/authSlice";
import { toast } from "react-toastify";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: "", password: "", role: "Member" });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (formData.username.trim().length < 3) {
      toast.error("❌ Username must be at least 3 characters.");
      return;
    }
    if (formData.password.trim().length < 6) {
      toast.error("❌ Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    if (isLogin) {
      dispatch(login({ username: formData.username, password: formData.password }))
        .unwrap()
        .then(() => toast.success("✅ Login successful!"))
        .catch(() => toast.error("❌ Login failed!"))
        .finally(() => setLoading(false));
    } else {
      dispatch(register(formData))
        .unwrap()
        .then(() => toast.success("✅ Registration successful! Please log in."))
        .catch(() => toast.error("❌ Registration failed!"))
        .finally(() => setLoading(false));
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-form">
        <h2>{isLogin ? "Login to Library" : "Register Account"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
          {!isLogin && (
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="Member">Member</option>
              <option value="Admin">Admin</option>
            </select>
          )}
          <button type="submit" disabled={loading}>
            {loading ? "⏳ Please wait..." : isLogin ? "Login" : "Register"}
          </button>
        </form>
        <p>
          {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register here" : "Login here"}
          </button>
        </p>
      </div>
    </div>
  );
}
