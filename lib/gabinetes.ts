import "server-only";

import { cabinetLocation, wiringBoardId, wiringNodeLabel, type Board, type Cabinet, type CabinetLink, type WiringBoardId, type WiringNode, type WiringRun } from "@/components/gabinetes/board-layouts";

const mrConnections: Partial<Record<number, Board["connections"]>> = {
  1: {
    "reader-1": { status: "documented", door: "Cuarto de servidores N1", function: "Reader", device: "Cuarto de servidores N1 OSDP" },
    "in-1": { status: "documented", door: "Cuarto de servidores N1", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-1": { status: "documented", door: "Cuarto de servidores N1", function: "Cerradura", device: "Chapa magnética" },
    "reader-2": { status: "documented", door: "Cuarto técnico rack N1", function: "Reader", device: "Cuarto técnico rack N1 OSDP" },
    "in-2": { status: "documented", door: "Cuarto técnico rack N1", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-2": { status: "documented", door: "Cuarto técnico rack N1", function: "Cerradura", device: "Chapa magnética" },
  },
  2: {
    "reader-1": { status: "documented", door: "Cuarto de proyección 1 N1", function: "Reader", device: "Cuarto de proyección 1 N1 OSDP" },
    "in-1": { status: "documented", door: "Cuarto de proyección 1 N1", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-1": { status: "documented", door: "Cuarto de proyección 1 N1", function: "Cerradura", device: "Chapa" },
    "reader-2": { status: "documented", door: "Cuarto de proyección 2 N1", function: "Reader", device: "Cuarto de proyección 2 N1 OSDP" },
    "in-2": { status: "documented", door: "Cuarto de proyección 2 N1", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-2": { status: "documented", door: "Cuarto de proyección 2 N1", function: "Cerradura", device: "Chapa" },
    "in-3": { status: "documented", door: "Puerta de emergencia N1 sur", function: "Door Pos (DPS)", device: "Sensor de puerta" },
  },
  3: {
    "reader-1": { status: "documented", door: "Acceso peatonal norte N1", function: "Reader", device: "Acceso peatonal norte N1" },
    "in-1": { status: "documented", door: "Acceso peatonal norte N1", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-2": { status: "documented", door: "Acceso peatonal norte N1", function: "REX", device: "Botón no touch de salida" },
    "relay-1": { status: "documented", door: "Acceso peatonal norte N1", function: "Cerradura", device: "Chapa" },
  },
  4: {
    "reader-1": { status: "documented", door: "Cuarto eléctrico N1", function: "Reader", device: "Cuarto eléctrico N1" },
    "in-1": { status: "documented", door: "Cuarto eléctrico N1", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-2": { status: "documented", door: "Cuarto eléctrico N1", function: "REX", device: "Botón no touch de salida" },
    "relay-1": { status: "documented", door: "Cuarto eléctrico N1", function: "Cerradura", device: "Chapa" },
    "reader-2": { status: "documented", door: "Boletería N1", function: "Reader", device: "Boletería N1" },
    "in-3": { status: "documented", door: "Boletería N1", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-4": { status: "documented", door: "Boletería N1", function: "REX", device: "Botón no touch de salida" },
    "relay-2": { status: "documented", door: "Boletería N1", function: "Cerradura", device: "Chapa" },
  },
  5: {
    "reader-1": { status: "documented", door: "Bodega cinemática N2", function: "Reader", device: "Bodega cinemática N2" },
    "in-1": { status: "documented", door: "Bodega cinemática N2", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-2": { status: "documented", door: "Bodega cinemática N2", function: "REX", device: "Botón no touch de salida" },
    "relay-1": { status: "documented", door: "Bodega cinemática N2", function: "Cerradura", device: "Chapa" },
    "reader-2": { status: "documented", door: "Cuarto eléctrico N2", function: "Reader", device: "Cuarto eléctrico N2" },
    "in-3": { status: "documented", door: "Cuarto eléctrico N2", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-4": { status: "documented", door: "Cuarto eléctrico N2", function: "REX", device: "Botón no touch de salida" },
    "relay-2": { status: "documented", door: "Cuarto eléctrico N2", function: "Cerradura", device: "Chapa" },
  },
  6: {
    "reader-1": { status: "documented", door: "Bodega IMAX N2", function: "Reader", device: "Bodega IMAX N2 OSDP" },
    "in-1": { status: "documented", door: "Bodega IMAX N2", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-1": { status: "documented", door: "Bodega IMAX N2", function: "Cerradura", device: "Chapa" },
    "reader-2": { status: "documented", door: "Cuarto de servidores N2", function: "Reader", device: "Cuarto de servidores N2" },
    "in-2": { status: "documented", door: "Cuarto de servidores N2", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-2": { status: "documented", door: "Cuarto de servidores N2", function: "Cerradura", device: "Chapa" },
  },
  7: {
    "reader-1": { status: "documented", door: "Cuarto eléctrico N3", function: "Reader", device: "Cuarto eléctrico N3" },
    "in-1": { status: "documented", door: "Cuarto eléctrico N3", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-2": { status: "documented", door: "Cuarto eléctrico N3", function: "REX", device: "Botón no touch de salida" },
    "relay-1": { status: "documented", door: "Cuarto eléctrico N3", function: "Cerradura", device: "Chapa" },
    "in-3": { status: "documented", door: "Puerta de emergencia N2", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-4": { status: "documented", door: "Puerta de emergencia N3", function: "Door Pos (DPS)", device: "Sensor de puerta" },
  },
  8: {
    "reader-1": { status: "documented", door: "Cuarto de servidores N3", function: "Reader", device: "Cuarto de servidores N3 OSDP" },
    "in-1": { status: "documented", door: "Cuarto de servidores N3", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-1": { status: "documented", door: "Cuarto de servidores N3", function: "Cerradura", device: "Chapa" },
    "reader-2": { status: "documented", door: "Cuarto de proyección N3", function: "Reader", device: "Cuarto de proyección N3 OSDP" },
    "in-2": { status: "documented", door: "Cuarto de proyección N3", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-2": { status: "documented", door: "Cuarto de proyección N3", function: "Cerradura", device: "Chapa" },
  },
  9: {
    "reader-1": { status: "documented", door: "Monitoreo N4", function: "Reader", device: "Monitoreo N4 OSDP" },
    "in-1": { status: "documented", door: "Monitoreo N4", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-1": { status: "documented", door: "Monitoreo N4", function: "Cerradura", device: "Chapa" },
    "reader-2": { status: "documented", door: "Acceso lobby N4", function: "Reader", device: "Acceso lobby N4 OSDP" },
    "in-2": { status: "documented", door: "Acceso lobby N4", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "relay-2": { status: "documented", door: "Acceso lobby N4", function: "Cerradura", device: "Chapa" },
    "in-3": { status: "documented", door: "Puerta de emergencia del nivel 4", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-4": { status: "documented", door: "Cuarto de servidores N4", function: "Door Pos (DPS)", device: "Sensor de puerta" },
    "in-7": { status: "documented", door: "Cuarto eléctrico N4", function: "Door Pos (DPS)", device: "Sensor de puerta" },
  },
};

const mpConnections: Board["connections"] = {
  "reader-1": { status: "documented", door: "Cuarto de servidores N4", function: "Reader", device: "Cuarto de servidores N4" },
  "in-2": { status: "documented", door: "Cuarto de servidores N4", function: "REX", device: "Botón no touch de salida" },
  "relay-1": { status: "documented", door: "Cuarto de servidores N4", function: "Cerradura", device: "Chapa" },
  "reader-2": { status: "documented", door: "Cuarto eléctrico N4", function: "Reader", device: "Cuarto eléctrico N4" },
  "in-4": { status: "documented", door: "Cuarto eléctrico N4", function: "REX", device: "Botón no touch de salida" },
  "relay-2": { status: "documented", door: "Cuarto eléctrico N4", function: "Cerradura", device: "Chapa" },
};

const rs485Sections: { location: string; boards: WiringBoardId[] }[] = [
  { location: "Nivel 1", boards: [1, 2, 4, 3] },
  { location: "Nivel 2", boards: [5, 6, 8, 7] },
  { location: "Nivel 4", boards: [9, "mp1502"] },
  { location: "Elevador", boards: [10] },
];

const rs485Runs = rs485Sections.map((section, index): WiringRun => {
  const nodes: WiringNode[] = [...section.boards];
  const previous = rs485Sections[index - 1];
  const next = rs485Sections[index + 1];
  if (previous) nodes.unshift({ board: previous.boards[previous.boards.length - 1], location: previous.location });
  if (next) nodes.push({ board: next.boards[0], location: next.location });
  return { nodes };
});

const powerSource = { label: "Fuente principal · 12 V" };
const tamperSource = { label: "Tamper del gabinete" };

function fourBoardWiring(first: number, rs485: WiringRun) {
  return {
    power: { nodes: [powerSource, first, first + 1, first + 3, first + 2] },
    tamper: { nodes: [tamperSource, first, first + 2, first + 3, first + 1] },
    rs485,
  };
}

function pflBridges(first: number): WiringRun {
  return {
    nodes: [first, first + 1, first + 2, first + 3],
    note: "Cada placa tiene un puente en su bornera PFL.",
  };
}

const levelOneWiring = {
  ...fourBoardWiring(1, rs485Runs[0]),
  "p-fail": pflBridges(1),
};

const levelTwoWiring = {
  ...fourBoardWiring(5, rs485Runs[1]),
  "p-fail": pflBridges(5),
};

const levelFourWiring = {
  power: { nodes: [powerSource, 9, "mp1502"] },
  tamper: { nodes: [tamperSource, 9, "mp1502"] },
  "p-fail": {
    nodes: [9, "mp1502"],
    note: "Puente en PFL de la MR 9 y en FLT de la MP1502.",
  },
  rs485: rs485Runs[2],
} satisfies NonNullable<Cabinet["wiring"]>;

function wiringNeighbors(run: WiringRun, boardId: WiringBoardId) {
  const index = run.nodes.indexOf(boardId);
  if (index < 0) return {};
  const previous = run.nodes[index - 1];
  const next = run.nodes[index + 1];
  return {
    previous: previous === undefined ? undefined : wiringNodeLabel(previous),
    next: next === undefined ? undefined : wiringNodeLabel(next),
  };
}

function mrBoard(address: number, position?: string): Extract<Board, { kind: "mr52" }> {
  return { kind: "mr52", address, position, connections: mrConnections[address] ?? {} };
}

function makeFourBoards(firstAddress: number, wiring: NonNullable<Cabinet["wiring"]>) {
  return [
    mrBoard(firstAddress + 2, "Superior izquierda"),
    mrBoard(firstAddress, "Superior derecha"),
    mrBoard(firstAddress + 3, "Inferior izquierda"),
    mrBoard(firstAddress + 1, "Inferior derecha"),
  ].map((board) => boardWithWiring(board, wiring));
}

function boardWithWiring(board: Board, wiring: NonNullable<Cabinet["wiring"]>): Board {
  const connections = { ...board.connections };
  const id = wiringBoardId(board);
  if (wiring.power) {
    connections.power = {
      status: "documented",
      function: "Alimentación",
      device: "Alimentación de 12 V",
      ...wiringNeighbors(wiring.power, id),
    };
  }
  if (wiring.tamper) {
    connections.tamper = {
      status: "documented",
      function: "Tamper",
      ...wiringNeighbors(wiring.tamper, id),
    };
  }
  if (wiring["p-fail"]) {
    connections["p-fail"] = { status: "documented", device: `Puente en la bornera ${board.kind === "mp1502" ? "FLT" : "PFL"}` };
  }
  if (wiring.rs485) {
    connections.rs485 = {
      status: "documented",
      function: "RS-485",
      ...wiringNeighbors(wiring.rs485, id),
    };
  }
  return { ...board, connections };
}

const cabinets: Cabinet[] = [
  { id: "nivel-1", name: "Panel 1", level: 1, boards: makeFourBoards(1, levelOneWiring), wiring: levelOneWiring },
  { id: "nivel-2", name: "Panel 2", level: 2, boards: makeFourBoards(5, levelTwoWiring), wiring: levelTwoWiring },
  {
    id: "nivel-4",
    name: "Panel 3",
    level: 4,
    boards: [
      boardWithWiring({ kind: "mp1502", position: "Izquierda", rotation: 180, connections: mpConnections }, levelFourWiring),
      boardWithWiring(mrBoard(9, "Derecha"), levelFourWiring),
    ],
    wiring: levelFourWiring,
  },
  {
    id: "elevador",
    name: "Elevador",
    level: 4,
    standalone: true,
    boards: [boardWithWiring(mrBoard(10), { rs485: rs485Runs[3] })],
  },
];

export function getCabinet(id: string) {
  return cabinets.find((cabinet) => cabinet.id === id);
}

export function cabinetLinks(): CabinetLink[] {
  return cabinets.map((cabinet) => ({
    id: cabinet.id,
    label: cabinetLocation(cabinet),
    href: cabinetPath(cabinet.id),
  }));
}

export function cabinetPath(id: string) {
  return `/gabinetes/${encodeURIComponent(id)}`;
}
