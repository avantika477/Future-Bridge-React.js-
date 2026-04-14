import { useState } from "react";

export default function Jobs() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [showApply, setShowApply] = useState(null);

  const initialJobs = [
    {
      id: 1,
      company: "Google",
      role: "Frontend Developer",
      location: "Bangalore",
      type: "Full-time",
      logo: "https://cdn-icons-png.flaticon.com/512/300/300221.png"
    },
    {
      id: 2,
      company: "Microsoft",
      role: "UI/UX Designer",
      location: "Hyderabad",
      type: "Full-time",
      logo: "https://cdn-icons-png.flaticon.com/512/732/732221.png"
    },
    {
      id: 3,
      company: "Amazon",
      role: "Backend Developer",
      location: "Remote",
      type: "Internship",
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968870.png"
    }
  ];

  const moreJobsData = [
    {
      id: 4,
      company: "Infosys",
      role: "Software Engineer",
      location: "Pune",
      type: "Full-time",
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
    },
    {
      id: 5,
      company: "TCS",
      role: "System Analyst",
      location: "Mumbai",
      type: "Full-time",
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png"
    },
    {
      id: 6,
      company: "Flipkart",
      role: "Product Designer",
      location: "Bangalore",
      type: "Full-time",
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968743.png"
    }
  ];

  const [jobs, setJobs] = useState(initialJobs);

  const toggleSave = (job) => {
    if (savedJobs.includes(job.id)) {
      setSavedJobs(savedJobs.filter((id) => id !== job.id));
    } else {
      setSavedJobs([...savedJobs, job.id]);
    }
  };

  const handleViewMore = () => {
    setJobs([...jobs, ...moreJobsData]);
  };

  return (
    <div style={styles.container}>

      {/* LEFT FILTER SIDEBAR */}
      <div style={styles.sidebar}>
        <h3>Filters</h3>

        <p style={styles.filterTitle}>Location</p>
        <label><input type="checkbox" /> Remote</label><br />
        <label><input type="checkbox" /> Mumbai</label><br />
        <label><input type="checkbox" /> Bangalore</label>

        <p style={styles.filterTitle}>Job Type</p>
        <label><input type="checkbox" /> Full-time</label><br />
        <label><input type="checkbox" /> Internship</label>

        <button style={styles.clearBtn}>Clear Filters</button>
      </div>

      {/* MAIN JOB SECTION */}
      <div style={styles.main}>

        {/* SEARCH BAR */}
        <div style={styles.searchBox}>
          <input placeholder="Search jobs..." style={styles.searchInput} />
          <button style={styles.searchBtn}>Search</button>
        </div>

        {/* JOB LIST */}
        {jobs.map((job) => (
          <div key={job.id} style={styles.card}>

            <div style={styles.header}>
              <img src={job.logo} style={styles.logo} />

              <div>
                <p style={styles.role}>{job.role}</p>
                <p style={styles.company}>{job.company}</p>
                <p style={styles.meta}>
                  {job.location} • {job.type}
                </p>
              </div>
            </div>

            <div style={styles.actions}>
              <button
                style={styles.applyBtn}
                onClick={() => setShowApply(job.id)}
              >
                Apply
              </button>

              <button
                style={styles.saveBtn}
                onClick={() => toggleSave(job)}
              >
                {savedJobs.includes(job.id) ? "❤️ Saved" : "🤍 Save"}
              </button>
            </div>
          </div>
        ))}

        {/* ✅ CLICKABLE VIEW MORE */}
        <button style={styles.viewMore} onClick={handleViewMore}>
          View More Jobs
        </button>
      </div>

      {/* APPLY POPUP */}
      {showApply && (
        <div style={styles.overlay}>
          <div style={styles.popup}>
            <h3>Apply for Job</h3>

            <input placeholder="Full Name" style={styles.input} />
            <input placeholder="Email" style={styles.input} />
            <input type="file" />

            <div style={{ marginTop: "10px" }}>
              <button style={styles.submitBtn}>Submit</button>
              <button
                style={styles.cancelBtn}
                onClick={() => setShowApply(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

/* ================== STYLES ================== */

const styles = {
  container: {
    display: "flex",
    background: "#f3f6f9",
    minHeight: "100vh",
    padding: "20px",
    gap: "20px"
  },

  sidebar: {
    width: "250px",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    height: "fit-content",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  },

  filterTitle: {
    marginTop: "10px",
    fontWeight: "600"
  },

  clearBtn: {
    marginTop: "15px",
    padding: "6px",
    width: "100%"
  },

  main: {
    flex: 1
  },

  searchBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },

  searchInput: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },

  searchBtn: {
    padding: "10px 15px",
    background: "#e94b3c",
    color: "white",
    border: "none",
    borderRadius: "8px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  },

  header: {
    display: "flex",
    gap: "12px",
    alignItems: "center"
  },

  logo: {
    width: "50px",
    height: "50px",
    objectFit: "contain",
    borderRadius: "8px"
  },

  role: {
    margin: 0,
    fontWeight: "600"
  },

  company: {
    margin: 0,
    color: "#555"
  },

  meta: {
    margin: 0,
    fontSize: "13px",
    color: "#777"
  },

  actions: {
    marginTop: "10px",
    display: "flex",
    gap: "10px"
  },

  applyBtn: {
    padding: "8px 12px",
    background: "#e94b3c",
    color: "white",
    border: "none",
    borderRadius: "6px"
  },

  saveBtn: {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    background: "#fff"
  },

  viewMore: {
    marginTop: "20px",
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    background: "#fff",
    cursor: "pointer"
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  popup: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "300px"
  },

  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px"
  },

  submitBtn: {
    background: "#4caf50",
    color: "white",
    padding: "8px",
    border: "none",
    marginRight: "10px"
  },

  cancelBtn: {
    background: "#ccc",
    padding: "8px",
    border: "none"
  }
};