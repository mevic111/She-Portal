import { Link } from "react-router-dom";
import AdminSidebar from "../../components/Admin/AdminSidebar";
import AdminTopbar from "../../components/Admin/AdminTopbar";
import "./AdminStudentDetailPage.css";

function AdminStudentDetailPage() {
  const enrolledCourses = [
    {
      title: "Strategic Leadership for Women",
      date: "Oct 24, 2023",
      progress: 100,
      status: "Completed",
      latest: "Nov 12, 2023"
    },
    {
      title: "Advanced Financial Management",
      date: "Nov 02, 2023",
      progress: 65,
      status: "In Progress",
      latest: "2 hours ago"
    },
    {
      title: "Design Systems for Scale",
      date: "Nov 15, 2023",
      progress: 12,
      status: "In Progress",
      latest: "Yesterday"
    }
  ];

  return (
    <main className="admin-student-detail-page">
      <AdminSidebar active="students" />

      <section className="admin-student-detail-main">
        <AdminTopbar searchPlaceholder="Search data..." rightContent="icons" />

        <section className="student-detail-content">
          <div className="detail-breadcrumb">
            <Link to="/admin/students">← Student Details</Link>
            <span>/ Alex Morgan</span>
          </div>

          <article className="profile-overview">
            <div className="student-profile-left">
              <span className="student-photo" />
              <div className="student-meta">
                <div className="student-name-row">
                  <h1>Alex Morgan</h1>
                  <span className="badge">Gold Learner</span>
                </div>
                <p className="student-email">alex.morgan@example.com</p>
                <p className="student-location">Joined Oct 12, 2023 • Seattle, WA</p>
              </div>
            </div>
          </article>

          <section className="student-kpis">
            <article className="kpi-card tan">
              <p>Courses Enrolled</p>
              <strong>12</strong>
            </article>
            <article className="kpi-card purple">
              <p>Courses Completed</p>
              <strong>08</strong>
            </article>
            <article className="kpi-card dark">
              <p>Certificates Earned</p>
              <strong>07</strong>
            </article>
          </section>

          <section className="enrolled-table">
            <div className="table-head">
              <h2>Enrolled Courses</h2>
              <button type="button">View All ›</button>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Course Title</th>
                  <th>Enrollment Date</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Latest Activity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrolledCourses.map((course) => (
                  <tr key={course.title}>
                    <td className="course-title">{course.title}</td>
                    <td>{course.date}</td>
                    <td>
                      <div className="progress-wrap">
                        <span className="line">
                          <span style={{ width: `${course.progress}%` }} />
                        </span>
                        <em>{course.progress}%</em>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`status ${
                          course.status === "Completed" ? "completed" : "progress"
                        }`}
                      >
                        {course.status}
                      </span>
                    </td>
                    <td>{course.latest}</td>
                    <td>⋮</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </section>
      </section>
    </main>
  );
}

export default AdminStudentDetailPage;
