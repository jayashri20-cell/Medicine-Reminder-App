
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function MedicineHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          alert("Please login again");
          setLoading(false);
          return;
        }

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
          alert(data.message || "Unable to fetch medicine history");
          return;
        }

        const medicines = Array.isArray(data) ? data : [];

        // Show all medicines marked as Taken
        const takenMedicines = medicines
          .filter((medicine) => medicine.status === "Taken")
          .sort((a, b) => {
            return (
              new Date(`${b.date}T${b.time || "00:00"}`) -
              new Date(`${a.date}T${a.time || "00:00"}`)
            );
          });

        setHistory(takenMedicines);
      } catch (error) {
  console.error("Medicine History Error:", error);
  alert("Unable to connect to server");
}finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const formatDate = (date) => {
    if (!date) return "-";

    const [year, month, day] = String(date).slice(0, 10).split("-");

    return `${day}/${month}/${year}`;
  };

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>Medicine History</h2>
        </header>

        <div className="medbuddy-content">
          <div className="add-page-heading">
            <div>
              <h1>Medicine History 📋</h1>
              <p>
                View all medicines that have been marked as Taken.
              </p>
            </div>
          </div>

          <section className="summary-cards">
            <div className="summary-card">
              <div className="summary-icon green">✓</div>
              <h2>{history.length}</h2>
              <p>Total Medicines Taken</p>
            </div>
          </section>

          <section className="content-card">
            <div className="card-heading">
              <h2>Taken Medicines</h2>
              <span>{history.length} Records</span>
            </div>

            {loading ? (
              <p>Loading medicine history...</p>
            ) : history.length === 0 ? (
              <p>No medicines marked as Taken yet.</p>
            ) : (
              <div className="medicine-table">
                <div className="medicine-table-header">
                  <span>Medicine Name</span>
                  <span>Dosage</span>
                  <span>Date & Time</span>
                  <span>Status</span>
                </div>

                {history.map((item) => (
                  <div className="medicine-table-row" key={item._id}>
                    <span>{item.medicineName}</span>
                    <span>{item.dosage}</span>

                    <span>
                      {formatDate(item.date)}
                      <br />
                      {item.time}
                    </span>

                    <span className="dose-status taken">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default MedicineHistory;
