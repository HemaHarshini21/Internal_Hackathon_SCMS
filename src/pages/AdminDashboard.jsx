import { useEffect, useState } from "react";
import { getAllComplaints, updateComplaint } from "../api/complaintApi";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    getAllComplaints().then((res) =>
      setComplaints(res.data.content || res.data),
    );
  }, []);

  const handleUpdate = async (id) => {
    const status = prompt("Enter status (PENDING, IN_PROGRESS, RESOLVED)");
    let resolutionNote = "";

    if (status === "RESOLVED") {
      resolutionNote = prompt("Enter resolution note");
    }

    await updateComplaint(id, { status, resolutionNote });
    window.location.reload();
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>All Complaints</h2>
        {complaints.map((c) => (
          <div key={c.id} className="card">
            <h3>{c.title}</h3>
            <p>User: {c.userName}</p>
            <p>Category: {c.category}</p>
            <StatusBadge status={c.status} />
            <br />
            <br />
            <button className="primary" onClick={() => handleUpdate(c.id)}>
              Update Status
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default AdminDashboard;
