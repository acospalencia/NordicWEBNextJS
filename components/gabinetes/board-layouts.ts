type PortKind = "readers" | "relays" | "inputs" | "system";

export type Port = {
  id: string;
  label: string;
  name: string;
  kind: PortKind;
  x: number;
  y: number;
  width: number;
  pins: number;
  block?: string;
};

const top = 40;
const bottom = 362;

export const mr52Ports: Port[] = [
  { id: "reader-1", label: "R1", name: "Lector 1", kind: "readers", x: 34, y: top, width: 94, pins: 6 },
  { id: "reader-2", label: "R2", name: "Lector 2", kind: "readers", x: 134, y: top, width: 94, pins: 6 },
  ...Array.from({ length: 6 }, (_, index): Port => ({
    id: `relay-${index + 1}`,
    label: `K${index + 1}`,
    name: `Salida ${index + 1}`,
    kind: "relays",
    x: 265 + index * 55,
    y: top,
    width: 50,
    pins: 3,
  })),
  ...Array.from({ length: 8 }, (_, index): Port => ({
    id: `in-${index + 1}`,
    label: `IN${index + 1}`,
    name: `Entrada ${index + 1}`,
    kind: "inputs",
    x: 34 + index * 44,
    y: bottom,
    width: 40,
    pins: 2,
  })),
  { id: "tamper", label: "TMP", name: "Tamper del gabinete", kind: "system", x: 386, y: bottom, width: 41, pins: 2 },
  { id: "p-fail", label: "PFL", name: "Monitoreo de alimentación", kind: "system", x: 431, y: bottom, width: 40, pins: 2 },
  { id: "rs485", label: "485", name: "Bus RS-485", kind: "system", x: 490, y: bottom, width: 55, pins: 3 },
  { id: "power", label: "VIN", name: "Alimentación de placa", kind: "system", x: 549, y: bottom, width: 55, pins: 3 },
];

// MP1502 in the landscape orientation shown by Mercury, with the Ethernet jack at the top left.
const mpInputBlocks = ["TB1703", "TB1701", "TB1705", "TB1707"];

export const mp1502Ports: Port[] = [
  { id: "power", label: "VIN", name: "Alimentación de placa", kind: "system", x: 24, y: top, width: 31, pins: 2, block: "TB300" },
  { id: "tamper", label: "TMP", name: "Tamper del gabinete", kind: "system", x: 55, y: top, width: 31, pins: 2, block: "TB300" },
  { id: "p-fail", label: "FLT", name: "Monitoreo de alimentación", kind: "system", x: 86, y: top, width: 31, pins: 2, block: "TB300" },
  { id: "ethernet", label: "ETH", name: "Red Ethernet", kind: "system", x: 120, y: top, width: 54, pins: 0, block: "J1200" },
  { id: "rs485", label: "485", name: "Bus RS-485", kind: "system", x: 325, y: top, width: 49, pins: 3, block: "TB1501" },
  ...Array.from({ length: 8 }, (_, index): Port => ({
    id: `in-${index + 1}`,
    label: `IN${index + 1}`,
    name: `Entrada ${index + 1}`,
    kind: "inputs",
    x: 378 + index * 29,
    y: top,
    width: 29,
    pins: 2,
    block: mpInputBlocks[Math.floor(index / 2)],
  })),
  { id: "reader-1", label: "R1", name: "Lector 1", kind: "readers", x: 235, y: bottom, width: 95, pins: 6, block: "TB1603" },
  { id: "reader-2", label: "R2", name: "Lector 2", kind: "readers", x: 333, y: bottom, width: 95, pins: 6, block: "TB1601" },
  ...Array.from({ length: 4 }, (_, index): Port => ({
    id: `relay-${index + 1}`,
    label: `OUT${index + 1}`,
    name: `Salida ${index + 1}`,
    kind: "relays",
    x: 431 + index * 46,
    y: bottom,
    width: 46,
    pins: 3,
    block: index < 2 ? "TB1800" : "TB1802",
  })),
];

export const portGroups: Record<PortKind, string> = {
  readers: "Lectores",
  relays: "Salidas",
  inputs: "Entradas",
  system: "Bus y auxiliares",
};

export const connectionFunctionLabels = {
  Reader: "Lee la tarjeta o credencial de acceso",
  "Door Pos (DPS)": "Detecta si la puerta está abierta o cerrada",
  REX: "Pide liberar la puerta para salir",
  Cerradura: "Controla la chapa de la puerta",
  "RS-485": "Comunica la placa con otros equipos",
  Ethernet: "Conecta la placa a la red",
  Alimentación: "Da energía a la placa",
  Tamper: "Detecta la apertura del gabinete",
  Auxiliar: "Conecta un equipo auxiliar",
};

type Connection =
  | { status: "unused" }
  | {
      status: "documented";
      door?: string;
      function?: keyof typeof connectionFunctionLabels;
      device?: string;
      cable?: string;
      previous?: string;
      next?: string;
    };

export type Board = {
  position?: string;
  rotation?: 180;
  connections: Partial<Record<string, Connection>>;
} & ({ kind: "mr52"; address: number } | { kind: "mp1502" });

export const wiringTypes = ["power", "tamper", "p-fail", "rs485"] as const;
export type WiringType = (typeof wiringTypes)[number];

export type WiringBoardId = number | "mp1502";
export type WiringNode = WiringBoardId | { label: string } | { board: WiringBoardId; location: string };

export type WiringRun = {
  nodes: WiringNode[];
  note?: string;
};

export function wiringBoardId(board: Board): WiringBoardId {
  return board.kind === "mr52" ? board.address : board.kind;
}

function wiringBoardLabel(id: WiringBoardId) {
  return typeof id === "number" ? `MR ${id}` : "MP1502";
}

export function wiringNodeLabel(node: WiringNode) {
  if (typeof node !== "object") return wiringBoardLabel(node);
  if ("label" in node) return node.label;
  return `${wiringBoardLabel(node.board)} · ${node.location}`;
}

export type Cabinet = {
  id: string;
  name: string;
  level: number;
  boards: Board[];
  standalone?: boolean;
  wiring?: Partial<Record<WiringType, WiringRun>>;
};

export type CabinetLink = Pick<Cabinet, "id"> & { label: string; href: string };

export function cabinetLocation(cabinet: Cabinet) {
  return cabinet.standalone ? cabinet.name : `Nivel ${cabinet.level}`;
}
