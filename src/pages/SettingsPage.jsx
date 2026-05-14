import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";
import "./DashboardPage.css";
import "./SettingsPage.css";

function SettingsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <main className="dashboard-page">
      <Sidebar
        activeItem="settings"
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      {isSidebarOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      ) : null}

      <section className="dashboard-main settings-main">
        <TopHeader onMenuToggle={() => setIsSidebarOpen((prev) => !prev)} />

        <section className="settings-layout">
          <aside className="settings-left">
            <div className="profile-card">
              <div className="profile-avatar">MS</div>
              <p className="profile-name">Maya Sterling</p>
              <p className="profile-role">UX Design Student</p>

              <div className="completion">
                <div className="completion-head">
                  <span>Course Completion</span>
                  <strong>78%</strong>
                </div>
                <div className="completion-bar">
                  <span />
                </div>
              </div>
            </div>

            <div className="settings-menu">
              <button type="button" className="active">
                Personal Information
              </button>
              <button type="button">Security &amp; Password</button>
              <button type="button">Learning Preferences</button>
              <button type="button">Notifications</button>
            </div>
          </aside>

          <section className="settings-right">
            <article className="panel">
              <div className="panel-head">
                <div>
                  <h2>Personal Information</h2>
                  <p>Update your basic details and how others see you.</p>
                </div>
                <div className="panel-icon">✎</div>
              </div>

              <div className="settings-grid-2">
                <div className="settings-field">
                  <label htmlFor="firstName">First Name</label>
                  <input id="firstName" />
                </div>
                <div className="settings-field">
                  <label htmlFor="lastName">Last Name</label>
                  <input id="lastName" />
                </div>
              </div>

              <div className="settings-field">
                <label htmlFor="emailAddress">Email Address</label>
                <input id="emailAddress" />
              </div>

              <div className="settings-field">
                <label htmlFor="bio">Bio</label>
                <textarea id="bio" rows={4} />
              </div>

              <div className="panel-actions">
                <button type="button" className="ghost">
                  Discard Changes
                </button>
                <button type="button" className="primary">
                  Save Profile
                </button>
              </div>
            </article>

            <article className="panel security">
              <div className="panel-head">
                <div>
                  <h2>Security &amp; Password</h2>
                  <p>Manage your password and account security protocols.</p>
                </div>
                <div className="panel-icon">🛡</div>
              </div>

              <div className="settings-field">
                <label htmlFor="currentPassword">Current Password</label>
                <input id="currentPassword" type="password" />
              </div>

              <div className="settings-grid-2">
                <div className="settings-field">
                  <label htmlFor="newPassword">New Password</label>
                  <input id="newPassword" type="password" />
                </div>
                <div className="settings-field">
                  <label htmlFor="confirmNewPassword">Confirm New Password</label>
                  <input id="confirmNewPassword" type="password" />
                </div>
              </div>

              <div className="twofa">
                <div className="twofa-left">
                  <strong>Two-Factor Authentication</strong>
                  <span>Add an extra layer of security to your account.</span>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span />
                </label>
              </div>

              <div className="panel-actions right">
                <button type="button" className="primary">
                  Update Security
                </button>
              </div>
            </article>
          </section>
        </section>
      </section>
    </main>
  );
}

export default SettingsPage;

