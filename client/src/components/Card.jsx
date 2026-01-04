import { useState } from "react";

const Card = ({ cardTitle, data, image }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="card border-0 shadow-sm position-relative overflow-hidden rounded-3"
      style={{
        height: "200px",
        width: "100%",
        cursor: "pointer",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-5px)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Imagen de fondo */}
      <img
        src={image}
        className="card-img"
        alt={cardTitle}
        style={{
          height: "100%",
          objectFit: "cover",
          filter: hovered ? "brightness(70%)" : "brightness(85%)",
          transition: "filter 0.3s ease",
        }}
      />

      {/* Capa semitransparente */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-white"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)",
          textShadow: "0 2px 6px rgba(0,0,0,0.5)",
        }}
      >
        {/* Título */}
        <span
          className="badge bg-primary mb-2 px-3 py-2 text-uppercase fw-semibold"
          style={{
            fontSize: "0.7rem",
            letterSpacing: "1px",
          }}
        >
          {cardTitle}
        </span>

        {/* Valor */}
        <h3
          className="fw-bold mb-0"
          style={{
            fontSize: "1.8rem",
          }}
        >
          {typeof data === "number" ? data.toFixed(1) : data}
        </h3>

        {/* Unidad */}
        <small style={{ opacity: 0.9 }}>
          {cardTitle.toLowerCase().includes("temp") && "°C"}
          {cardTitle.toLowerCase().includes("hum") && "%"}
          {cardTitle.toLowerCase().includes("co2") && "ppm"}
          {cardTitle.toLowerCase().includes("soil") && "%"}
        </small>
      </div>
    </div>
  );
};

export default Card;
