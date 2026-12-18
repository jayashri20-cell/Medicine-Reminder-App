
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function AddMedicine() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    medicineName: "",
    dosage: "",
    date: "",
    time: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.medicineName ||
      !formData.dosage ||
      !formData.date ||
      !formData.time
    ) {
      alert("Please fill all required fields!");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again.");
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://medbuddy-backend-ja17.onrender.com/api/medicines",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to save medicine");
        return;
      }

      alert("Medicine saved successfully!");
      navigate("/my-medicines");
    } catch (error) {
      console.error("Add Medicine Error:", error);
      alert("Unable to connect to server. Please check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>Add Medicine</h2>
        </header>

        <div className="medbuddy-content">
          <div className="add-page-heading">
            <div>
              <h1>Add New Medicine 💊</h1>
              <p>Enter your medicine details and set a reminder.</p>
            </div>

            <Link to="/dashboard" className="back-dashboard">
              ← Back to Dashboard
            </Link>
          </div>

          <section className="medicine-form-card">
            <div className="form-title">
              <div className="form-title-icon">💊</div>

              <div>
                <h2>Medicine Information</h2>
                <p>Fill in the details below</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="medicine-form-grid">
                <div className="form-field">
                  <label>Medicine Name *</label>
                  <input
                    type="text"
                    name="medicineName"
                    placeholder="Enter medicine name"
                    value={formData.medicineName}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label>Dosage *</label>
                  <input
                    type="text"
                    name="dosage"
                    placeholder="Example: 500 mg"
                    value={formData.dosage}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label>Start Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label>Reminder Time *</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field full-field">
                  <label>Additional Notes (Optional)</label>
                  <textarea
                    name="notes"
                    rows="4"
                    placeholder="Enter any additional notes..."
                    value={formData.notes}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-actions">
                <Link to="/dashboard" className="cancel-btn">
                  Cancel
                </Link>

                <button
                  type="submit"
                  className="save-medicine-btn"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "✓ Save Medicine"}
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AddMedicine;
