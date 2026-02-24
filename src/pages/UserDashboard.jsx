import { useEffect, useState } from "react";
import { getMyComplaints } from "../api/complaintApi";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

function UserDashboard() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    getMyComplaints().then((res) => setComplaints(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>My Complaints</h2>
        {complaints.map((c) => (
          <div key={c.id} className="card">
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <p>Category: {c.category}</p>
            <StatusBadge status={c.status} />
            {c.resolutionNote && (
              <p>
                <strong>Resolution:</strong> {c.resolutionNote}
              </p>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default UserDashboard;
