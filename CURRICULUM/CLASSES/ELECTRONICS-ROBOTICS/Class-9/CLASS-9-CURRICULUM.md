# Class 9 Electronics & Robotics Curriculum

**Focus:** Electronics Engineering & Smart School Innovation

**Learning objective:** Design electronic circuits, integrate hardware and software, and develop reliable school automation systems.

**Primary boards:** ESP32 / Raspberry Pi / Arduino Mega.

**Annual plan:** 28 core lectures (Term 1: 1–14, Term 2: 15–28) + 4 flexible reserve lectures; 70–90 minutes weekly. Lectures 1–7 cover electronics foundations (25% of core lectures); 8–28 cover modern electronics, programming, automation, robotics and IoT (75%).

[Master curriculum](../FRAMEWORK-AND-GUIDES/ELECTRONICS-ROBOTICS-CURRICULUM-CLASSES-5-TO-9.md)

## Term 1 — Circuit Engineering & Advanced Embedded Systems

| Lecture | Module | Concept | What to teach | Components & boards | Practical project |
| --- | --- | --- | --- | --- | --- |
| 1–2 | Analog Circuit Design | Amplification and filtering | Transistor biasing, signal amplification, RC filters | BC547, LM358, resistors, capacitors, microphone module | Microphone signal amplifier |
| 3–4 | Power Electronics | Load control and circuit protection | MOSFET drivers, PWM, flyback protection, fuses and decoupling | Logic-level MOSFET, compatible gate driver, diodes, fuse, capacitors | Protected motor controller |
| 5–7 | Electronic Circuit Engineering | Circuit design and diagnostics | Component selection, schematics, PCB layouts and oscilloscope measurements | Resistors, capacitors, transistors, oscilloscope, KiCad | Custom sensor controller PCB design |
| 8–10 | Single-Board Computers | Hardware and software integration | Raspberry Pi, Linux, Python, GPIO and serial communication | Raspberry Pi 4, ESP32, sensors | Local smart device controller |
| 11–14 | Advanced IoT Systems | Centralized device management | APIs, databases, sensor logging, graphs and dashboards | Raspberry Pi, ESP32, environmental sensors | Central school monitoring dashboard |

## Term 2 — Smart Systems & School Engineering

| Lecture | Module | Concept | What to teach | Components & boards | Practical project |
| --- | --- | --- | --- | --- | --- |
| 15–17 | System Reliability | Reliable automation | Offline operation, saved settings, recovery, authentication | ESP32, Raspberry Pi, RTC where needed | Reliable smart school bell |
| 18–20 | Intelligent Security | Digital access control | Passwords, RFID, camera-based recognition and permissions | Keypad, RC522, Raspberry Pi camera, servo | Intelligent access-control model (optional consent-based face recognition demo or object recognition alternative) |
| 21–22 | Integrated Automation | Multiple connected systems | Sensor networks, central control and remote commands | ESP32, Raspberry Pi, sensors, relay modules | Smart science laboratory |
| 23–24 | Product Engineering | Electronic product assembly | PCB assembly, connectors, enclosures, testing and maintenance | PCB or perfboard, multimeter, soldering tools | Installation-ready prototype |
| 25–28 | School Innovation | Complete system engineering | Problem identification, design, construction, reliability and documentation | Components selected according to project | Student-designed school solution |

**Reserve:** Use four additional sessions for prerequisite diagnostics, missed sessions, revision or unfinished projects. Reuse earlier components in new applications rather than repeating full lessons.

**Implementation:** Projects are planned educational prototypes, not completed or approved installations. Check actual stock, pinouts, power budgets and voltage compatibility before each session. Use protected low-voltage supplies, current-limiting resistors, suitable motor/servo power and common ground where required. No student mains wiring, exposed mains testing or lithium-cell assembly. Soldering and workshop tools require adult supervision. Real school connections require qualified adult installation, safety and reliability approval. Camera/recognition is optional, consent-based and restricted to demo models; do not collect student biometric records or use it for actual access control.
