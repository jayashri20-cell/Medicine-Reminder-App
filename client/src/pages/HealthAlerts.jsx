
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function HealthAlerts() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH MEDICINES
  useEffect(() => {
    let isMounted = true;

    const fetchMedicines = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          alert("Please login again.");
          return;
        }

        const response = await fetch(
          "https://medbuddy-backend-ja17.onrender.com/api/medicines",
          {
            method: "GET",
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

        if (!Array.isArray(data)) {
          alert("Invalid medicine data received.");
          return;
        }

        if (isMounted) {
          setMedicines(data);
        }
      } catch (error) {
        console.error("Health Alerts Error:", error);
        alert("Unable to connect to server.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMedicines();

    return () => {
      isMounted = false;
    };
  }, []);

  const now = new Date();

  // GET MEDICINE DATE AND TIME
  const getMedicineDateTime = (medicine) => {
    const date = new Date(medicine.date);
    const [hours, minutes] = (medicine.time || "00:00")
      .split(":")
      .map(Number);

    return new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      hours,
      minutes
    );
  };

  const todayStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const tomorrowStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1
  );

  // TODAY'S PENDING ALERTS
  const todayAlerts = medicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return (
      medicine.status === "Pending" &&
      date >= now &&
      date >= todayStart &&
      date < tomorrowStart
    );
  });

  // UPCOMING ALERTS
  const upcomingAlerts = medicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return medicine.status === "Pending" && date >= tomorrowStart;
  });

  // OVERDUE ALERTS
  const overdueAlerts = medicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return medicine.status === "Pending" && date < now;
  });

  // COMPLETED ALERTS
  const completedAlerts = medicines.filter(
    (medicine) => medicine.status === "Taken"
  );

  // SORT BY DATE AND TIME
  const sortMedicines = (items) =>
    [...items].sort(
      (a, b) => getMedicineDateTime(a) - getMedicineDateTime(b)
    );

  // REUSABLE ALERT SECTION
  const renderAlerts = (items, emptyMessage, badgeText, badgeClass) => {
    if (loading) {
      return <p>Loading alerts...</p>;
    }

    if (items.length === 0) {
      return <p>{emptyMessage}</p>;
    }

    return (
      <div className="dose-list">
        {sortMedicines(items).map((medicine) => (
          <div
            className="dose-item health-alert-item"
            key={medicine._id}
          >
            <div>
              <strong>
                {medicine.medicineName} - {medicine.dosage}
              </strong>

              <p>
                {new Date(medicine.date).toLocaleDateString("en-IN")}
                {" · "}
                {medicine.time}
              </p>
            </div>

            <span className={`status-badge ${badgeClass}`}>
              {badgeText}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>Health Alerts</h2>
        </header>

        <section className="medbuddy-content health-alerts-page">
          <div className="add-page-heading">
            <div>
              <h1>Health Alerts 🔔</h1>
              <p>Stay updated with your medicine schedule.</p>
            </div>
          </div>

          {/* TODAY'S ALERTS */}
          <div className="content-card health-alerts-card">
            <h3>Today's Alerts ({todayAlerts.length})</h3>

            {renderAlerts(
              todayAlerts,
              "No pending medicine alerts for today.",
              "Today",
              "alert-pending"
            )}
          </div>

          {/* UPCOMING ALERTS */}
          <div className="content-card health-alerts-card">
            <h3>Upcoming Alerts ({upcomingAlerts.length})</h3>

            {renderAlerts(
              upcomingAlerts,
              "No upcoming medicine alerts.",
              "Upcoming",
              "reminder-upcoming"
            )}
          </div>

          {/* OVERDUE ALERTS */}
          <div className="content-card health-alerts-card">
            <h3>Overdue Alerts ({overdueAlerts.length})</h3>

            {renderAlerts(
              overdueAlerts,
              "No overdue medicine alerts.",
              "Overdue",
              "alert-pending"
            )}
          </div>

          {/* COMPLETED ALERTS */}
          <div className="content-card health-alerts-card">
            <h3>Completed Alerts ({completedAlerts.length})</h3>

            {renderAlerts(
              completedAlerts,
              "No completed medicine alerts.",
              "Taken",
              "alert-taken"
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default HealthAlerts;
