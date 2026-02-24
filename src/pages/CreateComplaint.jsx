import { useState } from "react";
import { createComplaint } from "../api/complaintApi";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function CreateComplaint() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createComplaint(form);
    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Create Complaint</h2>
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Title"
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Description"
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />
            <input
              placeholder="Category"
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
            <button type="submit" className="primary">
              Submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default CreateComplaint;
