
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Reminders() {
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
        console.error("Reminders Fetch Error:", error);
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

  // GET MEDICINE DATE AND TIME
  const getMedicineDateTime = (medicine) => {
    const medicineDate = new Date(medicine.date);

    const [hours, minutes] = (medicine.time || "00:00")
      .split(":")
      .map(Number);

    return new Date(
      medicineDate.getFullYear(),
      medicineDate.getMonth(),
      medicineDate.getDate(),
      hours,
      minutes
    );
  };

  const now = new Date();

  // TODAY START AND END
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

  // ONLY PENDING MEDICINES
  const pendingMedicines = medicines.filter(
    (medicine) => (medicine.status || "Pending") === "Pending"
  );

  // TODAY'S MEDICINES THAT ARE STILL DUE
  const todayMedicines = pendingMedicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return date >= now && date >= todayStart && date < tomorrowStart;
  });

  // UPCOMING MEDICINES FROM TOMORROW ONWARDS
  const upcomingMedicines = pendingMedicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return date >= tomorrowStart;
  });

  // OVERDUE MEDICINES
  const overdueMedicines = pendingMedicines.filter((medicine) => {
    const date = getMedicineDateTime(medicine);

    return date < now;
  });

  // SORT MEDICINES BY DATE AND TIME
  const sortByTime = (items) =>
    [...items].sort(
      (a, b) =>
        getMedicineDateTime(a) - getMedicineDateTime(b)
    );

  // DISPLAY MEDICINE LIST
  const renderMedicineList = (items, emptyMessage, badgeText) => {
    if (loading) {
      return <p>Loading medicines...</p>;
    }

    if (items.length === 0) {
      return <p>{emptyMessage}</p>;
    }

    return (
      <div className="dose-list">
        {sortByTime(items).map((medicine) => (
          <div
            className="dose-item reminder-item"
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

          {/* UPCOMING REMINDERS */}
          <div className="content-card reminders-card">
            <h3>
              Upcoming Reminders ({upcomingMedicines.length})
            </h3>

            {renderMedicineList(
              upcomingMedicines,
              "No upcoming reminders.",
              "Upcoming"
            )}
          </div>

          {/* TODAY REMINDERS */}
          <div className="content-card reminders-card">
            <h3>
              Today's Reminders ({todayMedicines.length})
            </h3>

            {renderMedicineList(
              todayMedicines,
              "No pending reminders for today.",
              "Today"
            )}
          </div>

          {/* OVERDUE REMINDERS */}
          <div className="content-card reminders-card">
            <h3>
              Overdue Reminders ({overdueMedicines.length})
            </h3>

            {renderMedicineList(
              overdueMedicines,
              "No overdue medicines found.",
              "Overdue"
            )}
          </div>

          {/* ALL PENDING REMINDERS */}
          <div className="content-card reminders-card">
            <h3>
              All Pending Reminders ({pendingMedicines.length})
            </h3>

            {renderMedicineList(
              pendingMedicines,
              "No pending medicines found.",
              "Pending"
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Reminders;
