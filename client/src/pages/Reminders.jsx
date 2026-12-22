
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Reminders() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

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
          throw new Error(data.message || "Unable to fetch medicines");
        }

        if (!Array.isArray(data)) {
          throw new Error("Invalid medicine data received.");
        }

        if (isMounted) {
          setMedicines(data);
        }
      } catch (error) {
        console.error("Reminders Fetch Error:", error);
        if (isMounted) {
          alert(error.message || "Unable to connect to server.");
        }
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

  // Convert medicine date and time into local date
  const getMedicineDateTime = (medicine) => {
    const dateValue = String(medicine.date || "").slice(0, 10);
    const [year, month, day] = dateValue.split("-").map(Number);

    const [hours, minutes] = (medicine.time || "00:00")
      .split(":")
      .map(Number);

    if (!year || !month || !day) {
      return new Date(0);
    }

    return new Date(
      year,
      month - 1,
      day,
      hours || 0,
      minutes || 0
    );
  };

  const formatDate = (date) => {
    const dateValue = String(date || "").slice(0, 10);
    const [year, month, day] = dateValue.split("-");

    if (!year || !month || !day) return "-";

    return `${day}/${month}/${year}`;
  };

  const now = new Date();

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

  // Get all pending medicines
  const pendingMedicines = medicines.filter(
    (medicine) => (medicine.status || "Pending") === "Pending"
  );

  // Today's medicines whose scheduled time has not passed
  const todayMedicines = pendingMedicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return date >= now && date >= todayStart && date < tomorrowStart;
  });

  // Medicines scheduled from tomorrow onwards
  const upcomingMedicines = pendingMedicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return date >= tomorrowStart;
  });

  // Pending medicines whose scheduled time has passed
  const overdueMedicines = pendingMedicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return date < now;
  });

  const sortByTime = (items) =>
    [...items].sort(
      (a, b) =>
        getMedicineDateTime(a) - getMedicineDateTime(b)
    );

  const renderMedicineList = (items, emptyMessage, badgeText) => {
    if (loading) {
      return <p className="reminder-empty">Loading medicines...</p>;
    }

    if (items.length === 0) {
      return <p className="reminder-empty">{emptyMessage}</p>;
    }

    return (
      <div className="dose-list">
        {sortByTime(items).map((medicine) => (
          <div
            className="dose-item reminder-item"
            key={medicine._id}
          >
            <div className="reminder-medicine-info">
              <strong>
                {medicine.medicineName} - {medicine.dosage}
              </strong>

              <p>
                {formatDate(medicine.date)}
                {" · "}
                {medicine.time}
              </p>
            </div>

            <span className="status-badge reminder-upcoming">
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
          <h2>Reminders</h2>
        </header>

        <section className="medbuddy-content reminders-page">

          <div className="add-page-heading">
            <div>
              <h1>Reminders ⏰</h1>
              <p>
                Manage all your pending medicine reminders.
              </p>
            </div>
          </div>

          <div className="reminders-grid">

            <div className="content-card reminders-card">
              <div className="reminder-card-heading">
                <span className="reminder-card-icon upcoming-icon">
                  📅
                </span>

                <h3>
                  Upcoming Reminders
                  <span className="reminder-count">
                    {upcomingMedicines.length}
                  </span>
                </h3>
              </div>

              {renderMedicineList(
                upcomingMedicines,
                "No upcoming reminders.",
                "Upcoming"
              )}
            </div>

            <div className="content-card reminders-card">
              <div className="reminder-card-heading">
                <span className="reminder-card-icon today-icon">
                  ⏰
                </span>

                <h3>
                  Today's Reminders
                  <span className="reminder-count">
                    {todayMedicines.length}
                  </span>
                </h3>
              </div>

              {renderMedicineList(
                todayMedicines,
                "No pending reminders for today.",
                "Today"
              )}
            </div>

            <div className="content-card reminders-card">
              <div className="reminder-card-heading">
                <span className="reminder-card-icon overdue-icon">
                  ⚠️
                </span>

                <h3>
                  Overdue Reminders
                  <span className="reminder-count">
                    {overdueMedicines.length}
                  </span>
                </h3>
              </div>

              {renderMedicineList(
                overdueMedicines,
                "No overdue medicines found.",
                "Overdue"
              )}
            </div>

            <div className="content-card reminders-card">
              <div className="reminder-card-heading">
                <span className="reminder-card-icon pending-icon">
                  💊
                </span>

                <h3>
                  All Pending Reminders
                  <span className="reminder-count">
                    {pendingMedicines.length}
                  </span>
                </h3>
              </div>

              {renderMedicineList(
                pendingMedicines,
                "No pending medicines found.",
                "Pending"
              )}
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default Reminders;
