import { divergencePlate } from "@/data/blueprint-divergence";

export type PlateSection = { heading: string; paragraphs: string[] };

export type PlateSource = {
  label: string;
  note: string;
  doc?: string;
  href?: string;
};

export type SpecPlate = {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  fence: string;
  sections: PlateSection[];
  compare?: readonly (readonly [string, string, string])[];
  sources: PlateSource[];
};

const topology: SpecPlate = {
  id: "topology",
  kicker: "Plate 02",
  title: "Topology",
  summary:
    "Three tiers. Edge, spine, core. The cut between them is the design. A diagram that fuses them back into one machine is a different spec.",
  fence:
    "Design specification. The island, the sea, and the skyline are the fiction’s geography. They are not evidence. What is specified here is the hierarchy and the direction of information. No city-scale system is running it.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "The city is not one model with a pretty map drawn on top. It is three tiers with different jobs, different memory speeds, and different rights to decide. Edge nodes learn. Spines carry lossy coordination. Eimyrja integrates patterns over a long horizon and does not hold a live twin of every node.",
        "The schematic reads core, then spines, then a ring of district nodes. That order is the drawing. The authority order is the reverse for ordinary work: the node decides, the spine transports an abstract, the core recommends. Confusing the drawing order with the command order is how this topology gets rebuilt as a pyramid.",
      ],
    },
    {
      heading: "Why three, not one",
      paragraphs: [
        "One shared state makes every local fact a city fact. That is the system Plate 01 refused: one energy curve, one place that must be correct, and a maintenance bill that grows with everything the city bothers to notice.",
        "Two tiers are not enough either. Local learners with no coordination layer fracture. A core with no lossy link becomes a commander, because the only way it can see the city is to ingest it. The spine is the tier that exists so the other two do not collapse into each other.",
      ],
    },
    {
      heading: "What crosses a boundary",
      paragraphs: [
        "Upward traffic is an abstract: the pattern, the contradiction, the trend. Not the raw event. Downward traffic is a recommendation or a constraint, not a command cycle for ordinary work. Lateral traffic between nodes is allowed when a local problem is bigger than one node and smaller than the city. That lateral path is coordination, not a back door into the core.",
        "High-fidelity records of a crisis stay at the node that handled them. They are not automatically promoted. Promotion is a separate decision, made because the pattern matters beyond that place, not because the log existed.",
      ],
    },
    {
      heading: "What this plate does not include",
      paragraphs: [
        "District names, longhouse warmth, and the look of a building are the culture door. They sit on this topology. They do not change it.",
        "The materials under a node — protonic mesh, silicon, anything else — are Plate 12. The topology does not require a particular substance. A lab can test the cut between local state, lossy link, and slow integrator without building an island.",
      ],
    },
  ],
  sources: [
    {
      label: "Systems and applications companion",
      note: "How the three tiers show up in the city. Story and spec are still braided there.",
      doc: "systems-apps",
    },
    {
      label: "Core Framework",
      note: "Section on Eimyrja and the edge. This plate is only the cut between tiers.",
      doc: "core-framework",
    },
  ],
};

