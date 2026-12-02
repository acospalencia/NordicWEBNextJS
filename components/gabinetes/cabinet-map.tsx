"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Cable, CircuitBoard, Expand, Layers3, MousePointer2, X } from "lucide-react";
import {
  cabinetLocation,
  connectionFunctionLabels,
  mp1502Ports,
  mr52Ports,
  portGroups,
  wiringBoardId,
  wiringNodeLabel,
  wiringTypes,
  type Board,
  type Cabinet,
  type CabinetLink,
  type Port,
  type WiringRun,
  type WiringType,
} from "./board-layouts";
import styles from "./cabinet-map.module.css";

const boardWidth = 640;
const boardHeight = 452;
const terminalHeight = 46;
const wiringBoardWidth = 300;
const wiringScale = wiringBoardWidth / boardWidth;
const wiringBoardHeight = boardHeight * wiringScale;
const wiringOutside = { left: 40, right: 822, source: 849 };
const wiringSourceBox = { x: 80, y: 27, width: 264, height: 40 };
const wiringExitBox = { ...wiringSourceBox, x: 516 };

type DiagramBoard = {
  board: Board;
  port: Port;
  x: number;
  y: number;
};

type Point = { x: number; y: number };

const wiringLabels: Record<WiringType, string> = {
  power: "Alimentación 12 V",
  tamper: "Tamper del gabinete",
  "p-fail": "PFL",
  rs485: "RS-485",
};

function boardName(board: Board) {
  return board.kind === "mp1502" ? "MP1502" : `MR dirección ${board.address}`;
}

function isInUse(board: Board, portId: string) {
  return board.connections[portId]?.status === "documented";
}

function terminalPosition(port: Port, rotation: Board["rotation"]): Point {
  return {
    x: rotation ? boardWidth - port.x - port.width : port.x,
    y: rotation ? boardHeight - port.y - terminalHeight : port.y,
  };
}

function terminalStyle(port: Port, rotation: Board["rotation"]): CSSProperties {
  const { x, y } = terminalPosition(port, rotation);
  const widthPercent = port.width / boardWidth * 100;
  const labelWidthInEms = port.label.length * 0.7;
  return {
    "--x": `${x / boardWidth * 100}%`,
    "--y": `${y / boardHeight * 100}%`,
    "--w": `${widthPercent}%`,
    "--h": `${terminalHeight / boardHeight * 100}%`,
    "--label-fit": `calc((${widthPercent}cqw - 5px) / ${labelWidthInEms})`,
  } as CSSProperties;
}

