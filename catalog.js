// Edit these public records to maintain the catalogue.
const DB = {
  "div": {
    "A": "Accessories",
    "R": "Robotics & drones",
    "M": "Machines & automation",
    "E": "Education & experiments"
  },
  "colors": [
    [
      "Ember Orange",
      "#ff620e"
    ],
    [
      "Lagoon Teal",
      "#008786"
    ],
    [
      "Lilac",
      "#d7abe8"
    ],
    [
      "Cobalt Blue",
      "#214ab4"
    ],
    [
      "Carbon Black",
      "#242427"
    ],
    [
      "Porcelain White",
      "#fafafa"
    ]
  ],
  "goods": [
    {
      "id": "pla",
      "name": "Cellio PLA Core",
      "cat": "Filament",
      "desc": "Classroom models, display pieces and first prototypes.",
      "hint": "Check spool clearance and the filament diameter your printer accepts. For a low-gloss finish, compare PLA Matte.",
      "spec": "1 kg · 1.75 mm",
      "price": 19.99,
      "colors": [
        3,
        1,
        4,
        5,
        2,
        0
      ],
      "opts": null,
      "img": "reel-3.webp"
    },
    {
      "id": "petg",
      "name": "Cellio PETG Tough",
      "cat": "Filament",
      "desc": "Workshop organisers, brackets and functional prototypes.",
      "hint": "Confirm that your build surface and printer profile support PETG. Test a small part for fit before a long run.",
      "spec": "1 kg · 1.75 mm",
      "price": 22.99,
      "colors": [
        1,
        0,
        3,
        4,
        5
      ],
      "opts": null,
      "img": "reel-1.webp"
    },
    {
      "id": "matte",
      "name": "Cellio PLA Matte",
      "cat": "Filament",
      "desc": "Presentation models, miniature architecture and decorative pieces with a soft, low-gloss surface.",
      "hint": "Ask for a colour sample if you need to match an existing print. Surface appearance depends on the print profile.",
      "spec": "1 kg · 1.75 mm",
      "price": 23.99,
      "colors": [
        2,
        4,
        5,
        0,
        1,
        3
      ],
      "opts": null,
      "img": "reel-2.webp"
    },
    {
      "id": "tpu",
      "name": "Cellio TPU 95A",
      "cat": "Filament",
      "desc": "Flexible grips, bumpers and protective sleeves.",
      "hint": "Check that the extruder and feed path support flexible filament. Include your feeder model in the quote.",
      "spec": "1 kg · 1.75 mm",
      "price": 32.99,
      "colors": [
        3,
        4,
        5
      ],
      "opts": null,
      "img": "reel-3.webp"
    },
    {
      "id": "cf",
      "name": "Cellio PA6-CF",
      "cat": "Filament",
      "desc": "Stiff jigs, fixture prototypes and tooling trials. Carbon-fibre reinforced nylon.",
      "hint": "Check for an abrasion-resistant nozzle, drying requirements and a suitable nylon profile. Request a grade data sheet before specifying a part.",
      "spec": "1 kg · 1.75 mm",
      "price": 59.99,
      "colors": [
        4
      ],
      "opts": null,
      "img": "reel-4.webp"
    },
    {
      "id": "bundle",
      "name": "Cellio PLA Colour Pack",
      "cat": "Bulk packs",
      "desc": "Choose five PLA Core spools in any combination. Repeat the pack for larger classroom or print-farm requests.",
      "hint": "Each pack has five spools. Add another pack separately to request a different colour mix.",
      "spec": "5 × 1 kg · 1.75 mm",
      "price": 89.99,
      "colors": null,
      "opts": null,
      "img": "spectrum.webp"
    },
    {
      "id": "plate",
      "name": "Textured PEI Build Plate",
      "cat": "Printer parts",
      "desc": "A removable textured print surface for compatible magnetic beds.",
      "hint": "Match the size, alignment tabs and bed type. Supply the exact printer model before ordering.",
      "spec": "Spring steel · Textured PEI",
      "price": 29.99,
      "colors": null,
      "opts": [
        "256 × 256 mm",
        "300 × 300 mm",
        "320 × 320 mm"
      ],
      "img": "plate.webp"
    },
    {
      "id": "hotend",
      "name": "Precision Hotend Kit",
      "cat": "Printer parts",
      "desc": "Replacement hotend for maintenance or a change in nozzle size.",
      "hint": "Nozzle diameter alone does not determine compatibility. Include printer make, model and revision.",
      "spec": "Three nozzle sizes",
      "price": 39.99,
      "colors": null,
      "opts": [
        "0.4 mm",
        "0.6 mm",
        "0.8 mm"
      ],
      "img": "hotend.webp"
    },
    {
      "id": "dryer",
      "name": "Cellio Dual Spool Dryer",
      "cat": "Equipment",
      "desc": "Filament conditioning for two spools. Select your destination for a power and plug compatibility check.",
      "hint": "Request voltage, certification, spool dimensions and supported drying range for your region.",
      "spec": "Dual spool · 2 bays",
      "price": 119.99,
      "colors": null,
      "opts": [
        "Canada",
        "United States",
        "India"
      ],
      "img": "dryer.webp"
    },
    {
      "id": "tt",
      "name": "BO motor & wheel pair",
      "cat": "Motion",
      "spec": "2 motors + 2 wheels",
      "desc": "Rover drivetrain. Confirm gearbox speed, mounting size and shaft fit.",
      "opts": null
    },
    {
      "id": "sg90",
      "name": "SG90 micro servo",
      "cat": "Motion",
      "spec": "9 g • positional",
      "desc": "Try a small gate or pointer. Confirm travel and connector orientation.",
      "opts": null
    },
    {
      "id": "hc",
      "name": "HC-SR04 ultrasonic sensor",
      "cat": "Sensors",
      "spec": "Distance sensing",
      "desc": "Measure obstacle distance. Confirm signal voltage compatibility with your controller.",
      "opts": null
    },
    {
      "id": "wire",
      "name": "Jumper wires",
      "cat": "Cables",
      "spec": "40 leads • 20 cm",
      "desc": "Temporary signal connections for breadboard experiments.",
      "opts": [
        "Male–female",
        "Male–male",
        "Female–female"
      ]
    },
    {
      "id": "bread",
      "name": "Half-size breadboard",
      "cat": "Hardware",
      "spec": "400 points",
      "desc": "Test a circuit before soldering. Check the power rail layout.",
      "opts": null
    },
    {
      "id": "screws",
      "name": "M3 socket screws",
      "cat": "Hardware",
      "spec": "10 screws • stainless",
      "desc": "Fasten enclosures and brackets. Choose a length under the head.",
      "opts": [
        "6 mm",
        "8 mm",
        "10 mm",
        "12 mm",
        "16 mm",
        "20 mm",
        "25 mm",
        "30 mm"
      ]
    },
    {
      "id": "nut",
      "name": "M3 hex nuts",
      "cat": "Hardware",
      "spec": "25 pieces",
      "desc": "Fit a printed nut trap. Confirm the width across flats.",
      "opts": null
    },
    {
      "id": "insert",
      "name": "M3 brass inserts",
      "cat": "Hardware",
      "spec": "100 pieces • 5.7 mm",
      "desc": "Reusable threads for printed housings. Test the pilot hole first.",
      "opts": null
    },
    {
      "id": "motor",
      "name": "28BYJ-48 and driver",
      "cat": "Motion",
      "spec": "5 V • ULN2003",
      "desc": "A geared stepper and matching driver for slow, indexed motion.",
      "opts": null
    },
    {
      "id": "uno",
      "name": "Arduino UNO R3",
      "cat": "Boards",
      "spec": "Controller",
      "desc": "USB controller for classroom sensors and the optical counter.",
      "opts": null
    },
    {
      "id": "ir",
      "name": "IR break-beam pair",
      "cat": "Sensors",
      "spec": "Adafruit 2167",
      "desc": "Paired optical transmitter and receiver for the batch counter.",
      "opts": null
    },
    {
      "id": "usb",
      "name": "USB data lead",
      "cat": "Cables",
      "spec": "USB-A to USB-B",
      "desc": "Programming cable for the UNO R3. Tell us which computer port you have.",
      "opts": null
    },
    {
      "id": "tie",
      "name": "Nylon cable ties",
      "cat": "Hardware",
      "spec": "25 ties • 2.5 mm",
      "desc": "Secure small modules to a printed deck or stand.",
      "opts": [
        "120 mm",
        "150 mm",
        "180 mm"
      ]
    },
    {
      "id": "plug",
      "name": "Prewired JST-PH pair",
      "cat": "Cables",
      "spec": "2 pin • 2 mm",
      "desc": "For removable low-voltage connections. Confirm polarity before use.",
      "opts": null
    },
    {
      "id": "pivot",
      "name": "Lever pivot pack",
      "cat": "Hardware",
      "spec": "1 M4 pivot set",
      "desc": "One partially threaded M4 × 25 mm bolt, three flat washers and a nylon locknut.",
      "opts": null
    },
    {
      "id": "case",
      "name": "Controller enclosure",
      "cat": "Accessories",
      "spec": "Custom fit",
      "desc": "A nonconductive case for your board. Include the board revision and cable clearance.",
      "opts": null
    },
    {
      "id": "temp",
      "name": "BME280 sensor module",
      "cat": "Sensors",
      "spec": "Environmental sensing",
      "desc": "Compare temperature, humidity and pressure during an experiment.",
      "opts": null
    },
    {
      "id": "power",
      "name": "Empty AA battery holder",
      "cat": "Hardware",
      "spec": "4 cells • wired",
      "desc": "Battery holder with leads. Cells excluded. Check the required voltage.",
      "opts": null
    },
    {
      "id": "micro",
      "name": "Mini breadboard",
      "cat": "Hardware",
      "spec": "170 points",
      "desc": "A compact prototyping surface for a small circuit.",
      "opts": null
    },
    {
      "id": "pads",
      "name": "Adhesive mounting pads",
      "cat": "Hardware",
      "spec": "1 pair",
      "desc": "Two equal pads to hold a pair of matched sensor modules.",
      "opts": null
    },
    {
      "id": "b01",
      "name": "Waveshare ESP32-S3-Touch-AMOLED-1.64",
      "cat": "Boards",
      "family": "Display",
      "spec": "280 × 456 touch AMOLED and motion sensor",
      "desc": "USB desktop companion with a Cellio stand.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/ESP32-S3-Touch-AMOLED-1.64.htm",
      "div": "Accessories"
    },
    {
      "id": "b02",
      "name": "Waveshare ESP32-S3-Touch-AMOLED-1.32",
      "cat": "Boards",
      "family": "Display",
      "spec": "Round 466 × 466 AMOLED with touch",
      "desc": "Circular focus timer or desk companion.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/esp32-s3-touch-amoled-1.32.htm",
      "div": "Accessories"
    },
    {
      "id": "b03",
      "name": "Waveshare ESP32-S3-Touch-LCD-2.8",
      "cat": "Boards",
      "family": "Display",
      "spec": "240 × 320 colour LCD and touch",
      "desc": "M09 local count and reset screen.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/esp32-s3-touch-lcd-2.8.htm",
      "div": "Machines"
    },
    {
      "id": "b04",
      "name": "Waveshare ESP32-S3-Touch-LCD-4.3",
      "cat": "Boards",
      "family": "Display",
      "spec": "800 × 480 panel with a touch option",
      "desc": "Packing station with large batch buttons.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/esp32-s3-touch-lcd-4.3.htm?sku=25948",
      "div": "Machines"
    },
    {
      "id": "b05",
      "name": "Waveshare ESP32-S3-Touch-LCD-7",
      "cat": "Boards",
      "family": "Display",
      "spec": "Large 800 × 480 machine interface",
      "desc": "Workshop production and queue display.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/esp32-s3-touch-lcd-7.htm?sku=27078",
      "div": "Machines"
    },
    {
      "id": "b06",
      "name": "Waveshare ESP32-P4-WIFI6-Touch-LCD-7B",
      "cat": "Boards",
      "family": "Display",
      "spec": "1024 × 600 display, ESP32-P4 and C6",
      "desc": "Machine dashboard with an inspection preview.",
      "hint": "Board or kit • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/product/iot-communication/short-range-wireless/esp32-p4-wifi6-touch-lcd-7b.htm",
      "div": "Machines"
    },
    {
      "id": "b07",
      "name": "M5Stack Dial v1.1",
      "cat": "Boards",
      "family": "Display",
      "spec": "Rotary encoder with round touchscreen, buzzer and RFID",
      "desc": "M08 manual angle selector or M09 batch preset knob.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/m5stack-dial-v1-1",
      "div": "Machines"
    },
    {
      "id": "b08",
      "name": "M5Stack CoreS3 V1B",
      "cat": "Boards",
      "family": "Display",
      "spec": "Touch, camera, dual microphones and speaker in one controller",
      "desc": "Voice-enabled Cellio desk terminal with local AI on a PC.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/m5stack-cores3-esp32s3-iot-development-kit-v1b",
      "div": "Accessories"
    },
    {
      "id": "b09",
      "name": "M5Stack Din Meter v1.1",
      "cat": "Boards",
      "family": "Display",
      "spec": "Compact panel controller with display and encoder",
      "desc": "Flush-mounted job tally and set-point selector.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/m5stack-din-meter-v1-1-with-m5stamps3a",
      "div": "Machines"
    },
    {
      "id": "b10",
      "name": "M5Stack Cardputer-Adv",
      "cat": "Boards",
      "family": "Display",
      "spec": "Pocket computer with keyboard and 1.14-inch LCD",
      "desc": "Portable bin lookup and inventory entry.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/m5stack-cardputer-adv-version-esp32-s3",
      "div": "Machines"
    },
    {
      "id": "b11",
      "name": "LILYGO T-Display S3 AMOLED",
      "cat": "Boards",
      "family": "Display",
      "spec": "Compact ESP32-S3 AMOLED display",
      "desc": "PC resource monitor or meeting timer.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://lilygo.cc/products/t-display-s3-amoled",
      "div": "Accessories"
    },
    {
      "id": "b12",
      "name": "LILYGO T-Display S3 Pro",
      "cat": "Boards",
      "family": "Display",
      "spec": "ESP32-S3 touchscreen with a handheld format",
      "desc": "Handheld rover status console.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://lilygo.cc/products/t-display-s3-pro",
      "div": "Robotics"
    },
    {
      "id": "b13",
      "name": "M5Stack Atom VoiceS3R",
      "cat": "Boards",
      "family": "Voice",
      "spec": "Compact Wi-Fi voice controller with microphone and speaker",
      "desc": "Push-to-talk desktop assistant.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/atom-echos3r-smart-speaker-dev-kit",
      "div": "Accessories"
    },
    {
      "id": "b14",
      "name": "M5Stack AtomS3R AI Chatbot Kit V1B",
      "cat": "Boards",
      "family": "Voice",
      "spec": "AtomS3R controller plus voice base and audio codec",
      "desc": "Mini talking desk companion.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/atoms3r-ai-chatbot-kit-8mb-psram-v1b",
      "div": "Accessories"
    },
    {
      "id": "b15",
      "name": "M5Stack M5StickS3",
      "cat": "Boards",
      "family": "Display",
      "spec": "Tiny LCD, motion sensing, buttons and audio",
      "desc": "Handheld motion lab and gesture remote.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/m5sticks3-esp32s3-mini-iot-dev-kit",
      "div": "Education"
    },
    {
      "id": "b16",
      "name": "M5Stack Core Ink",
      "cat": "Boards",
      "family": "E-paper",
      "spec": "1.54-inch e-paper ESP32 module",
      "desc": "Reusable parts-bin label.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/m5stack-esp32-core-ink-development-kit1-54-elnk-display",
      "div": "Accessories"
    },
    {
      "id": "b17",
      "name": "LILYGO T5 4.7-inch e-Paper",
      "cat": "Boards",
      "family": "E-paper",
      "spec": "Large low-refresh e-paper panel",
      "desc": "Calendar, order backlog or inventory shelf display.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://lilygo.cc/products/t5-4-7-inch-e-paper-v2-3",
      "div": "Accessories"
    },
    {
      "id": "b18",
      "name": "Seeed Studio reTerminal E1001",
      "cat": "Boards",
      "family": "E-paper",
      "spec": "7.5-inch monochrome dashboard with a visual layout tool",
      "desc": "Print-farm job queue or classroom timetable.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.seeedstudio.com/reTerminal-E1001-p-6534.html",
      "div": "Machines"
    },
    {
      "id": "b19",
      "name": "Seeed Studio reSpeaker Lite Voice Assistant Kit",
      "cat": "Boards",
      "family": "Voice",
      "spec": "Two microphones, controller option, speaker and case",
      "desc": "Local voice interface for a computer.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.seeedstudio.com/ReSpeaker-Lite-Voice-Assistant-Kit-Full-Kit-of-2-Mic-Array-pre-soldered-XIAO-ESP32S3-Mono-Enclosed-Speaker-and-Enclosure.html",
      "div": "Accessories"
    },
    {
      "id": "b20",
      "name": "Adafruit ESP32-S3 Reverse TFT Feather",
      "cat": "Boards",
      "family": "Display",
      "spec": "Colour display facing away from expansion headers",
      "desc": "Plug-in science instrument.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/5691",
      "div": "Education"
    },
    {
      "id": "b21",
      "name": "Seeed Studio XIAO ESP32S3 Sense",
      "cat": "Boards",
      "family": "Vision",
      "spec": "Compact camera, microphone and card expansion board",
      "desc": "R03 rover camera or M08 photography trigger.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.seeedstudio.com/XIAO-ESP32S3-Sense-p-5639.html",
      "div": "Robotics"
    },
    {
      "id": "b22",
      "name": "M5Stack AtomS3R-CAM",
      "cat": "Boards",
      "family": "Vision",
      "spec": "Packaged ESP32-S3 camera with motion sensing",
      "desc": "Fixed-angle robot camera module.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/atoms3r-camera-kit",
      "div": "Robotics"
    },
    {
      "id": "b23",
      "name": "M5Stack UnitV2 GC2145",
      "cat": "Boards",
      "family": "Vision",
      "spec": "Self-contained Linux AI camera",
      "desc": "Check that a packing tray contains the right parts.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/unitv2-ai-camera-gc2145",
      "div": "Machines"
    },
    {
      "id": "b24",
      "name": "OpenMV Cam RT1062",
      "cat": "Boards",
      "family": "Vision",
      "spec": "Programmable embedded camera with MicroPython tools",
      "desc": "Line-following or colour-blob robot vision.",
      "hint": "Board or kit • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://openmv.io/products/openmv-cam-rt",
      "div": "Robotics"
    },
    {
      "id": "b25",
      "name": "OpenMV N6",
      "cat": "Boards",
      "family": "Vision",
      "spec": "Embedded camera with a neural accelerator",
      "desc": "Visual inspection for repeated moulded or printed parts.",
      "hint": "Board or kit • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://openmv.io/products/openmv-n6",
      "div": "Machines"
    },
    {
      "id": "b26",
      "name": "Arduino Nicla Vision",
      "cat": "Boards",
      "family": "Vision",
      "spec": "Tiny camera board with onboard motion and distance sensing",
      "desc": "Edge vision and distance experiment.",
      "hint": "Board or kit • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://store.arduino.cc/products/nicla-vision",
      "div": "Education"
    },
    {
      "id": "b27",
      "name": "DFRobot HUSKYLENS 2",
      "cat": "Boards",
      "family": "Vision",
      "spec": "Vision sensor with local AI processing and custom model support",
      "desc": "Trainable parts sorting demonstrator.",
      "hint": "Vision module • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.dfrobot.com/product-2995.html",
      "div": "Machines"
    },
    {
      "id": "b28",
      "name": "DFRobot HUSKYLENS K210",
      "cat": "Boards",
      "family": "Vision",
      "spec": "On-device training, screen and serial or I²C output",
      "desc": "Teach a robot to follow a colour or tag.",
      "hint": "Vision module • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.dfrobot.com/product-1922.html",
      "div": "Education"
    },
    {
      "id": "b29",
      "name": "Raspberry Pi Zero 2 W",
      "cat": "Boards",
      "family": "Linux",
      "spec": "Small Wi-Fi Linux computer",
      "desc": "Low-cost USB dashboard bridge or camera gateway.",
      "hint": "Linux computer • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/",
      "div": "Accessories"
    },
    {
      "id": "b30",
      "name": "Raspberry Pi Raspberry Pi 5",
      "cat": "Boards",
      "family": "Linux",
      "spec": "Linux computer with camera, display and high-speed expansion",
      "desc": "Local multi-camera inspection hub.",
      "hint": "Linux computer • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.raspberrypi.com/products/raspberry-pi-5/",
      "div": "Machines"
    },
    {
      "id": "b31",
      "name": "Raspberry Pi Pico 2 W",
      "cat": "Boards",
      "family": "Controller",
      "spec": "RP2350 microcontroller with wireless connectivity",
      "desc": "M09 wireless count logger.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.raspberrypi.com/products/raspberry-pi-pico-2/",
      "div": "Machines"
    },
    {
      "id": "b32",
      "name": "Arduino Nano ESP32 with headers",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Small ESP32-S3 board with ready-fitted headers",
      "desc": "Plug-in rover controller for a breadboard kit.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://store.arduino.cc/products/nano-esp32-with-headers",
      "div": "Robotics"
    },
    {
      "id": "b33",
      "name": "Arduino UNO R4 WiFi",
      "cat": "Boards",
      "family": "Controller",
      "spec": "UNO form factor, LED matrix and Wi-Fi",
      "desc": "M09 networked counter with a local status indicator.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://store.arduino.cc/products/uno-r4-wifi",
      "div": "Machines"
    },
    {
      "id": "b34",
      "name": "Arduino Nano R4",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Compact Renesas controller with a real-time clock",
      "desc": "Wired batch timer and data recorder.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://store.arduino.cc/products/nano-r4",
      "div": "Machines"
    },
    {
      "id": "b35",
      "name": "Seeed Studio XIAO nRF52840 Sense",
      "cat": "Boards",
      "family": "Sensor",
      "spec": "Bluetooth LE, microphone and motion sensor",
      "desc": "Motion classifier for a balance or vibration lesson.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.seeedstudio.com/Seeed-XIAO-BLE-Sense-nRF52840-p-5253.html",
      "div": "Education"
    },
    {
      "id": "b36",
      "name": "Seeed Studio XIAO ESP32C6",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Wi-Fi 6, BLE and 802.15.4 radio platform",
      "desc": "Connected shelf button or smart desk switch.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C6-p-5884.html",
      "div": "Accessories"
    },
    {
      "id": "b37",
      "name": "Seeed Studio XIAO RP2350",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Tiny RP2350 controller for wired projects",
      "desc": "Compact cord winder controller or USB button pad.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.seeedstudio.com/Seeed-XIAO-RP2350-p-5944.html",
      "div": "Machines"
    },
    {
      "id": "b38",
      "name": "Adafruit Feather RP2040 RFM95 915 MHz",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Microcontroller with a long-range LoRa radio",
      "desc": "Workshop-to-shed inventory sensor experiment.",
      "hint": "Board or kit • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/5714",
      "div": "Machines"
    },
    {
      "id": "b39",
      "name": "Adafruit QT Py ESP32-S3 8 MB flash",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Compact Wi-Fi controller with STEMMA QT connector",
      "desc": "Desk occupancy indicator or room comfort monitor.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/5426",
      "div": "Accessories"
    },
    {
      "id": "b40",
      "name": "M5Stack AtomS3R V1B",
      "cat": "Boards",
      "family": "Display",
      "spec": "0.85-inch display and motion controller",
      "desc": "Mini machine status tile.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/atoms3r-dev-kit-with-0-85-inch-screen-8mb-psram-v1b",
      "div": "Machines"
    },
    {
      "id": "b41",
      "name": "Cytron Maker Pi RP2040",
      "cat": "Boards",
      "family": "Motion",
      "spec": "Dual DC motor driver, four servo ports and seven Grove ports",
      "desc": "R03 two-wheel rover or M08 stepper demonstration.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.cytron.io/c-raspberry-pi-display/p-maker-pi-rp2040-simplifying-robotics-with-raspberry-pi-rp2040",
      "div": "Robotics"
    },
    {
      "id": "b42",
      "name": "Cytron Maker Nano RP2040",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Nano-size RP2040 board with onboard learning aids",
      "desc": "Portable coding and wiring practice kit.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.cytron.io/c-development-tools/p-maker-nano-rp2040-simplifying-projects-with-raspberry-pi-rp2040",
      "div": "Education"
    },
    {
      "id": "b43",
      "name": "Cytron Maker UNO",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Arduino-compatible training board with indicator LEDs and buzzer",
      "desc": "First electronics lab for teachers.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.cytron.io/c-electronic-components/c-wire-cable/p-maker-uno-simplifying-arduino-for-education",
      "div": "Education"
    },
    {
      "id": "b44",
      "name": "Pololu Romi 32U4 Control Board",
      "cat": "Boards",
      "family": "Motion",
      "spec": "Chassis-specific controller with motor drivers",
      "desc": "Classroom mobile robot and odometry platform.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.pololu.com/product/3544",
      "div": "Robotics"
    },
    {
      "id": "b45",
      "name": "Pololu 3pi+ 2040 Control Board",
      "cat": "Boards",
      "family": "Motion",
      "spec": "Dedicated controller for the 3pi+ 2040 platform",
      "desc": "Line maze robot spare board.",
      "hint": "Board or kit • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.pololu.com/product/5006",
      "div": "Robotics"
    },
    {
      "id": "b46",
      "name": "Adafruit CRICKIT for Circuit Playground Express",
      "cat": "Boards",
      "family": "Expansion",
      "spec": "Creative robotics expansion for a compatible host",
      "desc": "Motorized cam and follower classroom project.",
      "hint": "Host required • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/3093",
      "div": "Education"
    },
    {
      "id": "b47",
      "name": "Adafruit PCA9685 16-channel servo driver",
      "cat": "Boards",
      "family": "Expansion",
      "spec": "I²C PWM expansion for up to 16 servo signals",
      "desc": "Multi-joint arm controller expansion.",
      "hint": "Host required • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/815",
      "div": "Robotics"
    },
    {
      "id": "b48",
      "name": "SparkFun Dual TB6612FNG with headers",
      "cat": "Boards",
      "family": "Expansion",
      "spec": "Two-channel DC motor driver with headers",
      "desc": "Motor expansion for Nano or Pico rovers.",
      "hint": "Host required • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.sparkfun.com/sparkfun-motor-driver-dual-tb6612fng-with-headers.html",
      "div": "Robotics"
    },
    {
      "id": "b49",
      "name": "DFRobot Romeo ESP32-S3",
      "cat": "Boards",
      "family": "Motion",
      "spec": "Wi-Fi robot control with motor drivers and camera support",
      "desc": "Wireless R03 upgrade and camera rover.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.dfrobot.com/product-2743.html",
      "div": "Robotics"
    },
    {
      "id": "b50",
      "name": "M5Stack ATOMIC Motion Base v1.2",
      "cat": "Boards",
      "family": "Expansion",
      "spec": "Atom base with four servo and two DC motor interfaces",
      "desc": "Small robot arm or motor test fixture.",
      "hint": "Host required • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/atomic-motion-base-v1-2-with-power-monitor",
      "div": "Robotics"
    },
    {
      "id": "b51",
      "name": "Adafruit Circuit Playground Express",
      "cat": "Boards",
      "family": "Education",
      "spec": "All-in-one light, sound, motion and touch activities",
      "desc": "Five-experiment starter lab.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/3333",
      "div": "Education"
    },
    {
      "id": "b52",
      "name": "Adafruit Circuit Playground Bluefruit",
      "cat": "Boards",
      "family": "Education",
      "spec": "BLE-enabled circular board with onboard learning sensors",
      "desc": "Wireless motion and sound lesson.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/4333",
      "div": "Education"
    },
    {
      "id": "b53",
      "name": "micro:bit BBC micro:bit V2 Single",
      "cat": "Boards",
      "family": "Education",
      "spec": "LED matrix, buttons, motion, microphone and speaker",
      "desc": "Classroom reaction timer and tilt game.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://microbit.org/buy/bbc-microbit-single/",
      "div": "Education"
    },
    {
      "id": "b54",
      "name": "Arduino Nano 33 BLE Sense Rev2 with headers",
      "cat": "Boards",
      "family": "Sensor",
      "spec": "BLE plus motion, audio and environmental sensing",
      "desc": "Gesture recognition or machine sound experiment.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://store.arduino.cc/products/nano-33-ble-sense-rev2-with-headers",
      "div": "Education"
    },
    {
      "id": "b55",
      "name": "Arduino Nicla Sense ME",
      "cat": "Boards",
      "family": "Sensor",
      "spec": "Compact motion and environmental sensor fusion",
      "desc": "Bench vibration trend monitor.",
      "hint": "Board or kit • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://store.arduino.cc/products/nicla-sense-me",
      "div": "Machines"
    },
    {
      "id": "b56",
      "name": "Arduino Nano Matter",
      "cat": "Boards",
      "family": "Controller",
      "spec": "Matter-over-Thread and BLE prototyping platform",
      "desc": "Smart home desk button.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://store.arduino.cc/products/nano-matter",
      "div": "Accessories"
    },
    {
      "id": "b57",
      "name": "Adafruit CLUE nRF52840 Express",
      "cat": "Boards",
      "family": "Sensor",
      "spec": "Colour screen, BLE and integrated sensors",
      "desc": "Handheld environment and motion lab.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/4500",
      "div": "Education"
    },
    {
      "id": "b58",
      "name": "Adafruit FunHouse ESP32-S2",
      "cat": "Boards",
      "family": "Sensor",
      "spec": "Wi-Fi display board with environmental sensors",
      "desc": "Room comfort and desk dashboard.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.adafruit.com/product/4985",
      "div": "Accessories"
    },
    {
      "id": "b59",
      "name": "Seeed Studio Wio Terminal",
      "cat": "Boards",
      "family": "Display",
      "spec": "Colour display, joystick, wireless and Grove expansion",
      "desc": "Portable menu-driven sensor laboratory.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.seeedstudio.com/Wio-Terminal-p-4509.html",
      "div": "Education"
    },
    {
      "id": "b60",
      "name": "M5Stack CoreMP135",
      "cat": "Boards",
      "family": "Linux",
      "spec": "Linux controller with industrial communication interfaces",
      "desc": "Workshop telemetry gateway.",
      "hint": "Linux computer • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://shop.m5stack.com/products/m5stack-coremp135-w-stm32mp135d",
      "div": "Machines"
    },
    {
      "id": "b61",
      "name": "Waveshare ESP32-S3-Touch-LCD-1.28",
      "cat": "Boards",
      "family": "Display",
      "spec": "Round LCD, capacitive touch and motion sensing",
      "desc": "Round focus timer with tilt gestures.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/esp32-s3-touch-lcd-1.28.htm",
      "div": "Accessories"
    },
    {
      "id": "b62",
      "name": "Waveshare ESP32-S3-Touch-AMOLED-2.06",
      "cat": "Boards",
      "family": "Display",
      "spec": "410 × 502 touch AMOLED with a dual microphone array",
      "desc": "Push-to-talk wearable display.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/product/esp32-s3-touch-amoled-2.06.htm",
      "div": "Accessories"
    },
    {
      "id": "b63",
      "name": "Waveshare ESP32-S3-Knob-Touch-LCD-1.8",
      "cat": "Boards",
      "family": "Display",
      "spec": "Round touch display with physical rotary input",
      "desc": "PC volume dial or productivity control.",
      "hint": "Board or kit • Easy integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/esp32-s3-knob-touch-lcd-1.8.htm",
      "div": "Accessories"
    },
    {
      "id": "b64",
      "name": "LILYGO T-Watch S3",
      "cat": "Boards",
      "family": "Display",
      "spec": "Programmable smartwatch with wireless and LoRa options",
      "desc": "Field reminder and check-in watch.",
      "hint": "Board or kit • Advanced integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://lilygo.cc/en-us/products/t-watch-s3",
      "div": "Accessories"
    },
    {
      "id": "b65",
      "name": "Waveshare ESP32-S3-Touch-AMOLED-1.75",
      "cat": "Boards",
      "family": "Display",
      "spec": "466 × 466 round AMOLED and dual microphones",
      "desc": "Round voice dashboard for Cellio.",
      "hint": "Board or kit • Medium integration. Check the board revision, connectors and supply requirements before designing the enclosure.",
      "url": "https://www.waveshare.com/esp32-s3-touch-amoled-1.75.htm",
      "div": "Accessories"
    },
    {
      "id": "A21",
      "name": "Reception card stand",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Keep appointment or business cards within reach on a reception desk. A fluted front lip and tall back support a stack up to 20 mm deep. Cards are supplied by the customer.",
      "spec": "1 stand",
      "price": 18,
      "img": "A21.jpg",
      "hint": "For indoor use away from hot surfaces."
    },
    {
      "id": "A01",
      "name": "Three-pocket repair tray",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Separate three sets of screws during disassembly and park a small tool in the long channel. The rounded pocket floors help fingers reach the last screw. For cool, dry parts.",
      "spec": "1 tray",
      "price": 19,
      "img": "A01.jpg",
      "hint": "For indoor use away from hot surfaces."
    },
    {
      "id": "A33",
      "name": "Reusable place-card set",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Seat six guests with matching fluted bases. Swap the paper names between events and reuse the bases. Each base measures about 40 mm across.",
      "spec": "6 bases and 6 guest cards",
      "price": 26,
      "img": "A33.jpg",
      "hint": "For indoor use away from hot surfaces."
    },
    {
      "id": "A22",
      "name": "Landscape phone and pen dock",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Two pen wells and a 16 mm phone channel keep a desk organized. Designed for landscape viewing. Check the total case thickness including camera bumps. Phone and pens are excluded.",
      "spec": "1 dock",
      "price": 28,
      "img": "A22.jpg",
      "hint": "For indoor use away from hot surfaces."
    },
    {
      "id": "A27",
      "name": "Wrapped tea station",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Stand individually sealed tea envelopes upright and reach the front packet through the scoop opening. The rounded interior is 72 × 92 mm. Use at room temperature with wrapped products only.",
      "spec": "1 caddy",
      "price": 20,
      "img": "A27.jpg",
      "hint": "For indoor use away from hot surfaces."
    },
    {
      "id": "R01",
      "name": "Micro-servo bench carriers",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Two bench pockets for organizing micro servos during layout and measurement. Each recess is 23.8 × 13.2 mm and 14 mm deep. The 7 mm side opening routes the lead. These are loose bench holders.",
      "spec": "2 carriers",
      "price": 12,
      "img": "R01.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems."
    },
    {
      "id": "R04",
      "name": "Distance sensor bench stand",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Position a small sensor PCB upright on the bench for repeated distance readings. A shallow front lip supports the lower edge and four open slots give a choice of tie positions. The clear ledge depth is 5.5 mm.",
      "spec": "1 stand",
      "price": 15,
      "img": "R04.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems."
    },
    {
      "id": "R08",
      "name": "Dual-zone controller deck",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Route straps around two protected modules on a 142 × 92 mm deck. Four 4 mm mounting holes sit on a 126 × 76 mm pattern. Slots allow access from either side.",
      "spec": "1 deck",
      "price": 22,
      "img": "R08.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems."
    },
    {
      "id": "R02",
      "name": "Drone motor service bench",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Three round wells with 28, 32 and 36 mm diameters hold removed motors during service. Each well includes shaft clearance, a lead opening and a separate screw pocket. For disconnected bench work only.",
      "spec": "1 service tray",
      "price": 24,
      "img": "R02.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems."
    },
    {
      "id": "R03",
      "name": "Two-wheel rover frame kit",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Build a rolling chassis around a slotted 94 × 150 mm deck. Includes a passive rear skid and six ties. Select the skid after measuring wheel geometry. This mechanical frame excludes motors, wheels, power and controls.",
      "spec": "1 deck, 1 selected skid and 6 ties",
      "price": 29,
      "img": "R03.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems.",
      "opts": [
        "Confirm skid height with lab",
        "40 mm skid",
        "42 mm skid",
        "44 mm skid"
      ]
    },
    {
      "id": "M01",
      "name": "Carton label alignment jig",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Register a 50 × 25 mm label against a square carton corner. Two fences locate the guide. The 51 × 26 mm opening begins 10 mm from each registered edge. Labels are excluded.",
      "spec": "1 corner guide",
      "price": 29,
      "img": "M01.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use."
    },
    {
      "id": "M02",
      "name": "Ten-pocket M3 nut counter",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Count a batch of ten compatible hex nuts by filling two rows of five pockets. Each pocket is 7.3 mm across and 2.1 mm deep. Designed for one verified nut size at a time. Hardware excluded.",
      "spec": "1 counting paddle",
      "price": 18,
      "img": "M02.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use."
    },
    {
      "id": "M08",
      "name": "12-position photo turntable",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Photograph a small item from twelve positions spaced 30° apart. Turn the 140 mm disc by hand and locate the next position with the removable pin. Intended for lightweight tabletop samples.",
      "spec": "1 base, 1 platter and 1 removable pin",
      "price": 39,
      "img": "M08.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use."
    },
    {
      "id": "M05",
      "name": "Hand-cranked cord winder",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Wind short lengths of soft, disconnected cord around a 34 mm core. A removable top flange gives access to the winding. Hand operation only. Cord excluded.",
      "spec": "1 base, 1 drum and 1 crank lid",
      "price": 39,
      "img": "M05.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use."
    },
    {
      "id": "M09",
      "name": "USB optical batch counter",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Count separated, opaque items crossing a single beam. Read the running total over a USB serial connection. Requires a computer. Counts interruptions in either direction and resets on power loss. No built-in screen.",
      "spec": "1 assembled test lane with electronics and firmware",
      "price": 119,
      "img": "M09.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use."
    },
    {
      "id": "E01",
      "name": "Two-speed gear lab",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Explore direction and speed with lift-off 18- and 36-tooth gears. Students predict how far the second gear will turn, then verify their answer by hand. Supervised tabletop activity.",
      "spec": "1 base, 2 gears and worksheet",
      "price": 32,
      "img": "E01.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children."
    },
    {
      "id": "E12",
      "name": "Clearance and fit lab",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Find the first opening that accepts a 12 mm key. Six square sockets increase in 0.2 mm steps to show how manufacturing variation changes real fit. This is a learning tool, not a calibrated gauge.",
      "spec": "1 six-socket board, 1 key and worksheet",
      "price": 19,
      "img": "E12.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children."
    },
    {
      "id": "E07",
      "name": "Cam and follower lab",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Compare two eccentric cams and measure how rotation becomes linear motion. Students provide gentle return pressure to keep the sliding follower in contact. Uses hand power only.",
      "spec": "1 guide, 2 cams, 1 follower and worksheet",
      "price": 34,
      "img": "E07.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children."
    },
    {
      "id": "E02",
      "name": "Paper bridge challenge",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Build flat and folded paper bridges across a repeatable span. Add the same light loads to each and measure the centre drop. Includes two reusable supports and a small loading cup.",
      "spec": "2 abutments, 1 cup, 6 paper strips, 10 clips and worksheet",
      "price": 39,
      "img": "E02.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children."
    },
    {
      "id": "E09",
      "name": "Lever and balance lab",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Move equal clips across four distances on either side of the pivot to explore balance. Hole centres are spaced by 22 mm. An instructor assembles the pivot before use.",
      "spec": "1 stand base, 1 upright, 1 beam, pivot hardware, 8 clips and worksheet",
      "price": 35,
      "img": "E09.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children."
    }
  ],
  "projects": [
    {
      "id": "A21",
      "name": "Reception card stand",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Keep appointment or business cards within reach on a reception desk. A fluted front lip and tall back support a stack up to 20 mm deep. Cards are supplied by the customer.",
      "spec": "1 stand",
      "price": 18,
      "img": "A21.jpg",
      "hint": "For indoor use away from hot surfaces.",
      "assembly": "Stand the tall rail at the back. Insert the actual business cards horizontally. Confirm the printed contact information sits above the 12 mm lip measured from the ledge.",
      "parts": [
        "1 × A21-Cards   (108 × 49 × 37 mm)"
      ],
      "extra": "No additional hardware.",
      "check": "Place 1, 10 and 30 of the buyer’s cards in turn. Withdraw the first card ten times. Pass if the holder stays upright and the contact line is visible.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": []
    },
    {
      "id": "A01",
      "name": "Three-pocket repair tray",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Separate three sets of screws during disassembly and park a small tool in the long channel. The rounded pocket floors help fingers reach the last screw. For cool, dry parts.",
      "spec": "1 tray",
      "price": 19,
      "img": "A01.jpg",
      "hint": "For indoor use away from hot surfaces.",
      "assembly": "Print face up. Inspect pocket floors for strings. Put screws from each step into a separate bowl and the driver bit in the long channel.",
      "parts": [
        "1 × A01-Sort   (158 × 80 × 16 mm)"
      ],
      "extra": "No additional hardware.",
      "check": "Use ten M3 screws per bowl and a short hex key. Retrieve all 30 without a trapped screw and check that the tray sits flat. Keep hot parts away.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": [
        "screws"
      ]
    },
    {
      "id": "A33",
      "name": "Reusable place-card set",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Seat six guests with matching fluted bases. Swap the paper names between events and reuse the bases. Each base measures about 40 mm across.",
      "spec": "6 bases and 6 guest cards",
      "price": 26,
      "img": "A33.jpg",
      "hint": "For indoor use away from hot surfaces.",
      "assembly": "Check your paper thickness against the slot. Try one card first. Fold the stock if necessary before preparing all six.",
      "parts": [
        "6 × A33-Place   (39.91 × 39.91 × 15 mm)"
      ],
      "extra": "6 card inserts cut to 85 × 42.5 mm, using a paper template. Choose stock with a tested combined thickness.",
      "check": "Leave a card in place for one hour. Remove and reinstall it ten times. Reject excessive lean, tearing or a loose fit. Check all names against the order.",
      "profile": "0.16 mm layers, 3 walls, 15% infill",
      "related": []
    },
    {
      "id": "A22",
      "name": "Landscape phone and pen dock",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Two pen wells and a 16 mm phone channel keep a desk organized. Designed for landscape viewing. Check the total case thickness including camera bumps. Phone and pens are excluded.",
      "spec": "1 dock",
      "price": 28,
      "img": "A22.jpg",
      "hint": "For indoor use away from hot surfaces.",
      "assembly": "Place the phone in front of the two wells. Use a cardboard substitute at the target thickness first. The 16 mm channel needs working clearance. Keep charging plugs clear.",
      "parts": [
        "1 × A22-Dock   (116 × 81 × 73 mm)"
      ],
      "extra": "No additional hardware.",
      "check": "On a protected surface, test an actual cased phone with empty wells and again with six pens. Tap each side ten times. Reject any rocking or tipping.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": []
    },
    {
      "id": "A27",
      "name": "Wrapped tea station",
      "cat": "Prototype kits",
      "div": "Accessories",
      "code": "A",
      "desc": "Stand individually sealed tea envelopes upright and reach the front packet through the scoop opening. The rounded interior is 72 × 92 mm. Use at room temperature with wrapped products only.",
      "spec": "1 caddy",
      "price": 20,
      "img": "A27.jpg",
      "hint": "For indoor use away from hot surfaces.",
      "assembly": "Set on a dry shelf away from hot equipment. Insert sealed packets with seams facing up. Wipe the exterior by hand. No loose food or dishwasher use.",
      "parts": [
        "1 × A27-Tea   (78 × 98 × 63 mm)"
      ],
      "extra": "No additional hardware.",
      "check": "Try the buyer’s widest packet and a full row. Remove ten packets individually. Reject any unit with seam snags, sharp edges or a distorted base.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": []
    },
    {
      "id": "R01",
      "name": "Micro-servo bench carriers",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Two bench pockets for organizing micro servos during layout and measurement. Each recess is 23.8 × 13.2 mm and 14 mm deep. The 7 mm side opening routes the lead. These are loose bench holders.",
      "spec": "2 carriers",
      "price": 12,
      "img": "R01.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems.",
      "assembly": "Measure the unpowered servo below the ears. Lower it into the pocket with the lead through the gap. Slide a paper strip beneath the lead to verify it is free. Check the 42 mm slot centres against the work surface.",
      "parts": [
        "2 × R01-Carrier   (56 × 28 × 17 mm)"
      ],
      "extra": "Servo and mounting hardware excluded.",
      "check": "Insert and remove the same servo ten times without forcing it. Check all wires and both carriers. No powered operation, load retention or aircraft use.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": [
        "sg90"
      ]
    },
    {
      "id": "R04",
      "name": "Distance sensor bench stand",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Position a small sensor PCB upright on the bench for repeated distance readings. A shallow front lip supports the lower edge and four open slots give a choice of tie positions. The clear ledge depth is 5.5 mm.",
      "spec": "1 stand",
      "price": 15,
      "img": "R04.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems.",
      "assembly": "Measure the PCB and solder joints. Stand a disconnected board on the ledge. Loop ties through the upper slots around bare outer board edges only. Trim tails flush. Leave optics, pins and components clear.",
      "parts": [
        "1 × R04-SensorStand   (72 × 48 × 42 mm)"
      ],
      "extra": "2 narrow 2.5 × 120 mm nylon ties. Sensor board excluded.",
      "check": "Reject if the board tips, touches a component under pressure or obscures a sensor. For a compatible module, compare readings with and without the stand at three distances under identical conditions.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": [
        "hc",
        "tie"
      ]
    },
    {
      "id": "R08",
      "name": "Dual-zone controller deck",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Route straps around two protected modules on a 142 × 92 mm deck. Four 4 mm mounting holes sit on a 126 × 76 mm pattern. Slots allow access from either side.",
      "spec": "1 deck",
      "price": 22,
      "img": "R08.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems.",
      "assembly": "Lay out two unpowered, enclosed modules. Route ties through the central and perimeter slots. Keep connectors accessible. Bare circuit boards need compatible insulating standoffs or separate cases.",
      "parts": [
        "1 × R08-BoardDeck   (142 × 92 × 4 mm)"
      ],
      "extra": "4 nylon ties, 2.5 × 150 mm. Electronics and standoffs excluded.",
      "check": "Verify retention with a gentle hand tug on each enclosure. Route all connectors twice. Reject board flex, blocked vents, exposed leads against the deck or sharp tie tails.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": [
        "b31",
        "tie"
      ]
    },
    {
      "id": "R02",
      "name": "Drone motor service bench",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Three round wells with 28, 32 and 36 mm diameters hold removed motors during service. Each well includes shaft clearance, a lead opening and a separate screw pocket. For disconnected bench work only.",
      "spec": "1 service tray",
      "price": 24,
      "img": "R02.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems.",
      "assembly": "Use a motor already removed from its aircraft, without its propeller or battery. Measure the outside diameter and shaft projection. Place in a larger matching recess. The 10 mm centre opening is through the base. Raise the tray if a projecting shaft would touch the worktop.",
      "parts": [
        "1 × R02-MotorBench   (144 × 72 × 18 mm)"
      ],
      "extra": "Motors and screws excluded.",
      "check": "Check wire clearance, shaft clearance and easy lift-out on each advertised motor size. Never run a motor in the tray. Reject any fit that bears on the shaft.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": [
        "screws"
      ]
    },
    {
      "id": "R03",
      "name": "Two-wheel rover frame kit",
      "cat": "Prototype kits",
      "div": "Robotics & drones",
      "code": "R",
      "desc": "Build a rolling chassis around a slotted 94 × 150 mm deck. Includes a passive rear skid and six ties. Select the skid after measuring wheel geometry. This mechanical frame excludes motors, wheels, power and controls.",
      "spec": "1 deck, 1 selected skid and 6 ties",
      "price": 29,
      "img": "R03.jpg",
      "hint": "Bench use only until tested. Check dimensions with the real hardware. Keep parts out of aircraft and safety-critical systems.",
      "opts": [
        "Confirm skid height with lab",
        "40 mm skid",
        "42 mm skid",
        "44 mm skid"
      ],
      "assembly": "Dry-fit two unpowered gearmotors below the deck at the end with edge notches. Orient wheel shafts outward. Fit two ties per motor through each side’s slots and edge notches. Measure underside-to-floor clearance with the wheels installed. Choose 40, 42 or 44 mm skid height. Fit the smooth flat skid end against the rear deck between the two slots 18 mm apart. Run two ties through the slots and around the recessed grooves, with heads on top.",
      "parts": [
        "1 × R03-RoverDeck   (94 × 150 × 4 mm)",
        "1 × R03-Skid42   (13 × 25 × 42 mm)"
      ],
      "extra": "6 nylon ties, 2.5 × 180 mm. Buyer supplies two compatible geared motors, matched wheels and control hardware.",
      "check": "Check that axles and wheels clear all straps. Push on a level surface for 1 m ten times. Reject if the deck is tilted, motors slip, ties rub the floor or wheels hit the deck. Revise the skid if required. Validate powered use separately.",
      "profile": "0.20 mm layers, 4 walls, 20% infill",
      "related": [
        "tt",
        "b41",
        "hc",
        "wire"
      ]
    },
    {
      "id": "M01",
      "name": "Carton label alignment jig",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Register a 50 × 25 mm label against a square carton corner. Two fences locate the guide. The 51 × 26 mm opening begins 10 mm from each registered edge. Labels are excluded.",
      "spec": "1 corner guide",
      "price": 29,
      "img": "M01.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use.",
      "assembly": "Print with fences up. Flip onto the carton with both fences against the sides. Hold the jig still. Place the label in the window using the same corner each time. Lift straight off.",
      "parts": [
        "1 × M01-LabelJig   (84 × 54 × 13 mm)"
      ],
      "extra": "Test with a 50 × 25 mm sample label and flat carton.",
      "check": "Compare 20 manual and 20 guided placements. Measure both offsets and time per carton. Aim for at least 19 of 20 guided samples within the customer’s agreed tolerance with no peeling. Never promise speed savings before testing.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": []
    },
    {
      "id": "M02",
      "name": "Ten-pocket M3 nut counter",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Count a batch of ten compatible hex nuts by filling two rows of five pockets. Each pocket is 7.3 mm across and 2.1 mm deep. Designed for one verified nut size at a time. Hardware excluded.",
      "spec": "1 counting paddle",
      "price": 18,
      "img": "M02.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use.",
      "assembly": "Measure across the nut corners and check thickness. Place one nut flat in every pocket. Remove extras, confirm all ten are occupied, and tip into a wide bag. Thin nuts and flanged nuts need separate checks.",
      "parts": [
        "1 × M02-CountTen   (112 × 40 × 5.4 mm)"
      ],
      "extra": "Supply your own test nuts and receiving bag.",
      "check": "Independently recount 20 consecutive bags. Require ten pieces in each and no lodged nuts. Check the buyer’s nut lot for stacked pairs or oversize pieces.",
      "profile": "0.16 mm layers, 3 walls, 15% infill",
      "related": [
        "nut"
      ]
    },
    {
      "id": "M08",
      "name": "12-position photo turntable",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Photograph a small item from twelve positions spaced 30° apart. Turn the 140 mm disc by hand and locate the next position with the removable pin. Intended for lightweight tabletop samples.",
      "spec": "1 base, 1 platter and 1 removable pin",
      "price": 39,
      "img": "M08.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use.",
      "assembly": "Start with both the base and platter. Set the platter over the centre post. Locate the base socket beside the rim notch. Align a platter hole, insert the pin and mark that position on the worktop. Pull the pin fully before each rotation. For each shot advance one hole and replace the pin.",
      "parts": [
        "1 × M08-Base   (124 × 123.94 × 12 mm)",
        "1 × M08-IndexPin   (12 × 12 × 17 mm)",
        "1 × M08-Platter   (139.96 × 139.98 × 6 mm)"
      ],
      "extra": "Optional thin nonslip feet under the base.",
      "check": "Test all 12 positions twice with an inexpensive sample. Inspect wobble, full pin engagement and return to the initial view. Reject a warped platter or binding post. Do not claim a load rating.",
      "profile": "0.20 mm layers, 4 walls, 20% infill",
      "related": []
    },
    {
      "id": "M05",
      "name": "Hand-cranked cord winder",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Wind short lengths of soft, disconnected cord around a 34 mm core. A removable top flange gives access to the winding. Hand operation only. Cord excluded.",
      "spec": "1 base, 1 drum and 1 crank lid",
      "price": 39,
      "img": "M05.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use.",
      "assembly": "Place the drum on the base pin with the large flange down. Fit the crank lid over the two drive pegs. Tuck a loose end into the flange slot without routing cord under the drum. Hold the base steady. Turn slowly while guiding the cord from a distance. Remove the lid to lift off the coil.",
      "parts": [
        "1 × M05-Base   (104 × 102 × 43 mm)",
        "1 × M05-Crank   (75.98 × 75.99 × 23 mm)",
        "1 × M05-Drum   (75.98 × 75.94 × 32.5 mm)"
      ],
      "extra": "Use one soft cord sample for validation.",
      "check": "With loose 2 mm craft cord, wind and remove a 1 m length ten times. Check peg wear, crank clearance, cord marking and snags. Stop on binding. Keep fingers clear. Do not wind powered cables or tensioned loads.",
      "profile": "0.20 mm layers, 4 walls, 20% infill",
      "related": []
    },
    {
      "id": "M09",
      "name": "USB optical batch counter",
      "cat": "Prototype kits",
      "div": "Machines & automation",
      "code": "M",
      "desc": "Count separated, opaque items crossing a single beam. Read the running total over a USB serial connection. Requires a computer. Counts interruptions in either direction and resets on power loss. No built-in screen.",
      "spec": "1 assembled test lane with electronics and firmware",
      "price": 119,
      "img": "M09.jpg",
      "hint": "Use on a stable bench. Keep fingers out of moving interfaces. Trial with low-value samples before use.",
      "assembly": "Print the lane. Request setup and firmware instructions with the assembled counter. Fix the sensors facing each other on the two 30 × 32 mm pads. Align the beam above the lane and below the top of the sample. Enclose the controller and secure cables outside the travel path.",
      "parts": [
        "1 × M09-CountingLane   (144 × 108 × 9 mm)"
      ],
      "extra": "1 Uno R3, 1 Adafruit 2167 IR pair, 1 USB data cable, 1 mini breadboard, jumper leads for 5 connections, 2 equal adhesive pads and insulated board case. Customer supplies computer.",
      "check": "Verify the LED and serial output first. Run three separate 100-item trials at the intended speed with at least 100 ms clear gaps. Require an exact manual match each time. Cover the beam for 5 seconds and require one increment only. Retest after reconnecting USB.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": [
        "uno",
        "ir",
        "usb",
        "micro",
        "wire",
        "case",
        "pads"
      ]
    },
    {
      "id": "E01",
      "name": "Two-speed gear lab",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Explore direction and speed with lift-off 18- and 36-tooth gears. Students predict how far the second gear will turn, then verify their answer by hand. Supervised tabletop activity.",
      "spec": "1 base, 2 gears and worksheet",
      "price": 32,
      "img": "E01.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children.",
      "assembly": "Place the 18-tooth gear on the left and the 36-tooth gear on the right with the circular markers visible. Mesh a tooth with a gap. Align the starting marks with a reference line on paper. Rotate gently, keeping hands out of the mesh.",
      "parts": [
        "1 × E01-Base   (146 × 88 × 13.8 mm)",
        "1 × E01-Gear18   (40 × 39.56 × 7 mm)",
        "1 × E01-Gear36   (76 × 76 × 7 mm)"
      ],
      "extra": "1 printed worksheet. A coloured pencil or removable marker helps track each gear.",
      "check": "Run 20 slow revolutions in each direction. Reject skipping, binding or cracked teeth. Two small-gear turns should give one opposite large-gear turn. Check the reverse experiment too.",
      "profile": "0.20 mm layers, 4 walls, 20% infill",
      "related": []
    },
    {
      "id": "E12",
      "name": "Clearance and fit lab",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Find the first opening that accepts a 12 mm key. Six square sockets increase in 0.2 mm steps to show how manufacturing variation changes real fit. This is a learning tool, not a calibrated gauge.",
      "spec": "1 six-socket board, 1 key and worksheet",
      "price": 19,
      "img": "E12.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children.",
      "assembly": "Print both pieces together at 100% scale. Remove loose strings without widening any opening. Start at the notched end and turn the key so its square section enters vertically. Stop at resistance.",
      "parts": [
        "1 × E12-Board   (150 × 38 × 10 mm)",
        "1 × E12-Key   (27 × 25 × 17 mm)"
      ],
      "extra": "1 printed worksheet. Classroom supplies a ruler or calipers.",
      "check": "Try every socket three times without force. Require the widest opening to pass and at least two distinguishable fit conditions. Record the first passing gap. A specific first opening is not guaranteed.",
      "profile": "0.16 mm layers, 3 walls, 15% infill",
      "related": []
    },
    {
      "id": "E07",
      "name": "Cam and follower lab",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Compare two eccentric cams and measure how rotation becomes linear motion. Students provide gentle return pressure to keep the sliding follower in contact. Uses hand power only.",
      "spec": "1 guide, 2 cams, 1 follower and worksheet",
      "price": 34,
      "img": "E07.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children.",
      "assembly": "Slide the follower between the guide rails with the broad shoe toward the post. Drop Cam4 on the post with its knob up. Push the follower lightly toward the rim at its far end and rotate the knob. Repeat with Cam9. Keep fingers away from the contact point.",
      "parts": [
        "1 × E07-Cam4   (49.99 × 49.99 × 17 mm)",
        "1 × E07-Cam9   (49.99 × 49.99 × 17 mm)",
        "1 × E07-Follower   (88 × 28 × 7 mm)",
        "1 × E07-Guide   (171 × 88 × 14 mm)"
      ],
      "extra": "1 printed worksheet, 1 paper ruler or classroom ruler.",
      "check": "Run ten cycles per cam. Check free travel, no pinches and continuous shoe contact. With a ruler, expect about 8 and 18 mm travel respectively. Investigate differences over 1 mm. Keep the guide horizontal.",
      "profile": "0.20 mm layers, 4 walls, 20% infill",
      "related": []
    },
    {
      "id": "E02",
      "name": "Paper bridge challenge",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Build flat and folded paper bridges across a repeatable span. Add the same light loads to each and measure the centre drop. Includes two reusable supports and a small loading cup.",
      "spec": "2 abutments, 1 cup, 6 paper strips, 10 clips and worksheet",
      "price": 39,
      "img": "E02.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children.",
      "assembly": "Place upright supports 150 mm centre to centre, leaving a 120 mm gap between the upper ledges. Lay a strip over both. Centre the cup. For the second trial fold a 10 mm flange up along each long edge, leaving a flat centre. Keep paper type and span fixed.",
      "parts": [
        "2 × E02-Abutment   (64 × 102 × 47 mm)",
        "1 × E02-LoadCup   (38 × 40 × 12 mm)"
      ],
      "extra": "6 identical paper strips 200 × 80 mm, 10 matching small paper clips, 1 worksheet. Classroom supplies ruler.",
      "check": "Check support stability and unobstructed paper movement. Trial the empty cup on each bridge. If it collapses immediately, use stiffer identical paper for both. Stop at first failure or ten clips. No heavy weights.",
      "profile": "0.20 mm layers, 3 walls, 15% infill",
      "related": []
    },
    {
      "id": "E09",
      "name": "Lever and balance lab",
      "cat": "Prototype kits",
      "div": "Education & experiments",
      "code": "E",
      "desc": "Move equal clips across four distances on either side of the pivot to explore balance. Hole centres are spaced by 22 mm. An instructor assembles the pivot before use.",
      "spec": "1 stand base, 1 upright, 1 beam, pivot hardware, 8 clips and worksheet",
      "price": 35,
      "img": "E09.jpg",
      "hint": "Instructor supervision required. Small parts and moving mechanisms. Keep out of reach of young children.",
      "assembly": "Seat the upright with its hole at the top. From the front, thread bolt, washer, beam, washer, upright, washer and locknut. The beam centre bore must sit above the load holes. Leave minimal end play for free movement and ensure the locknut engages. Fit matching clips through the load holes.",
      "parts": [
        "1 × E09-Base   (105 × 80 × 15 mm)",
        "1 × E09-Beam   (208 × 24 × 5 mm)",
        "1 × E09-Upright   (24 × 121 × 6 mm)"
      ],
      "extra": "1 M4 × 25 mm partially threaded bolt, 3 M4 flat washers, 1 M4 nylon locknut, 8 identical light paper clips, 1 worksheet. Assembly tools required.",
      "check": "Check that the unloaded beam returns near level. Compare two clips at 22 mm with one at 44 mm on the other side. Repeat with sides swapped. Reject binding, a loose stand or a protruding sharp thread. Keep loads light.",
      "profile": "0.20 mm layers, 4 walls, 20% infill",
      "related": [
        "pivot"
      ]
    },
    {
      "id": "rover",
      "code": "R",
      "div": "Robotics & drones",
      "name": "Scout Terrain Rover",
      "desc": "Explore uneven terrain with a six-wheel rover, independent suspension and a front distance sensor.",
      "img": "rover.webp",
      "concept": true,
      "parts": [
        "6 × Geared DC motor",
        "6 × Wheel and rubber tyre",
        "2 × Motor driver board",
        "1 × ESP32 and sensor",
        "1 × Aluminium linkage set",
        "1 × Wiring and power pack"
      ],
      "extra": "Hex drivers, wire strippers, soldering iron",
      "spec": "Intermediate • 10 hr concept build",
      "grams": 600,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": [
        "hc"
      ]
    },
    {
      "id": "lamp",
      "code": "A",
      "div": "Accessories",
      "name": "Halo Spiral Lamp",
      "desc": "Print a sculptural spiral shade and pair it with a low-power USB light for a warm, diffused glow.",
      "img": "lamp.webp",
      "concept": true,
      "parts": [
        "1 × USB LED module",
        "1 × Inline dimmer cable",
        "1 × Base hardware"
      ],
      "extra": "Small screwdriver, flush cutters",
      "spec": "Beginner • 5 hr concept build",
      "grams": 300,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": []
    },
    {
      "id": "keys",
      "code": "A",
      "div": "Accessories",
      "name": "Split 42 Keyboard",
      "desc": "Fit a split keyboard to your desk with two printed cases, hot-swap switches and programmable layers.",
      "img": "keys.webp",
      "concept": true,
      "parts": [
        "2 × Hot-swap PCB",
        "2 × USB controller",
        "42 × Linear switch",
        "1 × Keycap set",
        "1 × Interconnect and feet"
      ],
      "extra": "Keycap puller, precision screwdriver",
      "spec": "Intermediate • 7 hr concept build",
      "grams": 400,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": []
    },
    {
      "id": "printer",
      "code": "M",
      "div": "Machines & automation",
      "name": "Vertex 3D Printer",
      "desc": "Plan a compact enclosed CoreXY printer with linear rails and a direct-drive toolhead for a classroom or print farm.",
      "img": "printer.webp",
      "concept": true,
      "parts": [
        "1 × Frame and enclosure",
        "1 × Rail and belt set",
        "5 × Stepper motor",
        "1 × Control board and screen",
        "1 × Bed and power supply",
        "1 × Extruder and hotend"
      ],
      "extra": "Hex keys, square, crimping tool, multimeter",
      "spec": "Advanced • 24 hr concept build",
      "grams": 1000,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": []
    },
    {
      "id": "bot",
      "code": "R",
      "div": "Robotics & drones",
      "name": "Pip Desktop Robot",
      "desc": "Give a small desktop companion its own expressions and poses using a screen and programmable joints.",
      "img": "bot.webp",
      "concept": true,
      "parts": [
        "6 × Micro servo",
        "1 × OLED display",
        "1 × Controller board",
        "1 × Power and wiring set"
      ],
      "extra": "Precision screwdriver, wire strippers",
      "spec": "Intermediate • 8 hr concept build",
      "grams": 300,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": [
        "sg90"
      ]
    },
    {
      "id": "press",
      "code": "M",
      "div": "Machines & automation",
      "name": "Mini Drill Stand",
      "desc": "Plan a compact bench fixture for a rotary tool with an adjustable carriage and guided vertical travel.",
      "img": "press.webp",
      "concept": true,
      "parts": [
        "2 × Aluminium rail",
        "1 × Bearing set",
        "1 × Base plate",
        "1 × Clamping hardware"
      ],
      "extra": "Hex keys, calipers, square, compatible rotary tool",
      "spec": "Advanced • 6 hr concept build",
      "grams": 500,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": []
    },
    {
      "id": "planter",
      "code": "A",
      "div": "Accessories",
      "name": "Sprout Smart Planter",
      "desc": "Keep an eye on soil moisture with a removable planter insert and a small indicator light.",
      "img": "planter.webp",
      "concept": true,
      "parts": [
        "1 × Sealed plant insert",
        "1 × Capacitive soil probe",
        "1 × Microcontroller and LED",
        "1 × USB cable"
      ],
      "extra": "Flush cutters, small screwdriver",
      "spec": "Beginner • 4 hr concept build",
      "grams": 400,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": [
        "b31"
      ]
    },
    {
      "id": "race",
      "code": "R",
      "div": "Robotics & drones",
      "name": "Sprint RC Buggy",
      "desc": "Customize an off-road RC buggy with replaceable body panels, all-terrain wheels and a steering servo.",
      "img": "race.webp",
      "concept": true,
      "parts": [
        "4 × Wheel and tyre",
        "1 × Motor and speed controller",
        "1 × Steering servo",
        "1 × Radio set",
        "1 × Power pack",
        "1 × Axle and suspension set"
      ],
      "extra": "Hex keys, small pliers",
      "spec": "Intermediate • 9 hr concept build",
      "grams": 500,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": []
    },
    {
      "id": "weather",
      "code": "E",
      "div": "Education & experiments",
      "name": "Weather Station",
      "desc": "Display temperature, pressure and humidity at your desk with a compact sensor board and a printed enclosure.",
      "img": "weather.webp",
      "concept": true,
      "parts": [
        "1 × Wi-Fi controller",
        "1 × Climate sensor",
        "1 × Display module",
        "1 × USB cable and buttons"
      ],
      "extra": "Screwdriver, soldering iron",
      "spec": "Beginner • 3 hr concept build",
      "grams": 200,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": [
        "temp"
      ]
    },
    {
      "id": "arm",
      "code": "R",
      "div": "Robotics & drones",
      "name": "Atlas Robotic Arm",
      "desc": "A 6-axis desktop robotic arm with 3D-printed parts, precision servos and a programmable gripper.",
      "img": "arm.webp",
      "concept": true,
      "parts": [
        "6 × Metal gear servo",
        "1 × Gripper module",
        "1 × Controller and driver board",
        "6 × Steel bearing",
        "1 × Fastener set",
        "1 × Power supply and wiring"
      ],
      "extra": "Hex drivers, needle-nose pliers, wire strippers",
      "spec": "Intermediate • 12 hr concept build",
      "grams": 800,
      "check": "Review the mechanical fit, electronics and power budget with the lab before ordering. This concept has no validated assembly plan.",
      "related": [
        "b47"
      ]
    }
  ]
};
