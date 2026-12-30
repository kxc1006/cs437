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

Start with the camera preview to separate camera or driver issues from model
and network issues. The four scripts are independent experiments.

| Entry point | What it runs | What to check |
| --- | --- | --- |
| [camtest2.py](final/camtest2.py) | Local OpenCV preview | Camera index 0 and a working display |
| [camtest3.py](final/camtest3.py) | Local YOLOv8 inference on camera frames | Preview first, then model loading and annotations |
| [camtest.py](final/camtest.py) | Flask endpoint with a simulated input image and weather lookup | Image path and weather configuration |
| [detecttest.py](final/detecttest.py) | Background capture, detection and weather tasks with a Flask status endpoint | Input mode, file paths and the status response |

The two local previews do not require Flask or a weather API key. The server
experiments expose `GET /detect_status`, which [index.html](final/index.html)
requests from the same origin. Check the original lab paths before running on
another device and keep any OpenWeatherMap credentials out of version control.

[Sample input](final/football.jpeg) · [Annotated output](final/detected_football.jpeg) · [YOLOv8-nano weights](final/yolov8n.pt)

## Topics

`raspberry-pi` `picar` `aws-iot` `mqtt` `lambda` `sagemaker` `yolov8`
`electron` `flask` `iot`
