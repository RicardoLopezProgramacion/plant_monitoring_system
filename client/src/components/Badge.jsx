const Badge = ({ label, color = "secondary", children }) => {
  return (
    <span
      className={`badge rounded-pill text-bg-${color} border border-${color} d-inline-flex align-items-center gap-1 px-2`}
    >
      {children}
      {label}
    </span>
  );
};

export default Badge;
