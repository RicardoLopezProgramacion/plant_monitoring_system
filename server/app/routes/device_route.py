from flask import Blueprint, jsonify, request
from app.controllers import create_device as create_device_controller, get_devices as get_devices_controller

device_bp = Blueprint("device", __name__)

@device_bp.route("/create", methods=["POST"])
def create_device_endpoint():   # <- renombrado
    data = request.get_json()
    name = data.get("name")
    device = create_device_controller("ESP32")
    return jsonify(device), 201

@device_bp.route("/all", methods=["GET"])
def get_devices_endpoint():  # <- renombrado
    devices = get_devices_controller()
    return jsonify(devices), 200
