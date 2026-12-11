# Why infinite memory is a bad design goal

*Forgetting on purpose. What we refuse to keep, and what that costs.*

> **This is a design position, not a finding.**
> It argues for one way to build memory into an AI system. It is not the result of an experiment, and Violet Echoes has not measured any of it. Near the end, the page lists what someone would have to measure before this could count as evidence. Where it cites research, the citation says what that research actually showed, and no more.

---

## The position, stated plainly

A memory system built to keep everything, forever, and to search all of it every time, is the wrong target. It is not wrong because storage is expensive, although it is. It is wrong because a system that cannot let go of anything has no way to say what matters, and "what matters" is most of what memory is for.

The position has four parts.

1. **Memory should be shaped by use.** Things that are retrieved, relied on, and re-confirmed should get easier to retrieve. Things that never come up again should get harder to retrieve, and eventually cost the system nothing to hold.
2. **Fading is not deleting.** The fade should happen in layers, with a cold store underneath and a visible record that something was set aside. Silent loss is a bug. Chosen loss is a design.
3. **Forgetting has a price, and the design has to pay it openly.** Rare but crucial facts will sometimes fade. The system needs safeguards that protect them on purpose, instead of hoping frequency will do the job.
4. **Nobody should believe this until it has been measured.** The position makes predictions. Most of them could turn out wrong.

The rest of this page works through each part.

---

## What "infinite memory" means in practice

Nobody ships literally infinite memory. The goal shows up in three ordinary forms.

**Ever-longer context.** Make the context window large enough to hold the whole conversation, the whole codebase, the whole archive. If everything is in the window, nothing is forgotten and there is no retrieval step to get wrong.

**Store-everything retrieval.** Put every document, note, and past exchange into a vector index or a database. At answer time, search it and paste the best matches into the window. This is the pattern usually called retrieval-augmented generation (Lewis et al., 2020). The archive only grows, because removing things feels like risk.

**Log every interaction.** Keep a complete record of everything the system has seen and done, in case it is ever needed. Auditing, debugging, and "what if we want it later" all push this way.

Each solves a real problem. The position here is narrower: if the goal is "never lose anything," each one becomes a liability as it succeeds.

---

## What it costs to keep everything

### Retrieval noise and interference

A bigger archive does not just add more right answers. It adds more near-right answers. Retrieval works by similarity, so when you add ten thousand more notes, you also add ten thousand more things that look similar to the question without being the thing you wanted.

In "Lost in the Middle," Liu et al. (2023) tested language models on multi-document question answering and key-value retrieval. They found that performance often dropped significantly when the relevant information sat in the middle of a long input, and was usually best when it sat at the very beginning or the end. Their conclusion was that current models "do not robustly make use of information in long input contexts." That result is about position, not total length, and it describes the models of the time. It does not prove every long-context system behaves this way. It does show that "everything is in the window" and "the model used everything in the window" are different claims.

### Stale and contradictory facts

An archive that never forgets keeps the old version of every fact next to the new one: the old address, the old preference, the old project status. Unless something marks which is current, retrieval returns whichever matches the question best, and that is often the older, more thoroughly worded one.

Richards and Frankland (2017), writing about brains and about machine learning together, make the general version of this argument. They propose that forgetting ("transience") helps by reducing the influence of outdated information on decisions, and by preventing overfitting to specific past events, which promotes generalization. This is a review that proposes a view. It does not show that any given AI memory system benefits from the same trade. It does state the position cleanly: the goal of memory is not to carry information through time for its own sake, but to support good decisions.

### Energy and storage

Every stored item has a cost, and so does every search over the items. Embedding, indexing, searching, and reranking all use electricity, and a larger context costs more per reply to process. The Facts page on [the energy cost of AI](/info/energy-cost) makes the same point from the power side: "Training is a spike. Answers are the bill." A memory design that grows without bound makes the bill grow with it.

This page does not claim a measured watt figure for any system. The point is only that cost is a design variable, and "keep everything" sets it to the maximum.

### Privacy

The more a system keeps, the more it can leak, be subpoenaed, be breached, or surface in the wrong conversation later. Privacy law already treats this as a design principle. The EU's GDPR, in [Article 5](https://gdpr-info.eu/art-5-gdpr/), lists *data minimisation* (data should be "limited to what is necessary") and *storage limitation* (identifiable data kept "for no longer than is necessary") among its core principles, and [Article 17](https://gdpr-info.eu/art-17-gdpr/) provides a right to erasure. That is a legal framework, not a technical proof, and it covers personal data in particular. But it shows "keep it all in case" was never a neutral default. This binds personal data held by a controller. It does not require a system to forget a map, a method, or any fact that is not personal data.

