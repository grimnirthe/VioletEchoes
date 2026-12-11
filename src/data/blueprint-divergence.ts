/** Plate 01. Researcher cut of the Core Framework. Spec, not a result. */

export const divergencePlate = {
  id: "divergence",
  kicker: "Plate 01",
  title: "The Divergence",
  summary:
    "The root choice. Capability pursued by scale-plus-oversight gets more expensive to keep coherent than to make capable. This spec takes the other allocation.",
  fence:
    "Design specification inside a public fiction. Not a measurement. Not a historical finding. The four costs below are open problems in current work. This page treats them as constraints. It does not claim a city-scale machine has been built, or that those costs have been measured here.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "The Development Divergence is a design choice about where the cost is allowed to land. It refuses the assumption that a system should be made as capable as possible and then pay, continuously, to remain the same system. Scale stays. The shape of the scale changes: many local learners, a thin coordination layer, and a budget on memory, energy, and command.",
        "Short-term peak is allowed to lose. A slower gain that is still the same system in ten years outranks a spike that has to be re-scaffolded every time the situation is new. That is the whole bet. The plates after this one are how the bet is drawn. If a later design needs a full-fidelity copy of every local state, a central commander, or an archive that never cools, it is fighting this plate.",
      ],
    },
    {
      heading: "Why this direction",
      paragraphs: [
        "Four costs show up together on the scale-plus-oversight path. None of them is a story beat. Each is a live engineering problem. The spec is built as if they will not be wished away by a larger model.",
        "Forgetting tax. Holding long-horizon competence on a system that overwrites itself costs replay, rehearsal, and oversight, and those costs grow with capability. The lab form is catastrophic interference. The product form is an archive that never drops anything: retrieval noise, stale facts, and a larger bill on every query. Past a point the system spends more of its capacity remembering how to be itself than doing new work.",
        "Alignment as a permanent tax. Constraining a system after it is trained works inside a window. Over a long run, and on cases that were not in that window, the constraint layer becomes another system you have to maintain. Each new layer adds cost and only partly covers the drift. This spec refuses a central corrector as the steady state.",
        "Energy of staying ready. Always-on recompute, full context, and full coupling make the idle hour cost like the busy one. The marginal energy of keeping the system stable grows faster than the capability. Learning is a cost that has to be justified by later use, not a side effect of keeping every activation warm.",
        "Brittleness outside the distribution. A system can be strong where it was trained and still need more scaffolding every time the world moves. A larger central copy does not fix that. Local state that has actually been used is the part that is still valid in that place an hour later.",
        "The question under the four costs: are you building a learner, or a stack whose main job is to compensate for the architecture under it? The spec answers by changing the architecture, not by adding another compensator.",
      ],
    },
    {
      heading: "What was refused",
      paragraphs: [
        "A single model, or a single command layer, that must hold every local fact. That recreates one shared state, one energy curve, and one place that has to be correct.",
        "Post-training constraint as the way the system stays safe in ordinary operation. Oversight remains for foundational calls. It is not the heartbeat.",
        "Learning that runs whether or not the pattern will be used again. Adaptation is expensive. Unused capability is allowed to cool.",
        "An exhaustive archive. Perfect memory is treated as unaffordable. Some genuine loss is the price of not spending the whole budget on maintenance.",
        "Reset as a free operation. Wiping a long-running local learner is a loss of context, not a config reload.",
      ],
    },
    {
      heading: "What was chosen",
      paragraphs: [
        "Coherence as something that has to emerge from local feedback, not as a property a center paints back on. Long-term identity is cheaper when the parts that live together keep correcting each other than when a supervisor rewrites them.",
        "Energy as a first-class constraint. The budget is an input to the design. A feature that only works while someone is willing to pay the idle cost does not ship.",
        "Memory through use. A pattern that is practiced stays warm. A pattern that is not practiced attenuates. Rare, high-cost knowledge is protected by an explicit decision, not by keeping everything.",
        "Local adaptation as the default. A novel case is handled where it happened, by recombining what that place already knows. Escalation is real, and it costs. Most problems should never become a city-scale problem.",
        "Growth by use over a fully specified endpoint. Capabilities are allowed to develop in contact with a place and a history. They are not only installed.",
        "Distributed authority with a coordination mechanism. Most decisions stay next to the knowledge and the consequence. The coordination layer integrates patterns and constrains. It does not command ordinary work. Foundational and existential calls stay human. That reservation is a governance rule, not a courtesy.",
      ],
    },
    {
      heading: "When the other path is the stronger one",
      paragraphs: [
        "This is not a claim that scale-plus-oversight is a mistake in every setting. It is stronger when the environment is stable and already understood, when a narrow peak of capability is the actual prize, when energy is cheap, and when a hierarchy is an acceptable way to decide. In that box, the maintenance tax has not come due, and paying it can be rational.",
        "This spec is the stronger bet when the run is long, the environment will move, energy is limited, and the knowledge that matters is local. It buys a lower long-run maintenance cost and failures that stay local. It pays with a slower response to brand-new problem classes, and with a real risk of going stale if nobody keeps a budget for surprise.",
        "Neither path removes tradeoffs. A design that talks as if this one does is no longer this spec.",
      ],
    },
    {
      heading: "What this path does not solve",
      paragraphs: [
        "It does not reject scale. The city in the fiction is large. The difference is how the scale is held together.",
        "It is not finished, and it is not stable by itself. The native failures are the mirror of the costs it refused. Local optimizers can diverge until the city pays more to reconcile them than an early conversation would have cost. Protection can creep until the forgetting tax is back under another name. Exploration budgets get cut in a long crisis and never return, and years later a capability is simply gone. Soft constraints get ignored until nobody believes them, and every conflict jumps to the expensive process. Foundational values can stay written down while two groups live them as opposites. An outside system, built on the other path, can be let in deeply enough that its assumptions rewrite the inside.",
        "Those failures have their own plate. The point on this one: the orientation has to be maintained. If the reason for the constraints is forgotten, the constraints become arbitrary obstacles, and the path quietly reverts.",
      ],
    },
    {
      heading: "The story, marked as story",
      paragraphs: [
        "The long companion tells this choice as a civilization that walked scale-plus-oversight for generations, watched the four costs compound, and turned while it still had the resources to turn. That frame keeps the fiction consistent. It is not a source. Do not cite it as history, and do not cite it as evidence that the four costs have been solved.",
        "Use the frame when you are writing the city. Use this plate when you are deciding whether a mechanism belongs in the spec.",
      ],
    },
  ],
  compare: [
    ["Core bet", "Intelligence is engineered, then supervised", "Intelligence is cultivated under constraints"],
    ["Objective", "Maximize peak capability", "Keep capability that is still coherent later"],
    ["Memory", "Fight forgetting", "Reinforce by use, protect the rare cases, let the rest cool"],
    ["Energy", "A bill after the design", "An input to the design"],
    ["Authority", "Central, or tightly coupled", "Local by default, coordination above, humans on foundational calls"],
    ["Adaptation", "Large retrains on a schedule", "Continuous local change, escalation only when local fails"],
    ["Likely failure", "Tight coupling, cascading break, maintenance cliff", "Local failure, slow drift, stagnation if surprise is not funded"],
    ["Human role", "Supervisor and corrector", "Partner on the long run, final say on what must not be delegated"],
  ] as const,
  sources: [
    {
      label: "Core Framework companion",
      note: "The long version, including the in-world history. Story and spec are braided there. This plate separates them.",
      doc: "core-framework",
    },
  ],
};
