import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSelector } from "react-redux";
import AuthForm from "./components/AuthForm";
import Home from "./pages/Home";
import "./App.css";


function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <div className="min-h-screen bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />
      {token ? <Home /> : <AuthForm />}
    </div>
  );
}

export default App;
