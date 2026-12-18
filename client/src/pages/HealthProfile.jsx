
import { useState } from "react";
import Sidebar from "../components/Sidebar";

function getSavedProfile() {
  try {
    const saved = localStorage.getItem("healthProfile");

    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error("Unable to load profile:", error);
  }

  return {
    fullName: "",
    age: "",
    bloodGroup: "",
    emergencyContact: "",
  };
}

function HealthProfile() {
  const [profile, setProfile] = useState(getSavedProfile);
  const [isSaved, setIsSaved] = useState(() => {
    return Boolean(localStorage.getItem("healthProfile"));
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (
      !profile.fullName.trim() ||
      !profile.age ||
      !profile.bloodGroup ||
      !profile.emergencyContact.trim()
    ) {
      alert("Please fill all profile details.");
      return;
    }

    try {
      localStorage.setItem(
        "healthProfile",
        JSON.stringify(profile)
      );

      setIsSaved(true);
    } catch (error) {
      console.error("Save Profile Error:", error);
      alert("Unable to save profile.");
    }
  };

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>Health Profile</h2>
        </header>

        <section className="medbuddy-content health-profile-page">
          <div className="add-page-heading">
            <h1>My Health Profile 👤</h1>
            <p>Manage your personal health information.</p>
          </div>

          <div className="content-card health-profile-card">
            {isSaved ? (
              <>
                <div className="profile-card-heading">
                  <div className="profile-icon">👤</div>
                  <div>
                    <h3>My Profile</h3>
                    <p>Personal health information</p>
                  </div>
                </div>

                <div className="medicine-form-grid">
                  <div className="form-field">
                    <label>Full Name</label>
                    <p>{profile.fullName}</p>
                  </div>

                  <div className="form-field">
                    <label>Age</label>
                    <p>{profile.age}</p>
                  </div>

                  <div className="form-field">
                    <label>Blood Group</label>
                    <p>{profile.bloodGroup}</p>
                  </div>

                  <div className="form-field">
                    <label>Emergency Contact</label>
                    <p>{profile.emergencyContact}</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="profile-card-heading">
                  <div className="profile-icon">👤</div>
                  <div>
                    <h3>Personal Information</h3>
                    <p>Enter your basic health details below.</p>
                  </div>
                </div>

                <form onSubmit={handleSave}>
                  <div className="medicine-form-grid">
                    <div className="form-field">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Enter your name"
                        value={profile.fullName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-field">
                      <label>Age</label>
                      <input
                        type="number"
                        name="age"
                        min="1"
                        max="120"
                        placeholder="Enter your age"
                        value={profile.age}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-field">
                      <label>Blood Group</label>
                      <select
                        name="bloodGroup"
                        value={profile.bloodGroup}
                        onChange={handleChange}
                      >
                        <option value="">Select blood group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label>Emergency Contact</label>
                      <input
                        type="tel"
                        name="emergencyContact"
                        placeholder="Enter contact number"
                        value={profile.emergencyContact}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <button
                      type="submit"
                      className="auth-submit"
                    >
                      Save Profile
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default HealthProfile;
