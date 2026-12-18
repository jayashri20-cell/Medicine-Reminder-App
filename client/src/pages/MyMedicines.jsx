
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function MyMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [takingId, setTakingId] = useState(null);

  // FETCH MEDICINES
  useEffect(() => {
    let isMounted = true;

    const loadMedicines = async () => {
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

        const activeMedicines = data.filter(
          (medicine) =>
            medicine.status === "Pending" ||
            medicine.status === "Taken"
        );

        if (isMounted) {
          setMedicines(activeMedicines);
        }
      } catch (error) {
        console.error("Fetch Medicines Error:", error);
        alert("Unable to connect to backend.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadMedicines();

    return () => {
      isMounted = false;
    };
  }, []);

  // MARK MEDICINE AS TAKEN
  const handleMarkAsTaken = async (id) => {
    try {
      setTakingId(id);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login again.");
        return;
      }

      const response = await fetch(
        `https://medbuddy-backend-ja17.onrender.com/api/medicines/${id}/taken`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to update medicine status");
        return;
      }

      setMedicines((previousMedicines) =>
        previousMedicines.map((medicine) =>
          medicine._id === id
            ? { ...medicine, status: "Taken" }
            : medicine
        )
      );

      alert("Medicine marked as Taken successfully!");
    } catch (error) {
      console.error("Mark as Taken Error:", error);
      alert("Unable to connect to backend.");
    } finally {
      setTakingId(null);
    }
  };

  // DELETE MEDICINE
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login again.");
        return;
      }

      const response = await fetch(
        `https://medbuddy-backend-ja17.onrender.com/api/medicines/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to delete medicine");
        return;
      }

      setMedicines((previousMedicines) =>
        previousMedicines.filter(
          (medicine) => medicine._id !== id
        )
      );

      alert("Medicine deleted successfully!");
    } catch (error) {
      console.error("Delete Medicine Error:", error);
      alert("Unable to connect to backend.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>My Medicines</h2>
        </header>

        <div className="medbuddy-content">
          <div className="add-page-heading">
            <div>
              <h1>My Medicines 💊</h1>
              <p>View and manage your active medicine schedule.</p>
            </div>

            <Link to="/add-medicine" className="upload-button">
              + Add Medicine
            </Link>
          </div>

          <section className="content-card">
            <div className="card-heading">
              <h2>Active Medicines</h2>
              <span>{medicines.length} Medicines</span>
            </div>

            {loading ? (
              <p>Loading medicines...</p>
            ) : medicines.length === 0 ? (
              <p>No active medicines found.</p>
            ) : (
              <div className="medicine-table">
                <div className="medicine-table-header">
                  <span>Medicine</span>
                  <span>Dosage</span>
                  <span>Date & Time</span>
                  <span>Status</span>
                  <span>Action</span>
                </div>

                {medicines.map((medicine) => (
                  <div
                    className="medicine-table-row"
                    key={medicine._id}
                  >
                    <span>{medicine.medicineName}</span>

                    <span>{medicine.dosage}</span>

                    <span>
                      {new Date(medicine.date).toLocaleDateString("en-IN")}
                      <br />
                      {medicine.time}
                    </span>

                    <span
                      className={`dose-status ${(
                        medicine.status || "Pending"
                      ).toLowerCase()}`}
                    >
                      {medicine.status || "Pending"}
                    </span>

                    <span>
                      {medicine.status !== "Taken" && (
                        <button
                          type="button"
                          onClick={() =>
                            handleMarkAsTaken(medicine._id)
                          }
                          disabled={takingId === medicine._id}
                          style={{
                            padding: "9px 12px",
                            border: "none",
                            borderRadius: "8px",
                            background: "#e4f8eb",
                            color: "#168348",
                            fontWeight: "600",
                            cursor: "pointer",
                            marginBottom: "6px",
                          }}
                        >
                          {takingId === medicine._id
                            ? "Updating..."
                            : "✓ Mark as Taken"}
                        </button>
                      )}

                      <br />

                      <Link
                        to={`/edit-medicine/${medicine._id}`}
                        className="upload-button"
                      >
                        ✏️ Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(medicine._id)}
                        disabled={deletingId === medicine._id}
                        style={{
                          marginLeft: "8px",
                          padding: "9px 12px",
                          border: "none",
                          borderRadius: "8px",
                          background: "#ffe8e8",
                          color: "#d93636",
                          fontWeight: "600",
                          cursor: "pointer",
                        }}
                      >
                        {deletingId === medicine._id
                          ? "Deleting..."
                          : "🗑️ Delete"}
                      </button>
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

export default MyMedicines;