function BoardOutline({ board, placement, wirePort }: {
  board: Board;
  placement?: Point;
  wirePort?: string;
}) {
  const isMp = board.kind === "mp1502";
  const ports = isMp ? mp1502Ports : mr52Ports;
  const transform = board.rotation
    ? `rotate(${board.rotation} ${boardWidth / 2} ${boardHeight / 2})`
    : undefined;
  const drawing = (
    <>
      <rect className={styles.pcb} x="15" y="17" width="610" height="419" rx="12" />
      <g className={styles.traces} fill="none" strokeWidth="1.25">
        {isMp ? (
          <path d="M51 86v58l70 61h146m-130-122v54l56 48h74m-77-69v31l35 25h50m75-86v37l-37 40v36m78-113v45l-57 67m100-112v72l-74 57m145-129v63l-66 66h-83m206-129v61l-67 56m-239 159v-61l37-35m20 96v-38l28-37m66 75v-36l-36-39m66 75v-75l-44-28m106 105v-59l-34-22m-334-67h65l29 29v55m-148-6h60l59-59h81" />
        ) : (
          <>
            <path d="M58 92v75l40 39h62l19 19h96m-173-87h85l32 32h75m-141-78v20l58 58m-137 166v-49l62-39h128m-64 114v-55l24-24h62m-29 79v-28l34-30m53-213v82l-27 27m71-108v61l-32 39m75-100v60l-70 70m124-130v75l-35 36h-94m179-75v64l-42 43h-125m217-95v114l-44 42h-120m-62 11 35 35h85l40 40v63m-134-139 30 30h59l29 29v80m-317-111H76v-52m201 54-40 40H102v61m229-104v37l-20 21v45m82-104v77h48l18 27" />
            <path d="M35 123v185m13-175v168m535-182v174m-12-156v111" />
          </>
        )}
      </g>
      <g className={styles.components}>
        {[28, 612].flatMap((x) => [29, 422].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />))}
        <rect x="276" y="198" width="80" height="80" rx="5" />
        <rect x="288" y="210" width="56" height="56" rx="3" />
        {isMp ? (
          <>
            <circle cx="486" cy="237" r="35" />
            <circle cx="486" cy="237" r="28" />
            <path d="M477 237h18m-9-9v18" />
            <rect x="225" y="76" width="39" height="35" rx="4" />
            <rect x="34" y="311" width="48" height="38" rx="4" />
            <rect x="129" y="268" width="50" height="26" rx="4" />
            {[545, 579].flatMap((x) => [242, 296].map((y) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="29" height="48" rx="4" />
            )))}
            {Array.from({ length: 8 }, (_, index) => <rect key={index} x={386 + 29 * index} y="105" width="10" height="6" rx="2" />)}
            {Array.from({ length: 9 }, (_, index) => <rect key={index} x={29 + 10 * index} y="389" width="6" height="7" rx="2" />)}
          </>
        ) : (
          <>
            {Array.from({ length: 10 }, (_, index) => <rect key={index} x="24" y={132 + 19 * index} width="8" height="7" rx="2" />)}
            <rect x="422" y="143" width="133" height="56" rx="5" />
            <path d="M437 159h75m-75 12h106m-106 12h54" />
            <rect x="67" y="120" width="64" height="28" rx="3" />
            <rect x="161" y="274" width="63" height="24" rx="3" />
            <rect x="476" y="270" width="65" height="42" rx="3" />
            {Array.from({ length: 8 }, (_, index) => <rect key={index} x={54 + 42 * index} y="323" width="22" height="18" rx="2" />)}
            {Array.from({ length: 6 }, (_, index) => <rect key={index} x={272 + index * 55} y="105" width="35" height="27" rx="3" />)}
          </>
        )}
      </g>
      <g className={styles.terminals}>
        {ports.map((port) => (
          <g key={port.id} data-occupied={isInUse(board, port.id) || undefined} data-wire-port={wirePort === port.id || undefined}>
            <rect x={port.x} y={port.y} width={port.width} height={terminalHeight} rx="5" />
            {port.pins === 0 && <path className={styles.jack} d={`M${port.x + 10} ${port.y + 23}h34v15h-11v4h-12v-4h-11z`} />}
            {Array.from({ length: port.pins }, (_, index) => {
              const x = port.x + (index + 0.5) * port.width / port.pins;
              return <circle key={index} cx={x} cy={port.y + 30} r="4" />;
            })}
          </g>
        ))}
      </g>
    </>
  );

  return (
    <svg
      className={styles.drawing}
      viewBox={`0 0 ${boardWidth} ${boardHeight}`}
      x={placement?.x}
      y={placement?.y}
      width={placement ? wiringBoardWidth : undefined}
      height={placement ? wiringBoardHeight : undefined}
      aria-hidden="true"
    >
      <g transform={transform}>{drawing}</g>
      <text
        className={styles.silkscreen}
        x={board.rotation ? 324 : 316}
        y={board.rotation ? 221 : 246}
        textAnchor="middle"
      >
        {isMp ? "MP1502" : "MR52"}
      </text>
    </svg>
  );
}

