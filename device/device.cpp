#include <iostream>
#include <fstream>
#include <string>
#include <cstdlib>

using namespace std;

void sendAlert(string device, int temp, int pressure, int voltage, string alertType) {

    string command =
        "curl -X POST http://localhost:3000/alert "
        "-H \"Content-Type: application/json\" "
        "-d \"{"
        "\\\"device_name\\\":\\\"" + device + "\\\","
        "\\\"temperature\\\":" + to_string(temp) + ","
        "\\\"pressure\\\":" + to_string(pressure) + ","
        "\\\"voltage\\\":" + to_string(voltage) + ","
        "\\\"alert_type\\\":\\\"" + alertType + "\\\""
        "}\"";

    system(command.c_str());
}

int main() {

    string device_name;
    int temperature = 0;
    int pressure = 0;
    int voltage = 0;

    int max_temp = 100;
    int max_pressure = 12;
    int min_voltage = 180;
    int max_voltage = 260;

    ifstream file("device_log.txt");

    if (!file.is_open()) {
        cout << "Log file not found.\n";
        return 1;
    }

    string line;

    while (getline(file, line)) {

        if (line.find("device_name=") != string::npos)
            device_name = line.substr(line.find("=") + 1);

        else if (line.find("temperature=") != string::npos)
            temperature = stoi(line.substr(line.find("=") + 1));

        else if (line.find("pressure=") != string::npos)
            pressure = stoi(line.substr(line.find("=") + 1));

        else if (line.find("voltage=") != string::npos)
            voltage = stoi(line.substr(line.find("=") + 1));
    }

    file.close();

    cout << "Monitoring Device: " << device_name << endl;

    if (temperature > max_temp) {
        cout << "Temperature Alert Triggered\n";
        sendAlert(device_name, temperature, pressure, voltage, "Temperature Alert");
    }

    if (pressure > max_pressure) {
        cout << "Pressure Alert Triggered\n";
        sendAlert(device_name, temperature, pressure, voltage, "Pressure Alert");
    }

    if (voltage < min_voltage || voltage > max_voltage) {
        cout << "Voltage Alert Triggered\n";
        sendAlert(device_name, temperature, pressure, voltage, "Voltage Alert");
    }

    cout << "Monitoring completed.\n";

    return 0;
}
