---
title: Against the TRACE Act
description: Why ID checks for downloading model weights are bad policy and
  worse engineering
slug: against-the-trace-act
date: 2026-12-12
tags:
  - policy
  - ai
  - open-weights
  - privacy
  - security
featured: false
toc: true
status: published
---

# Against the TRACE Act

On December 9, 2026, Representatives Josh Gottheimer (D-NJ) and John Moolenaar (R-MI) introduced the [TRACE Act](https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools) (H.R. 11301), a bill that would make platforms like Hugging Face and GitHub verify the identity of anyone who uploads or downloads certain AI models. I think Congress should reject it outright.

The bill has sponsors from both parties. That doesn't make it legitimate. Overreach is still overreach when both parties sign off on it.

My objection isn't only to what the bill does on day one. It's to the premise underneath it: that running software on hardware you own is something you have to be cleared for. The first section below lays out what the bill actually says, since most of the coverage so far has been secondhand. The rest explains why I think the premise is wrong, and why the mechanism wouldn't accomplish much even if you accepted it.

---

## What the TRACE Act is

The [bill text](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf) is short. It directs the Secretary of Commerce, acting through the Office of Information and Communications Technology and Services, to require "covered platforms" to register users before they upload or download "covered models." It still has to go through the House Energy and Commerce Committee and floor votes before any of it applies.[^status]

The sponsors' case is about attribution. Gottheimer's pitch is that anyone can currently download these tools "without leaving a trace."[^bankless] Moolenaar put it as: "The TRACE Act requires American platforms that distribute AI models to know their customers."

### What it covers

| Term | What the bill means by it |
|---|---|
| **Covered platform** | Any online service that hosts or distributes a covered model for download by the public or account holders, if it's based in the US or serves US users |
| **Covered model** | A foundation model, AI agent, or tool that is developed or provided by a *foreign entity of concern*, or derived from such a model |
| **Extra condition for foundation models** | The model also has to meet one of three tests: it reaches a parameter threshold the Secretary sets, the Secretary designates it, or the uploader declares it was trained, tuned, or marketed for a covered use |
| **Covered use** | An offensive cyber operation, or developing a chemical, biological, radiological, or nuclear weapon |
| **Derived from** | Anything created by fine-tuning, distilling, merging, quantizing, or otherwise modifying a foundation model's weights |
| **AI agent** | A system that uses an AI model to perceive, plan, or decide and acts autonomously with minimal human involvement beyond initial direction |
| **Tool** | Software, datasets, or other components designed to enhance a model's ability to perform a covered use, or to remove safety safeguards from a covered model |

"Foreign entity of concern" is borrowed from an existing statutory definition. Reporting on the bill describes the practical targets as models tied to China, Iran, and North Korea.[^aichat]

The bill **doesn't set a parameter threshold itself.** The Secretary has to set one within a year of enactment and update it at least once a year, and can designate specific models as covered at any time.

### What it requires

Section 2(a) says that within one year of enactment, platforms must collect and keep the following before a covered model is uploaded or downloaded:

| Party | Information required |
|---|---|
| Downloader | Name, country, affiliation, verified email and phone number, payment information (if applicable) |
| Individual uploader | Government-issued ID |
| Organizational uploader | Proof of legal formation or registration, EIN (if applicable), and the name and verification of each beneficial owner |
| Every transfer | A record of the date, time, IP address, and identity of the model |

### Privacy rules, penalties, and limits

Credit where it's due: the bill includes real data protections in §2(b). Platforms can only use the data for compliance. They can't sell, license, or transfer it to data brokers, or use it for ads, unrelated profiling, or AI training. They can't collect more than §2(a) lists, and they have to encrypt it to standards set with NIST. They have to delete it two years after the user's account was last accessed, and report breaches to affected users and Commerce within 30 days. Disclosure is limited to Commerce, law enforcement with a warrant, court order, or subpoena, restricted service providers, and the user.

Penalties are up to **\$50,000 per violation** for platforms, and up to **\$10,000 per violation** for users who knowingly give false information. Platforms get a safe harbor if they maintain a written compliance program, require registration, act within 10 business days of learning about a problem, and rely in good faith on what users tell them.

