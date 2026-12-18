
import { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Settings() {
  const [showAppInfo, setShowAppInfo] = useState(false);

  const [notificationsEnabled, setNotificationsEnabled] =
    useState(() => {
      return localStorage.getItem("reminderNotifications") !== "false";
    });

  const handleNotificationToggle = () => {
    const newValue = !notificationsEnabled;

    setNotificationsEnabled(newValue);

    localStorage.setItem(
      "reminderNotifications",
      String(newValue)
    );
  };

  return (
    <div className="medbuddy-layout">
      <Sidebar />

      <main className="medbuddy-main">
        <header className="medbuddy-header">
          <h2>Settings</h2>
        </header>

        <section className="medbuddy-content settings-page">
          <div className="add-page-heading">
            <h1>Settings ⚙️</h1>
            <p>Manage your application preferences.</p>
          </div>

          <div className="content-card settings-card">
            <div className="settings-heading">
              <div className="settings-icon">⚙️</div>

              <div>
                <h3>General Settings</h3>
                <p>Customize your MedBuddy experience.</p>
              </div>
            </div>

            <div className="dose-list settings-list">

              {/* APPLICATION INFO */}
              <div className="dose-item setting-item">
                <div>
                  <strong>Application Name</strong>
                  <p>MedBuddy – Medicine Reminder</p>
                </div>

                <button
                  type="button"
                  className="profile-link"
                  onClick={() => setShowAppInfo(!showAppInfo)}
                >
                  {showAppInfo ? "Close Info ↑" : "App Info →"}
                </button>
              </div>

              {showAppInfo && (
                <div className="content-card">
                  <h3>💊 About MedBuddy</h3>
                  <p>
                    MedBuddy is a medicine reminder application
                    developed using the MERN Stack.
                  </p>
                  <p><strong>Frontend:</strong> React.js</p>
                  <p><strong>Backend:</strong> Node.js and Express.js</p>
                  <p><strong>Database:</strong> MongoDB Atlas</p>
                  <p>
                    <strong>Purpose:</strong> Manage medicines
                    and medicine schedules.
                  </p>
                </div>
              )}

              {/* REMINDER NOTIFICATIONS */}
              <div className="dose-item setting-item">
                <div>
                  <strong>Reminder Notifications</strong>
                  <p>In-app medicine reminders</p>
                </div>

                <button
                  type="button"
                  onClick={handleNotificationToggle}
                  className="status-badge settings-enabled"
                  style={{
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {notificationsEnabled ? "Enabled" : "Disabled"}
                </button>
              </div>

              {/* ACCOUNT */}
              <div className="dose-item setting-item">
                <div>
                  <strong>Account</strong>
                  <p>Manage your login and profile details.</p>
                </div>

                <Link to="/health-profile" className="profile-link">
                  View Profile →
                </Link>
              </div>

            </div>
          </div>

          <div className="settings-footer">
            <p>💊 MedBuddy</p>
            <span>Your health, organized with care.</span>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Settings;