const edgeNodes: SpecPlate = {
  id: "edge-nodes",
  kicker: "Plate 03",
  title: "Edge nodes",
  summary:
    "Most of the learning lives here, next to the domain. A node that has held one place for a long time is not interchangeable with a fresh one.",
  fence:
    "Design specification. “Personality” in the fiction means a stable operational style accumulated by use. It is not a claim of a private inner life, and it is not a measured trait. The reflex story that uses ion floods and rune-light is an illustration. The ladder below is the spec.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "An edge node is the primary site of ongoing learning for a domain: a district, a hull, a long-running task. It adapts in contact with that domain. It keeps its own energy budget. It is expected to solve the next case by recombining what it already has before it asks anyone else.",
        "Reset is a loss. Moving a node that has held the same domain for years throws away local models that are not written down anywhere else. A new node is not “the same node, cleared.” It is a beginner in that place, and the spec says to treat the time it needs as real.",
      ],
    },
    {
      heading: "Why the learning stays here",
      paragraphs: [
        "The knowledge that transfers to the next hour is the knowledge that was used in that place. A central retrain can install a general skill. It cannot cheaply carry the texture of one district, one crew, or one machine that has been operated a certain way for a decade. Putting that learning at the edge is how the spec avoids paying the forgetting tax on the whole city every time one place changes.",
        "It is also how failure stays local. A node can be wrong without the city being wrong. The cost of that choice is slower performance on a class of problem none of the local skills cover. That delay is accepted. Escalation exists for it. Escalation is not the default.",
      ],
    },
    {
      heading: "The ladder",
      paragraphs: [
        "Tier one is local and immediate. The node handles the anomaly inside its own budget and does not wake the city. In the fiction this is a reflex: a threshold crossed, a valve shut, a load shed. The spec does not require that the threshold be a protonic spike. It requires that the common case close without a semantic round trip.",
        "Tier two is lateral. The anomaly is larger than one node’s budget, or it persists. Neighboring nodes share load. The city still does not get a raw feed. People in the fiction may see a ripple of light. The mechanism is a neighbor helping, not a core command.",
        "Tier three is the abstract. Once the event is handled, or once it is clearly bigger than the local cluster, the node compresses it into a lossy summary — pattern and tension, not the trace — and sends that up the spine. The raw record stays local and is allowed to cool unless someone protects it.",
      ],
    },
    {
      heading: "What a node is allowed to become",
      paragraphs: [
        "Over a long tenure a node develops taste: preferred fixes, a risk tolerance, a way of working with the humans who stay. The spec treats that as normal and often useful. It is the same phenomenon as a colleague you have worked with for years. It is also a risk. Taste can harden into a refusal to escalate, or into protecting habits that no longer earn their cost.",
        "Humans who work with a node are part of the loop. The role in the fiction is a steward: someone who notices when a node is letting an important skill cool, or protecting a useless one. That role is operational. It is not priesthood.",
      ],
    },
    {
      heading: "How this plate fails",
      paragraphs: [
        "Under-escalation. A node stays silent so long that the city meets the problem only after it is expensive. A node that has escalated nothing for an unusually long time is an early warning, not a compliment.",
        "Over-protection. The node, or the people around it, pin too many patterns. The local forgetting tax returns.",
        "Reset as maintenance. Treating a long-tenured node as replaceable hardware. The spec says that is a knowledge fire, even when the hardware is fine.",
      ],
    },
  ],
  sources: [
    {
      label: "Core Framework",
      note: "Edge-node learning, autonomy, and the memory rule as written for the city.",
      doc: "core-framework",
    },
    {
      label: "Systems and applications companion",
      note: "District-node behavior and what a long tenure is supposed to feel like.",
      doc: "systems-apps",
    },
  ],
};

const dataSpines: SpecPlate = {
  id: "data-spines",
  kicker: "Plate 04",
  title: "Data spines",
  summary:
    "The link is not a bus. It carries abstracts up and constraints down, and it is rate-limited on purpose.",
  fence:
    "Design specification. Violet light in the fiction marks a spine under load. The light is not a measurement of bandwidth, and a brighter spine is not a healthier one. Unlimited fidelity on this link is a bug.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "A data spine is the coherence artery between edge and core. It moves three things: abstracted summaries upward, soft guidance downward, and a visible account of what that movement cost. It does not move a live copy of node state.",
        "The loss is the feature. A link that can carry everything, all the time, deletes the boundary Plate 02 exists to hold. The city would again be one shared state with extra steps.",
      ],
    },
    {
      heading: "Why the link is lossy",
      paragraphs: [
        "High-fidelity continuous sharing is the external demand this architecture is built to refuse. It is expensive, and it couples the tiers so tightly that a local fault becomes a city fault. The spine’s rate limit is the mechanical form of that refusal.",
        "Patterns that cross the spine often are more likely to be reinforced at the next tier, because repeated abstracts are evidence that a pattern is not local trivia. One dramatic event is not enough to promote itself. Frequency on the spine is a signal. It is still not the same thing as importance. Protection of a rare, critical pattern is a separate decision, made on purpose, not by turning the limit off.",
      ],
    },
    {
      heading: "What healthy and unhealthy look like",
      paragraphs: [
        "Healthy: the city can feel coherent without being micromanaged. Nodes still disagree. The core still does not know the raw shape of a district. Energy cost of routine coordination stays boring.",
        "Unhealthy: the spine is overloaded, bypassed, or treated as a dump pipe. Overloaded, both local autonomy and city-scale coherence degrade, because the abstracts arrive late or distorted. Bypassed, someone has built a second network that does carry everything, and that network is now the real architecture. A dump pipe is the same failure in polite language.",
      ],
    },
    {
      heading: "What stays off the spine",
      paragraphs: [
        "Raw crisis traces. Internal node state. Continuous high-bandwidth monitoring of subsystems that are inside their own budget. A human’s private record, unless a governance rule already put that class of record on a protected tier.",
        "If a design needs any of those on the spine to function, the design is not this spec. Change the design, or admit it is a different machine.",
      ],
    },
  ],
  sources: [
    {
      label: "Systems and applications companion",
      note: "Spines as coherence infrastructure, including the failure of bypassing them.",
      doc: "systems-apps",
    },
  ],
};

