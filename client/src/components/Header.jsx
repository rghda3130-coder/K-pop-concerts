import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
     <h1 className="logo">
  <Link to="/">K-Pop Concerts</Link>
</h1>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>

      <div className="auth-buttons">
        {loading ? null : user ? (
          <><NavLink to="/add-concert" className="btn btn-solid">
          Add Concert
          </NavLink>
            <span className="greeting">Hi, {user.name}</span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="btn btn-outline">Login</NavLink>
            <NavLink to="/register" className="btn btn-solid">Register</NavLink>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;