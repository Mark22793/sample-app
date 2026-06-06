
import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Link, 
  NavLink, 
  Outlet, 
  useParams, 
  useNavigate 
} from "react-router-dom";
import "./App.css";

// --- Sample Data ---
const users = [
  { id: 1, name: "Ana" },
  { id: 2, name: "Mark" },
  { id: 3, name: "John" }
];

// --- Shared Layout Component ---
const Layout = () => {
  // We explicitly type the parameter object as { isActive: boolean }
  const navLinkStyle = ({ isActive }: { isActive: boolean }) => 
    isActive ? "nav-link active" : "nav-link";

  return (
    <div className="layout-container">
      <nav className="navbar">
        <NavLink to="/" className={navLinkStyle}>Home</NavLink>
        <NavLink to="/about" className={navLinkStyle}>About</NavLink>
        <NavLink to="/contact" className={navLinkStyle}>Contact</NavLink>
        <NavLink to="/users" className={navLinkStyle}>Users</NavLink>
      </nav>

      <main className="content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>&copy; 2026 Routing Activity • Lab 1 & 2</p>
      </footer>
    </div>
  );
};

// --- Pages ---
const Home = () => <h1>Home Page</h1>;
const About = () => <h1>About Page</h1>;
const Contact = () => <h1>Contact Page</h1>;

const Users = () => (
  <div className="page-fade-in">
    <h1>Users List</h1>
    <ul className="user-list">
      {users.map((u) => (
        <li key={u.id}>
          <Link to={`/users/${u.id}`}>{u.name}</Link>
        </li>
      ))}
    </ul>
  </div>
);

const UserPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <div className="user-card">
      <h1>User Profile</h1>
      <p>Now viewing details for <strong>User ID: {id}</strong></p>
      <button className="back-btn" onClick={() => navigate("/users")}>
        &larr; Back to Users
      </button>
    </div>
  );
};

// --- Main App ---
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="users" element={<Users />} />
          <Route path="users/:id" element={<UserPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}