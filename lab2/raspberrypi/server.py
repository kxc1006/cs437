import socket
import picar_4wd as fc
from utils import cpu_temperature, power_read 

HOST = "192.168.4.69"  # IP address of your Raspberry Pi
PORT = 65432           
power_val = 50         

def handle_command(command):
    global power_val
    
    if command == 'cpu_temp':
        cpu_temp = cpu_temperature()
        print(f"{cpu_temp}°C")
        return f"{cpu_temp}°C"
    
    elif command == 'battery_level':
        power_voltage = power_read()
        print(f"{power_voltage} V")
        return f"{power_voltage} V"

    elif command.startswith('power:'):
        try:
            power_val = int(command.split(':')[1])
            print(f"Set power to: {power_val}")
        except ValueError:
            print("Invalid power value received.")
    
    elif command == 'w':
        fc.forward(power_val)
    elif command == 'a':
        fc.turn_left(power_val)
    elif command == 's':
        fc.backward(power_val)
    elif command == 'd':
        fc.turn_right(power_val)
    else:
        fc.stop()  
    if command == 'q':
        print("Stopping car control")
    return None

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
    s.bind((HOST, PORT))
    s.listen()
    print(f"Listening on {HOST}:{PORT}")

    try:
        while True:
            client, addr = s.accept()
            with client:
                print(f"Connected by {addr}")
                data = client.recv(1024).decode('utf-8').strip()
                if data:
                    print(f"Received: {data}")
                    response = handle_command(data)  
                    if response:
                        client.sendall(response.encode('utf-8'))
                    else:
                        client.sendall(b"Command received\n")
    except KeyboardInterrupt:
        print("Shutting down the server")
        fc.stop()  