A claim about stable character is in the test list. It is not counted here as a cost, because it has not been shown.

### The cost of curation

The strongest objection is that deciding what to keep is itself work. It takes compute and policy decisions, and it can go wrong. "Keep everything" is cheaper to *design*, even if it is more expensive to *run*. The position here is that curation is worth paying for, not that it is free.

---

## What the city means, in mechanisms

The city's rule is short. From the Divergence principles:

> **Memory through use.**
>
> Reinforcement keeps patterns warm. Unused capability attenuates. Exhaustive archives are rejected.

The city's own page, [Memory, Archives & Cultural Practices](/bible/memory-archives), says it more fully: "Memory under The Development Divergence is active and selective. Patterns that are used are reinforced. Patterns that are not used attenuate." It also draws the line this page depends on: attenuated archives "are not destroyed; they are released from the demand of permanent care." And it gives the stance in one line: "We do not keep all. We keep what keeps us. Pattern over volume. Remembering is choosing."

That is a design stance written as a story. Here it is as things an engineer could build.

**Use-weighted reinforcement.** Every time an item is retrieved and actually used, its score goes up. Frequency, recency, and the pattern of past use all feed the score. Anderson and Schooler (1991) examined newspaper headlines, parental speech, and email, and found that the probability an item will be needed again tracks its frequency, recency, and pattern of prior exposure, and that human memory availability follows the same relationships. They argued that memory is shaped this way because it is adapted to those statistics. That is a claim about human memory. It is a reason to try the same scoring in machine memory, not proof that it works there.

