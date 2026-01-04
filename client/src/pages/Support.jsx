export default function Support() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">
        🌱 Guía de Instalación y Configuración de Sensores
      </h1>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">
            1️⃣ Especificaciones del cargador para el relé
          </h5>
          <p>
            Tu módulo <strong>relé de 5V</strong> necesita una alimentación
            estable. No uses el pin de 5V del ESP32 si vas a controlar bombas o
            válvulas, podrías dañarlo.
          </p>

          <table className="table table-bordered table-sm mt-3">
            <thead className="table-light">
              <tr>
                <th>Elemento</th>
                <th>Valor recomendado</th>
                <th>Detalle</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Voltaje de salida</td>
                <td>5V DC regulados</td>
                <td>Estables, sin picos</td>
              </tr>
              <tr>
                <td>Corriente mínima</td>
                <td>1A o más</td>
                <td>Un relé usa ~70–100mA, bomba puede requerir más</td>
              </tr>
              <tr>
                <td>Fuente recomendada</td>
                <td>Cargador USB 5V 2A</td>
                <td>Ideal para varios módulos</td>
              </tr>
            </tbody>
          </table>

          <pre className="bg-light p-3 rounded">
            {`Fuente 5V -----> VCC del relé
GND común ------> GND del relé y GND del ESP32
Pin 26 (GPIO) --> IN del relé`}
          </pre>
        </div>
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">2️⃣ Componentes del sistema</h5>
          <table className="table table-striped table-sm">
            <thead>
              <tr>
                <th>Componente</th>
                <th>Descripción</th>
                <th>Ejemplo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ESP32</td>
                <td>Microcontrolador WiFi principal</td>
                <td>DevKit v1</td>
              </tr>
              <tr>
                <td>DHT11</td>
                <td>Sensor de temperatura y humedad</td>
                <td>DHT11</td>
              </tr>
              <tr>
                <td>FC-28</td>
                <td>Sensor de humedad del suelo</td>
                <td>Analógico</td>
              </tr>
              <tr>
                <td>MQ-135</td>
                <td>Sensor de calidad del aire</td>
                <td>Analógico</td>
              </tr>
              <tr>
                <td>Relé 5V</td>
                <td>Control de bomba o válvula</td>
                <td>SRD-05VDC-SL-C</td>
              </tr>
              <tr>
                <td>Fuente 5V 2A</td>
                <td>Alimentación externa</td>
                <td>Cargador USB</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">3️⃣ Conexiones de pines (ESP32)</h5>
          <table className="table table-bordered table-sm">
            <thead className="table-light">
              <tr>
                <th>Pin ESP32</th>
                <th>Componente</th>
                <th>Descripción</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4</td>
                <td>DHT11</td>
                <td>Datos del sensor</td>
              </tr>
              <tr>
                <td>34</td>
                <td>FC-28</td>
                <td>Lectura analógica suelo</td>
              </tr>
              <tr>
                <td>35</td>
                <td>MQ-135</td>
                <td>Lectura analógica aire</td>
              </tr>
              <tr>
                <td>26</td>
                <td>Relé</td>
                <td>Activación de bomba</td>
              </tr>
              <tr>
                <td>5V / GND</td>
                <td>Común</td>
                <td>Alimentación general</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">4️⃣ Código para Arduino IDE</h5>
          <pre className="bg-light p-3 rounded small">
            {`#include <HTTPClient.h>
#include <WiFi.h>
#include <DHT.h>

#define DHTPIN 4
#define DHTTYPE DHT11
#define SOILPIN 34
#define AIRPIN 35
#define PUMP 26

DHT dht(DHTPIN, DHTTYPE);
const char* ssid = "RICARDOLOP";
const char* password = "contraseña";
String servername = "http://192.168.18.4:5000/sensors/realtime";

void setup() {
  Serial.begin(115200);
  dht.begin();
  pinMode(PUMP, OUTPUT);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) delay(1000);
  Serial.println("WiFi conectado");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    float h = dht.readHumidity();
    float t = dht.readTemperature();
    int s_raw = analogRead(SOILPIN);
    int a_raw = analogRead(AIRPIN);
    bool pump_state = false;

    if (isnan(h) || isnan(t)) return;

    float soil = map(s_raw, 0, 4095, 0, 100);
    float air = map(a_raw, 0, 4095, 0, 100);

    String json = "{";
    json += "\"plant_id\":1,";
    json += "\"temperature\":" + String(t,2) + ",";
    json += "\"humidity\":" + String(h,2) + ",";
    json += "\"soil_moisture\":" + String(soil,2) + ",";
    json += "\"air_quality\":" + String(air,2) + ",";
    json += "\"pump_state\":" + String(pump_state ? "true":"false");
    json += "}";

    http.begin(servername);
    http.addHeader("Content-Type", "application/json");
    http.POST(json);
    http.end();
  }
  delay(5000);
}`}
          </pre>
        </div>
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">5️⃣ Explicación de los valores enviados</h5>
          <table className="table table-hover table-sm">
            <thead className="table-light">
              <tr>
                <th>Campo</th>
                <th>Tipo</th>
                <th>Descripción</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>plant_id</td>
                <td>int</td>
                <td>ID de la planta o cultivo</td>
              </tr>
              <tr>
                <td>temperature</td>
                <td>float</td>
                <td>Temperatura (°C)</td>
              </tr>
              <tr>
                <td>humidity</td>
                <td>float</td>
                <td>Humedad relativa (%)</td>
              </tr>
              <tr>
                <td>soil_moisture</td>
                <td>float</td>
                <td>Humedad del suelo (0–100)</td>
              </tr>
              <tr>
                <td>air_quality</td>
                <td>float</td>
                <td>Pureza del aire (0–100)</td>
              </tr>
              <tr>
                <td>pump_state</td>
                <td>bool</td>
                <td>Estado de bomba</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="alert alert-info">
        <strong>💡 Consejo:</strong> Coloca el sensor DHT11 en sombra, seca bien
        el FC-28, y comparte GND entre relé y ESP32.
      </div>
    </div>
  );
}