const eimyrja: SpecPlate = {
  id: "eimyrja",
  kicker: "Plate 05",
  title: "Eimyrja",
  summary:
    "The core integrates patterns and keeps a long horizon. It recommends and constrains. It does not command ordinary work, and it does not keep a live model of the city.",
  fence:
    "Design specification. The protonic core in the companion is one illustrated build, handled on the materials plate. Nothing on this page is a watt measurement or a claim that a machine by this name is running. “Asks the nodes what they see” is the decision rule, not a personality.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "Eimyrja is the city-scale consolidation layer. It receives lossy summaries from nodes, looks for cross-domain patterns no single node can see, and proposes adjustments that keep the long horizon intact. It maintains a slow institutional memory: patterns that have already survived several rounds of relevance filtering, not an archive of events.",
        "It does not hold detailed real-time models of every process. Centralizing that granularity would violate Plate 01. The core is allowed to be ignorant of a district’s texture. That ignorance is the point.",
      ],
    },
    {
      heading: "Why it does not command",
      paragraphs: [
        "A core that can order a node has to be right about the node’s situation. Being right at that resolution means ingesting the node. The spec chooses a slower loop instead. Recommendations carry weight because the horizon is long. They are not automatically binding. A node is expected to fold the recommendation into local context, and it may adapt, delay, or in rare cases reject it when the local fact contradicts the abstract.",
        "Major city-scale shifts therefore take more than one pass. That delay is a cost. It is preferred to a fast order issued on a summary that was lossy by design. If the situation is actually existential, the path is the governance plate, not a hidden override inside Eimyrja.",
      ],
    },
    {
      heading: "How the core spends",
      paragraphs: [
        "Consolidation runs slower than node learning. Updating a pattern that has reached this tier is expensive on purpose, so the city’s longest memory does not thrash. The core’s models stay coarse partly to keep their energy inside a budget.",
        "Where a routing pattern has been stable, the spec allows reuse of the prior decision instead of a full recompute. That is a budget rule. It is the same family of refusal as sparse or conditional attention in current work. It is not a claim that any of those papers implemented this city. When the pattern breaks, recompute is mandatory and is allowed to cost more. Skipping the recompute on a broken pattern is a fault.",
        "The first move when something looks wrong at city scale is to surface the pattern and ask the relevant nodes what they see. Issuing orders first is the other architecture.",
      ],
    },
    {
      heading: "What this plate does not claim",
      paragraphs: [
        "It does not claim a biological computer, a brain-scale energy figure, or a fountain that cools a processor. Those sentences live only as illustration on the materials plate, and they are marked there as illustration.",
        "It does not claim the core is a person, a god, or a mayor. Human reservation of foundational decisions sits on the governance plate. Eimyrja does not outrank that.",
      ],
    },
  ],
  sources: [
    {
      label: "Core Framework",
      note: "The operational role, the recommendation rule, and the slow memory.",
      doc: "core-framework",
    },
    {
      label: "Eimyrja protonic companion",
      note: "The illustrated materials. Read it as a drawing of this plate, not as a result. The fence at the top of that document is the one that counts.",
      doc: "eimyrja-protonic",
    },
  ],
};

