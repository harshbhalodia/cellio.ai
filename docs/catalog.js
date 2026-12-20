// Sample projects. Each part lists its name, quantity per kit and estimated CAD unit cost.
// Use a unique URL-safe id and place a matching WebP in assets/ or specify image.
const projects = [
  {id:"rover",name:"Scout Terrain Rover",author:"Niko Chen",likes:328,category:"Robotics",tags:["Education","Electronics"],level:"Intermediate",hours:10,grams:600,
   description:"Explore uneven terrain with a six-wheel rover, independent suspension and a front distance sensor.",
   parts:[["Geared DC motor",6,9],["Wheel and rubber tyre",6,5],["Motor driver board",2,8],["ESP32 and sensor",1,22],["Aluminium linkage set",1,15],["Wiring and power pack",1,24]],tools:"Hex drivers, wire strippers, soldering iron",option:["Camera module",25]},
  {id:"lamp",name:"Halo Spiral Lamp",author:"Ava Lin",likes:291,category:"Home & Living",tags:["3D Printing","Electronics"],level:"Beginner",hours:5,grams:300,colour:4,
   description:"Print a sculptural spiral shade and pair it with a low-power USB light for a warm, diffused glow.",
   parts:[["USB LED module",1,12],["Inline dimmer cable",1,5],["Base hardware",1,3]],tools:"Small screwdriver, flush cutters",option:["Touch dimmer upgrade",8]},
  {id:"keys",name:"Split 42 Keyboard",author:"Eli Park",likes:254,category:"Electronics",tags:["Tools","3D Printing"],level:"Intermediate",hours:7,grams:400,colour:1,
   description:"Fit a split keyboard to your desk with two printed cases, hot-swap switches and programmable layers.",
   parts:[["Hot-swap PCB",2,18],["USB controller",2,12],["Linear switch",42,0.5],["Keycap set",1,20],["Interconnect and feet",1,6]],tools:"Keycap puller, precision screwdriver",option:["Printed tenting stands",14]},
  {id:"printer",name:"Vertex 3D Printer",author:"Cellio Lab",likes:221,category:"3D Printing",tags:["Tools","Electronics","Education"],level:"Advanced",hours:24,grams:1000,
   description:"Plan a compact enclosed CoreXY printer with linear rails and a direct-drive toolhead for a classroom or print farm.",
   parts:[["Frame and enclosure",1,155],["Rail and belt set",1,95],["Stepper motor",5,15],["Control board and screen",1,88],["Bed and power supply",1,94],["Extruder and hotend",1,62]],tools:"Hex keys, square, crimping tool, multimeter",option:["Spare hotend",39]},
  {id:"bot",name:"Pip Desktop Robot",author:"Kira Patel",likes:209,category:"Education",tags:["Robotics","Electronics"],level:"Intermediate",hours:8,grams:300,colour:4,
   description:"Give a small desktop companion its own expressions and poses using a screen and programmable joints.",
   parts:[["Micro servo",6,5],["OLED display",1,14],["Controller board",1,19],["Power and wiring set",1,12]],tools:"Precision screwdriver, wire strippers",option:["Sound module",9]},
  {id:"press",name:"Mini Drill Stand",author:"Jon Miller",likes:184,category:"Tools",tags:["3D Printing"],level:"Advanced",hours:6,grams:500,colour:2,
   description:"Plan a compact bench fixture for a rotary tool with an adjustable carriage and guided vertical travel.",
   parts:[["Aluminium rail",2,11],["Bearing set",1,15],["Base plate",1,18],["Clamping hardware",1,9]],tools:"Hex keys, calipers, square, compatible rotary tool",option:["Mini vice",21]},
  {id:"planter",name:"Sprout Smart Planter",author:"Noor Reed",likes:153,category:"Home & Living",tags:["Electronics","Education"],level:"Beginner",hours:4,grams:400,colour:4,
   description:"Keep an eye on soil moisture with a removable planter insert and a small indicator light.",
   parts:[["Sealed plant insert",1,6],["Capacitive soil probe",1,7],["Microcontroller and LED",1,12],["USB cable",1,2]],tools:"Flush cutters, small screwdriver",option:["Humidity sensor",6]},
  {id:"race",name:"Sprint RC Buggy",author:"Lucas Ford",likes:145,category:"Robotics",tags:["Electronics"],level:"Intermediate",hours:9,grams:500,
   description:"Customize an off-road RC buggy with replaceable body panels, all-terrain wheels and a steering servo.",
   parts:[["Wheel and tyre",4,6],["Motor and speed controller",1,32],["Steering servo",1,12],["Radio set",1,24],["Power pack",1,16],["Axle and suspension set",1,16]],tools:"Hex keys, small pliers",option:["Spare wheel pair",12]},
  {id:"weather",name:"Weather Station",author:"Mia Jones",likes:118,category:"Electronics",tags:["Education","Home & Living"],level:"Beginner",hours:3,grams:200,
   description:"Display temperature, pressure and humidity at your desk with a compact sensor board and a printed enclosure.",
   parts:[["Wi-Fi controller",1,9],["Climate sensor",1,8],["Display module",1,14],["USB cable and buttons",1,5]],tools:"Screwdriver, soldering iron",option:["External temperature probe",7]},
  {id:"arm",name:"Atlas Robotic Arm",author:"Cellio Lab",likes:387,category:"Robotics",tags:["Education","Electronics","3D Printing"],level:"Intermediate",hours:12,grams:800,
   description:"A 6-axis desktop robotic arm with 3D-printed parts, precision servos and a programmable gripper.",
   parts:[["Metal gear servo",6,15],["Gripper module",1,12],["Controller and driver board",1,26],["Steel bearing",6,2],["Fastener set",1,7],["Power supply and wiring",1,18]],tools:"Hex drivers, needle-nose pliers, wire strippers",option:["Joystick controller",24]}
];
const materials = [
  {id:"pla",name:"PLA Core",rate:0.03},
  {id:"petg",name:"PETG Tough",rate:0.04},
  {id:"matte",name:"PLA Matte",rate:0.035}
];
const palette = ["Ember Orange","Lagoon Teal","Cobalt Blue","Carbon Black","Porcelain White","Lilac"];
const sales = "sales@celliolab.com";
const shop = "https://store.celliolab.com/";

