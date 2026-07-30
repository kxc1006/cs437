# CS437 — Internet of Things (Coursework Archive)

My labs and final project for **CS437 (Internet of Things)**, UIUC, Fall 2024.
Hardware platform: **SunFounder PiCar-4WD** (Raspberry Pi 4).

## Contents

### `lab2/` — PiCar remote control + desktop app
- `raspberrypi/server.py` — socket server running on the PiCar; handles commands
  (CPU temperature, power reading, movement power) via `picar_4wd`.
- `windows/electron_d/` — Electron desktop client (with Python Bluetooth/serial
  helpers) that connects to the car and displays telemetry.
- Run `npm install electron` inside `windows/electron_d/` before use.

### `lab4/` — AWS IoT fleet emulator + cloud pipeline
- `lab4_emulator_client5.py` — emulates 5 vehicles publishing sensor data
  (from `dataset/vehicle0–4.csv`) to AWS IoT Core over MQTT (TLS, port 8883).
- `lab4_emulator_client6.py` — subscribes to the processed MQTT topics.
- `cs437-2-lamba.py` — AWS Lambda function that processes incoming emissions
  data per vehicle and republishes results.
- `image/` — SageMaker notebook visualizations from the lab.
- **Note:** device certificates are not committed — see
  [`lab4/certificates/README.md`](lab4/certificates/README.md) for how to set up
  your own AWS IoT things.

### `final/` — Final project: YOLOv8 detection server on the PiCar
- `camtest.py`, `camtest2.py`, `camtest3.py`, `detecttest.py` — Flask server
  variants running real-time **YOLOv8** object detection on the car's camera
  stream, with OpenWeatherMap integration (temperature/weather-aware logic)
  and a small web UI (`index.html`).
- `yolov8n.pt` — YOLOv8-nano weights; sample inputs/outputs included.
- Requires an OpenWeatherMap API key (free tier) — insert it where marked
  `YOUR_OPENWEATHERMAP_API_KEY`.

## Topics

`raspberry-pi` `picar` `aws-iot` `mqtt` `lambda` `sagemaker` `yolov8`
`electron` `flask` `iot`