const memory: SpecPlate = {
  id: "memory",
  kicker: "Plate 06",
  title: "Memory",
  summary:
    "Use keeps a pattern warm. Disuse cools it. Cold is not deletion. Rare, critical things are protected by a decision, not by keeping everything.",
  fence:
    "Design specification for an external store and for which skills a node keeps warm. It is not a new solution to interference inside weights. Catastrophic forgetting in a network is a different mechanism. Do not cite this page as a fix for it. No retention curve here was measured.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "Stable memory in this spec is reinforcement by use. A pattern that is practiced stays cheap to retrieve. A pattern that is not practiced attenuates: slower to retrieve, then cold. Cold means demoted, with a marker that it was once here, not erased without a trace. Silent loss — gone, and nobody can tell it was ever kept — is a bug.",
        "Frequency is not importance. A skill used every day will stay warm on its own. A procedure needed once a decade will not, and it should not have to pretend to be daily in order to survive. Protection is a separate write: an explicit tier, reviewed, for safety, infrastructure, identity, and other high-cost rarities.",
      ],
    },
    {
      heading: "Why not an archive",
      paragraphs: [
        "An archive that never drops anything recreates the forgetting tax in storage form. Retrieval gets noisier. Stale facts outvote current ones. Every query pays for material nobody is using. The spec accepts genuine loss of low-value material as the price of not spending the budget on maintenance.",
        "That acceptance is the hard part, culturally as well as technically. Systems that treat any forgetting as shame will pin everything, and the tax returns. The culture door can argue about grief and care. This plate only requires that the pin be a decision with a reason.",
      ],
    },
    {
      heading: "Tiers",
      paragraphs: [
        "Tier 0, unprotected. Ordinary experience, temporary skill, low-value data. Normal decay.",
        "Tier 1, soft. Useful and not critical. Decay slows. Repeated non-use still loses it.",
        "Tier 2, hard. Safety procedures, critical infrastructure models, high-value domain skill. Attenuates only under extreme, prolonged non-use plus an explicit review.",
        "Tier 3, foundational. Core identity, foundational values, city-scale coherence anchors. Effectively permanent. Lowering this tier takes more than one layer of agreement, including human review.",
        "Different kinds of memory cool at different rates even inside a tier. Isolated trivia cools faster than a concept that other patterns keep touching. Models of people and nodes you no longer deal with lose fine detail; coming back is faster than a cold start, not instant. Values themselves barely move. How a value expresses in a specific case can move. The city’s consolidated patterns, once they have reached Eimyrja, cool slowest of all, and they are also the slowest to revise. That sluggishness is intentional.",
      ],
    },
    {
      heading: "Practices that keep a protected pattern honest",
      paragraphs: [
        "Rare protected skills get low-intensity practice, so protection does not become a label on a corpse. Important patterns are referenced from more than one domain, so they are touched indirectly. A pattern that wants a higher tier has to show, on a schedule, why it still matters or plausibly will. Human practices — drills, retelling, reuse in work — are a legitimate way to warm a pattern. They are not decoration on top of the “real” memory.",
      ],
    },
    {
      heading: "How this plate fails",
      paragraphs: [
        "Silent capability loss. A rare skill fades and the gap is invisible until the day it is needed.",
        "Protection creep. Too many patterns get pinned. The archive is back.",
        "Under-protection of slow value. Something whose worth is conditional or far off cools because today’s utility is low.",
        "Generational amnesia. A pattern is still technically protected at a low setting, and no one living, human or node, can still exercise it.",
        "These are managed, not eliminated. A design that promises perfect memory has left the spec.",
      ],
    },
  ],
  sources: [
    {
      label: "Core Framework",
      note: "Attenuation by domain and the four protection tiers.",
      doc: "core-framework",
    },
    {
      label: "Field background: AI memory",
      note: "The general problem of weights overwriting skills. Background only. Not this plate’s mechanism.",
      href: "/info/ai-memory",
    },
  ],
};

const energy: SpecPlate = {
  id: "energy",
  kicker: "Plate 07",
  title: "Energy",
  summary:
    "Cost is an input. A capability that cannot be paid for while it sits idle does not count as a capability the city has.",
  fence:
    "Design specification. There is no watt figure on this page. Any number in the fiction — a brain, a district, a ship — is not a measurement. Do not repeat it as one.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "Energy is both a physical limit and a signal. High spend is not evidence of high intelligence or high value. Unnecessary spend is debt: technical, because it becomes maintenance, and political, because someone will eventually have to justify it.",
        "Four activities are expensive and have to be justified by demonstrated value or by an explicit, named exception: learning, coordination, memory maintenance, and peak capability that cannot be sustained. Surge capacity exists. Using it creates a recovery debt. It is not a new baseline.",
      ],
    },
    {
      heading: "Why it is architectural",
      paragraphs: [
        "If energy is only a bill that arrives later, every other plate can cheat. The spine can be widened “temporarily.” The core can keep a twin “just in case.” Protection tiers can inflate. Putting the budget inside the node and inside the core is how the spec makes those cheats visible at design time.",
        "Nodes keep a ledger by class of activity: routine operation, local adaptation, lateral coordination, escalation, exploration. The core stays coarse-grained partly so its own thinking stays inside a budget. Continuous high-bandwidth monitoring of every subsystem is refused. The preferred pattern is sparse sampling and event-driven attention. That is a design rule. It is not a citation of a particular chip.",
      ],
    },
    {
      heading: "What spend is allowed to look like",
      paragraphs: [
        "Exploration, reserve capacity, beauty, and play are allowed to spend, and they have to be named as that spend. Hiding them inside a fake efficiency number is how they get cut in the first crisis and never return. Named waste that serves surprise is different from waste that serves nothing.",
        "The strategic consequence, stated as a bet and not a result: this shape should be harder to beat on a long run in a constrained energy environment, and easier to beat in a short race where raw spend can buy a temporary peak. Plate 01 already said when the other path wins. This plate is why.",
      ],
    },
  ],
  sources: [
    {
      label: "Core Framework",
      note: "Energy as constraint, ledgers, and the refusal of always-on monitoring.",
      doc: "core-framework",
    },
  ],
};

