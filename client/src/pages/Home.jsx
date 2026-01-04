import Card from "../components/Card";
import Device from "../components/Device";
import dht11 from "../assets/dht11.webp";
import fc28 from "../assets/fc-28.webp";
import mq135 from "../assets/mq-135.webp";
import { useState } from "react";

const Home = () => {
  const images = [dht11, dht11, fc28, mq135];
  const [device, setDevice] = useState(() => {
    const saved = localStorage.getItem("device");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing device data", e);
      }
    }
    return { api_key: "Not token", name: "Not device" };
  });
  return (
    <>
      <title>Home</title>
      <div className="d-flex flex-column gap-4">
        <h1 className="fw-bold text-primary bg-light text-center mt-2">
          🌱 Sistema de Monitoreo
        </h1>
        <div>
          <div className="row g-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="col-12 col-md-6 col-lg-4" key={index}>
                <Card
                  cardTitle={device.api_key}
                  data={25.5}
                  image={images[index]}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
export default Home;
