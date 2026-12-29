// One temperature, 21.5 degrees, as each protocol carries it (/protocols/#example). `value` - the parts holding the number.
// Modbus RTU: device 17, function 04, 2 bytes, CRC-16 (low byte first). CANopen: SDO upload response of node 17 (580h + 11h),
// 4Bh - expedited, 2 bytes; object 2100h:01, little-endian. OPC UA: a Variant of the type Double (0Bh), IEEE 754 little-endian.
export interface ExamplePart {
  text: string;
  value?: boolean;
}
export const EXAMPLE: { name: string; color: string; to: string; parts: ExamplePart[] }[] = [
  { name: "Modbus RTU", color: "#3b8be0", to: "/protocols/modbus/#frames", parts: [{ text: "11 04 02 " }, { text: "00 D7", value: true }, { text: " 38 AD" }] },
  { name: "CANopen", color: "#ffb000", to: "/protocols/can/#canopen", parts: [{ text: "591h: 4B 00 21 01 " }, { text: "D7 00", value: true }, { text: " 00 00" }] },
  { name: "MQTT", color: "#3fa34d", to: "/protocols/mqtt/", parts: [{ text: 'site/room/temperature {"value": ' }, { text: "21.5", value: true }, { text: "}" }] },
  { name: "OPC UA", color: "#e2574c", to: "/protocols/opcua/", parts: [{ text: "Room.Temperature: 0B " }, { text: "00 00 00 00 00 80 35 40", value: true }] },
];
// what each "What to choose" card leads to, by position
export const CHOOSE_LINKS = ["/protocols/modbus/", "/protocols/can/", "/protocols/mqtt/", "/protocols/opcua/#plc", "/protocols/opcua/", "/protocols/mqtt/"];
// the comparison's columns
export const COMPARED = [
  { name: "Modbus RTU", to: "/protocols/modbus/" },
  { name: "Modbus TCP", to: "/protocols/modbus/#frames" },
  { name: "CAN / CANopen", to: "/protocols/can/" },
  { name: "MQTT", to: "/protocols/mqtt/" },
  { name: "OPC UA", to: "/protocols/opcua/" },
];