function PortResult({ board, port }: { board: Board; port: Port | undefined }) {
  if (!port) {
    return (
      <div className={styles.detail} aria-live="polite">
        <MousePointer2 size={22} aria-hidden="true" />
        <h3>Elegí una bornera</h3>
        <p>Podés elegirla en el plano o en la lista.</p>
      </div>
    );
  }

  const connection = board.connections[port.id];

  return (
    <div className={styles.detail} aria-live="polite">
      <span className={styles.portCode}>{port.label}{port.block && ` · ${port.block}`}</span>
      <h3>{port.name}</h3>
      {connection?.status === "documented" && (
        <dl>
          {connection.door && <><dt>Puerta</dt><dd>{connection.door}</dd></>}
          {connection.function && <><dt>Qué hace</dt><dd>{connectionFunctionLabels[connection.function]}</dd></>}
          {connection.device && (
            <>
              <dt>{connection.function === "Reader" ? "Nombre del lector" : "Equipo conectado"}</dt>
              <dd>{connection.device}</dd>
            </>
          )}
          {connection.cable && <><dt>Cable</dt><dd>{connection.cable}</dd></>}
          {connection.previous && <><dt>Anterior</dt><dd>{connection.previous}</dd></>}
          {connection.next && <><dt>Siguiente</dt><dd>{connection.next}</dd></>}
        </dl>
      )}
    </div>
  );
}

function terminalAnchor(placement: DiagramBoard, towardX: number): Point {
  const edge = towardX > placement.x + wiringBoardWidth / 2 ? 0.72 : 0.28;
  const { x, y } = terminalPosition(placement.port, placement.board.rotation);
  return {
    x: placement.x + (x + placement.port.width * edge) * wiringScale,
    y: placement.y + (y + terminalHeight) * wiringScale,
  };
}

function routeFromSource(to: DiagramBoard, box: typeof wiringSourceBox): Point[] {
  const end = terminalAnchor(to, wiringOutside.source);
  const railY = to.y + wiringBoardHeight + 5;
  const sourceY = box.y + box.height / 2;
  const sourceEdge = box.x + box.width;
  const lead = box.y > to.y
    ? [{ x: wiringOutside.source, y: sourceY }]
    : [
      { x: sourceEdge + 24, y: sourceY },
      { x: sourceEdge + 24, y: 18 },
      { x: wiringOutside.source, y: 18 },
    ];
  return [
    { x: sourceEdge, y: sourceY },
    ...lead,
    { x: wiringOutside.source, y: railY },
    { x: end.x, y: railY },
    end,
  ];
}

function routeBetween(from: DiagramBoard, to: DiagramBoard, followsSource: boolean): Point[] {
  const sameColumn = from.x === to.x;
  const sameRow = from.y === to.y;
  const channel = sameColumn ? (from.x < 400 ? wiringOutside.left : wiringOutside.right) : 440;
  const start = terminalAnchor(from, followsSource && channel === wiringOutside.right ? 440 : channel);
  const end = terminalAnchor(to, channel);
  const railOffset = sameColumn ? 19 : 39;
  const fromRail = from.y + wiringBoardHeight + railOffset;
  const toRail = to.y + wiringBoardHeight + railOffset;

  return sameRow
    ? [start, { x: start.x, y: fromRail }, { x: end.x, y: toRail }, end]
    : [
        start,
        { x: start.x, y: fromRail },
        { x: channel, y: fromRail },
        { x: channel, y: toRail },
        { x: end.x, y: toRail },
        end,
      ];
}

function routeToExit(from: DiagramBoard, previous: DiagramBoard | undefined): Point[] {
  const channel = previous?.y === from.y && previous.x > from.x ? wiringOutside.left : 440;
  const start = terminalAnchor(from, channel);
  const railY = from.y + wiringBoardHeight + 5;
  const exitX = wiringExitBox.x + wiringExitBox.width / 2;
  const exitY = wiringExitBox.y + wiringExitBox.height;
  return [
    start,
    { x: start.x, y: railY },
    { x: channel, y: railY },
    { x: channel, y: exitY + 15 },
    { x: exitX, y: exitY + 15 },
    { x: exitX, y: exitY },
  ];
}

