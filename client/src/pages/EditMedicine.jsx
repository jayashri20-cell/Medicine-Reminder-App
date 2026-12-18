
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function EditMedicine() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [medicine, setMedicine] = useState({
    medicineName: "",
    dosage: "",
    date: "",
    time: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // FETCH EXISTING MEDICINE
  useEffect(() => {
    const fetchMedicine = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `https://medbuddy-backend-ja17.onrender.com/api/medicines/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message || "Unable to load medicine");
          navigate("/my-medicines");
          return;
        }

        setMedicine({
          medicineName: data.medicineName || "",
          dosage: data.dosage || "",
          date: data.date
            ? new Date(data.date).toISOString().split("T")[0]
            : "",
          time: data.time || "",
          notes: data.notes || "",
        });
      } catch (error) {
        console.error("Fetch Medicine Error:", error);
        alert("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchMedicine();
  }, [id, navigate]);

  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATE MEDICINE
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again");
      navigate("/login");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `https://medbuddy-backend-ja17.onrender.com/api/medicines/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(medicine),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to update medicine");
        return;
      }

      alert("Medicine updated successfully!");
      navigate("/my-medicines");
    } catch (error) {
      console.error("Update Medicine Error:", error);
      alert("Unable to connect to server");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main edit-medicine-page">
        <header className="medbuddy-header">
          <h2>Edit Medicine</h2>
        </header>

        <div className="edit-medicine-content">
          <div className="edit-top-heading">
            <div>
              <h1>Update Your Medicine ✨</h1>
              <p>Manage your medicine details and schedule.</p>
            </div>

            <Link to="/my-medicines" className="edit-back-button">
              ← Back to My Medicines
            </Link>
          </div>

          <section className="edit-medicine-card">
            <div className="edit-card-heading">
              <div className="edit-icon">💊</div>
              <div>
                <h2>Medicine Information</h2>
                <p>Update the details below</p>
              </div>
            </div>

            {loading ? (
              <p>Loading medicine details...</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="edit-form-grid">
                  <div className="edit-form-field">
                    <label>Medicine Name *</label>
                    <input
                      type="text"
                      name="medicineName"
                      placeholder="Enter medicine name"
                      value={medicine.medicineName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="edit-form-field">
                    <label>Dosage *</label>
                    <input
                      type="text"
                      name="dosage"
                      placeholder="Example: 500 mg"
                      value={medicine.dosage}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="edit-form-field">
                    <label>Medicine Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={medicine.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="edit-form-field">
                    <label>Reminder Time *</label>
                    <input
                      type="time"
                      name="time"
                      value={medicine.time}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="edit-form-field edit-full-field">
                    <label>Additional Notes (Optional)</label>
                    <textarea
                      name="notes"
                      rows="4"
                      placeholder="Example: Take medicine after food"
                      value={medicine.notes}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="edit-form-actions">
                  <button
                    type="button"
                    className="edit-cancel-button"
                    onClick={() => navigate("/my-medicines")}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="edit-update-button"
                    disabled={saving}
                  >
                    {saving ? "Updating..." : "✓ Update Medicine"}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>

      <style>{`
        .edit-medicine-content {
          padding: 28px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .edit-top-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
          flex-wrap: wrap;
        }

        .edit-top-heading h1 {
          font-size: 27px;
          color: #20243a;
          margin: 0 0 8px;
        }

        .edit-top-heading p {
          color: #85899b;
          margin: 0;
          font-size: 14px;
        }

        .edit-back-button {
          text-decoration: none;
          color: #6652d9;
          background: #f0edff;
          padding: 12px 18px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 13px;
        }

        .edit-medicine-card {
          background: #ffffff;
          border: 1px solid #eeeaf8;
          border-radius: 18px;
          padding: 30px;
          box-shadow: 0 8px 30px rgba(40, 35, 90, 0.06);
        }

        .edit-card-heading {
          display: flex;
          align-items: center;
          gap: 15px;
          padding-bottom: 23px;
          margin-bottom: 25px;
          border-bottom: 1px solid #f0eef5;
        }

        .edit-icon {
          width: 52px;
          height: 52px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 14px;
          background: #f0edff;
          font-size: 25px;
        }

        .edit-card-heading h2 {
          margin: 0 0 6px;
          color: #292943;
          font-size: 19px;
        }

        .edit-card-heading p {
          margin: 0;
          color: #9999a9;
          font-size: 13px;
        }

        .edit-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 23px;
        }

        .edit-form-field {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .edit-form-field label {
          font-size: 13px;
          font-weight: 600;
          color: #41435b;
        }

        .edit-form-field input,
        .edit-form-field textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 15px;
          border: 1px solid #e5e3ed;
          border-radius: 10px;
          outline: none;
          background: #fcfcfe;
          color: #303047;
          font-size: 14px;
          font-family: inherit;
          transition: 0.2s ease;
        }

        .edit-form-field input:focus,
        .edit-form-field textarea:focus {
          border-color: #7965e8;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(121, 101, 232, 0.12);
        }

        .edit-form-field textarea {
          resize: vertical;
          min-height: 100px;
        }

        .edit-full-field {
          grid-column: 1 / -1;
        }

        .edit-form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 13px;
          margin-top: 28px;
          padding-top: 22px;
          border-top: 1px solid #f0eef5;
        }

        .edit-cancel-button,
        .edit-update-button {
          padding: 13px 22px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .edit-cancel-button {
          background: #f4f3f8;
          color: #55556b;
          border: 1px solid #e8e6ef;
        }

        .edit-cancel-button:hover {
          background: #eae8f1;
        }

        .edit-update-button {
          background: linear-gradient(135deg, #7965e8, #604bd0);
          color: white;
          border: none;
          box-shadow: 0 5px 14px rgba(105, 83, 215, 0.22);
        }

        .edit-update-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(105, 83, 215, 0.3);
        }

        .edit-update-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 650px) {
          .edit-medicine-content {
            padding: 16px;
          }

          .edit-medicine-card {
            padding: 20px;
          }

          .edit-form-grid {
            grid-template-columns: 1fr;
          }

          .edit-full-field {
            grid-column: auto;
          }

          .edit-form-actions {
            flex-direction: column-reverse;
          }

          .edit-cancel-button,
          .edit-update-button {
            width: 100%;
          }

          .edit-top-heading h1 {
            font-size: 22px;
          }
        }
      `}</style>
    </div>
  );
}

export default EditMedicine;
