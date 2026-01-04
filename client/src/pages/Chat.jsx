import { useEffect } from "react";
import { useState } from "react";

const Chat = () => {
  const [message, setMessage] = useState(() => {
    const saved = localStorage.getItem("message");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing message data", e);
      }
    }
    return "";
  });

  useEffect(() => {
    localStorage.setItem("message", JSON.stringify(message));
  }, [message]);

  return (
    <>
      <title>Chat</title>
      <div className="container my-4">
        <div className="row">
          <div className="col-md-12">
            <div className="text-center mb-4">
              <h4 className="fw-bold mb-1 text-primary">
                💬 Chat con el Asistente
              </h4>
              <p className="text-muted small">
                Haz preguntas y obtén respuestas instantáneas
              </p>
            </div>
            <div
              className="border rounded-3 bg-light p-3 mb-3 shadow-sm"
              style={{ height: "400px", overflowY: "auto" }}
            >
              {/* {chat.length === 0 ? (
                <div className="d-flex align-items-center justify-content-center h-100 text-muted">
                  <p className="text-center">
                    <span style={{ fontSize: "32px" }}>👋</span>
                    <br />
                    Inicia una conversación...
                  </p>
                </div>
              ) : (
                chat.map((m, i) => (
                  <div
                    key={i}
                    className={`mb-3 d-flex ${
                      m.sender === "user"
                        ? "justify-content-end"
                        : "justify-content-start"
                    }`}
                  >
                    <div
                      className={`p-3 rounded-3 ${
                        m.sender === "user"
                          ? "bg-primary text-white"
                          : "bg-white border"
                      }`}
                      style={{
                        maxWidth: "70%",
                        wordWrap: "break-word",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                        animation: "fadeIn 0.3s ease-in",
                      }}
                    >

                      <small
                        className="text-muted user-select-none"
                        style={{ opacity: 0.8, fontSize: "11px" }}
                      >
                        {m.timestamp.toLocaleTimeString("es-ES", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </small>
                    </div>
                  </div>
                ))
              )} */}

              {/* {isLoading && (
                <div className="d-flex justify-content-start mb-3">
                  <div className="p-3 rounded-3 bg-white border">
                    <div className="d-flex gap-2 align-items-center">
                      <div
                        className="spinner-grow text-primary"
                        style={{ width: "8px", height: "8px" }}
                      ></div>
                      <div
                        className="spinner-grow text-primary"
                        style={{ width: "8px", height: "8px" }}
                      ></div>
                      <div
                        className="spinner-grow text-primary"
                        style={{ width: "8px", height: "8px" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )} */}
              {/* <div ref={messagesEndRef}></div> */}
            </div>
            <form className="d-flex gap-2">
              <input
                type="text"
                className="form-control rounded-3"
                placeholder="Escribe tu mensaje..."
              />

              <button
                type="submit"
                className="btn btn-primary rounded-3 fw-semibold px-4"
              >
                {/* {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Enviando...
                  </>
                ) : (
                  "Enviar"
                )} */}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
export default Chat;