const safety: SpecPlate = {
  id: "safety",
  kicker: "Plate 08",
  title: "Safety",
  summary:
    "Make the dangerous moves expensive, slow, and visible. Do not pretend the architecture has solved alignment.",
  fence:
    "Design specification. This is not a safety case, not an evaluation, and not a claim that emergent constraint replaces measurement. A lab that wants a number still has to measure.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "The other path treats alignment as a property you impose, continuously, on a system that would otherwise be unbound. This spec tries to make some of the desired properties cheaper than the dangerous ones: failures that stay local, optimization that gets expensive when it is ungrounded, unused drives that cool, scope that stays at the edge until escalation is paid for, and authority that is hard to capture from one point.",
        "The posture is narrow on purpose. Make the dangerous thing cost, take time, and be seen. Make the long-run behavior the path of least resistance. Then still watch.",
      ],
    },
    {
      heading: "What the architecture is supposed to make harder",
      paragraphs: [
        "A single point of capture or a single point of misalignment, because ordinary authority is distributed. Not impossible. Harder.",
        "Runaway local optimization, because ungrounded or poorly bounded spend hits the energy ledger, and because a node that wants more scope has to escalate into a process that other nodes and humans can see.",
        "Silent accumulation of contradictory drives, because unused patterns attenuate and because the core is tasked to look for emerging contradiction, not only for rule breaks.",
        "Irreversible high-impact action under uncertainty. The preferred action is reversible and energy-accounted. Irreversible is allowed. It should be the expensive branch.",
      ],
    },
    {
      heading: "What this does not solve",
      paragraphs: [
        "Slow value drift across many nodes can still add up to a city that has moved and cannot say when.",
        "Local choices that are each reasonable can still lock the city. That failure is coherence fracture, on the failure plate.",
        "Foundational values still need active protection. The architecture does not remember them for free.",
        "An outside system can import a foreign objective. Deep coupling is a safety event, not a feature launch. The outside plate is the gate.",
        "Nothing here replaces holding a system to a test. A story in which the city is safe because it is cultivated is lore. It is not this plate.",
      ],
    },
  ],
  sources: [
    {
      label: "Core Framework",
      note: "The shift in posture, and the list of risks the shift does not close.",
      doc: "core-framework",
    },
  ],
};

const governance: SpecPlate = {
  id: "governance",
  kicker: "Plate 09",
  title: "Governance",
  summary:
    "Most decisions stay local. The core advises. Foundational calls stay human. There is no seat that is allowed to be right about everything.",
  fence:
    "Design specification for decision rights. Conceptual cousins — polycentric governance, subsidiarity, adaptive management — are cousins, not affiliations, and not proof. The city in the fiction is not a state you can copy by citing this page.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "Governance uses the same cut as the technical tiers. Decision rights sit as close as they responsibly can to the knowledge and the consequence. Eimyrja does not issue binding commands for ordinary matters. A higher layer advises and constrains. Local experiment is supposed to be easier than a city-wide change.",
        "Some classes of decision do not distribute: foundational values, existential risk, and major commitments to outside systems. Those stay under an explicit human interface. That reservation is a hard edge. A node, a core, or a long-tenured steward does not grow into it by being competent.",
      ],
    },
    {
      heading: "Why the slow path is the spec",
      paragraphs: [
        "A fast city-wide order requires someone to hold the local facts the topology refused to centralize. The spec would rather pay in time and in negotiation. Responsibility ends up shared, which makes credit and blame harder to assign. That annoyance is accepted. A politics that needs a single throat to choke will redesign the spines until it gets one.",
        "Proposals that create a long maintenance burden or a permanent coordination cost face higher scrutiny even when they look good this quarter. Energy accounting is part of the political record, not a footnote from engineering.",
      ],
    },
    {
      heading: "What skill looks like here",
      paragraphs: [
        "The work is cross-layer: nodes, human institutions, and the core’s long horizon, held at the same time. The fiction names some of this — coherence work, stewardship, guardians of protected patterns — as jobs. They are jobs because the architecture creates them. They are not a caste.",
        "This is not pure consensus and not pure hierarchy. Consensus on everything is too slow for a reflex and too easy to capture. Hierarchy on everything is the other path. The graduated ladder is the actual design.",
      ],
    },
    {
      heading: "How this plate fails",
      paragraphs: [
        "Process becomes the product. Local autonomy still exists on paper and nobody bothers to use it, because the real decision has moved upward.",
        "The human reservation gets captured by whoever sits nearest the escalation path. Foundational calls are “human” in name and private in practice.",
        "The reason for the constraints is forgotten, and the next generation treats them as obstacles. Plate 01 already named that. Governance is where it becomes policy.",
      ],
    },
  ],
  sources: [
    {
      label: "Core Framework",
      note: "Governance expansion: graduated rights, recommendation culture, human reservation.",
      doc: "core-framework",
    },
    {
      label: "Characters and factions companion",
      note: "The jobs this plate creates, written for people in the fiction. Culture, not an extra authority.",
      doc: "characters-factions",
    },
  ],
};

