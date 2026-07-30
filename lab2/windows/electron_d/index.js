const net = require('net');

var server_port = 65432;
var server_addr = "192.168.4.69";  

var distanceTraveled = 0;  
var powerLevel = 50;       
var cpuTemp = "N/A";       
var batteryVoltage = "N/A";  
var batteryPercentage = "N/A";  
var startTime;             
var speedFactor = 1;    

function send_data(command, callback = null) {
    const client = net.createConnection({ port: server_port, host: server_addr }, () => {
        console.log('Connected to server');
        client.write(command);  
    });

    client.on('data', (data) => {
        const response = data.toString();
        console.log('Received from server: ' + response);

        if (callback) {
            callback(response);
        } else {
            document.getElementById("bluetooth").innerHTML = response;
        }
        client.end();  
    });

    client.on('end', () => {
        console.log('Disconnected from server');
    });

    client.on('error', (err) => {
        console.error('Connection error:', err);
    });
}

function getCpuTemperature() {
    send_data('cpu_temp', updateCpuTemperature);  
}


function getBatteryLevel() {
    send_data('battery_level', function (batteryVoltageStr) {

        batteryVoltage = parseFloat(batteryVoltageStr.replace('V', '').trim());  
        updateBatteryLevel(batteryVoltage);
    });
}


function calculateBatteryPercentage(voltage) {

    if (voltage >= 6.0 && voltage <= 8.4) {
        return ((voltage - 6.0) / (8.4 - 6.0)) * 100;  
    } else if (voltage > 8.4) {
        return 100;  
    } else {
        return 0;   
    }
}


function updateBatteryLevel(voltage) {
    batteryPercentage = calculateBatteryPercentage(voltage);  
    document.getElementById("battery").innerText = `${voltage.toFixed(2)} V (${batteryPercentage.toFixed(2)}%)`;  
}


function refreshData() {
    getCpuTemperature();  
    getBatteryLevel();   
}


function moveCar(direction) {
    send_data(direction); 
    updateDirectionDisplay(direction);  
    if (direction === 'w' || direction === 's') {
        startTime = new Date();  
    }
}

function stopCar() {
    send_data("stop");  
    updateDirectionDisplay("stop");  

    if (startTime) {
        var endTime = new Date();  
        var timeDiff = (endTime - startTime) / 1000;  
        updateDistanceTraveled(timeDiff);  
        startTime = null;  
    }
}

function updateDirectionDisplay(direction) {
    let directionText;
    switch (direction) {
        case 'w':
            directionText = 'Forward';
            break;
        case 'a':
            directionText = 'Left';
            break;
        case 's':
            directionText = 'Backward';
            break;
        case 'd':
            directionText = 'Right';
            break;
        case 'stop':
            directionText = 'Stop';
            break;
        default:
            directionText = 'Unknown';
    }

    document.getElementById("direction").innerText = directionText;
}

function powerUp() {
    if (powerLevel < 100) {
        powerLevel += 10;  
        send_data(`power:${powerLevel}`);  
        updatePowerDisplay();  
    }
}

function powerDown() {
    if (powerLevel > 10) {
        powerLevel -= 10;  
        send_data(`power:${powerLevel}`);  
        updatePowerDisplay();  
    }
}

function updatePowerDisplay() {
    document.getElementById("power").innerText = powerLevel;  
}

function updateCpuTemperature(temp) {
    cpuTemp = temp;
    document.getElementById("cpu_temp").innerText = cpuTemp;  
}

function updateDistanceTraveled(timeDiff) {
    var distance = timeDiff * speedFactor;  
    distanceTraveled += distance;  
    document.getElementById("distance").innerText = distanceTraveled.toFixed(2) + " units";  
}

window.onload = function() {
    getCpuTemperature();  
    getBatteryLevel();   
};