The rules of construction in §2(e) say the bill doesn't authorize denying access to users who comply, doesn't require registration for non-covered models, and doesn't require pre-approval of models.

So this isn't a ban, and it isn't a licensing regime. It's a KYC layer on model distribution.[^bankless] I still think it's a bad idea, for the reasons below.

---

## A surveillance system for software downloads

Read as a schema, §2(a) is a join table between verified identities and software artifacts, with timestamps and network addresses attached. Whatever the bill calls it, what it builds is an identity-linked log of who acquired which software.

It's perverse to make someone show papers before downloading a pile of numerical parameters. Someone who wants to try an architecture, benchmark a model's reasoning, do security research, or build a harmless app shouldn't have to leave a personal record of it. Before the government forces private companies to log what ordinary people do with technology, it should have to clear a very high bar. I don't think this bill comes close.

---

## Owning a computer should mean something

The personal computer gave individuals a lot of power, mostly because its owner can run whatever computation they want without asking permission or relying on an outside institution to stay involved. Open-weight models extend that.

When you run a model locally, nobody else is in the loop:

- your prompts and data never leave the machine;
- you control the runtime, sampling, system prompt, and any modifications;
- nobody can change the model's behavior out from under you, change the price, or cut off access.

None of that holds for a hosted API, where the provider controls the infrastructure, the subscription terms, the moderation layer, and the business priorities. Being able to download, inspect, modify, and run software on your own terms is basic to how computing works, and an ID requirement at the point of download cuts into it in practice.

The government has no built-in right to know which algorithms I run, which models I study, what software I get, or what I decide to build. Owning a computer has to mean more than possessing the parts. It has to include real authority over what the machine computes.

---

## The technical framework doesn't hold up

### Parameter count is a bad proxy for capability

For foundation models, one of the three ways in is a parameter threshold. The statute picks the metric and leaves the number to Commerce, to be revised every year. So coverage is anchored to a weak proxy, and the line can move annually without Congress voting on it.

Parameter count says little about what a model can do. Capability depends on architecture, training compute, dataset composition, post-training, inference-time compute, and tool integration at least as much as on raw size. A small model trained for one domain can beat a much larger general model inside that domain, and a huge parameter count says nothing about whether a model is any good at offensive security.

The count is also ambiguous to begin with. Mixture-of-experts models only activate part of their weights for each token:

