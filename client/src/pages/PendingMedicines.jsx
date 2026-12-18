
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function PendingMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPendingMedicines = async () => {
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

        const pending = data.filter(
          (medicine) => medicine.status === "Pending"
        );

        pending.sort((a, b) => {
          const dateA = new Date(a.date);
          const dateB = new Date(b.date);

          if (dateA.getTime() !== dateB.getTime()) {
            return dateA - dateB;
          }

          return a.time.localeCompare(b.time);
        });

        setMedicines(pending);
      } catch {
        alert("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchPendingMedicines();
  }, []);

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>Pending Medicines</h2>
        </header>

        <div className="medbuddy-content">
          <section className="welcome-banner">
            <h1>Pending Medicines 💊</h1>
            <p>Medicines waiting to be marked as taken.</p>
          </section>

          <div className="content-card">
            <div className="card-heading">
              <h2>Pending List ({medicines.length})</h2>
            </div>

            {loading ? (
              <p>Loading medicines...</p>
            ) : medicines.length === 0 ? (
              <p>No pending medicines found.</p>
            ) : (
              <div className="dose-list">
                {medicines.map((medicine) => (
                  <div className="dose-item" key={medicine._id}>
                    <div className="dose-icon">💊</div>

                    <div className="dose-info">
                      <h3>{medicine.medicineName}</h3>
                      <p>
                        {new Date(medicine.date).toLocaleDateString("en-IN")}
                        {" · "}
                        {medicine.dosage} · {medicine.time}
                      </p>
                    </div>

                    <span className="dose-status pending">
                      Pending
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

export default PendingMedicines;
