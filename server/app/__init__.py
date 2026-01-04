from flask import Flask
from app.routes import device_bp
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app)
    app.register_blueprint(device_bp, url_prefix="/api/device")
    return app