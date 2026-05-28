import AdminSidebar from "../../components/Admin/AdminSidebar";
import AdminTopbar from "../../components/Admin/AdminTopbar";
import "./AdminDashboardPage.css";

function AdminDashboardPage() {
  const stats = [
    { title: "TOTAL STUDENTS", value: "12,402", trend: "+12%" },
    { title: "ACTIVE LEARNERS", value: "8,291", trend: "+5.4%" },
    { title: "COMPLETED COURSES", value: "4,150", trend: "+8%" },
    { title: "CERTIFICATES ISSUED", value: "3,892", trend: "+15%" }
  ];

  const engagement = [
    { title: "UI Fundamentals", score: 92, tone: "strong" },
    { title: "Leadership 101", score: 78, tone: "strong" },
    { title: "Financial Strategy", score: 64, tone: "soft" },
    { title: "Product Management", score: 51, tone: "dark" }
  ];

  const activity = [
    "Sarah J. started 'UI Fundamentals'",
    "Elena R. completed 'Leadership 101'",
    "Maya W. enrolled in 'Digital Marketing'",
    "Isabella L. earned a 'Python' certificate",
    "Priya K. updated her profile biography"
  ];

  return (
    <main className="admin-page">
      <AdminSidebar active="dashboard" />

      <section className="admin-main">
        <AdminTopbar searchPlaceholder="Search students or courses..." />

        <section className="admin-stats">
          {stats.map((item) => (
            <article key={item.title} className="stat-tile">
              <div className="tile-head">
                <span className="tile-icon">◉</span>
                <span className="trend">{item.trend}</span>
              </div>
              <p>{item.title}</p>
              <strong>{item.value}</strong>
            </article>
          ))}
        </section>

        <section className="admin-panels">
          <article className="engagement-card">
            <div className="panel-head">
              <div>
                <h2>Course Engagement</h2>
                <p>Top performing modules this month</p>
              </div>
              <a href="#report">View Report →</a>
            </div>

            <div className="engagement-list">
              {engagement.map((item) => (
                <div key={item.title} className="engagement-row">
                  <div className="row-top">
                    <span>{item.title}</span>
                    <span>{item.score}% Engagement</span>
                  </div>
                  <div className="bar">
                    <span className={item.tone} style={{ width: `${item.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <aside className="activity-card">
            <h2>Recent Activity</h2>
            <p>Live platform updates</p>
            <ul>
              {activity.map((item) => (
                <li key={item}>
                  <span className="dot" />
                  <div>
                    <strong>{item}</strong>
                    <p>2 minutes ago</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </section>
    </main>
  );
}

export default AdminDashboardPage;
