import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.auth);

  return (
    <div className="navbar">
      <h1>📚 Library Management</h1>
      <div>
        <span style={{ marginRight: "12px" }}>Logged in as <b>{role}</b></span>
        <button onClick={() => dispatch(logout())}>Logout</button>
      </div>
    </div>
  );
}
