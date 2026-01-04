import { useState } from "react";
// import nosotros from "../assets/nosotros.png";

export default function AboutUs() {
  const [hovered, setHovered] = useState(false);

  return (
    <>
      <title>About Us</title>
      <div className="container py-5">
        {/* 🔹 Encabezado */}
        <div className="row mb-5 text-center">
          <div className="col-lg-8 mx-auto">
            <h1 className="display-5 fw-bold mb-3 text-primary">
              Sobre Nosotros
            </h1>
            <p className="lead text-muted">
              Somos un equipo apasionado por la tecnología y la innovación en el
              monitoreo ambiental 🌱
            </p>
            <div
              className="mx-auto mt-3"
              style={{
                height: "3px",
                width: "70px",
                backgroundColor: "#0d6efd",
                borderRadius: "3px",
              }}
            />
          </div>
        </div>

        {/* 🔹 Misión */}
        <div className="row mb-5 justify-content-center">
          <div className="col-lg-10">
            <div className="card border-0 shadow-sm hover-shadow">
              <div className="card-body p-5">
                <h2 className="card-title mb-4 text-primary fw-bold">
                  Nuestra Misión
                </h2>
                <p className="card-text text-muted mb-3">
                  Desarrollar soluciones inteligentes de monitoreo ambiental que
                  permitan a los usuarios tomar decisiones informadas sobre su
                  entorno.
                </p>
                <p className="card-text text-muted">
                  Utilizamos sensores de última generación y tecnología IoT para
                  obtener datos en tiempo real, facilitando el análisis de
                  temperatura, humedad, calidad del aire y condiciones del
                  suelo.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 🔹 Equipo */}
        <div className="row mb-5 justify-content-center">
          <div className="col-lg-10 text-center">
            <h2 className="mb-4 fw-bold text-primary">Nuestro Equipo</h2>
            <div className="card border-0 shadow-sm overflow-hidden rounded-4">
              <figure
                className="figure mb-0"
                style={{
                  height: "250px",
                  width: "100%",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  transform: hovered ? "translateY(-5px)" : "none",
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                <img
                  src=""
                  alt="Equipo"
                  className="figure-img w-100 h-100"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
                <figcaption className="figure-caption">
                  Nuestro equipo
                </figcaption>
              </figure>
            </div>
            <p className="text-muted mt-3 fst-italic">
              Reemplaza esta imagen con una foto grupal real de tu equipo.
            </p>
          </div>
        </div>

        {/* 🔹 Tecnologías */}
        <div className="row mb-5 justify-content-center">
          <div className="col-lg-10">
            <h2 className="mb-4 text-center text-primary fw-bold">
              Tecnologías Utilizadas
            </h2>
            <div className="row g-4">
              {[
                {
                  title: "Sensores",
                  text: "DHT11, FC-28, MQ-135 y más para monitoreo preciso",
                },
                {
                  title: "Frontend",
                  text: "React, Next.js y Bootstrap para una experiencia moderna",
                },
                {
                  title: "Backend",
                  text: "APIs REST y Python para procesamiento de datos en tiempo real",
                },
                {
                  title: "Comunicación",
                  text: "Chat inteligente para soporte y consultas directas",
                },
              ].map((tech, index) => (
                <div key={index} className="col-md-6">
                  <div className="card border-0 bg-light h-100 shadow-sm">
                    <div className="card-body text-center">
                      <h5 className="card-title fw-bold text-primary">
                        {tech.title}
                      </h5>
                      <p className="card-text text-muted">{tech.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 🔹 Contacto */}
        <div className="row mb-5">
          <div className="col-lg-10 mx-auto text-center">
            <div className="card border-0 bg-primary text-white shadow-lg rounded-4">
              <div className="card-body p-5">
                <h3 className="card-title mb-3 fw-bold">
                  ¿Interesado en nuestro proyecto?
                </h3>
                <p className="card-text mb-4">
                  Contáctanos para más información sobre nuestras soluciones
                  tecnológicas y ambientales.
                </p>
                <a
                  href="/chat"
                  className="btn btn-light px-4 py-2 fw-semibold shadow-sm"
                >
                  💬 Iniciar Chat
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
