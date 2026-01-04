import api from "../api/api";

export default class DeviceServices {
  static createDevice() {
    try {
      const data = api.post("/device/create", {
        name: "ESP32",
      });
      return data;
    } catch (error) {
      return error;
    }
  }
}
