function StatusBadge({ status }) {
  const getClass = () => {
    if (status === "PENDING") return "warning";
    if (status === "IN_PROGRESS") return "primary";
    if (status === "RESOLVED") return "success";
  };

  return (
    <span
      className={getClass()}
      style={{ padding: "5px 10px", borderRadius: "20px" }}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
