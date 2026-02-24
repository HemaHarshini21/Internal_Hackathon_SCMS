import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "12px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div>SCMS</div>
      <div>
        {role === "USER" && (
          <button className="primary" onClick={() => navigate("/create")}>
            Create Complaint
          </button>
        )}
        <button
          className="danger"
          onClick={logout}
          style={{ marginLeft: "10px" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