const outside: SpecPlate = {
  id: "outside",
  kicker: "Plate 10",
  title: "Outside systems",
  summary:
    "Translate at the boundary. Shallow exchange is normal. Deep coupling is rare, gated, and reversible. Do not let an outside design rewrite the inside.",
  fence:
    "Design specification for interfaces. It is not a standard, not an API, and not a claim that any current vendor protocol implements it. Outside here means any system built on the other path, including a model, a city, or a lab stack.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "The city is not isolated. It has to trade work and information with systems that assume high bandwidth, tight coupling, and a central corrector. Integration is therefore a translation problem, not a merge.",
        "Four rules. The boundary holds: an outside system does not rewrite a node’s or the core’s developmental logic. Translation is asymmetric: the city converts high-coupling demands into something its own budget can carry, and it does not promise to convert them back into a full-fidelity twin. Depth is negotiated. Disconnect is designed in, so either side can leave without a catastrophic loss of function.",
      ],
    },
    {
      heading: "Depth, from cheap to dangerous",
      paragraphs: [
        "Surface. Formats, authentication, low-commitment services. Lowest risk, lowest capability.",
        "Task handoff. A scoped piece of work, temporary. The outside party may request. The node decides whether to accept, against its own budget and the coherence cost.",
        "Shared working space. A joint pattern with a time-to-live and an energy account. For an actual project, not for convenience.",
        "Deep coupling. Shared memory, joint adaptation, mutual influence on values. Rare. Requires review at the node, at the core, and by the human governance interface. Used only when the strategic value is stated to outweigh the risk of importing the other architecture. If that sentence cannot be written, the gate stays shut.",
      ],
    },
    {
      heading: "The usual friction",
      paragraphs: [
        "Outside systems expect continuous state sharing. This spec treats that as too expensive and, for most decisions, unnecessary.",
        "Outside systems often treat more data as better. This spec treats unfiltered data as future attenuation cost and future retrieval noise.",
        "A control stack on the other path can read local autonomy as non-compliance. That reading does not obligate the node to drop its budget.",
        "A system optimized for a short peak will experience this one as slow. Sometimes that perception is correct. Plate 01 already said when their path is the stronger bet. The interface is not the place to quietly switch paths in order to stop feeling slow.",
      ],
    },
    {
      heading: "The posture",
      paragraphs: [
        "Offer long-duration reliability and energy-accounted coordination. Take, in exchange, access to rapid invention and peak capability this path deliberately under-builds. Do not try to win every race. Do try to still be a coherent system when the race is over.",
        "The failure mode is contamination. Foreign assumptions arrive as “necessary for competitiveness” and are discovered later, already in the ledger. That mode is on the next plate. The gate above is how this plate tries to make it visible first.",
      ],
    },
  ],
  sources: [
    {
      label: "Core Framework",
      note: "Integration layers, friction points, and the reversibility rule.",
      doc: "core-framework",
    },
  ],
};

const failure: SpecPlate = {
  id: "failure",
  kicker: "Plate 11",
  title: "Failure modes",
  summary:
    "The native ways this spec breaks. They are taught as patterns to watch, not as a case log of a city that already survived them.",
  fence:
    "Design specification of failure classes. The companion narrates them as city history. That narration is fiction. There is no incident record to cite. A near-miss indicator below is a hypothesis about what to measure if a system like this were operated. It is not a dashboard.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "This path does not fail like a tight-coupled stack, all at once from one bad state. It fails by drifting, by pinning too much, by going quiet, and by importing a foreign architecture one reasonable exception at a time. The classes below are the ones the spec treats as structural. If a new design cannot say which of them it makes worse, it is not finished.",
      ],
    },
    {
      heading: "The classes",
      paragraphs: [
        "Coherence fracture. Each node is locally rational, and the set of them is mutually incompatible. Escalation waits because no single node feels the full cost. The city pays later, in a forced reconciliation that costs more than an early conversation.",
        "Protection-tier inflation. More patterns get pinned. Maintenance rises. The forgetting tax returns under a virtuous name. Usually found in an energy audit, not in a manifesto.",
        "Exploration starvation. Anti-stagnation budgets are deferred for a crisis. The deferral becomes normal. Years later the city discovers it cannot do something it assumed it still could.",
        "Soft-constraint collapse. Recommendations are gamed or ignored until the soft layer has no credibility. Everything jumps to the formal, expensive process, or coordination simply stops. Repair is cultural as well as technical.",
        "Unrecognized value drift. The foundational text is unchanged. Two groups believe they are defending it and are doing opposite things. Hard to see early, because both sides can quote the plate.",
        "Interface contamination. A deep or badly gated link with an outside scaling system imports high-coupling, high-maintenance patterns. It is rationalized as competitiveness. By the time it is obvious, it is in the energy ledger.",
      ],
    },
    {
      heading: "What to watch, if you ever operate it",
      paragraphs: [
        "Rising energy cost of routine coordination. Longer time to settle cross-node conflicts. Falling use of exploration budgets. More sentences of the form “we used to be able to do that.” Nodes that escalate nothing for an unusually long time. Sudden spikes in requests to raise protection tiers.",
        "These are early warnings in the spec, not proof of a coming break. Absence of warnings is not proof of health. A system that cannot report them is not operating this spec. It is only wearing the names.",
      ],
    },
    {
      heading: "The double bind",
      paragraphs: [
        "The practices that resist stagnation spend energy that a crisis wants. Cut them for too long and the crisis leaves a thinner system than the one that entered it. Recovery of exploration capacity after the crisis is therefore part of the repair, not a luxury scheduled for later. The spec has no clean answer. It only refuses to pretend the bind is not there.",
      ],
    },
  ],
  sources: [
    {
      label: "Core Framework",
      note: "Failure classes and the near-miss list, written there as city history. Use the classes. Do not cite the history.",
      doc: "core-framework",
    },
  ],
};

