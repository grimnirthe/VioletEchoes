/** Science door. The city spec, not the culture walk. */

export const blueprintIntro = {
  kicker: "The Facts",
  title: "The blueprint",
  summary:
    "The science door. Each part of the city, and why that part was drawn that way. For research and engineering. The other door is the culture.",
};

export type BlueprintPlate = {
  id: string;
  title: string;
  why: string;
  /** Set once the long plate is written. */
  to?: string;
};

export const blueprintPlates: BlueprintPlate[] = [
  {
    id: "divergence",
    title: "The Divergence",
    why: "The choice: scale-plus-oversight costs more to keep coherent than to make capable.",
    to: "/info/plate/divergence",
  },
  {
    id: "topology",
    title: "Topology",
    why: "Core, spines, edge. The hierarchy on the schematic, in words.",
    to: "/info/plate/topology",
  },
  {
    id: "edge-nodes",
    title: "Edge nodes",
    why: "Learning stays next to the work. Local first. Reset is a real loss.",
    to: "/info/plate/edge-nodes",
  },
  {
    id: "data-spines",
    title: "Data spines",
    why: "The link is lossy on purpose. A full copy of everything rebuilds the problem.",
    to: "/info/plate/data-spines",
  },
  {
    id: "eimyrja",
    title: "Eimyrja",
    why: "Pattern integration and constraint. Not a commander. No live twin of every node.",
    to: "/info/plate/eimyrja",
  },
  {
    id: "memory",
    title: "Memory",
    why: "Use keeps a pattern warm. Disuse cools it. Rare, critical things are protected on purpose.",
    to: "/info/plate/memory",
  },
  {
    id: "energy",
    title: "Energy",
    why: "Cost is a design input, not a bill you get later.",
    to: "/info/plate/energy",
  },
  {
    id: "safety",
    title: "Safety",
    why: "Make the dangerous moves expensive, slow, and visible. Say what this does not solve.",
    to: "/info/plate/safety",
  },
  {
    id: "governance",
    title: "Governance",
    why: "Most decisions stay local. Foundational calls stay human.",
    to: "/info/plate/governance",
  },
  {
    id: "outside",
    title: "Outside systems",
    why: "Translate at the boundary. Do not let an outside design rewrite the inside.",
    to: "/info/plate/outside",
  },
  {
    id: "failure",
    title: "Failure modes",
    why: "Coherence fracture, protection creep, exploration starvation, soft-constraint collapse.",
    to: "/info/plate/failure",
  },
  {
    id: "materials",
    title: "Materials plate",
    why: "Protonic matrix, osmotic supply, circadian rebuild. An illustrated build, not a result.",
    to: "/info/plate/materials",
  },
  {
    id: "open-hardware",
    title: "Open hardware",
    why: "The single lattice that would think and spend in one piece. Still not a device.",
    to: "/info/plate/open-hardware",
  },
];
