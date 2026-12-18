
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function TodayMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodayMedicines = async () => {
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

        const now = new Date();

        const todayMedicines = data.filter((medicine) => {
          const medicineDate = new Date(medicine.date);

          return (
            medicineDate.getDate() === now.getDate() &&
            medicineDate.getMonth() === now.getMonth() &&
            medicineDate.getFullYear() === now.getFullYear()
          );
        });

        todayMedicines.sort((a, b) =>
          a.time.localeCompare(b.time)
        );

        setMedicines(todayMedicines);
      } catch {
        alert("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchTodayMedicines();
  }, []);

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>Today's Medicines</h2>
        </header>

        <div className="medbuddy-content">
          <section className="welcome-banner">
            <h1>Today's Medicine Schedule 💊</h1>
            <p>Medicines scheduled for today.</p>
          </section>

          <div className="content-card">
            <div className="card-heading">
              <h2>Today's Medicines ({medicines.length})</h2>
            </div>

            {loading ? (
              <p>Loading medicines...</p>
            ) : medicines.length === 0 ? (
              <p>No medicines scheduled for today.</p>
            ) : (
              <div className="dose-list">
                {medicines.map((medicine) => (
                  <div className="dose-item" key={medicine._id}>
                    <div className="dose-icon">💊</div>

                    <div className="dose-info">
                      <h3>{medicine.medicineName}</h3>
                      <p>
                        {medicine.dosage} · {medicine.time}
                      </p>
                    </div>

                    <span
                      className={`dose-status ${
                        (medicine.status || "Pending").toLowerCase()
                      }`}
                    >
                      {medicine.status || "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default TodayMedicines;