function WiringEndpoint({ label, box }: { label: string; box: typeof wiringSourceBox }) {
  return (
    <g className={styles.wiringSource}>
      <rect {...box} rx="8" />
      <text x={box.x + box.width / 2} y={box.y + box.height / 2} textAnchor="middle" dominantBaseline="middle">
        {label}
      </text>
    </g>
  );
}

function WiringDiagram({ kind, run, boards }: {
  kind: Exclude<WiringType, "p-fail">;
  run: WiringRun;
  boards: Board[];
}) {
  const placements = boards.flatMap((board, index): DiagramBoard[] => {
    const ports = board.kind === "mp1502" ? mp1502Ports : mr52Ports;
    const port = ports.find((item) => item.id === kind);
    return port ? [{ board, port, x: index % 2 === 0 ? 80 : 490, y: index < 2 ? 108 : 392 }] : [];
  });
  if (placements.length !== boards.length || placements.length < 2) return null;

  const byBoard = new Map(placements.map((placement) => [wiringBoardId(placement.board), placement]));
  const firstNode = run.nodes[0];
  const lastNode = run.nodes[run.nodes.length - 1];
  const incomingFromPanel = typeof firstNode === "object" && "location" in firstNode;
  const baseHeight = placements.length <= 2 ? 380 : 664;
  const entryBox = incomingFromPanel ? { ...wiringSourceBox, y: baseHeight + 16 } : wiringSourceBox;
  const drawingHeight = incomingFromPanel ? entryBox.y + entryBox.height + 24 : baseHeight;
  const source = typeof firstNode === "object"
    ? `${incomingFromPanel ? "Desde " : ""}${wiringNodeLabel(firstNode)}`
    : undefined;
  const exit = typeof lastNode === "object" && "location" in lastNode ? `Hacia ${wiringNodeLabel(lastNode)}` : undefined;
  const legs = run.nodes.slice(1).flatMap((node, index) => {
    const previous = run.nodes[index];
    const to = typeof node !== "object" ? byBoard.get(node) : undefined;
    const from = typeof previous !== "object" ? byBoard.get(previous) : undefined;
    const label = `${wiringNodeLabel(previous)} → ${wiringNodeLabel(node)}`;
    if (from && to) {
      return [{ label, points: routeBetween(from, to, index === 1 && !!source) }];
    }
    if (to && source && index === 0) {
      return [{ label, points: routeFromSource(to, entryBox) }];
    }
    if (from && exit && index === run.nodes.length - 2) {
      const predecessor = run.nodes[index - 1];
      return [{ label, points: routeToExit(from, typeof predecessor !== "object" ? byBoard.get(predecessor) : undefined) }];
    }
    return [];
  });

  return (
    <div className={styles.wiringViewport} tabIndex={0} role="region" aria-label="Plano del cableado">
      <svg className={styles.wiringDiagram} viewBox={`0 0 880 ${drawingHeight}`} role="img" aria-label={`Cableado de ${wiringLabels[kind]}`}>
        <rect className={styles.wiringFrame} x="11" y="11" width="858" height={drawingHeight - 22} rx="18" />
        {source && <WiringEndpoint label={source} box={entryBox} />}
        {exit && <WiringEndpoint label={exit} box={wiringExitBox} />}
        {placements.map((placement) => {
          const { x, y } = terminalPosition(placement.port, placement.board.rotation);
          return (
            <g key={wiringBoardId(placement.board)}>
              <text
                className={styles.wiringBoardName}
                x={placement.x + wiringBoardWidth / 2}
                y={placement.y - 8}
                textAnchor="middle"
              >
                {boardName(placement.board)}
              </text>
              <BoardOutline board={placement.board} placement={placement} wirePort={kind} />
              <text
                className={styles.wiringPortName}
                x={placement.x + (x + placement.port.width / 2) * wiringScale}
                y={placement.y + (y - 9) * wiringScale}
                textAnchor="middle"
              >
                {kind === "power" ? "12 V" : placement.port.label}
              </text>
            </g>
          );
        })}
        {legs.map(({ label, points }) => {
          const first = points[0];
          const last = points[points.length - 1];
          return (
            <g key={label} data-wire-segment={label}>
              <polyline className={styles.wiringCable} points={points.map(({ x, y }) => `${x},${y}`).join(" ")} />
              <circle className={styles.wiringContact} cx={first.x} cy={first.y} r="3.5" />
              <circle className={styles.wiringContact} cx={last.x} cy={last.y} r="3.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function WiringPanel({ wiring, boards }: { wiring: NonNullable<Cabinet["wiring"]>; boards: Board[] }) {
  const [selected, setSelected] = useState<WiringType>("power");
  const active = wiring[selected] ? selected : wiringTypes.find((kind) => wiring[kind]);
  if (!active) return null;
  const run = wiring[active];
  if (!run) return null;

  return (
    <section className={styles.wiring} aria-labelledby="wiring-title">
      <h2 id="wiring-title">Cableado del gabinete</h2>
      <div className={styles.wiringOptions} role="group" aria-label="Tipo de conexión">
        {wiringTypes.filter((kind) => wiring[kind]).map((kind) => (
          <button type="button" key={kind} aria-pressed={active === kind} onClick={() => setSelected(kind)}>
            {wiringLabels[kind]}
          </button>
        ))}
      </div>
      <div className={styles.wiringRun} data-wire={active} aria-live="polite">
        {active !== "p-fail" && <WiringDiagram kind={active} run={run} boards={boards} />}
        <ol className={styles.wiringNodes} aria-label={wiringLabels[active]}>
          {run.nodes.map((node, index) => (
            <li key={wiringNodeLabel(node)} className={styles.wiringNode}>
              {index > 0 && active !== "p-fail" && (
                <span className={styles.wiringArrow} aria-hidden="true">→</span>
              )}
              <span className={styles.wiringLabel}>{wiringNodeLabel(node)}</span>
            </li>
          ))}
        </ol>
        {run.note && <p>{run.note}</p>}
      </div>
    </section>
  );
}

export function CabinetMap({ cabinet, links }: { cabinet: Cabinet; links: CabinetLink[] }) {
  const [board, setBoard] = useState<Board>();
  const [port, setPort] = useState<Port>();
  const dialog = useRef<HTMLDialogElement>(null);
  const mrCount = cabinet.boards.filter(({ kind }) => kind === "mr52").length;
  const mpCount = cabinet.boards.length - mrCount;
  const selectedBoardPorts = board?.kind === "mp1502" ? mp1502Ports : mr52Ports;
  const occupiedPorts = board ? selectedBoardPorts.filter((item) => isInUse(board, item.id)) : [];
  const allowUnassignedPorts = cabinet.id === "elevador";
  const inspectablePorts = allowUnassignedPorts ? selectedBoardPorts : occupiedPorts;
  const location = cabinetLocation(cabinet);

  useEffect(() => {
    if (board && !dialog.current?.open) dialog.current?.showModal();
  }, [board]);

  function openBoard(nextBoard: Board) {
    setPort(undefined);
    setBoard(nextBoard);
  }

  const boardButtons = cabinet.boards.map((item) => (
    <button type="button" key={boardName(item)} className={styles.board} onClick={() => openBoard(item)} aria-haspopup="dialog">
      <div className={styles.boardCaption}>
        <strong>{boardName(item)}</strong>
        <Expand size={16} aria-hidden="true" />
      </div>
      <BoardOutline board={item} />
      {item.position && <span>{item.position}</span>}
    </button>
  ));

  return (
    <section className={styles.page} aria-labelledby="cabinet-title">
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}><CircuitBoard size={18} aria-hidden="true" /> Control de acceso</p>
          <h1 id="cabinet-title">{cabinet.name}</h1>
          <p className={styles.subtitle}>Seleccioná una placa para consultar sus conexiones.</p>
        </div>
        <span className={styles.badge}>
          <Layers3 size={16} aria-hidden="true" />
          {mrCount === 1 ? "1 placa MR52" : `${mrCount} placas MR52`}
          {mpCount > 0 && ` · ${mpCount} MP1502`}
        </span>
      </div>

      <nav className={styles.levels} aria-label="Paneles de control de acceso">
        {links.map((link) => (
          <a key={link.id} href={link.href} aria-current={link.id === cabinet.id ? "page" : undefined}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className={styles.overview}>
        <section className={styles.cabinet} aria-label="Vista frontal del gabinete">
          <div className={styles.cabinetHeader}>
            <h2>Vista frontal</h2>
            <span>{location}</span>
          </div>

          <div className={styles.frame}>
            {!cabinet.standalone && (
              <div className={styles.auxiliary}>
                <div className={styles.auxSource}>Fuente</div>
                <div className={styles.auxModules}>Módulos auxiliares</div>
              </div>
            )}
            <div className={cabinet.standalone ? `${styles.boards} ${styles.singleBoard}` : styles.boards}>
              {boardButtons}
            </div>
          </div>
        </section>

        <aside className={styles.guide} aria-labelledby="guide-title">
          <div className={styles.guideIcon}><Cable size={22} aria-hidden="true" /></div>
          <h2 id="guide-title">Consultar una conexión</h2>
          <ol>
            <li>Ubicá la placa según su posición en el gabinete.</li>
            <li>Las borneras en verde indican conexiones en uso.</li>
            <li>Seleccioná una bornera en verde para abrir su ficha.</li>
          </ol>
        </aside>
      </div>

      {cabinet.wiring && <WiringPanel wiring={cabinet.wiring} boards={cabinet.boards} />}

      <dialog ref={dialog} className={styles.dialog} aria-labelledby="board-dialog-title" onClose={() => setBoard(undefined)}>
        {board && (
          <>
            <div className={styles.dialogHeader}>
              <div>
                <p className={styles.eyebrow}>{location}{board.position && ` · ${board.position}`}</p>
                <h2 id="board-dialog-title">{boardName(board)}</h2>
              </div>
              <button
                type="button"
                className={styles.close}
                onClick={() => dialog.current?.close()}
                aria-label="Cerrar vista de placa"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.dialogBody} data-diagram-only={inspectablePorts.length === 0 || undefined}>
              <div className={styles.diagram}>
                <BoardOutline board={board} />
                {selectedBoardPorts.map((item) => {
                  const occupied = isInUse(board, item.id);
                  const position = {
                    className: styles.hotspot,
                    "data-rotation": board.rotation,
                    style: terminalStyle(item, board.rotation),
                  };
                  if (!occupied && !allowUnassignedPorts) {
                    return <span key={item.id} {...position} aria-hidden="true">{item.label}</span>;
                  }
                  return (
                    <button
                      key={item.id}
                      type="button"
                      {...position}
                      title={item.block ? `${item.name} · ${item.block}` : item.name}
                      aria-label={item.name}
                      aria-description={occupied ? "En uso" : undefined}
                      aria-pressed={port?.id === item.id}
                      data-occupied={occupied || undefined}
                      onClick={() => setPort(item)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              {inspectablePorts.length > 0 && (
                <div className={styles.inspect}>
                  {occupiedPorts.length > 0 && <p className={styles.portLegend}>Borneras en uso</p>}
                  <label className={styles.picker}>
                    Bornera
                    <select
                      value={port?.id ?? ""}
                      onChange={(event) => setPort(inspectablePorts.find((item) => item.id === event.target.value))}
                    >
                      <option value="">Elegí en el plano o en la lista</option>
                      {Object.entries(portGroups).map(([kind, label]) => {
                        const group = inspectablePorts.filter((item) => item.kind === kind);
                        if (group.length === 0) return null;
                        return (
                          <optgroup key={kind} label={label}>
                            {group.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.label} · {item.name}{isInUse(board, item.id) ? " · En uso" : ""}
                              </option>
                            ))}
                          </optgroup>
                        );
                      })}
                    </select>
                  </label>
                  <PortResult board={board} port={port} />
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
