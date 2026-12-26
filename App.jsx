
import { useState } from "react";
import "./App.css";

const initialJobs = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Engineer",
    location: "Bangalore",
    status: "Interview",
    date: "26 Dec 2026",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "React Developer",
    location: "Hyderabad",
    status: "Applied",
    date: "24 Dec 2026",
  },
  {
    id: 3,
    company: "Amazon",
    role: "UI Engineer",
    location: "Bangalore",
    status: "Shortlisted",
    date: "22 Dec 2026",
  },
  {
    id: 4,
    company: "Adobe",
    role: "Frontend Developer",
    location: "Remote",
    status: "Rejected",
    date: "20 Dec 2026",
  },
];

function App() {
  const [jobs, setJobs] = useState(initialJobs);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    company: "",
    role: "",
    location: "",
    status: "Applied",
  });

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  const addJob = (e) => {
    e.preventDefault();

    if (!form.company.trim() || !form.role.trim()) return;

    setJobs([
      {
        id: Date.now(),
        ...form,
        date: new Date().toLocaleDateString("en-IN"),
      },
      ...jobs,
    ]);

    setForm({
      company: "",
      role: "",
      location: "",
      status: "Applied",
    });

    setShowForm(false);
  };

  const updateStatus = (id, status) => {
    setJobs((previous) =>
      previous.map((job) =>
        job.id === id ? { ...job, status } : job
      )
    );
  };

  const deleteJob = (id) => {
    setJobs((previous) =>
      previous.filter((job) => job.id !== id)
    );
  };

  const applied = jobs.length;
  const interviews = jobs.filter(
    (j) => j.status === "Interview"
  ).length;
  const shortlisted = jobs.filter(
    (j) => j.status === "Shortlisted"
  ).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>CareerTrack<span>.</span></h2>

        <nav>
          <a className="active">▦ Dashboard</a>
          <a>▤ Applications</a>
          <a>◷ Interviews</a>
          <a>⚙ Settings</a>
        </nav>

        <div className="profile">
          <div className="avatar">R</div>
          <div>
            <strong>Rakshitha</strong>
            <small>Frontend Developer</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Track your career journey in one place.</p>
          </div>

          <button onClick={() => setShowForm(!showForm)}>
            + Add Application
          </button>
        </header>

        <section className="welcome">
          <div>
            <h2>Hello, Rakshitha! 👋</h2>
            <p>Keep moving forward. Your next opportunity is waiting.</p>
          </div>
          <div className="welcome-icon">🚀</div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Applications</span>
            <h2>{applied}</h2>
            <small>All tracked applications</small>
          </div>

          <div className="stat-card">
            <span>Interviews</span>
            <h2>{interviews}</h2>
            <small>Interview opportunities</small>
          </div>

          <div className="stat-card">
            <span>Shortlisted</span>
            <h2>{shortlisted}</h2>
            <small>Moving to next stage</small>
          </div>

          <div className="stat-card">
            <span>Applied</span>
            <h2>{jobs.filter(j => j.status === "Applied").length}</h2>
            <small>Awaiting response</small>
          </div>
        </section>

        {showForm && (
          <form className="job-form" onSubmit={addJob}>
            <h2>Add New Application</h2>

            <input
              placeholder="Company name"
              value={form.company}
              onChange={(e) =>
                setForm({ ...form, company: e.target.value })
              }
              required
            />

            <input
              placeholder="Job role"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
              required
            />

            <input
              placeholder="Location"
              value={form.location}
              onChange={(e) =>
                setForm({ ...form, location: e.target.value })
              }
            />

            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option>Applied</option>
              <option>Shortlisted</option>
              <option>Interview</option>
              <option>Rejected</option>
              <option>Offer</option>
            </select>

            <button type="submit">Save Application</button>
          </form>
        )}

        <section className="applications">
          <div className="table-header">
            <div>
              <h2>Recent Applications</h2>
              <p>Manage and track your job applications.</p>
            </div>

            <input
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filters">
            {["All", "Applied", "Shortlisted", "Interview", "Rejected", "Offer"].map(
              (status) => (
                <button
                  key={status}
                  className={filter === status ? "selected" : ""}
                  onClick={() => setFilter(status)}
                >
                  {status}
                </button>
              )
            )}
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job.id}>
                    <td><strong>{job.company}</strong></td>
                    <td>{job.role}</td>
                    <td>{job.location}</td>
                    <td>{job.date}</td>
                    <td>
                      <select
                        className={`status ${job.status.toLowerCase()}`}
                        value={job.status}
                        onChange={(e) =>
                          updateStatus(job.id, e.target.value)
                        }
                      >
                        {["Applied", "Shortlisted", "Interview", "Rejected", "Offer"].map(
                          (s) => <option key={s}>{s}</option>
                        )}
                      </select>
                    </td>
                    <td>
                      <button
                        className="delete"
                        onClick={() => deleteJob(job.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredJobs.length === 0 && (
                  <tr>
                    <td colSpan="6">No applications found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>
          © 2026 CareerTrack | Built by Rakshitha-2707
        </footer>
      </main>
    </div>
  );
}

export default App;
