
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://medbuddy-backend-ja17.onrender.com/api/medicines",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message || "Unable to fetch medicines");
          return;
        }

        setMedicines(data);
      } catch {
        alert("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
  }, []);

  const now = new Date();

  const getMedicineDateTime = (medicine) => {
    const datePart = new Date(medicine.date).toLocaleDateString("en-CA");
    const [year, month, day] = datePart.split("-").map(Number);
    const [hours, minutes] = medicine.time.split(":").map(Number);

    return new Date(year, month - 1, day, hours, minutes);
  };

  const isToday = (medicine) => {
    const date = getMedicineDateTime(medicine);

    return (
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate()
    );
  };

  const activeMedicines = medicines.filter(
    (medicine) => medicine.status !== "Missed"
  );

  const todayMedicines = medicines.filter(isToday);

  const overdueMedicines = medicines.filter((medicine) => {
    if (medicine.status !== "Pending") return false;

    const date = getMedicineDateTime(medicine);

    return (
      date < now &&
      (date.getFullYear() !== now.getFullYear() ||
        date.getMonth() !== now.getMonth() ||
        date.getDate() !== now.getDate())
    );
  });

  const pendingMedicines = medicines.filter(
    (medicine) => medicine.status === "Pending"
  );

  const takenToday = todayMedicines.filter(
    (medicine) => medicine.status === "Taken"
  ).length;

  const todaySorted = [...todayMedicines].sort(
    (a, b) => a.time.localeCompare(b.time)
  );

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>Dashboard</h2>
        </header>

        <div className="medbuddy-content">
          <section className="welcome-banner">
            <h1>Good day! 👋</h1>
            <p>Here's your health summary for today</p>

            <div className="welcome-actions">
              <Link to="/add-medicine" className="upload-button">
                ＋ Add Medicine
              </Link>

              <Link to="/reminders" className="reminder-button">
                ◷ View Overdue
              </Link>
            </div>
          </section>

          <section className="summary-cards">
            <Link to="/my-medicines" className="summary-card">
              <div className="summary-icon teal">💊</div>
              <h2>{loading ? "..." : activeMedicines.length}</h2>
              <p>Active Medicines</p>
            </Link>

            <Link to="/today-medicines" className="summary-card">
              <div className="summary-icon green">📅</div>
              <h2>{loading ? "..." : todayMedicines.length}</h2>
              <p>Today's Medicines</p>
              <small>{takenToday} Taken</small>
            </Link>

            <Link to="/reminders" className="summary-card">
              <div className="summary-icon orange">⚠</div>
              <h2>{loading ? "..." : overdueMedicines.length}</h2>
              <p>Overdue</p>
            </Link>

            <Link to="/pending-medicines" className="summary-card">
              <div className="summary-icon blue">◷</div>
              <h2>{loading ? "..." : pendingMedicines.length}</h2>
              <p>Pending Medicines</p>
            </Link>
          </section>

          <section className="dashboard-bottom">
            <div className="content-card" id="today-doses">
              <div className="card-heading">
                <h2>Today's Doses</h2>
                <Link to="/today-medicines">View all →</Link>
              </div>

              {loading ? (
                <p>Loading medicines...</p>
              ) : todaySorted.length === 0 ? (
                <p>No medicines scheduled for today.</p>
              ) : (
                <div className="dose-list">
                  {todaySorted.map((medicine) => (
                    <div className="dose-item" key={medicine._id}>
                      <div className="dose-icon">💊</div>
                      <div className="dose-info">
                        <h3>{medicine.medicineName}</h3>
                        <p>{medicine.dosage} · {medicine.time}</p>
                      </div>
                      <span className={`dose-status ${medicine.status.toLowerCase()}`}>
                        {medicine.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="content-card">
              <div className="card-heading">
                <h2>Recent Medicines</h2>
                <Link to="/my-medicines">View all →</Link>
              </div>

              {loading ? (
                <p>Loading medicines...</p>
              ) : medicines.length === 0 ? (
                <p>No medicines added yet.</p>
              ) : (
                <div className="recent-list">
                  {medicines.slice(0, 4).map((medicine) => (
                    <div className="recent-item" key={medicine._id}>
                      <div className="recent-icon">💊</div>
                      <div className="recent-info">
                        <h3>{medicine.medicineName}</h3>
                        <p>{medicine.dosage} · {medicine.time}</p>
                      </div>
                      <span className={`recent-status ${medicine.status.toLowerCase()}`}>
                        {medicine.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
