import AdminSidebar from "../../components/Admin/AdminSidebar";
import AdminTopbar from "../../components/Admin/AdminTopbar";
import { Link } from "react-router-dom";
import "./AdminStudentsPage.css";

function AdminStudentsPage() {
  const students = [
    {
      name: "Amara Okafor",
      joined: "Joined Oct 12, 2023",
      email: "amara.okafor@email.com",
      enrolled: "4 Courses",
      activeCourse: "Strategic Leadership",
      progress: 75,
      status: "ACTIVE"
    },
    {
      name: "Elena Rodriguez",
      joined: "Joined Sep 28, 2023",
      email: "elena.rod@email.com",
      enrolled: "2 Courses",
      activeCourse: "Public Speaking Mastery",
      progress: 100,
      status: "COMPLETED"
    },
    {
      name: "Sarah Chen",
      joined: "Joined Nov 05, 2023",
      email: "sarah.chen@email.com",
      enrolled: "1 Course",
      activeCourse: "Financial Literacy",
      progress: 12,
      status: "INACTIVE"
    }
  ];

  return (
    <main className="admin-students-page">
      <AdminSidebar active="students" />

      <section className="admin-students-main">
        <AdminTopbar
          searchPlaceholder="Search students, courses..."
          rightContent="icons"
        />

        <section className="students-content">
          <div className="students-head">
            <div>
              <h2>Students</h2>
              <p>Manage and monitor student enrollment and progress.</p>
            </div>
            <div className="students-head-actions">
              <button type="button" className="primary">
                Add Student
              </button>
            </div>
          </div>

          <div className="filters">
            <div className="filter-card">
              <label htmlFor="studentStatus">Status</label>
              <select id="studentStatus" defaultValue="all-status">
                <option value="all-status">All Status</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="filter-card">
              <label htmlFor="studentCourse">Course</label>
              <select id="studentCourse" defaultValue="all-courses">
                <option value="all-courses">All Courses</option>
                <option value="strategic-leadership">Strategic Leadership</option>
                <option value="public-speaking-mastery">Public Speaking Mastery</option>
                <option value="financial-literacy">Financial Literacy</option>
              </select>
            </div>
            <div className="filter-card">
              <label htmlFor="joinedDate">Joined Date</label>
              <select id="joinedDate" defaultValue="date-range">
                <option value="date-range">Pick a date range</option>
                <option value="last-7-days">Last 7 days</option>
                <option value="last-30-days">Last 30 days</option>
                <option value="last-90-days">Last 90 days</option>
              </select>
            </div>
          </div>

          <section className="students-table-wrap">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Enrolled</th>
                  <th>Active Course</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.email}>
                    <td>
                      <div className="student-name">
                        <span className="student-avatar" />
                        <div>
                          <strong>
                            <Link to="/admin/students/detail">{student.name}</Link>
                          </strong>
                          <p>{student.joined}</p>
                        </div>
                      </div>
                    </td>
                    <td>{student.email}</td>
                    <td>{student.enrolled}</td>
                    <td className="course-link">{student.activeCourse}</td>
                    <td>
                      <div className="progress-cell">
                        <span className="line">
                          <span style={{ width: `${student.progress}%` }} />
                        </span>
                        <em>{student.progress}%</em>
                      </div>
                    </td>
                    <td>
                      <span className={`status ${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>⋮</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="table-footer">
              <p>Showing 1 to 10 of 248 entries</p>
              <div className="pagination">
                <button type="button">‹</button>
                <button type="button" className="active">
                  1
                </button>
                <button type="button">2</button>
                <button type="button">3</button>
                <span>…</span>
                <button type="button">25</button>
                <button type="button">›</button>
              </div>
            </div>
          </section>
        </section>
      </section>
    </main>
  );
}

export default AdminStudentsPage;