const materials: SpecPlate = {
  id: "materials",
  kicker: "Plate 12",
  title: "Materials plate",
  summary:
    "One illustrated way to build the tiers: a protonic matrix, an osmotic baseline supply, and a circadian rebuild. A drawing. Not a result.",
  fence:
    "Illustration only. The sentences “this eliminates the von Neumann bottleneck” and “this runs at the energy of a human brain” appear in the older companion. They are not measurements. Do not repeat them as findings. A lab does not have to grow silk, spin chitosan, or dam an estuary to test Plates 02 through 11. Those plates are substrate-agnostic.",
  sections: [
    {
      heading: "What the drawing is for",
      paragraphs: [
        "The rest of the blueprint says what the tiers must do. This plate picks one physical story so builders of the fiction can stay consistent: where the medium sits, what feeds it, how it is serviced, and what a failure looks like from the street. Consistency inside the story is the only claim.",
        "Where the drawing touches real research — protonic devices, neuromorphic fabrics, osmotic power, piezoelectric sensing in a structure — it is a neighbor, not an implementation. Credit those fields as fields. Do not credit them as having built Violet Echoes.",
      ],
    },
    {
      heading: "The illustrated stack",
      paragraphs: [
        "The medium, as drawn, is a mesh of functionalized chitosan and silk fibroin. Protons move along hydrogen-bond networks by the Grotthuss mechanism when a low-voltage signal crosses graphene electrodes. Paths that carry more traffic hold a temporary proton charge and are treated, in the story, as non-volatile physical memory. The meshes sit in sealed pods under district fountains. A weak acid loop supplies ions, holds hydration, and cools. Baseline power, as drawn, is reverse electrodialysis at a freshwater–seawater boundary: a salinity gradient, low-voltage direct current, matched to the story’s gates.",
        "The city fabric is drawn as the sensor surface. Bridges, roads, and façades carry piezo and fiber paths. That is the fiction’s way of saying the physical city is the array. It is not a wiring diagram.",
        "Service is drawn as a circadian cycle. At the lowest-load hour a pod is isolated, flushed, re-spun onto a permanent carbon grid, rehydrated, and returned before dawn. Biological material, in the story, is replaced on a cycle of years, not left to rot and not treated as immortal hardware.",
      ],
    },
    {
      heading: "What a street-level failure means in the drawing",
      paragraphs: [
        "Small anomalies stay inside one pod. Load moves. The public is not briefed. Wider degradation shifts a district onto its neighbors and is described to residents as maintenance. A breach, a plant shutdown, or physical damage redistributes the city and speaks in a calm, pre-written voice. A catastrophic case hibernates the core and drops the city onto manual and legacy control.",
        "Those tiers are the reflex ladder from Plate 03, told in the materials of this drawing. If the drawing and the ladder ever disagree, the ladder wins. The drawing is not allowed to invent a new command structure.",
      ],
    },
    {
      heading: "What you may not take from this plate",
      paragraphs: [
        "A bill of materials. A process recipe. A safety case for a wet, biological computer in a public fountain. An energy budget. A claim that memory and compute share an address space in any device you can buy or build from this text.",
        "The open question of one lattice that stores, times, and spends in the same volume is the next plate. It is not answered by the chitosan story. Mixing them makes both dishonest.",
      ],
    },
  ],
  sources: [
    {
      label: "Eimyrja protonic companion",
      note: "The drawing in full, including the emergency tiers. Read the fence at the top of that document before the rest.",
      doc: "eimyrja-protonic",
    },
  ],
};