| Model | Total parameters | Active per token |
|---|---|---|
| [Mixtral 8x7B](https://arxiv.org/abs/2401.04088) | ~46.7B | ~12.9B |
| [DeepSeek-V3](https://arxiv.org/abs/2412.19437) | ~671B | ~37B |

Which number goes up against the threshold? Total parameters set storage and memory cost. Active parameters are closer to per-token compute. Even total isn't clean: DeepSeek-V3's [Hugging Face release](https://huggingface.co/deepseek-ai/DeepSeek-V3-Base) is 685B, because it includes a 14B multi-token prediction module on top of the 671B main model. Commerce will have to pick an answer, and the answer will be arbitrary.

What people actually feel is the memory footprint, and parameter count doesn't track it. For $P$ parameters stored at $b$ bits each:

$$
M \approx P \cdot \frac{b}{8} \ \text{bytes}
$$

A 70B model at FP16 needs roughly $70 \times 10^9 \times 2 \approx 140$ GB. Quantize it to 4 bits and it drops to about 35 GB, small enough for a workstation. The parameter count doesn't change, but who can run the model changes a lot. The metric misses the property that decides real-world access.

### "Derived from" sweeps in most of the ecosystem

The bill explicitly defines derivatives as anything produced by fine-tuning, distilling, merging, quantizing, or otherwise modifying a covered model's weights. In open-weight development, nearly everything comes from something else:

- **Fine-tunes** (full or parameter-efficient) on new data
- **Quantizations** (GGUF, AWQ, GPTQ, etc.) that rewrite every weight
- **Distillations**, where one model is trained on another's outputs
- **Adapters** distributed separately from the base weights
- **Merges** that blend the weights of several models

These are ordinary engineering practices, and there's nothing inherently suspicious about any of them. Because quantization is named outright, every community GGUF of a covered model is itself a covered model, and so is every fine-tune of that GGUF.

The edges get strange fast. A [LoRA](https://arxiv.org/abs/2106.09685) adapter on a weight matrix $W \in \mathbb{R}^{d_{out} \times d_{in}}$ adds a low-rank update

$$
W' = W + BA, \qquad B \in \mathbb{R}^{d_{out} \times r},\ A \in \mathbb{R}^{r \times d_{in}}
$$

with $r(d_{in} + d_{out})$ trainable parameters. With $d_{in} = d_{out} = 4096$ and $r = 16$, that's $131{,}072$ parameters per adapted matrix, and a full adapter is often a few megabytes. Does a standalone adapter file "modify" the base weights? Not until someone merges it. Is it a covered model, or a "tool"? It doesn't run on its own and it's far below any plausible parameter threshold, yet it can substantially change how the base model behaves.

Distillation is worse. "Distilling" is listed as a derivation method, and the definition doesn't require any of the original weights to survive. If someone fine-tunes a US-developed base model on synthetic data generated by a covered model, which is how a large share of current fine-tunes are made (DeepSeek itself released [R1 distills](https://github.com/deepseek-ai/DeepSeek-R1) built on Qwen and Llama bases), a plain reading says the result may be covered. That's a very large share of Hugging Face.

The "tool" definition has its own problem. Software or datasets designed to remove safety safeguards from a covered model are covered. That describes refusal-ablation scripts and jailbreak datasets, which is exactly what alignment and red-team researchers build and study.

Then there's identification. A platform can track models by name, which anyone can change, or by file hash, which changes completely if a single bit flips. Every re-quantization, merge, or re-upload produces a new artifact that no list recognizes. To enforce the derivative provisions, a platform has to judge a model's ancestry from the weights and metadata, and in general that can't be done reliably. The safe harbor lets platforms rely on what users tell them in good faith, so in practice the system runs on uploaders' self-reports, which is the part a bad actor will lie about.

The result is that the bill could put compliance obligations on independent developers whose work has nothing to do with the national security concerns supposedly behind it, while anyone who wants to evade it only has to rename a file and leave a checkbox blank. Regulating a fast-moving field through categories that ignore how the field works is a drafting failure, and a serious one.

---

## The national security case doesn't add up

The sponsors point to foreign adversaries, state-sponsored cyberattacks, and AI misuse. Those threats are real and deserve serious, technically informed responses. Their existence doesn't show that this bill is necessary or that it would work.

Open-weight models are files, and files copy perfectly. Once released, a model ends up on mirrors, torrents, content-addressed stores, private servers, and repositories in many jurisdictions. Its availability doesn't depend on any particular American hosting platform cooperating. That creates a lopsided enforcement problem:

| | Legitimate user on a compliant platform | Motivated bad actor |
|---|---|---|
| Downloads through a covered platform | Yes | Has no reason to |
| Identity recorded | Yes | No, or falsely |
| Affected by the bill | Fully | Barely |

The people the bill actually catches are the ones least likely to be a problem. And the "knowingly false information" penalty only works against someone the US can actually reach.

Even for the users it does log, a download record shows very little. Tying a person to a download proves nothing about intent, later misuse, or involvement in an attack. At best it gives investigators one more lead in some cases, after the fact. That small benefit has to be weighed against collecting data on large numbers of people doing something legal.

National security policy should be judged on whether it works, not on how frightening the threat it cites sounds. Saying "China," "cybercrime," or "AI" doesn't excuse Congress from writing competent legislation.

---

## Treating curiosity as suspect

Computing has always run on dual-use tools. Cryptographic libraries, packet analyzers, reverse-engineering frameworks, compilers, debuggers, disassemblers, operating systems, and programming languages can all serve good and bad ends. Criminals using them doesn't make them any less essential to everyone else, and AI is no different.

A security researcher probing a model's offensive capabilities may be doing exactly the work needed to build defenses. An engineer experimenting with an unrestricted model may be testing its reliability, its failure modes, or how easily it can be manipulated. An academic may be trying to reproduce a published result. None of that deserves suspicion. In testimony to Congress, policy researcher Neil Chilson described Hugging Face itself turning to a local open-weight model for forensic work after a hosted model's restrictions got in the way of its investigation.[^neuron]

The TRACE Act doesn't criminalize this research, and §2(e) says compliant users can't be denied access. It does push the idea that getting certain tools should require identification and paperwork, and that idea is incompatible with an environment that encourages independent inquiry. Having a capability is different from intending to misuse it. Any sensible approach to regulating technology has to keep those two apart.

---

## Who actually benefits

Open-weight models are one of the biggest competitive threats to the few companies selling centralized, proprietary AI. They let individuals, startups, universities, and independent developers use capable models without an ongoing commercial relationship with a handful of very powerful corporations.

Mandatory identity verification, recordkeeping, written compliance programs, NIST-aligned security, breach-notification duties, and fines of up to \$50,000 per violation all make those alternatives harder to distribute. The costs land very unevenly:

- **Large incumbents** already have legal teams, KYC vendors, and compliance staff. For them this is a line item.
- **Small hosts, volunteer-run repositories, independent developers, and new competitors** have to build all of that from nothing, or quit.

The predictable result favors established players. Whether or not consolidation is the goal, it's a foreseeable consequence, and Congress should take it seriously.

It would be contradictory for the US to claim it cares about innovation and international competitiveness while putting pointless obstacles in front of the independent developers whose work supports both. The answer to foreign competition is better domestic innovation, not bureaucracy around access to competing technology.

---

## Constitutional and privacy problems

Distributing software raises real questions about intellectual freedom, anonymous expression, and the spread of technical knowledge. Courts have recognized that source code can be expressive and protected by the First Amendment, most notably in [*Junger v. Daley*](https://caselaw.findlaw.com/court/us-6th-circuit/1074126.html), 209 F.3d 481 (6th Cir. 2000), and earlier in the [*Bernstein*](https://www.eff.org/cases/bernstein-v-us-dept-justice) litigation over encryption export controls.[^bernstein] Whether model weights get the same treatment is a separate and unsettled question. The bill raises serious concerns either way about the government making access to technical information conditional on identification.

Anonymous inquiry and expression are normal in a free society. They protect people from institutional retaliation, political discrimination, commercial interference, and unwarranted scrutiny.

Then there's the data. The §2(b) protections are better than nothing, and they don't change the basic problem. Every covered platform ends up holding a database of verified identities, phone numbers, payment details, government ID records, IP addresses, and download histories. Look at the details:

- **Retention is tied to account activity.** Data is deleted two years after the account was *last accessed*, so anyone who keeps using a platform is retained indefinitely.
- **A subpoena is enough.** A subpoena is a much lower bar than a warrant, and the bill treats them the same for disclosure.
- **Breach notice comes after the fact.** A 30-day notification rule tells you your data leaked. It doesn't keep it from leaking.

A list of "people who downloaded models from foreign entities of concern," with names, employers, and IPs attached, would be especially useful to exactly the adversaries the bill names. It's ironic that a bill sold as a cybersecurity measure would require building new stockpiles of sensitive data that then need defending. The government can't credibly claim to protect digital security while treating unnecessary data collection as a minor administrative detail.

---

## The precedent is the real problem

The bill's most consequential effect may be the precedent, not its current scope. Right now it covers models, agents, and tools that originate from or derive from foreign entities of concern. Even inside that scope, Commerce can redraw the parameter threshold every year and designate individual models at any time, all without new legislation.

The bigger risk is making ID checks a normal step in getting software. Once the collection infrastructure, compliance vendors, and legal framework exist, expanding them costs far less than building them did. A future Congress could apply the same requirements to domestic models, cryptographic software, penetration-testing frameworks, privacy tools, or anything else considered powerful or controversial enough. The stated justification can change while the surveillance machinery stays put.

The time to fight a mechanism like this is before it becomes an accepted part of using technology. I don't buy the argument that an infringement on digital liberty is fine because it starts small.

---

## What I won't accept

I won't accept government-mandated identity checks as a condition of getting software, or the idea that technical curiosity calls for surveillance. I won't accept treating capability as evidence of criminal intent, or a system that puts independent researchers under extra scrutiny while large corporations tighten their grip on access to AI. I don't accept that an algorithm's country of origin makes studying it suspicious, and I don't accept national security as an unlimited excuse for eroding privacy and individual autonomy.

None of this comes from opposition to cybersecurity, national security, or responsible AI development. Those goals should be pursued through measures that are competent, proportionate, shown to work, and respectful of individual liberty. The people proposing limits on freedom carry the burden of justifying them. The people exercising that freedom don't.

---

## Conclusion

The TRACE Act is technically deficient, economically counterproductive, and dangerously intrusive. It goes after legitimate security concerns with a mechanism that threatens the privacy, independence, and intellectual freedom of the technical community that effective cybersecurity depends on.

Congress should spend its effort prosecuting actual cybercrime, hardening critical infrastructure, improving defenses, supporting domestic research, and fixing demonstrated vulnerabilities. It has no business building an identity-linked inventory of what law-abiding people are curious about.

In a free society, people don't have to justify their intellectual curiosity to the state, anonymity isn't treated as a sign of guilt, and experimenting with technology doesn't require handing over personal information. The United States should lead the world in computational freedom, scientific inquiry, and innovation, not in new ways to monitor access to them.

> Regulate unlawful conduct, not curiosity. Prosecute criminal misuse, not the acquisition of capability. Defend national security without giving up the liberties that give it a purpose.

Congress should reject the TRACE Act. If you're a US resident and you agree, [find your representative](https://www.house.gov/representatives/find-your-representative) and tell them, especially if they sit on Energy and Commerce.

---

## Sources and further reading

**The bill**
- [Gottheimer and Moolenaar press release](https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools) (Dec 9, 2026)
- [TRACE Act bill text (PDF)](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf), hosted by Rep. Gottheimer's office

**Coverage**
- Bankless: [TRACE Act Would Put KYC on Open-Weight AI Downloads](https://www.bankless.com/read/news/trace-act-would-put-kyc-on-open-weight-ai-downloads)
- The Neuron: [What the TRACE Act and SAFE AI Act Mean for Open-Weight Models](https://www.theneuron.ai/news/trace-act-safe-ai-act-open-weight-models/)
- Android Headlines: [Bill would require ID checks for open-source AI models](https://www.androidheadlines.com/2026/12/open-source-ai-models-real-name-id-checks-bill.html)

**Technical references**
- Jiang et al., [Mixtral of Experts](https://arxiv.org/abs/2401.04088) (2024)
- DeepSeek-AI, [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437) (2024)
- Hu et al., [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) (2021)

**Legal background**
- [*Junger v. Daley*, 209 F.3d 481 (6th Cir. 2000)](https://caselaw.findlaw.com/court/us-6th-circuit/1074126.html)
- EFF: [*Bernstein v. US Department of Justice*](https://www.eff.org/cases/bernstein-v-us-dept-justice)

[^status]: Per [Android Headlines](https://www.androidheadlines.com/2026/12/open-source-ai-models-real-name-id-checks-bill.html). Semafor first reported the bill.

[^bankless]: [Bankless, Dec 10, 2026](https://www.bankless.com/read/news/trace-act-would-put-kyc-on-open-weight-ai-downloads).

[^aichat]: The bill itself names no countries. The China, Iran, and North Korea framing comes from coverage of the bill and from the sponsors' own statements about Chinese models.

[^neuron]: Reported by [The Neuron](https://www.theneuron.ai/news/trace-act-safe-ai-act-open-weight-models/).

[^bernstein]: *Bernstein v. U.S. Department of Justice*, 176 F.3d 1132 (9th Cir. 1999). The Ninth Circuit panel held that encryption source code is protected speech, but the opinion was later withdrawn for rehearing en banc, so *Junger* is the cleaner precedent.
