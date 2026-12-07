# Class 8 Electronics & Robotics Curriculum

**Focus:** Advanced Electronics, Robotics & Smart Systems

**Learning objective:** Understand advanced electronic components and design reliable connected systems.

**Primary boards:** ESP32 / Arduino Mega / ESP32-CAM.

**Annual plan:** 28 core lectures (Term 1: 1–14, Term 2: 15–28) + 4 flexible reserve lectures; 70–90 minutes weekly. Lectures 1–7 cover electronics foundations (25% of core lectures); 8–28 cover modern electronics, programming, automation, robotics and IoT (75%).

[Master curriculum](../FRAMEWORK-AND-GUIDES/ELECTRONICS-ROBOTICS-CURRICULUM-CLASSES-5-TO-9.md)

## Term 1 — Analog Electronics & System Design

| Lecture | Module | Concept | What to teach | Components & boards | Practical project |
| --- | --- | --- | --- | --- | --- |
| 1–3 | Semiconductor & Magnetic Components | Efficient switching and magnetic energy | MOSFET operation, inductor, PWM, motor switching | IRLZ44N with suitable gate drive, inductor, diode, DC motor | Electronic motor speed controller |
| 4–5 | Analog Electronics | Amplification and comparison | Op-amp, comparator, reference voltage and sensor signals | LM358, LM393, potentiometer, LDR | Adjustable environmental alarm |
| 6–7 | Power Management | DC voltage conversion | Buck/boost conversion, efficiency, current limits and battery protection | LM2596, MT3608, protected battery pack | Portable power module |
| 8–10 | Advanced Microcontrollers | Multi-device communication | Arduino Mega, multiple inputs, UART, I2C and SPI | Arduino Mega, ESP32, sensors, OLED, level shifters where needed | Multi-sensor controller |
| 11–14 | Advanced IoT | Connected device networks | MQTT, multiple devices, dashboards and fault handling | ESP32 boards, DHT22, PIR, LDR | Smart classroom monitoring network |

## Term 2 — Robotics & Electronic Product Development

| Lecture | Module | Concept | What to teach | Components & boards | Practical project |
| --- | --- | --- | --- | --- | --- |
| 15–17 | Autonomous Robotics | Feedback and navigation | Line detection, motor correction, sensor calibration | IR sensor array, TB6612FNG, BO motors, ESP32 | Autonomous line-following robot |
| 18–19 | Camera Electronics | Digital image capture | Camera modules, image data and local streaming | ESP32-CAM, suitable power supply | Object inspection station |
| 20–22 | Smart Displays | Wireless information display | LED matrix, scrolling text, wireless updates and scheduling | ESP32, MAX7219 LED matrix, suitable level shifting and supply | Smart digital notice board |
| 23–24 | Fabrication | Permanent circuit construction | Soldering, perfboard, connectors and enclosure design | Perfboard, soldering tools, connectors | Smart device enclosure and circuit |
| 25–28 | School Innovation | Product development | System design, construction, reliability and improvement | Previously learned components | Custom smart school product |

**Reserve:** Use four additional sessions for prerequisite diagnostics, missed sessions, revision or unfinished projects. Reuse earlier components in new applications rather than repeating full lessons.

**Implementation:** Projects are planned educational prototypes, not completed or approved installations. Check actual stock, pinouts, power budgets and voltage compatibility before each session. Use protected low-voltage supplies, current-limiting resistors, suitable motor/servo power and common ground where required. No student mains wiring, exposed mains testing or lithium-cell assembly. Soldering and workshop tools require adult supervision. Real school connections require qualified adult installation, safety and reliability approval. Camera/recognition is optional, consent-based and restricted to demo models; do not collect student biometric records or use it for actual access control.