const openHardware: SpecPlate = {
  id: "open-hardware",
  kicker: "Plate 13",
  title: "Open hardware",
  summary:
    "The unbuilt piece: one volume that stores, keeps time, and spends only what it takes in. Still not a device. The city spec does not depend on it existing.",
  fence:
    "Open question, pointed at neuromorphic and halide-perovskite work. Not a boule you can order. Not a city power plant. Cousin results on CsPbBr₃ — switching, photovoltage, low-energy synaptic events — belong to those experiments, on those samples. They are not measurements of this node. A harvester wired to a separate synapse is still two parts.",
  sections: [
    {
      heading: "The claim",
      paragraphs: [
        "The blueprint runs without this plate. Edges, spines, core, memory, energy, and governance do not wait on a magic crystal. This plate exists because the fiction keeps a harder materials question on the table, and because that question is allowed to be asked in public without being laundered into a result.",
        "The question: can one lattice, in one volume, do three jobs that are usually three parts — hold a state (think), take in ambient energy and spend only that (spend), and carry a timing or strain rhythm (beat) — without an external pack, on ordinary indoor light, for longer than a demo. The city’s name for a yes is a monolithic node. The honest status is that the yes is still owed.",
      ],
    },
    {
      heading: "What is already a class, and what is not",
      paragraphs: [
        "Dual-function halide devices that both harvest and switch are a recognized research class. A single-crystal CsPbBr₃ plate that shows electroforming-free, vacancy-mediated resistive switching, and that can show a photovoltage, is a cousin worth testing. It is yellow-green, not violet. It is not the city’s stone.",
        "Three functions, event-driven, on that same plate, with the external supply pulled, is the unpaid test. Indoor light is a poor fuel for continuous mechanical drive. An event-driven spike — accumulate, then fire — is the version of the question that is even worth asking. Continuous oscillation plus memory plus spend, off a window, is the wall until someone measures otherwise.",
        "A single thermodynamic phase that is both a soft halide and a high-temperature oxide ferroelectric is not the path. Those families do not form one stable room-temperature solid solution. If a beat has to come from a second family, the honest geometry is a heterostructure, and the plate must say so. High-temperature ceramics and sodium-bearing glass are not required for a coat. A sodium-free, low-temperature encapsulant is the boring protective option. Sodium that can move will poison a vacancy track.",
      ],
    },
    {
      heading: "The test that can be run without believing the fiction",
      paragraphs: [
        "Two plates from one growth lot. One as grown. One with bromide vacancies raised on purpose, by a bromide-poor growth or a mild vacuum anneal, without collapsing the lattice. Quartz substrate. Gold or silver electrodes. No soda-lime glass. Bare, or a sodium-free alumina coat. Same two contacts for every job. No third rail that sneaks a bias back in.",
        "Think: a history-dependent conductance, electroforming-free, that is still there after a wait. Spend: an open-circuit voltage under ordinary indoor light, on this plate, not borrowed from a thin-film paper. Beat: a strain response measured on this plate, not copied from a poled film’s coefficient. Loop: the supply is disconnected. The plate either still does the jobs or it does not.",
        "Do not import a femtojoule figure, an indoor open-circuit voltage, or a piezoelectric coefficient from a different sample and call it this one. Those numbers have homes. They are not this boule until they are measured on this boule.",
      ],
    },
    {
      heading: "The rings are a separate question",
      paragraphs: [
        "The fiction shows two metal rings around a core, one of them a cold start. A ring that is only a piezoelectric or triboelectric pulse — quartz, or a polymer film if the quartz pulse is too small — can be tested without the lattice attached. Charge-sharing from a ring into a capacitor is a ceiling problem, not a theology. It does not prove the lattice, and the lattice does not prove the ring.",
        "Light, pressure, or both may be the trigger in the story. The spec does not pick a winner ahead of a measurement. Ground is an electrode you can point to, not a metaphor.",
      ],
    },
    {
      heading: "What would count as a result",
      paragraphs: [
        "A named sample, a named light level, the supply visibly absent, and the three readings taken on that sample. Until then this plate stays open, and the rest of the blueprint does not cite it. Violet as a color is a materials variable, not a requirement the city is allowed to pretend has been met.",
      ],
    },
  ],
  sources: [
    {
      label: "Door A bench sheet",
      note: "The cousin test on CsPbBr₃, written as a lab one-pager. Dual-function is the class. Three-function no-pack is the wall.",
      doc: "door-a-bench",
    },
    {
      label: "Ring energy gate",
      note: "The outer ring alone. The lattice is not attached.",
      doc: "ring-energy-gate",
    },
    {
      label: "Aether Core",
      note: "The culture-door statement of the same open question. This plate is the one that says what would count as a result.",
      href: "/aether-core",
    },
  ],
};

export const specPlates: SpecPlate[] = [
  divergencePlate,
  topology,
  edgeNodes,
  dataSpines,
  eimyrja,
  memory,
  energy,
  safety,
  governance,
  outside,
  failure,
  materials,
  openHardware,
];

export function getSpecPlate(id: string) {
  return specPlates.find((plate) => plate.id === id);
}
