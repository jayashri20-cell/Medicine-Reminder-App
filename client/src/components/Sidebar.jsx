
import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: "⌂" },
    { path: "/add-medicine", label: "Add Medicine", icon: "＋" },
    { path: "/my-medicines", label: "My Medicines", icon: "▤" },
    { path: "/medicine-history", label: "Medicine History", icon: "📋" },
    { path: "/health-alerts", label: "Health Alerts", icon: "♧" },
    { path: "/reminders", label: "Reminders", icon: "◷" },
    { path: "/health-profile", label: "Health Profile", icon: "◎" },
    { path: "/settings", label: "Settings", icon: "⚙" },
  ];

  const storedUser = localStorage.getItem("user");

  let accountName = "My Account";
  let accountEmail = "";

  if (storedUser) {
    try {
      const accountData = JSON.parse(storedUser);

      accountName =
        accountData.name ||
        accountData.fullName ||
        accountData.username ||
        "My Account";

      accountEmail = accountData.email || "";
    } catch (error) {
      console.error("Unable to read user details:", error);
    }
  }

  const firstLetter = accountName.charAt(0).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="medbuddy-sidebar">
      <div className="medbuddy-logo">
        <span className="logo-icon">♡</span>
        <h2>MedBuddy</h2>
        <span className="patient-tag">Patient</span>
      </div>

      <nav className="medbuddy-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${
              location.pathname === item.path ? "selected" : ""
            }`}
          >
            <span>{item.icon}</span> {item.label}
          </Link>
        ))}

        <button
          type="button"
          className="nav-item logout-item"
          onClick={handleLogout}
          style={{
            width: "100%",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            textAlign: "left",
            font: "inherit",
          }}
        >
          <span>↪</span> Logout
        </button>
      </nav>

      <div className="medbuddy-user">
        <div className="user-circle">{firstLetter}</div>

        <div className="user-details">
          <h4>{accountName}</h4>
          <p>{accountEmail}</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