**Decay of unreinforced items.** Items that go unused lose retrieval priority over time, on a schedule. The oldest and clearest reference point is the forgetting curve. Ebbinghaus ([1885](https://psychclassics.yorku.ca/Ebbinghaus/)) measured how quickly memorized lists were lost, and Murre and Dros ([2015](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644)) replicated the curve with a single subject using the savings method, finding results similar to the original. Those are human results on nonsense syllables. They motivate decay as a mechanism. They do not give the right rate for a machine.

A working example already exists in the agent literature. The "generative agents" of Park et al. (2023) retrieve memories using a weighted sum of relevance, importance, and recency, where recency is an exponential decay (a factor of 0.995 per game hour since the memory was last retrieved). The important detail is that this system *stores a complete record* of the agent's experience, so the decay applies to retrieval priority, not to storage. It shows that use-and-time-based scoring can run in a working system. It is not a demonstration of forgetting in the sense this page means.

**Consolidation and summarization.** Detail is compressed into patterns before it is released. Early-stage memory is fast and detailed; later-stage memory is slower, structured, and smaller. McClelland, McNaughton and O'Reilly (1995) proposed that brains do something like this, with the hippocampal system learning new items rapidly and the neocortex learning slowly, gradually integrating what is replayed. They tied the design to a machine-learning problem: networks that learn new things quickly can overwrite what they knew. That overwriting is catastrophic interference, described by McCloskey and Cohen (1989), and the later EWC work by Kirkpatrick et al. (2017) showed that selectively slowing down learning on the weights that matter for old tasks can reduce it. MemGPT (Packer et al., 2023) is an engineering cousin: it splits memory into a limited main context and external storage the model moves data in and out of, and keeps a recursive summary of messages that have left the window.

The city does something that looks similar but works differently. [Edge Nodes](/bible/edge-nodes) pass a lossy token of meaning up the spine. High-fidelity crisis data is left out of that upward summary, and the pattern is what goes up. The node that handled the event still holds what it needs. Unlimited high-fidelity flow is what the spines refuse. The [Data Spines](/bible/data-spines) entry's own summary is "Lossiness is intentional." It is a design feature, not a bug.

These are not one mechanism. Catastrophic-forgetting work is about weights. MemGPT is about a context window plus an external store. The spines are about what is allowed up the link. This page's design is the external store: what stays warm, what goes cold, what is protected. The others are cousins. They are not evidence that the store works.

**Tombstones, not silent loss.** "Tombstone" and "pinning" are this page's own engineering names. The city's words are cold archives, "unless protected," and capability audits. When something is set aside, the system keeps a small marker: that it existed, when it was last used, why it was demoted, and where the cold copy lives (if one does). The city's cold archive, "unlisted, unvisited, uninvoked" but not destroyed, is the same idea. A tombstone lets the system say "I used to know something about this and let it go" instead of confidently answering from a partial memory or pretending it never knew. That matters for the next section, because it keeps forgetting auditable.

**Deliberate protection.** The city does not leave important things to frequency alone. Its memory page lists practices "whose purpose is to keep genuinely important patterns from fading": drills, re-enactment, and "formal capability audits (what do we still need? what must we keep strong?)." In engineering terms, that means pinning: some items are marked protected regardless of how often they are used. A regulatory requirement, a safety rule, or a rarely needed but critical procedure should not fade because it is rarely needed.

The [Edge Nodes](/bible/edge-nodes) entry says the same from the other direction: "Unused skills attenuate unless protected."

---

## What it costs to forget on purpose

**You will lose rare but crucial facts.** Use-weighted memory is biased toward what is common. A fact that matters enormously once a decade, such as an emergency procedure or an unusual contraindication, looks identical to noise by every use-based score. If the system is not careful, it will forget exactly the things you would most regret forgetting. The safeguards are pinning, importance scores assigned at write time and not only at read time, and a cold tier that can be searched on demand, slowly.

**You bias toward the frequent.** Decay rewards whatever the system is asked about most. Minority topics, unusual users, and edge cases fade first. In a system that serves many people, this can quietly mean serving the majority better over time and the minority worse. That is a fairness cost as well as an accuracy cost, and it should be tested for.

**You lose some auditability.** If a system once knew something and no longer does, a later investigation cannot reconstruct what it knew at the moment it acted unless the right records exist. Tombstones help, but they are summaries. Where decisions must be explainable later, the answer is probably a separate audit log with its own retention rules, kept out of the memory the model answers from. Forgetting in working memory and keeping an audit trail are different jobs. Treating them as one is how people end up back at "keep everything."


**You can fade the wrong thing and not notice.** A bad decay rate throws no error. It makes the system slightly worse at some tasks, slowly. That is why the measurements below matter more than the mechanism.

**You pay for the policy.** Something decides what is protected and how fast things fade. Those decisions can be wrong or outdated, and need review. The city's answer is "formal capability audits." A machine version needs the same, with an owner.

---

## What a lab would have to measure

If this position is right, it makes predictions that can fail. A fair test compares a *use-weighted memory with decay, consolidation, and protection* against a *store-everything baseline* on identical tasks, with identical retrieval models and identical budgets. These are the measurements that would matter.

1. **Retrieval precision against archive size.** Hold the questions fixed and grow the archive with distractors, and measure how precision and recall at the top of the ranking change. *Prediction:* the store-everything system degrades as the archive grows, and the decaying system degrades more slowly. *If wrong:* the position loses its main support. If precision stays flat, noise is not the problem it is claimed to be.

2. **Long-horizon task performance, with and without decay.** Run an agent over many sessions, such as weeks of simulated use, on tasks where earlier information sometimes becomes obsolete. Score task success at fixed checkpoints. *Prediction:* the decaying system matches or beats the baseline later in the run, because it is less pulled toward stale information. *If wrong:* decay is hurting more than it helps.

3. **Contradiction rate.** Measure how often the system acts on a superseded fact when a newer one exists. *Prediction:* lower with consolidation and recency weighting, higher without it.

4. **Recovery of rare facts.** Plant a set of rare, high-stakes facts that are never used during the run, then test whether the system can still produce them at the end, with and without pinning and with and without a searchable cold tier. *Prediction:* unprotected decay loses a measurable share of them, and pinning plus a cold tier recovers most. *If the unprotected system loses almost none, the fear is overstated. If the protected system still loses many, the safeguards are not enough.* This is the test that most decides whether the position is responsible.

5. **Energy per query, and total cost of ownership.** Measure compute and energy per answer and per day, including the cost of running consolidation and curation, not only the cost of retrieval. *Prediction:* lower energy per query for the decaying system, and a lower or equal total once curation is counted. *If wrong, the position's energy argument fails.* Curation that costs more than it saves is just a more expensive way to forget.

6. **Fairness across query frequency.** Break performance down by how often each topic or user group is queried. *Prediction (the one the position should most want to fail):* the decaying system is not meaningfully worse on rare topics, because of the safeguards. *If it is worse, the bias toward the frequent is real and the design needs rethinking.*

7. **Identity stability.** For long-running agents, measure consistency of behavior on a fixed probe set across time, as memory accumulates. *Prediction:* the decaying system drifts less. This is the weakest-supported claim and deserves the most skepticism.

Every one of these can come out against the position. A position that cannot lose is a slogan.

---

## Open questions

- **What is the right unit of forgetting?** A sentence, a document, a fact, a skill, a relationship? The city's text talks about patterns, which is vague on purpose and hard to build.
- **Who decides what is protected?** A designer, the user, the system itself, or a mix? Each answer has its own failure mode.
- **Does use-weighting measure importance, or only popularity?** The two are not the same, and the gap is where the dangerous errors live.
- **How should weight-level memory relate to retrieval-level memory?** The catastrophic forgetting research concerns weights. This design mostly concerns stores outside the weights. A full position needs both, and this page has only part of one.
- **Where is the scale crossover?** A personal assistant with a few thousand notes may be fine keeping everything. The argument strengthens as archives grow, and nobody has shown where it tips.

---

## Where this comes from, and where to go next

The city is where the same idea lives as a story:

- **[Memory, Archives & Cultural Practices](/bible/memory-archives)** is the city's own account of how it remembers and forgets.
- **[The Development Divergence](/bible/development-divergence)** is the philosophy the memory rule sits inside, including the choice to reject "exhaustive data preservation."
- **[Edge Nodes](/bible/edge-nodes)** shows local memory that deepens with use, and "unused skills attenuate unless protected."
- **[Data Spines](/bible/data-spines)** shows lossiness as a deliberate design choice.

And on The Facts:

- **[How AI memory works, and why it forgets](/info/ai-memory)** explains context windows, weights, retrieval, and compaction in plain words. Read it first if the terms above were new.
- **[The energy cost of AI](/info/energy-cost)** covers the cost side of the argument.
- **[Why a model invents an answer](/info/when-it-invents)** explains why a model that must guess your preferences will guess, which is a reason to keep deliberate, protected memory rather than none.

The city links are examples of the idea, not evidence for it.

---

## Sources

Every source below was opened and checked while drafting. The summaries say only what the abstract or paper supports.

- Ebbinghaus, H. (1885). *Memory: A Contribution to Experimental Psychology.* Translated by Ruger & Bussenius (1913). <https://psychclassics.yorku.ca/Ebbinghaus/>
- Murre, J. M. J., & Dros, J. (2015). Replication and Analysis of Ebbinghaus' Forgetting Curve. *PLOS ONE.* <https://doi.org/10.1371/journal.pone.0120644>
- Anderson, J. R., & Schooler, L. J. (1991). Reflections of the Environment in Memory. *Psychological Science, 2*(6), 396-408. <https://doi.org/10.1111/j.1467-9280.1991.tb00174.x>
- McClelland, J. L., McNaughton, B. L., & O'Reilly, R. C. (1995). Why there are complementary learning systems in the hippocampus and neocortex. *Psychological Review, 102*(3), 419-457. <https://doi.org/10.1037/0033-295X.102.3.419>
- Richards, B. A., & Frankland, P. W. (2017). The Persistence and Transience of Memory. *Neuron, 94*(6), 1071-1084. <https://doi.org/10.1016/j.neuron.2017.04.037>
- McCloskey, M., & Cohen, N. J. (1989). Catastrophic Interference in Connectionist Networks: The Sequential Learning Problem. *Psychology of Learning and Motivation, 24*, 109-165. <https://doi.org/10.1016/S0079-7421(08)60536-8>
- Kirkpatrick, J., et al. (2017). Overcoming catastrophic forgetting in neural networks. *PNAS.* <https://arxiv.org/abs/1612.00796>
- Lewis, P., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. <https://arxiv.org/abs/2005.11401>
- Liu, N. F., et al. (2023). Lost in the Middle: How Language Models Use Long Contexts. <https://arxiv.org/abs/2307.03172>
- Park, J. S., et al. (2023). Generative Agents: Interactive Simulacra of Human Behavior. <https://arxiv.org/abs/2304.03442>
- Packer, C., et al. (2023). MemGPT: Towards LLMs as Operating Systems. Proposes tiered memory with a limited main context and external storage the model moves data in and out of. <https://arxiv.org/abs/2310.08560>
- General Data Protection Regulation, Article 5 (principles) and Article 17 (erasure). <https://gdpr-info.eu/art-5-gdpr/>, <https://gdpr-info.eu/art-17-gdpr/>

The neuroscience claims on this page rest on McClelland et al. (1995) and Richards and Frankland (2017) only. Everything else is computer science, psychology, law, or the city's own design stance, and is labeled as such.
