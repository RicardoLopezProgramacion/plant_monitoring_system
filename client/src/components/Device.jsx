import React, { useState, useEffect } from "react";
import Create from "../icons/Create";
import Resume from "../icons/Resume";
import Copy from "../icons/Copy";
import DeviceServices from "../services/DeviceServices";

const Device = () => {
  const cardStyle = {
    width: "100%",
    aspectRatio: "16 / 9",
  };

  const [view, setView] = useState("options");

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

  useEffect(() => {
    localStorage.setItem("device", JSON.stringify(device));
  }, [device]);

  const handleCreateDevice = async () => {
    try {
      const response = await DeviceServices.createDevice();
      setDevice(response.data);
    } catch (error) {
      console.error("Error creando dispositivo", error);
    }
  };

  const handleResumeDevice = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const apiKey = formData.get("api_key");
    setDevice({ ...device, api_key: apiKey });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(device.api_key);
  };

  const renderCreate = () => (
    <>
      <div className="d-flex justify-content-between w-100 align-items-center">
        <small
          className="text-uppercase fw-bold text-primary"
          style={{ fontSize: "9px" }}
        >
          API Key Active
        </small>
        <button
          className="btn btn-sm p-0 text-secondary"
          onClick={() => setView("options")}
        >
          ✕
        </button>
      </div>

      <div className="input-group input-group-sm">
        <input
          type="text"
          className="form-control bg-light border-1"
          readOnly
          value={device.api_key}
          style={{ fontSize: "11px" }}
        />
        <button
          className="btn btn-outline-secondary"
          onClick={copyToClipboard}
          type="button"
        >
          <Copy size={12} />
        </button>
      </div>

      <button
        onClick={handleCreateDevice}
        className="btn btn-sm btn-outline-secondary w-100 py-1 d-flex justify-content-center align-items-center gap-2"
        style={{ fontSize: "10px" }}
      >
        <span className="">Create api key</span>
      </button>
    </>
  );

  const renderResume = () => (
    <>
      <div className="d-flex justify-content-between w-100 align-items-center">
        <small
          className="text-uppercase fw-bold text-success"
          style={{ fontSize: "9px" }}
        >
          Resume project
        </small>
        <button
          className="btn btn-sm p-0 text-secondary"
          onClick={() => setView("options")}
        >
          ✕
        </button>
      </div>
      <form
        className="w-100 d-flex flex-column gap-2"
        onSubmit={handleResumeDevice}
      >
        <input
          name="api_key"
          type="text"
          className="form-control form-control-sm"
          placeholder="Paste your API Key"
          style={{ fontSize: "11px" }}
        />
        <button
          type="submit"
          className="btn btn-sm btn-success w-100 py-1"
          style={{ fontSize: "10px" }}
        >
          Resume
        </button>
      </form>
    </>
  );

  const renderOptions = () => (
    <div className="d-flex flex-row gap-2 w-100">
      <button
        className="btn btn-outline-primary flex-fill d-flex flex-column align-items-center py-3"
        onClick={() => setView("create")}
      >
        <Create size={20} />
        <span className="mt-1" style={{ fontSize: "10px", fontWeight: "bold" }}>
          NUEVO
        </span>
      </button>

      <button
        className="btn btn-outline-primary flex-fill d-flex flex-column align-items-center py-3"
        onClick={() => setView("resume")}
      >
        <Resume size={20} />
        <span className="mt-1" style={{ fontSize: "10px", fontWeight: "bold" }}>
          RESUME
        </span>
      </button>
    </div>
  );

  return (
    <div className="card shadow-sm border-secondary" style={cardStyle}>
      <div className="card-body d-flex flex-column align-items-center justify-content-center p-2 gap-2">
        {view === "options" && renderOptions()}
        {view === "create" && renderCreate()}
        {view === "resume" && renderResume()}
      </div>
    </div>
  );
};

export default Device;
