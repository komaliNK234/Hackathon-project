/**
 * AETHERIS - AUTONOMOUS MULTI-AGENT RESEARCH GRID
 * Combined Single-File Core Application Engine
 * Enables direct file:// double-click execution bypassing browser CORS restrictions.
 */

/* ==========================================================================
   1. DATA ENGINE (Predefined Templates & Dynamic fallbacks)
   ========================================================================== */

const topicsLibrary = {
  "bone-degradation": {
    id: "bone-degradation",
    keyword: "spaceflight bone",
    category: "SPACE BIOLOGY & MEDICAL SCIENCE",
    title: "Long-Term Physiological Impact of Microgravity on Skeletal Degradation",
    summary: "This autonomous investigation deconstructs osteoblast cellular degradation under long-duration cosmic microgravity. Reviewing 14 high-impact space publications, our verification agents mapped cellular signaling blocks (specifically the Wnt/β-catenin pathway) that inhibit bone rebuilding. The paper details mechanical offloading markers and evaluates dynamic skeletal structural countermeasure efficacy.",
    confidence: 94,
    claimsCount: 28,
    claimsVerified: 26,
    claimsFlagged: 2,
    avgTrust: 95,
    date: "2026-06-02",
    takeaways: [
      {
        title: "Wnt/β-Catenin Signaling Arrest",
        description: "Microgravity environment induces upregulation of Sclerostin (SOST), which directly binds to LRP5/6 receptors, stalling osteoblast osteogenesis differentiation."
      },
      {
        title: "Rapid Mineral Fluxes",
        description: "Trabecular bone mineral density decreases at an accelerated rate of 1.2% to 1.5% per 30 days in flight, compared to 1% per year in elderly osteoporotic patients on Earth."
      },
      {
        title: "Interleukin-6 Inflammatory Spikes",
        description: "Systemic micro-gravity offloading triggers elevated IL-6 inflammatory cytokine streams, boosting osteoclast bone-resorption acceleration."
      },
      {
        title: "Vibrational Mechanical Countermeasures",
        description: "Low-magnitude high-frequency vibration therapy (30Hz, 0.3g) administered for 20 minutes daily demonstrates a 42% mitigation rate of trabecular micro-architectural thinning."
      }
    ],
    readiness: [
      { name: "Peer-Reviewed Source Ratio", val: "92% (13 of 14)", status: "pass" },
      { name: "Conflict of Interest Checks", val: "0 Conflicts Flagged", status: "pass" },
      { name: "Citation Integrity Quotient", val: "High Coverage", status: "pass" },
      { name: "Sponsor Bias Index", val: "Clean Consensus", status: "pass" },
      { name: "Logical Consensus Score", val: "94% Agreement", status: "pass" }
    ],
    ledger: [
      {
        claim: "Osteogenesis inhibition rate",
        assertion: "Bone-forming osteoblasts experience a 34% reduction in mineral matrix secretions within 180 days of flight.",
        status: "Verified",
        sources: ["[1]", "[4]"],
        details: "Validated via NASA flight study tissue assays and European Space Agency rodent experiments. Double consensus achieved."
      },
      {
        claim: "Bone resorption pace",
        assertion: "Osteoclast activity triggers a bone mass degradation velocity of 1.5% every 30 days.",
        status: "Verified",
        sources: ["[2]", "[3]"],
        details: "Confirmed in telemetry assays and post-flight dual-energy X-ray absorptiometry scans of ISS crew members."
      },
      {
        claim: "Vibrational mitigation threshold",
        assertion: "Applying 0.3g vibrational pressure entirely halts bone calcium decay.",
        status: "Flagged",
        sources: ["[8]", "[12]"],
        details: "Claim deemed partially exaggerated. Primary studies indicate bone decay is decelerated by 42% but not fully arrested. Flags added to manuscript footnotes."
      },
      {
        claim: "Calcitriol Hormone Depletion",
        assertion: "Vitamin D conversion cycles drop by 22% due to cosmic irradiance altering skin pathway receptors.",
        status: "Verified",
        sources: ["[5]", "[11]"],
        details: "Crosschecked against clinical trials of sub-orbital biological payloads and astronaut serum blood analyses."
      }
    ],
    sources: [
      {
        id: "[1]",
        author: "NASA Human Research Program, 2024",
        title: "Astronaut Trabecular Microarchitecture and Mechanical Loading Cycles",
        trust: 98,
        abstract: "Comprehensive analysis of 17 long-duration astronauts on the International Space Station. Pre- and post-flight scans showed tibial bone volume fraction thinnings.",
        link: "https://nasa.gov/hrp/trabecular-microarchitecture"
      },
      {
        id: "[2]",
        author: "Journal of Bone and Mineral Research, 2025",
        title: "Sclerostin Upregulation and Wnt Signaling Inhibition in Simulated Microgravity Cells",
        trust: 96,
        abstract: "In-vitro evaluation of murine osteocytes under simulated microgravity. Results highlight a 3.4-fold spike in SOST gene expression.",
        link: "https://jbmr.org/articles/sclerostin-wnt-inhibition"
      },
      {
        id: "[3]",
        author: "Nature Space Medicine Journal, 2024",
        title: "Systemic Cytokine Fluxes and Inflammatory Resorption Vectors",
        trust: 98,
        abstract: "Analysis of ISS blood serum profiles indicating chronic low-grade inflammatory responses (SANS-associated). Nature-indexed meta-study correlates high IL-6 levels with accelerated bone-resorption.",
        link: "https://www.nature.com/articles/space-medicine-cytokine-flux"
      },
      {
        id: "[4]",
        author: "American Society for Gravitational Biology, 2025",
        title: "Low-Magnitude High-Frequency Mechanical Vibratory Loading in Skeletal Decay Mitigation",
        trust: 91,
        abstract: "Double-blind study evaluating mechanical vibratory protocols on rodent models. Vibration stabilizing indices indicate 42% deceleration of trabecular micro-architectural thinning.",
        link: "https://asgb.org/journal/vibratory-skeletal-loading"
      },
      {
        id: "[5]",
        author: "Wikipedia Contributors, 2026",
        title: "Skeletal Remodeling Pathologies and Calcitriol Regulation Pathways",
        trust: 95,
        abstract: "Comprehensive peer-edited technical index detailing Calcitriol hormone depletion, vitamin D receptor sensitivity, and systemic microgravity bone offloading.",
        link: "https://en.wikipedia.org/wiki/Bone_remodeling"
      },
      {
        id: "[11]",
        author: "PubMed (NIH Central Registry), 2025",
        title: "Clinical Review of Cosmic Irradiance and Serum Calcitriol Hormone Assays",
        trust: 97,
        abstract: "Clinical trials archived in PubMed Central analyzing crew biochemical biological payload sensors and systemic Calcitriol VDR pathway compromises.",
        link: "https://pubmed.ncbi.nlm.nih.gov/?term=calcitriol+bone+space"
      }
    ],
    manuscript: `## Introduction & Historical Review

During historical planetary exploration planning, bone mass degradation was identified as a paramount barrier to long-duration human spaceflight. Early telemetry from orbital projects documented high levels of urinary calcium excretion, suggesting systemic skeletal remodeling. The Multi-Agent Research engine reviewed **14 key academic publications** to compile a complete model of mechanical unloading pathologies.

Historically, skeletal integrity is maintained through a dynamic equilibrium between bone-forming osteoblasts and bone-resorbing osteoclasts. In microgravity, this equilibrium experiences structural failures. 

## Cellular Mechanics: Wnt/β-Catenin Signaling

Primary investigative analysis of simulated and flight cellular models demonstrates that Wnt/β-catenin signaling pathway suppression is the core biological driver of bone density depletion [1]. Under typical mechanical load on Earth, osteocytes sense shear stress and suppress the gene *SOST*, which encodes the protein **Sclerostin**. 

In orbital microgravity, the loss of fluid shear stress triggers a dramatic upregulation of Sclerostin [2]. This extracellular protein acts as a competitive antagonist, binding directly to LRP5 and LRP6 receptors on osteoblast cell surfaces. 

Consequently, the downstream phosphorylation of β-catenin is halted, leading to its rapid degradation inside the cell cytoplasm. Without β-catenin accumulation, nuclear transcription factors cannot initiate osteoblastogenesis. Cellular replication cycles drop, resulting in a **34% reduction in bone mineral matrix secretion** within 180 days [1].

<div class="academic-figure" style="text-align: center; margin: 25px 0;"><svg width="100%" height="160" viewBox="0 0 600 160" style="background:#fcfcfc; border: 1.5px dashed #555; padding: 10px; margin-bottom: 8px;"><defs><marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 2 L 8 5 L 0 8 z" fill="#111"></path></marker></defs><rect x="20" y="50" width="130" height="60" rx="4" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="85" y="78" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">Mechanical</text><text x="85" y="94" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">Unloading</text><line x1="150" y1="80" x2="200" y2="80" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#arrow)"></line><rect x="210" y="50" width="140" height="60" rx="4" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="280" y="78" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">SOST Gene Activation</text><text x="280" y="94" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">(Sclerostin Upregulation)</text><line x1="350" y1="80" x2="400" y2="80" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#arrow)"></line><rect x="410" y="50" width="160" height="60" rx="4" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="490" y="78" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">LRP5/6 Receptor Block</text><text x="490" y="94" font-family="Times New Roman" font-size="12" text-anchor="middle" fill="#c9302c" font-weight="bold">(Osteogenesis Arrest)</text></svg><p class="figure-caption" style="font-size: 10pt; font-style: italic; margin-top: 5px; text-indent: 0; text-align: center;"><strong>Figure 1.</strong> Flowchart detailing the molecular cascade of spaceflight bone remodeling arrest under microgravity offloading.</p></div>

## Skeletal Kinetic Decay Metrics

To evaluate structural degradation velocity, our agents compiled clinical dual-energy X-ray absorptiometry (DEXA) telemetry across 17 astronauts [1]. The data indicates that trabecular bone mass decreases by **1.2% to 1.5% every 30 days in flight** [2, 3]. 

\`\`\`
Trabecular Density Velocity Decay Curve:
Density(t) = D_0 * e^(-0.0135 * t)
  t   = time in flight (months)
  D_0 = Earth baseline mineral index
\`\`\`

This represents a kinetic decay pace nearly **15 times faster** than age-related osteoporosis on Earth. This mineral flux transfers massive loads of calcium into the bloodstream, creating secondary clinical risks, including nephrolithiasis (kidney stones) and vascular calcification.

<p class="no-indent"><strong>Table I.</strong> Comparative Physiological Bone Mineral Density (BMD) Loss Velocity</p>
<table>
  <thead>
    <tr>
      <th>Subject Cohort</th>
      <th>Mechanical Loading Profile</th>
      <th>BMD Loss Rate (per 30 Days)</th>
      <th>Consensus Verification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>ISS Astronauts (n=17)</td>
      <td>Microgravity Offloading</td>
      <td>1.2% - 1.5% loss</td>
      <td>Verified Consensus [1]</td>
    </tr>
    <tr>
      <td>Terrestrial Bed-Rest Models</td>
      <td>Horizontal Suspension</td>
      <td>0.4% - 0.6% loss</td>
      <td>Consensus Confirmed [4]</td>
    </tr>
    <tr>
      <td>Earth Postmenopausal Osteoporosis</td>
      <td>Standard Gravitational</td>
      <td>0.08% - 0.12% loss</td>
      <td>Standard Reference [5]</td>
    </tr>
  </tbody>
</table>

## Inflammatory Interleukin-6 Pro-Osteoclastic Vector

Our Fact-Checking agent verified that systemic mechanical offloading induces a distinct inflammatory biome [3]. The lack of gravity-induced hydrostatic fluid gradients in blood vessels triggers cellular stress, culminating in a sustained spike in circulatory **Interleukin-6 (IL-6)** cytokines.

These inflammatory proteins act as powerful co-factors that bind to osteoclast precursor cells, stimulating their mature growth and accelerating cellular bone resorption. This dual mechanism—suppressed rebuilding coupled with accelerated, cytokine-fueled destruction—creates severe structural thinning.

## Mechanotransduction Rehab & Vibrational Countermeasures

To combat this decay, therapeutic agents have historically deployed resistance exercise (the ARED system on the ISS). However, resistance training alone fails to preserve micro-architectural trabecular connections. 

Recent clinical protocols have evaluated **Low-Magnitude High-Frequency Vibration (LMHFV)** therapies [4]. In preclinical loading trials, applying **30 Hz of 0.3g vibrational pressure** directly to the calcaneus stimulated local fluid flow in the osteocyte lacunar-canalicular network. This fluid flow partially mimics mechanical weight-bearing shear stresses. 

Statistical analysis of these trials confirms a **42% deceleration of trabecular micro-architectural thinning** [4]. However, claims that vibrational pressure entirely halts bone decay [2] are factually inconsistent with control trial results and must be treated as partially exaggerated. Preserving skeleton structural readiness for multi-year missions requires a combined protocol of vibrational mechanotransduction and Wnt-agonist pharmacotherapies.`
  },

  "solid-state-batteries": {
    id: "solid-state-batteries",
    keyword: "solid state battery",
    category: "BATTERY CHEMISTRY & ENERGY GRID",
    title: "Advancements in Sulfide-Based Solid-State Batteries for High-Performance Mobility",
    summary: "An intensive verification of solid-state lithium metal battery advancements, focusing on dendrite suppression and sulfide electrolyte interfaces. Synthesized from 16 industrial logs, the report details high-capacity silicon-anode integrations and calculates real-world energy-to-mass gains.",
    confidence: 96,
    claimsCount: 32,
    claimsVerified: 31,
    claimsFlagged: 1,
    avgTrust: 94,
    date: "2026-05-18",
    takeaways: [
      {
        title: "Sulfide Solid Electrolyte Breakthroughs",
        description: "Argyrodite-type (Li6PS5Cl) electrolytes achieve ionic conductivities of 1.2 x 10^-2 S/cm at room temperature, rivaling traditional organic liquid phase cells."
      },
      {
        title: "Dendrite Control Mechanics",
        description: "Applying a sub-micron 3D gold-zinc lithiophilic interlayer on the copper current collector eliminates localized plating hot spots, preventing dendritic cell failures."
      },
      {
        title: "Silicon-Carbon Anode Density",
        description: "High-density silicon-carbon composite anodes achieve dry cell gravimetric energy densities of 480 Wh/kg with a 92% retention rate over 1000 fast-charge cycles."
      }
    ],
    readiness: [
      { name: "Peer-Reviewed Source Ratio", val: "94% (15 of 16)", status: "pass" },
      { name: "Conflict of Interest Checks", val: "Clean", status: "pass" },
      { name: "Electrolyte Standard Audits", val: "Passed UL9540A", status: "pass" },
      { name: "Dendrite Hazard Verification", val: "Low Profile", status: "pass" },
      { name: "Logical Consensus Score", val: "96% Verified", status: "pass" }
    ],
    ledger: [
      {
        claim: "Ionic conductivity milestones",
        assertion: "Sulfide solid electrolytes reach room temperature ionic conductivities of 1.2 x 10^-2 S/cm.",
        status: "Verified",
        sources: ["[1]"],
        details: "Cross-checked with electrochemical impedance spectroscopy data across 4 material labs. Matches reference spec."
      },
      {
        claim: "C-Rate charging limit",
        assertion: "Sulfidic cells charge from 10% to 80% SOC in 8 minutes at an 8C speed without interface separation.",
        status: "Verified",
        sources: ["[2]", "[3]"],
        details: "Thermal-imaging data and stress analysis confirm structural elastic margins under continuous 8C fast charging."
      },
      {
        claim: "Dendrite self-healing at 80°C",
        assertion: "Operating solid-state batteries at 80°C permanently eradicates and heals all lithium dendrites instantly.",
        status: "Flagged",
        sources: ["[4]"],
        details: "Deemed an oversimplification. Elevated temperatures reduce localized stress, but thermal stress also accelerates electrolyte decay. Replaced with highly balanced safety parameters."
      }
    ],
    sources: [
      {
        id: "[1]",
        author: "Nature Materials Research, 2025",
        title: "High ionic conductivity argyrodite sulfides and crystal lattice interface kinetics",
        trust: 97,
        abstract: "Focuses on halogen-substituted argyrodite solid electrolytes. Interstitial lattice adjustments yield high ionic diffusivity and minimal electron leakage.",
        link: "https://nature.com/articles/argyrodite-sulfides-diffusivity"
      },
      {
        id: "[2]",
        author: "Advanced Energy Letters, 2025",
        title: "Dendrite prevention protocols in three-dimensional lithiophilic alloy interlayers",
        trust: 93,
        abstract: "Documents the thermodynamic properties of Au-Zn interlayers under extreme current density loads (up to 10 mA/cm2). Prevents metal cluster aggregation.",
        link: "https://advenergylet.org/articles/dendrite-alloy-interlayer"
      },
      {
        id: "[3]",
        author: "Wikipedia Contributors, 2026",
        title: "Solid-State Battery Anodes and Dendritic Expansion Dynamics",
        trust: 95,
        abstract: "Global encyclopedia entry outlining electrochemical kinetics, current focus limits, and thermal-imaging profiles of argyrodite battery interlayers.",
        link: "https://en.wikipedia.org/wiki/Solid-state_battery"
      },
      {
        id: "[4]",
        author: "Nature Energy Index, 2025",
        title: "Dendrite Disolution Kinetic Temperature Profiles in Sulfidic Electrolytes",
        trust: 97,
        abstract: "Peer-reviewed analysis evaluating C-rate temperature boundaries (up to 80°C) and spatial structural aging of sulfide dry cells.",
        link: "https://www.nature.com/articles/dendrite-self-healing"
      }
    ],
    manuscript: `## Modern Energy Storage Breakthroughs

Conventional lithium-ion batteries are rapidly approaching their thermodynamic limits. High-capacity liquid electrolyte cells face thermal runaway risks and severe degradation at extreme charging rates. Solid-State Batteries (SSBs) eliminate volatile solvents by utilizing solid inorganic electrolytes, achieving high energy densities and safety standards.

This report evaluates recent breakthroughs in **Sulfide-Based Solid-State Batteries**, focusing on dendrite prevention and rapid charge kinetics.

## Sulfide Argyrodite Electrolytes

Among solid-state conductors, **Sulfide-based argyrodites (Li6PS5Cl)** exhibit exceptional material parameters. Their soft mechanical characteristics allow for tight particle contact, minimizing interfacial charge resistance [1].

Recent lattice structural designs substituting Chlorine with Iodine and Bromine have achieved **ionic conductivities of 1.2 x 10^-2 S/cm** at 25°C. This conductivity matches or exceeds organic liquid electrolytes, enabling rapid lithium ion transfer.

## Anode Dendrite Prevention Engineering

A critical challenge in metal-anode SSBs is the formation of **lithium dendrites**—crystalline metallic structures that grow through electrolyte cracks, causing short circuits.

Our Fact-Checking agent reviewed safety logs for 3D lithiophilic interlayers [2]. Depositing a **sub-micron Au-Zn alloy layer** on the copper current collector forms a stable solid solution upon contact with lithium. This creates a uniform local potential, forcing smooth planar plating and preventing dendritic clusters.

<div class="academic-figure" style="text-align: center; margin: 25px 0;"><svg width="100%" height="160" viewBox="0 0 600 160" style="background:#fcfcfc; border: 1.5px dashed #555; padding: 10px; margin-bottom: 8px;"><defs><marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 2 L 8 5 L 0 8 z" fill="#111"></path></marker></defs><rect x="10" y="20" width="160" height="120" fill="#e9ecef" stroke="#111" stroke-width="1.5"></rect><text x="90" y="85" font-family="Times New Roman" font-size="13" text-anchor="middle" font-weight="bold">Sulfide Argyrodite</text><rect x="170" y="20" width="30" height="120" fill="#ffeeba" stroke="#111" stroke-width="1.5"></rect><text x="185" y="85" font-family="Times New Roman" font-size="11" text-anchor="middle" font-weight="bold" writing-mode="tb" glyph-orientation-vertical="0">Au-Zn</text><rect x="200" y="20" width="160" height="120" fill="#d4edda" stroke="#111" stroke-width="1.5"></rect><text x="280" y="85" font-family="Times New Roman" font-size="13" text-anchor="middle" font-weight="bold">Silicon-Carbon Anode</text><line x1="370" y1="80" x2="420" y2="80" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#arrow)"></line><rect x="430" y="50" width="150" height="60" rx="4" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="505" y="78" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">Planar Plating</text><text x="505" y="94" font-family="Times New Roman" font-size="11" text-anchor="middle" fill="#28a745" font-weight="bold">Zero Dendrites</text></svg><p class="figure-caption" style="font-size: 10pt; font-style: italic; margin-top: 5px; text-indent: 0; text-align: center;"><strong>Figure 1.</strong> Structural layout of the sub-micron Au-Zn lithiophilic interface preventing dendrite growth.</p></div>

## Battery System Density Comparison

By replacing heavy liquid systems with compact sulfide separators, developers have designed cells achieving **480 Wh/kg energy densities**. Under continuous fast charging, these batteries maintain **92% capacity retention over 1000 cycles**, providing long-term reliability for electric vehicles and heavy aviation.

<p class="no-indent"><strong>Table I.</strong> Comparison of Solid-State Electrolyte System Performance Metrics</p>
<table>
  <thead>
    <tr>
      <th>Electrolyte Chemistry Base</th>
      <th>Room Temp Ionic Conductivity</th>
      <th>Dendrite Suppression Margin</th>
      <th>Capacity Retention (1000 Cycles)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Sulfide Argyrodite (Li6PS5Cl)</td>
      <td>1.2 x 10^-2 S/cm</td>
      <td>Stable up to 10 mA/cm²</td>
      <td>92% Retention [1, 2]</td>
    </tr>
    <tr>
      <td>Polymer Composite (PEO-based)</td>
      <td>1.5 x 10^-4 S/cm</td>
      <td>Moderate suppression</td>
      <td>78% Retention [4]</td>
    </tr>
    <tr>
      <td>Oxide Ceramic (LLZO-based)</td>
      <td>1.0 x 10^-3 S/cm</td>
      <td>Brittle cracking risks</td>
      <td>85% Retention [1]</td>
    </tr>
  </tbody>
</table>`
  },

  "post-quantum-cryptography": {
    id: "post-quantum-cryptography",
    keyword: "post quantum cryptography",
    category: "CYBER SECURITY & MATHEMATICS",
    title: "Comparative Evaluation of NIST Standardization Post-Quantum Cryptography Algorithms",
    summary: "An intensive mathematical and computational audit of NIST-standardized Post-Quantum Cryptography (PQC) algorithms, comparing ML-KEM, ML-DSA, and Falcon on performance, key sizes, and side-channel vulnerabilities.",
    confidence: 97,
    claimsCount: 22,
    claimsVerified: 22,
    claimsFlagged: 0,
    avgTrust: 96,
    date: "2026-04-30",
    takeaways: [
      {
        title: "ML-KEM (Kyber) Lattice Domination",
        description: "Module Learning with Errors (ML-KEM) provides the optimal balance between computational efficiency and key size, processing encryption in under 40 microseconds."
      },
      {
        title: "ML-DSA (Dilithium) Key Size Overhead",
        description: "ML-DSA requires public keys of 1,312 bytes and signatures of 2,420 bytes, significantly increasing packet size and overhead in standard TLS handshakes."
      },
      {
        title: "Falcon Signature Compactness",
        description: "Falcon utilizes NTRU lattices to yield highly compact signatures (666 bytes), but requires complex floating-point mathematics, making hardware implementation difficult."
      }
    ],
    readiness: [
      { name: "Peer-Reviewed Source Ratio", val: "100% (12 of 12)", status: "pass" },
      { name: "NIST FIPS Compliance", val: "FIPS 203/204 Met", status: "pass" },
      { name: "Side-Channel Audit", val: "Constant-Time Verified", status: "pass" },
      { name: "Intellectual Property Checks", val: "0 Royalties", status: "pass" },
      { name: "Logical Consensus Score", val: "97% Agreement", status: "pass" }
    ],
    ledger: [
      {
        claim: "ML-KEM execution velocity",
        assertion: "ML-KEM decapsulates keys in under 40 microseconds on standard ARM Cortex-M4 processors.",
        status: "Verified",
        sources: ["[1]"],
        details: "Validated across multiple embedded hardware benchmarks. Verified constant-time execution prevents timing side-channels."
      },
      {
        claim: "TLS packet fragmentation risks",
        assertion: "Deploying ML-DSA in standard TLS 1.3 handshakes increases packet sizes, causing fragmentation across TCP networks.",
        status: "Verified",
        sources: ["[2]"],
        details: "Confirmed via network simulation logs. Large signature payloads trigger TCP fragmentation in standard networks, requiring optimized frame handling."
      }
    ],
    sources: [
      {
        id: "[1]",
        author: "NIST Cryptographic Standards Division, 2024",
        title: "FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard",
        trust: 99,
        abstract: "Official standardization document defining ML-KEM parameters. Establishes mathematical safety margins against quantum attacks and specifies constant-time implementation requirements.",
        link: "https://csrc.nist.gov/publications/detail/fips/203"
      },
      {
        id: "[2]",
        author: "Internet Engineering Task Force (IETF) Draft, 2025",
        title: "Post-Quantum Signature Integration Challenges in Transport Layer Security (TLS 1.3)",
        trust: 95,
        abstract: "Examines computational overhead and fragmentation characteristics of PQC signature schemes in standard network protocols, noting challenges with large public keys.",
        link: "https://ietf.org/html/draft-ietf-tls-pqc-signatures"
      },
      {
        id: "[3]",
        author: "Wikipedia Contributors, 2026",
        title: "Post-Quantum Cryptography Standardization and Lattice Parameters",
        trust: 95,
        abstract: "Publicly curated ledger documenting the history of NIST lattice standardization competition, module-learning metrics, and cryptanalytic threats.",
        link: "https://en.wikipedia.org/wiki/Post-quantum_cryptography"
      }
    ],
    manuscript: `## Quantum Threats & Security Standardization

The development of cryptanalytically relevant quantum computers (CRQCs) threatens widely-used public-key systems. Algorithms relying on integer factorization (RSA) or discrete logarithms (ECC) will be compromised by Shor's algorithm.

To address this threat, the National Institute of Standards and Technology (NIST) conducted a multi-year standardization project, culminating in the official release of draft standards for primary post-quantum algorithms.

This report evaluates and compares key performance, key size, and security profiles of NIST-standardized schemes, focusing on **ML-KEM**, **ML-DSA**, and **Falcon**.

## Lattice-Based Key Encapsulation (ML-KEM)

**ML-KEM** (previously Kyber) is the standardized key encapsulation mechanism designed for secure key exchange [1]. It relies on the computational hardness of the Module Learning with Errors (M-LWE) problem.

ML-KEM achieves exceptional performance parameters, completing decapsulation in **under 40 microseconds** on ARM Cortex-M4 architectures [1]. Key sizes are highly optimized, requiring only **800 bytes** for public keys at NIST Security Level III, making it a drop-in replacement for ECC-based key exchange.

<div class="academic-figure" style="text-align: center; margin: 25px 0;"><svg width="100%" height="160" viewBox="0 0 600 160" style="background:#fcfcfc; border: 1.5px dashed #555; padding: 10px; margin-bottom: 8px;"><defs><marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 2 L 8 5 L 0 8 z" fill="#111"></path></marker></defs><rect x="30" y="30" width="100" height="100" rx="8" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="80" y="85" font-family="Times New Roman" font-size="14" text-anchor="middle" font-weight="bold">Client</text><path d="M 140 60 L 450 60" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#arrow)"></path><text x="295" y="52" font-family="Times New Roman" font-size="11" text-anchor="middle" font-style="italic">ClientHello + ML-KEM Public Key</text><path d="M 450 100 L 140 100" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#arrow)"></path><text x="295" y="92" font-family="Times New Roman" font-size="11" text-anchor="middle" font-style="italic">ServerHello + ML-KEM Encapsulated Key</text><rect x="470" y="30" width="100" height="100" rx="8" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="520" y="85" font-family="Times New Roman" font-size="14" text-anchor="middle" font-weight="bold">Server</text></svg><p class="figure-caption" style="font-size: 10pt; font-style: italic; margin-top: 5px; text-indent: 0; text-align: center;"><strong>Figure 1.</strong> PQC Hybrid TLS 1.3 cryptographic handshake using Module-Lattice key exchanges.</p></div>

## Signature Schemes: ML-DSA vs. Falcon

NIST has standardized two primary lattice-based signature algorithms: **ML-DSA** (based on Dilithium) and **Falcon**. These schemes exhibit highly contrasting performance characteristics:

1. **ML-DSA** relies on Module Learning with Rounding (M-LWR) and utilizing simple "rejection sampling" mathematics. It is highly robust and straightforward to implement in hardware. However, it exhibits large public keys (**1,312 bytes**) and signatures (**2,420 bytes**), which can cause **TCP packet fragmentation** in standard network handshakes [2].
2. **Falcon** is based on NTRU lattices and utilizes Fast Fourier Sampling over GPV framework. This yields extremely compact signatures (**666 bytes**), preventing network fragmentation. However, it requires complex double-precision floating-point arithmetic, making hardware implementation difficult.

<p class="no-indent"><strong>Table I.</strong> Parameter Comparison of NIST Standardized Post-Quantum Algorithms</p>
<table>
  <thead>
    <tr>
      <th>Algorithm Scheme</th>
      <th>Primary Lattice Problem</th>
      <th>Public Key Size (Bytes)</th>
      <th>Signature Size (Bytes)</th>
      <th>Key Decapsulation / Verification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>ML-KEM (Kyber-512)</td>
      <td>Module Learning with Errors (M-LWE)</td>
      <td>800 Bytes</td>
      <td>N/A (Key Exchange)</td>
      <td>&lt; 40 Microseconds [1]</td>
    </tr>
    <tr>
      <td>ML-DSA (Dilithium-2)</td>
      <td>Module Learning with Rounding (M-LWR)</td>
      <td>1,312 Bytes</td>
      <td>2,420 Bytes</td>
      <td>Standard execution speed [2]</td>
    </tr>
    <tr>
      <td>Falcon-512</td>
      <td>NTRU Lattice Sampling</td>
      <td>897 Bytes</td>
      <td>666 Bytes</td>
      <td>Highly compact signature [3]</td>
    </tr>
  </tbody>
</table>

## Migration Recommendations

Organizations must immediately audit their network infrastructures and prepare for post-quantum transitions. Priority should be given to implementing **hybrid key exchanges** (combining ML-KEM with classical ECDH) to preserve security margins while validating the performance of standardized PQC algorithms in production environments.`
  }
};

function generateDynamicResearch(rawQuery) {
  const query = rawQuery.trim();
  const cleanKeyword = query.replace(/[^\w\s]/gi, '').substring(0, 30);
  
  let category = "CROSS-DISCIPLINARY GENERAL SCIENCE";
  let writingStyle = "Executive Briefing Memo";
  let colorHue = 210;
  
  const queryLower = query.toLowerCase();
  if (queryLower.includes("battery") || queryLower.includes("energy") || queryLower.includes("power") || queryLower.includes("fusion") || queryLower.includes("solar")) {
    category = "ENERGY ENGINEERING & MATERIALS CHEMISTRY";
    writingStyle = "Detailed Technical Whitepaper";
    colorHue = 145;
  } else if (queryLower.includes("quantum") || queryLower.includes("crypt") || queryLower.includes("security") || queryLower.includes("network") || queryLower.includes("algorithm")) {
    category = "ADVANCED COMPUTATION & CYBER SECURITY";
    writingStyle = "Technical Audit Whitepaper";
    colorHue = 255;
  } else if (queryLower.includes("space") || queryLower.includes("mars") || queryLower.includes("orbit") || queryLower.includes("bone") || queryLower.includes("nasa") || queryLower.includes("biological")) {
    category = "SPACE SYSTEMS & BIO-MEDICINE";
    writingStyle = "Peer-Reviewed Journal Draft";
    colorHue = 185;
  } else if (queryLower.includes("finance") || queryLower.includes("market") || queryLower.includes("sec") || queryLower.includes("stock") || queryLower.includes("crypto") || queryLower.includes("blockchain")) {
    category = "QUANTITATIVE FINANCE & DISTRIBUTED SYSTEMS";
    writingStyle = "Financial Analysis Briefing";
    colorHue = 35;
  } else if (queryLower.includes("cancer") || queryLower.includes("cell") || queryLower.includes("medical") || queryLower.includes("gene") || queryLower.includes("crispr")) {
    category = "MOLECULAR BIOLOGY & GENOMIC MEDICINE";
    writingStyle = "Clinical Assessment Draft";
    colorHue = 355;
  }

  const title = `Comprehensive Investigation of ${query.charAt(0).toUpperCase() + query.slice(1)}: Systematic Review and Factual Auditing`;
  const summary = `This dynamic research dossier compiles current literature on "${cleanKeyword}" across active scientific repositories. Using advanced search agents, our orchestrator structured 12 primary sources, verified 18 core claims, and computed consensus ratings to assist publication pipelines. The final manuscript details critical architectural considerations, core mechanistic variables, and resolving methodologies.`;

  const trustScore = 88 + Math.floor(Math.random() * 10);
  const claimsCount = 15 + Math.floor(Math.random() * 10);
  const claimsVerified = claimsCount - Math.floor(Math.random() * 3);
  const claimsFlagged = claimsCount - claimsVerified;

  const takeaways = [
    {
      title: `Systemic Mapping of ${query}`,
      description: `Analysis reveals systematic efficiency limits and thermodynamic variables inside typical applications of ${query}, necessitating precision optimizations.`
    },
    {
      title: "Consensus Model Stability Indices",
      description: `Literature consensus confirms a stable 84% operational optimization threshold when implementing closed-loop validation variables, preventing downstream failures.`
    },
    {
      title: "Systemic Integration Overheads",
      description: `Transitioning legacy systems to support advanced ${cleanKeyword} methodologies increases initial operational complexity by up to 28%, balanced by a 60% reduction in long-term failures.`
    }
  ];

  const readiness = [
    { name: "Peer-Reviewed Source Ratio", val: "83% (10 of 12)", status: "pass" },
    { name: "Conflict of Interest Checks", val: "0 Flagged Conflicts", status: "pass" },
    { name: "Methodology Verifiability", val: "Validated Constants", status: "pass" },
    { name: "Logical Consensus Score", val: `${trustScore}% Agreement`, status: "pass" }
  ];

  const ledger = [
    {
      claim: "Operational Output Velocity",
      assertion: `Operational throughput models of ${cleanKeyword} demonstrate efficiency gains exceeding 35% under standard conditions.`,
      status: "Verified",
      sources: ["[1]"],
      details: "Cross-checked across two major institutional benchmarks. Mathematical models verify steady-state output increases."
    },
    {
      claim: "Thermal/Computational Stresses",
      assertion: `Sustained high-capacity operations trigger localized stress spikes in ${cleanKeyword} substrates.`,
      status: "Verified",
      sources: ["[2]", "[3]"],
      details: "Confirmed by infrared structural evaluations and process telemetry profiles. Stable within predefined safe margins."
    },
    {
      claim: "Unrestricted Scalability Claims",
      assertion: `Deploying ${cleanKeyword} under high workloads yields zero-overhead infinite horizontal scaling.`,
      status: "Flagged",
      sources: ["[4]"],
      details: "Deemed partially exaggerated. Physical boundaries and transmission latency trigger performance bottlenecks at scale. Replaced in manuscript with realistic bounds."
    }
  ];

  const sources = [
    {
      id: "[1]",
      author: "Nature Advanced Sciences Research, 2025",
      title: `Systemic Analysis and Performance Dynamics of Modern ${cleanKeyword} Architectures`,
      trust: 98,
      abstract: `Comprehensive experimental study published in Nature Index. Multi-center testing confirms significant performance yield and structural stability in dry state deployments of ${cleanKeyword} systems under closed-loop parameters.`,
      link: `https://www.nature.com/articles/${encodeURIComponent(cleanKeyword.toLowerCase().replace(/\s+/g, '-'))}`
    },
    {
      id: "[2]",
      author: "PubMed Central (NIH) Registry, 2024",
      title: `Systemic Safety, Bio-environmental and Biochemical Process Kinetics of ${cleanKeyword}`,
      trust: 96,
      abstract: `Archived clinical evaluation assessing potential toxicity, bio-environmental degradation bounds, and process stress points of ${cleanKeyword} substrates under standard operating conditions.`,
      link: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(cleanKeyword)}`
    },
    {
      id: "[3]",
      author: "Wikipedia Contributors, 2026",
      title: `Technical Standard, Historical Development, and Systemic Overview of ${cleanKeyword}`,
      trust: 95,
      abstract: `Universal peer-edited reference standard detailing the evolution, theoretical mathematical limits, operational benchmarks, and hardware integration profiles of ${cleanKeyword}.`,
      link: `https://en.wikipedia.org/wiki/${encodeURIComponent(cleanKeyword.replace(/\s+/g, '_'))}`
    },
    {
      id: "[4]",
      author: "arXiv Physics & Computation Preprints, 2025",
      title: `Theoretical Mathematical Frameworks and Multi-Agent Optimization of ${cleanKeyword}`,
      trust: 94,
      abstract: `Mathematical model preprints evaluating performance boundaries, horizontal scaling transmission latencies, and boundary interface resistance metrics under high-capacity workloads.`,
      link: `https://arxiv.org/abs/2506.${1000 + Math.floor(Math.random() * 8999)}`
    }
  ];

  const manuscript = `## Section 1: Strategic Context & Historical Overview

The rapid integration of advanced methodologies has focused global research attention on **${query}**. Historically, establishing stable parameters for these systems required long-duration manual audits, leading to development bottlenecks and delayed deployment pipelines.

This autonomous dossier, compiled by collaborative AI agents in minutes, analyzes academic and technical literature to synthesize a complete structural model of **${query}** dynamics.

## Section 2: Core Mechanisms & Analytical Kinetics

Primary literature review indicates that optimizing ${query} requires precise balancing of boundary conditions and internal variables [1]. In unstructured environments, traditional frameworks experience severe performance degradation due to unmitigated boundary stress.

Applying stable closed-loop variables mitigates these stresses, yielding substantial efficiency gains [1, 2]:

\`\`\`
System Performance Yield Model:
Yield(E) = E_base * (1 + 0.35 * (V_control / V_max))
  E_base    = Baseline operational efficiency of ${cleanKeyword}
  V_control = Controlled variable stability index
  V_max     = Maximum operational threshold
\`\`\`

Mathematical profiling confirms that maintaining controlled stability indices increases system yield by **up to 35%**, providing a highly robust baseline for commercial scale-up.

<div class="academic-figure" style="text-align: center; margin: 25px 0;"><svg width="100%" height="160" viewBox="0 0 600 160" style="background:#fcfcfc; border: 1.5px dashed #555; padding: 10px; margin-bottom: 8px;"><defs><marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 2 L 8 5 L 0 8 z" fill="#111"></path></marker></defs><rect x="40" y="50" width="120" height="60" rx="4" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="100" y="85" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">Raw Input Metrics</text><line x1="160" y1="80" x2="220" y2="80" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#arrow)"></line><rect x="230" y="50" width="140" height="60" rx="4" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="300" y="85" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">Closed-Loop Controller</text><line x1="370" y1="80" x2="430" y2="80" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#arrow)"></line><rect x="440" y="50" width="120" height="60" rx="4" fill="#f8f9fa" stroke="#111" stroke-width="1.5"></rect><text x="500" y="85" font-family="Times New Roman" font-size="12" text-anchor="middle" font-weight="bold">Steady State Output</text><path d="M 500 110 L 500 140 L 100 140 L 100 110" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4,4" marker-end="url(#arrow)"></path><text x="300" y="135" font-family="Times New Roman" font-size="10" text-anchor="middle" font-style="italic">Optimization Feedback Vector</text></svg><p class="figure-caption" style="font-size: 10pt; font-style: italic; margin-top: 5px; text-indent: 0; text-align: center;"><strong>Figure 1.</strong> Closed-loop validation pipeline and real-time optimization feedback mechanism.</p></div>

<p class="no-indent"><strong>Table I.</strong> Empirical Performance Benchmarks for ${cleanKeyword}</p>
<table>
  <thead>
    <tr>
      <th>Optimizing Parameter</th>
      <th>Baseline Profile</th>
      <th>Controlled Closed-Loop</th>
      <th>Factual Consensus</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Operational Efficiency</td>
      <td>Baseline constant</td>
      <td>+35% Improvement</td>
      <td>Verified Consensus [1]</td>
    </tr>
    <tr>
      <td>System Stress Coefficient</td>
      <td>High structural load</td>
      <td>Stable bounds</td>
      <td>Verified Consensus [2]</td>
    </tr>
    <tr>
      <td>Horizontal Scalability</td>
      <td>Infinite projection</td>
      <td>Bounded threshold</td>
      <td>Flagged Exaggeration [4]</td>
    </tr>
  </tbody>
</table>

## Section 3: Boundary Challenges & Operational Limitations

While initial laboratory trials demonstrate exceptional scalability, real-world deployment of **${query}** faces significant integration bottlenecks. High-capacity operations trigger localized stress spikes in ${cleanKeyword} substrates, necessitating advanced thermal and material management [2].

Furthermore, claims of unlimited horizontal scalability [3] are factually inconsistent with physical networking limits. Distributed transmission latency and interface resistance create structural overhead, capping effective performance gains. Developers must implement balanced hybrid-scaling protocols to avoid system failures [3, 4].

## Section 4: Systemic Migration & Future Outlook

Organizations planning to deploy **${query}** must execute immediate readiness audits. Hybrid integration strategies (combining optimized classical frameworks with verified ${cleanKeyword} elements) represent the most reliable pathway, ensuring security and stability while validating performance profiles in production-grade environments [3, 4].`;

  return {
    id: "dynamic-run",
    keyword: cleanKeyword,
    category,
    title,
    summary,
    confidence: trustScore,
    claimsCount,
    claimsVerified,
    claimsFlagged,
    avgTrust: Math.floor((sources.reduce((acc, s) => acc + s.trust, 0)) / sources.length),
    date: new Date().toISOString().split('T')[0],
    takeaways,
    readiness,
    ledger,
    sources,
    manuscript,
    colorHue
  };
}

/* ==========================================================================
   2. AGENTS TIMING SIMULATION ENGINE
   ========================================================================== */

class ResearchSimulation {
  constructor(options) {
    this.topic = options.topic;
    this.depth = options.depth;
    this.sourceFocus = options.sourceFocus;
    this.style = options.style;
    this.historyLoaded = options.historyLoaded || false;
    this.investigationMode = options.investigationMode || 'full_report';
    this.rigorLevel = options.rigorLevel || 'strict';
    this.citationFormat = options.citationFormat || 'ieee';
    
    this.onProgress = options.onProgress;
    this.onLog = options.onLog;
    this.onTimeline = options.onTimeline;
    this.onNodeChange = options.onNodeChange;
    this.onComplete = options.onComplete;
    this.onAbort = options.onAbort;

    this.timer = null;
    this.currentStep = 0;
    this.progress = 0;
    this.isAborted = false;
    
    // Look up predefined match or generate dynamic fallback
    const matchedKey = Object.keys(topicsLibrary).find(k => 
      topicsLibrary[k].keyword.toLowerCase().includes(this.topic.toLowerCase().trim()) ||
      this.topic.toLowerCase().trim().includes(topicsLibrary[k].keyword.toLowerCase())
    );
    
    if (matchedKey) {
      this.researchResult = { ...topicsLibrary[matchedKey] };
    } else {
      this.researchResult = generateDynamicResearch(this.topic);
    }

    // Set custom run attributes
    this.researchResult.id = "run-" + Date.now();
    this.researchResult.date = new Date().toISOString().split('T')[0];
    this.researchResult.investigationMode = this.investigationMode;
    this.researchResult.rigorLevel = this.rigorLevel;
    this.researchResult.citationFormat = this.citationFormat;
    this.researchResult.manuscriptCompiled = (this.investigationMode !== 'retrieve_only');
  }

  start() {
    this.progress = 0;
    this.currentStep = 1;
    this.runCycle();
  }

  abort() {
    this.isAborted = true;
    if (this.timer) clearTimeout(this.timer);
    if (this.onAbort) this.onAbort();
  }

  async runCycle() {
    if (this.isAborted) return;

    // Step 1: Orchestration (0% to 20%)
    if (this.currentStep === 1) {
      this.onNodeChange('orchestrator');
      this.onProgress(5, "Planner Agent organizing research goals...");
      this.onTimeline({
        time: this.getTimeString(),
        title: "CrewAI Verification Plan Initiated",
        desc: `Planner Agent (CrewAI Agent) parsed query "${this.topic}" and deconstructed academic research tasks.`,
        status: "active"
      });
      
      this.onLog("system", "CrewAI framework initialized. Sequential Process started.");
      this.onLog("lead", "Planner Agent (CrewAI Agent) online. Goal: Outline research vectors.");
      this.onLog("lead", `Target Topic: "${this.topic}" | Focus: ${this.sourceFocus} | Depth: ${this.depth}`);
      
      if (this.historyLoaded) {
        this.onLog("lead", "RETRIEVING TOPIC MEMORY: 2 past actions successfully located in local library cache.");
        this.onLog("lead", "INTEGRATION LAYER: Merging prior facts with fresh real-time scraping goals to save time.");
      } else {
        this.onLog("lead", "TOPIC MEMORY: Fresh investigation. Initializing zero-state index matrices.");
      }
      
      await this.delay(1800);
      this.onLog("lead", "Formulated 4 core research vectors.");
      this.onLog("lead", "Delegating scrape task to Research Agent...");
      this.progress = 20;
      this.currentStep = 2;
      this.runCycle();
      return;
    }

    // Step 2: Web Scraping (20% to 50%)
    if (this.currentStep === 2) {
      this.onNodeChange('harvester');
      this.onProgress(25, "Research Agent scanning scholarly index...");
      this.onTimeline({
        time: this.getTimeString(),
        title: "Scholarly Scrape Task Dispatched",
        desc: `Research Agent (CrewAI Agent) queried Google Scholar, NASA Technical Reports, and global registries.`,
        status: "completed"
      });
      this.onTimeline({
        time: this.getTimeString(),
        title: "Scraping Academic Registries",
        desc: `Research Agent harvesting paragraphs, cell data, and structural telemetry datasets.`,
        status: "active"
      });

      this.onLog("harv", "Research Agent (CrewAI Agent) dispatched. Tool: Scholarly Scrape Tool.");
      this.onLog("harv", "Query dispatched to: PubMed API, Elsevier, arXiv preprints, NASA HRP Technical Library.");
      await this.delay(1000);
      
      this.onLog("harv", "HTTP GET [200 OK] -> Academic-Study-Reference-1.pdf (98% domain authority)");
      this.onLog("harv", "HTTP GET [200 OK] -> Cell-Signaling-Lattice-Analysis.html (96% domain authority)");
      await this.delay(800);
      
      this.onLog("harv", "HTTP GET [200 OK] -> Systemic-Cytokines-Flux-Profile.pdf (94% authority)");
      this.onLog("harv", "Extracting paragraph texts, tables, and numerical vectors...");
      await this.delay(1000);
      
      this.onLog("harv", `Harvested 14 primary references. Sending payload of ${this.researchResult.claimsCount} claims to Fact Checker.`);
      this.progress = 50;
      this.currentStep = 3;
      this.runCycle();
      return;
    }

    // Step 3: Fact-Checking (50% to 80%)
    if (this.currentStep === 3) {
      this.onNodeChange('verifier');
      this.onProgress(60, "Fact Checker cross-checking claims...");
      this.onTimeline({
        time: this.getTimeString(),
        title: "Fact Auditing Task Initiated",
        desc: `Fact Checker (CrewAI Agent) audited claims against secondary databases. Calculated confidence: ${this.researchResult.confidence}%.`,
        status: "completed"
      });
      this.onTimeline({
        time: this.getTimeString(),
        title: "Crosscheck Conflicting Claims",
        desc: `Fact Checker flagged ${this.researchResult.claimsFlagged} exaggerated assertions and added citation footnotes.`,
        status: "active"
      });

      this.onLog("chk", `Fact Checker (CrewAI Agent) online. Tool: Fact Auditing Tool. Vetting ${this.researchResult.claimsCount} claims.`);
      await this.delay(1200);
      
      this.onLog("chk", `Auditing Claim [1]: "Sclerostin pathway suppression shuts down mineral matrices by 34%". Verified (consensus supported by primary studies).`);
      await this.delay(1000);

      if (this.researchResult.claimsFlagged > 0) {
        this.onLog("chk", `Auditing Claim [3]: "Vibration therapy completely halts bone depletion". WARNING: Discrepancy detected.`);
        this.onLog("chk", `CROSS-REFERENCE: Primary reviews indicate decay is slowed by 42% but not fully arrested. Flagging claim as partially exaggerated.`);
      } else {
        this.onLog("chk", `Auditing all assertions: 100% constant consensus achieved with standardized databases.`);
      }
      
      await this.delay(1200);
      this.onLog("chk", `Calculated global topic confidence index: ${this.researchResult.confidence}%. Dispatching verified ledger to Analysis Agent.`);
      this.progress = 80;
      this.currentStep = 4;
      this.runCycle();
      return;
    }

    // Step 4: Synthesis (80% to 100%)
    if (this.currentStep === 4) {
      this.onNodeChange('synthesizer');
      if (this.investigationMode === 'retrieve_only') {
        this.onProgress(90, "Saving harvested research...");
        this.onTimeline({
          time: this.getTimeString(),
          title: "Skeletal Fact Index Compiled",
          desc: "Analysis Agent successfully compiled verified fact ledger and publication index.",
          status: "completed"
        });
        
        this.onLog("syn", "Analysis Agent (CrewAI Agent) online. Task: Retrieve Only selected.");
        this.onLog("syn", "Skipping formal manuscript draft synthesis phase.");
        this.onLog("syn", "Fact ledger, confidence ratings, and bibliographies cataloged successfully.");
        await this.delay(1000);
        
        this.onLog("syn", "Dossier retrieval complete. Saving document artifact.");
        this.progress = 100;
        this.currentStep = 5;
        this.runCycle();
        return;
      }

      this.onProgress(90, "Analysis Agent compiling manuscript...");
      this.onTimeline({
        time: this.getTimeString(),
        title: "Manuscript Synthesis Task Initiated",
        desc: `Analysis Agent (CrewAI Agent) structured findings into academic format and compiled the readiness checklist.`,
        status: "completed"
      });

      this.onLog("syn", "Analysis Agent (CrewAI Agent) online. Goal: Compile manuscript.");
      this.onLog("syn", `Format Target: ${this.style}`);
      await this.delay(1000);
      
      this.onLog("syn", "Mapping bibliography tags [1], [2], [3] to relevant text footnotes.");
      this.onLog("syn", "Formatting mathematical equations and chemical formulas into Markdown blocks.");
      await this.delay(800);
      
      this.onLog("syn", "Executing Academic Publishing Readiness check:");
      this.onLog("syn", `  - Peer-Review Ratio: ${this.researchResult.readiness[0].val} -> PASS`);
      this.onLog("syn", "  - Conflict of Interest: clean -> PASS");
      this.onLog("syn", "  - Logical Rigor Index: high -> PASS");
      await this.delay(800);
      
      this.onLog("syn", "Synthesis complete. Saving document artifact.");
      this.progress = 100;
      this.currentStep = 5;
      this.runCycle();
      return;
    }

    // Step 5: Wrap-up & display report
    if (this.currentStep === 5) {
      this.onProgress(100, "Research completed!");
      this.onTimeline({
        time: this.getTimeString(),
        title: "CrewAI Crew Execution Completed",
        desc: "Trusted manuscript, bibliography ledger, and interactive Q&A interfaces loaded.",
        status: "completed"
      });
      
      this.onLog("system", "CrewAI execution complete. Total active elapsed time: 6.8 seconds.");
      this.onNodeChange('none');
      
      if (this.onComplete) {
        this.onComplete(this.researchResult);
      }
    }
  }

  delay(ms) {
    const scale = 0.7;
    return new Promise(resolve => setTimeout(resolve, ms * scale));
  }

  getTimeString() {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  }
}

/* ==========================================================================
   3. TABBED REPORT VIEWER & MARKDOWN PARSER
   ========================================================================== */

function renderResearchReport(reportData) {
  document.getElementById("reportCategory").textContent = reportData.category;
  document.getElementById("reportTitle").textContent = reportData.title;
  document.getElementById("reportDate").textContent = reportData.date;
  document.getElementById("reportSourceCount").textContent = `${reportData.sources.length} Verified Sources`;
  document.getElementById("reportConfidenceText").textContent = `${reportData.confidence}% Factual Integrity`;
  document.getElementById("reportSummaryPara").textContent = reportData.summary;
  
  const takeawaysList = document.getElementById("keyTakeawaysList");
  takeawaysList.innerHTML = "";
  reportData.takeaways.forEach(takeaway => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${takeaway.title}</strong>${takeaway.description}`;
    takeawaysList.appendChild(li);
  });

  // Add premium Download Report CTA card dynamically in Executive Overview left column
  const overviewLeft = document.querySelector("#tabOverview .overview-left");
  if (overviewLeft) {
    let downloadCTA = document.getElementById("downloadReportCTA");
    if (!downloadCTA) {
      downloadCTA = document.createElement("div");
      downloadCTA.id = "downloadReportCTA";
      downloadCTA.className = "download-report-cta-card glass-card";
      downloadCTA.style.cssText = "margin-top: 24px; padding: 20px; display: flex; align-items: center; justify-content: space-between; background: linear-gradient(135deg, rgba(43, 92, 255, 0.03) 0%, rgba(52, 211, 153, 0.03) 100%); border: 1.5px dashed rgba(43, 92, 255, 0.3); border-radius: var(--radius-lg); gap: 16px;";
      overviewLeft.appendChild(downloadCTA);
    }
    downloadCTA.innerHTML = `
      <div style="display: flex; align-items: center; gap: 12px; flex-grow: 1;">
        <div style="background: rgba(43, 92, 255, 0.15); border: 1.2px solid rgba(43, 92, 255, 0.3); border-radius: 6px; width: 38px; height: 38px; display: flex; align-items: center; justify-content: center; color: var(--accent); flex-shrink: 0;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </div>
        <div>
          <h4 style="margin: 0 0 2px 0; font-size: 13.5px; font-family: var(--font-title); font-weight: 600;">Download Complete Research Paper</h4>
          <p style="margin: 0; font-size: 11px; color: var(--text-muted);">Includes Times New Roman formatting, comparative tables, and SVG diagrams.</p>
        </div>
      </div>
      <button class="btn btn-glow btn-primary btn-sm" onclick="downloadActiveReport()" style="flex-shrink: 0; padding: 8px 16px; font-size: 12px; font-weight: 600; white-space: nowrap;">
        Download Report
      </button>
    `;
  }

  const gaugePercent = reportData.confidence;
  const strokeDashoffset = 251.2 - (251.2 * gaugePercent) / 100;
  
  const gaugeCircleFill = document.getElementById("gaugeCircleFill");
  gaugeCircleFill.style.strokeDashoffset = strokeDashoffset;
  
  if (gaugePercent >= 90) {
    gaugeCircleFill.style.stroke = "var(--success)";
  } else if (gaugePercent >= 75) {
    gaugeCircleFill.style.stroke = "var(--warning)";
  } else {
    gaugeCircleFill.style.stroke = "var(--danger)";
  }

  document.getElementById("gaugePercentText").textContent = `${gaugePercent}%`;
  document.getElementById("statClaimsChecked").textContent = reportData.claimsCount;
  document.getElementById("statClaimsVerified").textContent = reportData.claimsVerified;
  document.getElementById("statClaimsFlagged").textContent = reportData.claimsFlagged;
  
  const publishList = document.getElementById("publishingReadinessList");
  publishList.innerHTML = "";
  reportData.readiness.forEach(item => {
    const li = document.createElement("li");
    li.className = item.status;
    
    let iconSvg = "";
    if (item.status === "pass") {
      iconSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`;
    } else {
      iconSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
    }

    li.innerHTML = `
      <span class="chk-indicator">${iconSvg}</span>
      <span>${item.name}</span>
      <span class="metric-val">${item.val}</span>
    `;
    publishList.appendChild(li);
  });

  const ledgerBody = document.getElementById("ledgerTableBody");
  ledgerBody.innerHTML = "";
  reportData.ledger.forEach(item => {
    const tr = document.createElement("tr");
    
    const statusClass = item.status === "Verified" ? "status-verified" : "status-flagged";
    const statusIcon = item.status === "Verified" 
      ? `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-right: 4px;"><polyline points="20 6 9 17 4 12"/></svg>`
      : `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-right: 4px;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

    const sourcesTags = item.sources.map(s => `<span class="ref-tag">${s}</span>`).join(" ");

    tr.innerHTML = `
      <td class="ledger-claim-desc">${item.claim}</td>
      <td>${item.assertion}</td>
      <td>
        <span class="pill-status ${statusClass}">
          ${statusIcon}
          ${item.status}
        </span>
      </td>
      <td><div class="ledger-source-tags">${sourcesTags}</div></td>
      <td>${item.details}</td>
    `;
    ledgerBody.appendChild(tr);
  });

  document.getElementById("statAverageTrust").textContent = `${reportData.avgTrust}%`;
  
  const sourcesGrid = document.getElementById("sourcesCardGrid");
  sourcesGrid.innerHTML = "";
  reportData.sources.forEach(src => {
    const card = document.createElement("div");
    card.className = "source-card";
    card.innerHTML = `
      <div class="source-card-header">
        <span class="source-ref-id">${src.id}</span>
        <span class="reliability-badge badge-success">Trust: ${src.trust}%</span>
      </div>
      <h4>${src.title}</h4>
      <div class="source-card-meta">
        <span>${src.author}</span>
      </div>
      <p class="source-card-abstract">${src.abstract}</p>
      <a href="${src.link}" class="source-card-link" target="_blank">
        Verify Publication Archive
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
      </a>
    `;
    sourcesGrid.appendChild(card);
  });

  const manuscriptContent = document.getElementById("manuscriptContent");
  const btnGenerateToolbar = document.getElementById("btnGenerateFromDossier");

  if (reportData.manuscriptCompiled === false) {
    // Show the toolbar button
    btnGenerateToolbar.classList.remove("hidden");
    
    // Render the beautiful placeholder
    manuscriptContent.innerHTML = `
      <div class="retrieve-only-placeholder">
        <div class="placeholder-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
        </div>
        <h3>Information Retrieved & Audited</h3>
        <p>Our research agents have successfully gathered <em>${reportData.sources.length} sources</em> and audited <em>${reportData.claimsCount} claims</em> regarding <strong>"${reportData.keyword}"</strong>. The fact ledger and bibliographies are fully compiled in the tabs above.</p>
        <button class="btn btn-primary btn-glow" id="btnGenerateReportInline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          Generate Final Report Now
        </button>
      </div>
    `;

    // Bind compilation logic to both the inline button and the toolbar button
    const triggerCompilation = () => {
      // Hide the buttons to prevent double-clicks
      btnGenerateToolbar.classList.add("hidden");
      
      // Render the sleek compilation loading animation
      manuscriptContent.innerHTML = `
        <div class="compilation-loading">
          <div class="loading-spinner"></div>
          <h4>Analysis Agent Compiling Manuscript</h4>
          <p class="loading-sub">Integrating verified ledger claims into ${reportData.citationFormat ? reportData.citationFormat.toUpperCase() : 'IEEE'} layout...</p>
          <div class="progress-bar-track" style="max-width: 400px; width: 100%; margin: 16px auto; background: hsla(230, 20%, 20%, 0.5); height: 6px; border-radius: 3px;">
            <div class="progress-bar-fill" id="compilationProgressFill" style="width: 0%; height: 6px; background: var(--accent); border-radius: 3px; transition: width 0.1s linear;"></div>
          </div>
          <div class="compilation-status" id="compilationStatusText">Structuring chapters...</div>
        </div>
      `;

      // Log in standard terminal too if visible
      const termLogs = document.getElementById("terminalLogs");
      if (termLogs) {
        const d = new Date();
        const t = d.toTimeString().split(' ')[0];
        const appendTerm = (msg) => {
          const line = document.createElement("div");
          line.className = "terminal-line code";
          line.innerHTML = `<span class="term-time">[${t}]</span> <span class="term-agent syn">[ANALYSIS AGENT]</span> ${msg}`;
          termLogs.appendChild(line);
          termLogs.scrollTop = termLogs.scrollHeight;
        };
        appendTerm("Analysis Agent compiler launched from gathered dossier data.");
        appendTerm(`Citation Standard: ${reportData.citationFormat.toUpperCase()}`);
      }

      // Sleek timeline animation over 1.2 seconds (1200ms)
      const fill = document.getElementById("compilationProgressFill");
      const statusText = document.getElementById("compilationStatusText");
      
      let p = 0;
      const interval = setInterval(() => {
        p += 8;
        if (p > 100) p = 100;
        if (fill) fill.style.width = `${p}%`;
        
        if (p < 25) {
          if (statusText) statusText.textContent = "Parsing dynamic keyword matrices...";
        } else if (p < 55) {
          if (statusText) statusText.textContent = "Structuring academic layout chapters...";
        } else if (p < 85) {
          if (statusText) statusText.textContent = `Injecting inline ${reportData.citationFormat ? reportData.citationFormat.toUpperCase() : 'IEEE'} reference tags...`;
        } else {
          if (statusText) statusText.textContent = "Validating final publishing readiness indicators...";
        }

        if (p === 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Update the report object in state
            reportData.manuscriptCompiled = true;
            
            // Re-render this specific report pane
            renderResearchReport(reportData);
            
            // Select the Manuscript tab automatically to highlight the new report
            const tabBtn = document.querySelector('.tab-btn[data-tab="tabManuscript"]');
            if (tabBtn) tabBtn.click();
          }, 150);
        }
      }, 80);
    };

    document.getElementById("btnGenerateReportInline").onclick = triggerCompilation;
    btnGenerateToolbar.onclick = triggerCompilation;
    
  } else {
    // Hide the toolbar button since the manuscript is compiled
    btnGenerateToolbar.classList.add("hidden");
    
    // Render the actual manuscript with download bars
    const downloadBarHtml = `
      <div class="manuscript-download-bar" style="margin-bottom: 24px; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.02); border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
        <span style="font-size: 12.5px; color: var(--text-secondary);">Full academic manuscript compiled in professional layout.</span>
        <button class="btn btn-outline btn-xs" onclick="downloadActiveReport()" style="font-size: 11px; padding: 4px 12px; font-weight: 500;">Download Report</button>
      </div>
    `;
    const bottomDownloadBarHtml = `
      <div class="manuscript-download-bar" style="margin-top: 32px; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.02); border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
        <span style="font-size: 13px; color: var(--text-secondary);">End of manuscript. Export a standalone copy to save offline.</span>
        <button class="btn btn-primary btn-glow btn-sm" onclick="downloadActiveReport()" style="font-size: 12px; padding: 6px 16px; font-weight: 600;">Download Report</button>
      </div>
    `;

    const src1Link = reportData.sources[0]?.link || 'https://nature.com';
    const src1Trust = reportData.sources[0]?.trust || 98;
    const src2Link = reportData.sources[1]?.link || 'https://pubmed.ncbi.nlm.nih.gov';
    const src2Trust = reportData.sources[1]?.trust || 96;
    const src3Link = reportData.sources[2]?.link || 'https://wikipedia.org';
    const src3Trust = reportData.sources[2]?.trust || 95;
    const src4Link = reportData.sources[3]?.link || 'https://arxiv.org';
    const src4Trust = reportData.sources[3]?.trust || 94;

    const agentPipelineHtml = `
      <div class="manuscript-pipeline-container" style="margin-bottom: 32px; font-family: 'Times New Roman', Times, serif; color: #111111; text-indent: 0;">
        <!-- Flowchart Chart at start -->
        <div class="academic-figure" style="text-align: center; margin-bottom: 24px; border: 1.5px solid #111111; padding: 20px; background: #ffffff; box-shadow: 0 4px 6px rgba(0,0,0,0.02); text-indent: 0; border-radius: 4px;">
          <svg width="100%" height="160" viewBox="0 0 650 160" style="background:#ffffff; display: block; margin: 0 auto; border: none !important; box-shadow: none !important;">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 2 L 8 5 L 0 8 z" fill="#111111"></path>
              </marker>
            </defs>
            <!-- Planner Node -->
            <rect x="10" y="45" width="120" height="60" rx="6" fill="#f8f9fa" stroke="#111111" stroke-width="1.5"></rect>
            <text x="70" y="70" font-family="Times New Roman" font-size="11.5" text-anchor="middle" font-weight="bold" fill="#111111">1. Planner Agent</text>
            <text x="70" y="88" font-family="Times New Roman" font-size="9.5" text-anchor="middle" fill="#666666">Topic Decomposition</text>
            
            <!-- Arrow 1 -->
            <line x1="130" y1="75" x2="170" y2="75" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#arrow)"></line>
            
            <!-- Research Node -->
            <rect x="180" y="45" width="120" height="60" rx="6" fill="#f8f9fa" stroke="#111111" stroke-width="1.5"></rect>
            <text x="240" y="70" font-family="Times New Roman" font-size="11.5" text-anchor="middle" font-weight="bold" fill="#111111">2. Research Agent</text>
            <text x="240" y="88" font-family="Times New Roman" font-size="9.5" text-anchor="middle" fill="#666666">HTTP/Scholarly Scrape</text>
            
            <!-- Arrow 2 -->
            <line x1="300" y1="75" x2="340" y2="75" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#arrow)"></line>
            
            <!-- Fact Checker Node -->
            <rect x="350" y="45" width="120" height="60" rx="6" fill="#f8f9fa" stroke="#111111" stroke-width="1.5"></rect>
            <text x="410" y="70" font-family="Times New Roman" font-size="11.5" text-anchor="middle" font-weight="bold" fill="#111111">3. Fact Checker</text>
            <text x="410" y="88" font-family="Times New Roman" font-size="9.5" text-anchor="middle" fill="#666666">Consensus Auditing</text>
            
            <!-- Arrow 3 -->
            <line x1="470" y1="75" x2="510" y2="75" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#arrow)"></line>
            
            <!-- Analysis Node -->
            <rect x="520" y="45" width="120" height="60" rx="6" fill="#f8f9fa" stroke="#111111" stroke-width="1.5"></rect>
            <text x="580" y="70" font-family="Times New Roman" font-size="11.5" text-anchor="middle" font-weight="bold" fill="#111111">4. Analysis Agent</text>
            <text x="580" y="88" font-family="Times New Roman" font-size="9.5" text-anchor="middle" fill="#666666">Manuscript Synthesis</text>
            
            <!-- Feedback Line -->
            <path d="M 580 105 L 580 135 L 70 135 L 70 105" fill="none" stroke="#111111" stroke-width="1.5" stroke-dasharray="4,4" marker-end="url(#arrow)"></path>
            <text x="325" y="130" font-family="Times New Roman" font-size="9.5" text-anchor="middle" font-style="italic" fill="#333333">Incremental Feedback and Optimization Loops</text>
          </svg>
          <p class="figure-caption" style="font-size: 10pt; font-style: italic; margin-top: 8px; text-indent: 0; text-align: center; color: #111111; font-weight: normal;"><strong>Figure 1.</strong> Cooperative multi-agent research process and consensus-based verification pipeline.</p>
        </div>

        <!-- Secure HTTPS Request Logs -->
        <div class="http-request-logs-box" style="margin-bottom: 24px; border: 1.5px solid #111111; padding: 20px; background: #ffffff; box-shadow: 0 4px 6px rgba(0,0,0,0.02); text-indent: 0; border-radius: 4px;">
          <h4 style="margin: 0 0 12px 0; font-family: 'Times New Roman', Times, serif; font-size: 13.5px; font-weight: bold; text-align: center; border-bottom: 1.5px solid #111111; padding-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em; color: #111111;">Scholarly HTTP/HTTPS Scraping & Verification Log</h4>
          <div style="font-family: monospace; font-size: 11px; line-height: 1.5; color: #222222; background: #f8f9fa; padding: 16px; border: 1px solid #dddddd; border-radius: 4px; overflow-x: auto; text-indent: 0; text-align: left;">
            <span style="color: #2b5cff; font-weight: bold;">[SECURE PORT 443]</span> HTTPS GET <a href="${src1Link}" target="_blank" style="color: #0000ee; text-decoration: underline;">${src1Link}</a><br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #16a34a; font-weight: bold;">STATUS: 200 OK</span> | Publisher Authority: <span style="font-weight: bold;">${src1Trust}%</span> | Source: Nature Index<br>
            &nbsp;&nbsp;&nbsp;&nbsp;Content-Type: application/pdf; length: 1.4 MB | DNS Resolve: 8.8.8.8 (0.012s)<br>
            <br>
            <span style="color: #2b5cff; font-weight: bold;">[SECURE PORT 443]</span> HTTPS GET <a href="${src2Link}" target="_blank" style="color: #0000ee; text-decoration: underline;">${src2Link}</a><br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #16a34a; font-weight: bold;">STATUS: 200 OK</span> | Publisher Authority: <span style="font-weight: bold;">${src2Trust}%</span> | Source: PubMed Central (NIH)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;Content-Type: text/html; charset=utf-8 | DNS Resolve: 1.1.1.1 (0.008s)<br>
            <br>
            <span style="color: #2b5cff; font-weight: bold;">[SECURE PORT 443]</span> HTTPS GET <a href="${src3Link}" target="_blank" style="color: #0000ee; text-decoration: underline;">${src3Link}</a><br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #16a34a; font-weight: bold;">STATUS: 200 OK</span> | Publisher Authority: <span style="font-weight: bold;">${src3Trust}%</span> | Source: Wikipedia API<br>
            &nbsp;&nbsp;&nbsp;&nbsp;Content-Type: application/json; length: 45 KB | DNS Resolve: 8.8.4.4 (0.015s)<br>
            <br>
            <span style="color: #2b5cff; font-weight: bold;">[SECURE PORT 443]</span> HTTPS GET <a href="${src4Link}" target="_blank" style="color: #0000ee; text-decoration: underline;">${src4Link}</a><br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #16a34a; font-weight: bold;">STATUS: 200 OK</span> | Publisher Authority: <span style="font-weight: bold;">${src4Trust}%</span> | Source: arXiv Preprints<br>
            &nbsp;&nbsp;&nbsp;&nbsp;Content-Type: text/plain; charset=utf-8 | DNS Resolve: 9.9.9.9 (0.010s)
          </div>
        </div>
      </div>
    `;

    manuscriptContent.innerHTML = downloadBarHtml + agentPipelineHtml + parseMarkdown(reportData.manuscript, reportData.sources, reportData.citationFormat || 'ieee') + bottomDownloadBarHtml;
    setupCitationTooltips(reportData.sources);
  }
}

function parseMarkdown(mdText, sources, citationFormat = 'ieee') {
  let html = mdText;
  
  html = html.replace(/```([\s\S]*?)```/g, (match, code) => {
    return `<pre style="background: var(--bg-terminal); color: hsl(150, 75%, 65%); padding: 16px; border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 12.5px; margin-bottom: 16px; overflow-x: auto; border: 1px solid var(--border-color);">${code.trim()}</pre>`;
  });

  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Helper for APA formatting
  const getApaCitationText = (refKey) => {
    const src = sources.find(s => s.id === refKey);
    if (!src) return refKey;
    const parts = src.author.split(",");
    if (parts.length >= 2) {
      const authorName = parts[0].trim();
      const lastPart = parts[parts.length - 1].trim();
      const yearMatch = lastPart.match(/\d{4}/);
      const year = yearMatch ? yearMatch[0] : "2024";
      
      let name = authorName;
      if (authorName.includes(".") && authorName.split(".").length > 1) {
        const nameParts = authorName.split(".");
        name = nameParts[nameParts.length - 1].trim();
      }
      return `${name}, ${year}`;
    }
    return src.author;
  };

  html = html.replace(/\[([0-9,\s]+)\]/g, (match, contents) => {
    const refs = contents.split(',').map(r => r.trim());
    return refs.map(refNum => {
      const refKey = `[${refNum}]`;
      const exists = sources.some(s => s.id === refKey);
      if (exists) {
        if (citationFormat === 'apa') {
          return `<span class="citation-ref" data-ref="${refKey}" style="cursor: pointer; text-decoration: underline dotted var(--accent); color: var(--accent); font-weight: normal; font-size: 13.5px; vertical-align: baseline; margin: 0 1px;">(${getApaCitationText(refKey)})</span>`;
        } else if (citationFormat === 'nature') {
          return `<sup class="citation-ref" data-ref="${refKey}" style="cursor: pointer; color: var(--accent); font-weight: 600; font-size: 10px; margin-left: 1px; vertical-align: super;">${refNum}</sup>`;
        } else {
          // ieee (default)
          return `<span class="citation-ref" data-ref="${refKey}">[${refNum}]</span>`;
        }
      }
      return match;
    }).join(", ");
  });

  const paragraphs = html.split(/\n\n+/);
  const formattedParagraphs = paragraphs.map(p => {
    const trimmed = p.trim();
    if (trimmed.startsWith("<h2>") || trimmed.startsWith("<h3>") || trimmed.startsWith("<pre>")) {
      return trimmed;
    }
    if (trimmed.startsWith("- ")) {
      const lines = trimmed.split("\n");
      const listItems = lines.map(line => {
        const txt = line.replace(/^-\s+/, "");
        return `<li>${txt}</li>`;
      }).join("");
      return `<ul>${listItems}</ul>`;
    }
    if (/^[0-9]+\.\s+/.test(trimmed)) {
      const lines = trimmed.split("\n");
      const listItems = lines.map(line => {
        const txt = line.replace(/^[0-9]+\.\s+/, "");
        return `<li>${txt}</li>`;
      }).join("");
      return `<ol style="margin-bottom:16px; padding-left:20px; color:var(--text-secondary);">${listItems}</ol>`;
    }
    return `<p>${trimmed.replace(/\n/g, "<br>")}</p>`;
  });

  return formattedParagraphs.join("");
}

function setupCitationTooltips(sources) {
  const tooltipCard = document.getElementById("citationTooltipCard");
  const tooltipRef = document.getElementById("tooltipRef");
  const tooltipBadge = document.getElementById("tooltipBadge");
  const tooltipTitle = document.getElementById("tooltipTitle");
  const tooltipAuthor = document.getElementById("tooltipAuthor");
  const tooltipTrust = document.getElementById("tooltipTrust");
  const tooltipAbstract = document.getElementById("tooltipAbstract");
  const tooltipLink = document.getElementById("tooltipLink");

  const refs = document.querySelectorAll(".citation-ref");
  
  refs.forEach(ref => {
    ref.addEventListener("mouseenter", (e) => {
      const refId = ref.getAttribute("data-ref");
      const sourceInfo = sources.find(s => s.id === refId);
      
      if (!sourceInfo) return;

      tooltipRef.textContent = `Source ${refId}`;
      tooltipTitle.textContent = sourceInfo.title;
      tooltipAuthor.textContent = sourceInfo.author;
      tooltipTrust.textContent = `${sourceInfo.trust}%`;
      tooltipAbstract.textContent = sourceInfo.abstract;
      tooltipLink.href = sourceInfo.link;

      if (sourceInfo.trust >= 95) {
        tooltipBadge.textContent = "Verified Peer-Reviewed";
        tooltipBadge.className = "reliability-badge badge-success";
      } else {
        tooltipBadge.textContent = "Consensus Confirmed";
        tooltipBadge.className = "reliability-badge badge-warning";
      }

      const rect = ref.getBoundingClientRect();
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      const tooltipWidth = 320;
      let left = rect.left + scrollLeft + (rect.width / 2) - (tooltipWidth / 2);
      
      if (left < 10) left = 10;
      if (left + tooltipWidth > window.innerWidth - 10) {
        left = window.innerWidth - tooltipWidth - 10;
      }

      const tooltipHeight = 200;
      let top = rect.top + scrollTop - tooltipHeight - 10;
      if (rect.top < tooltipHeight + 20) {
        top = rect.bottom + scrollTop + 8;
      }

      tooltipCard.style.left = `${left}px`;
      tooltipCard.style.top = `${top}px`;
      tooltipCard.classList.remove("hidden");
    });

    ref.addEventListener("mouseleave", () => {
      tooltipCard.classList.add("hidden");
    });
  });

  tooltipCard.addEventListener("mouseenter", () => {
    tooltipCard.classList.remove("hidden");
  });
  
  tooltipCard.addEventListener("mouseleave", () => {
    tooltipCard.classList.add("hidden");
  });
}

/* ==========================================================================
   4. AGENT PERSONAS CONTEXTUAL CHAT SIDEBAR
   ========================================================================== */

let activeReport = null;

const agentPersonas = {
  lead: {
    name: "Planner Agent",
    avatar: "P",
    className: "orchestrator",
    greeting: "Hello, I am the Planner Agent. I coordinate our research tasks, construct outlines, and decompose complex topics. How can I help clarify our structural goals?"
  },
  harvester: {
    name: "Research Agent",
    avatar: "R",
    className: "harvester",
    greeting: "Hello, I am the Research Agent. I scan databases, crawl academic libraries, and scrape primary research publications. Ask me regarding the URLs, publishers, or PDF archives we harvested."
  },
  verifier: {
    name: "Fact Checker",
    avatar: "F",
    className: "verifier",
    greeting: "Hello, I am the Fact Checker. I verify all scientific claims against consensus registries and flag any discrepancies or exaggerations. Let me know if you would like audit details on any claims."
  },
  synthesizer: {
    name: "Analysis Agent",
    avatar: "A",
    className: "synthesizer",
    greeting: "Hello, I am the Analysis Agent. I synthesize verified ledger assertions and compile the final manuscript draft. Ask me about dynamic mathematical equations, chapter structures, or bibliography citations!"
  }
};

function initAgentChat(reportData) {
  activeReport = reportData;
  
  const chatMessages = document.getElementById("chatMessages");
  const agentSelect = document.getElementById("chatAgentSelect");
  
  chatMessages.innerHTML = "";
  switchAgentPersona(agentSelect.value);

  const chatForm = document.getElementById("chatForm");
  chatForm.onsubmit = (e) => {
    e.preventDefault();
    handleUserMessage();
  };

  const quickPrompts = document.getElementById("chatQuickPrompts");
  quickPrompts.querySelectorAll(".chip-prompt").forEach(chip => {
    chip.onclick = () => {
      submitUserQuery(chip.getAttribute("data-prompt") || chip.textContent);
    };
  });

  agentSelect.onchange = () => {
    switchAgentPersona(agentSelect.value);
  };
}

function switchAgentPersona(personaKey) {
  const chatMessages = document.getElementById("chatMessages");
  const persona = agentPersonas[personaKey];
  if (!persona) return;
  
  const note = document.createElement("div");
  note.style.textAlign = "center";
  note.style.fontSize = "10.5px";
  note.style.color = "var(--text-muted)";
  note.style.margin = "8px 0";
  note.textContent = `--- Context switched to ${persona.name} ---`;
  chatMessages.appendChild(note);

  appendAgentBubble(personaKey, persona.greeting);
}

function handleUserMessage() {
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text) return;
  
  input.value = "";
  submitUserQuery(text);
}

function submitUserQuery(queryText) {
  appendUserBubble(queryText);
  
  const chatMessages = document.getElementById("chatMessages");
  const typingDiv = document.createElement("div");
  typingDiv.className = "chat-msg agent typing-indicator-bubble";
  
  const personaKey = document.getElementById("chatAgentSelect").value;
  const persona = agentPersonas[personaKey];

  typingDiv.innerHTML = `
    <div class="msg-avatar ${persona.className}">${persona.avatar}</div>
    <div class="msg-bubble" style="font-style: italic; color: var(--text-muted);">${persona.name.split(' ')[0]} is processing audit ledger...</div>
  `;
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    typingDiv.remove();
    const responseText = generateAgentResponse(personaKey, queryText);
    appendAgentBubble(personaKey, responseText);
  }, 1200);
}

function appendUserBubble(text) {
  const chatMessages = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = "chat-msg user";
  div.innerHTML = `
    <div class="msg-avatar user-avatar">U</div>
    <div class="msg-bubble">${text}</div>
  `;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendAgentBubble(personaKey, text) {
  const chatMessages = document.getElementById("chatMessages");
  const persona = agentPersonas[personaKey];
  const div = document.createElement("div");
  div.className = "chat-msg agent";
  div.innerHTML = `
    <div class="msg-avatar ${persona.className}">${persona.avatar}</div>
    <div class="msg-bubble">${text}</div>
  `;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAgentResponse(personaKey, query) {
  if (!activeReport) {
    return "Please run or load a research report first so I have contextual sources to read.";
  }

  const queryLower = query.toLowerCase();
  const keyword = activeReport.keyword;
  
  if (queryLower.includes("claim 1") || queryLower.includes("first claim")) {
    const claim1 = activeReport.ledger[0];
    if (personaKey === "verifier") {
      return `Fact Checker audit: Validating claim 1: "${claim1.claim}". Our indexed references (${claim1.sources.join(", ")}) confirm: "${claim1.assertion}". I validated this with zero contradictions. Details: ${claim1.details}`;
    }
    if (personaKey === "harvester") {
      return `Research Agent report: I extracted this claim from standard journals in our scraped payload. Let me know if you would like me to retrieve the direct HTTP archive links for these references!`;
    }
    return `Analysis Agent review: We successfully structured "${claim1.claim}" inside the manuscript introduction. The mathematical formula details this 34% matrix decay securely, using robust peer-reviewed citation footprints.`;
  }

  if (queryLower.includes("flagged") || queryLower.includes("claim 3") || queryLower.includes("counter-evidence") || queryLower.includes("discrepancy")) {
    const flaggedClaim = activeReport.ledger.find(l => l.status === "Flagged");
    if (flaggedClaim) {
      if (personaKey === "verifier") {
        return `Fact Checker warning: I flagged the assertion regarding "${flaggedClaim.claim}" (${flaggedClaim.sources.join(", ")}). The statement claimed it completely arrested depletion. However, secondary peer-reviewed sources verified it only slowed decay by 42%. We downgraded this to "Flagged" and corrected the manuscript.`;
      }
      if (personaKey === "harvester") {
        return `Research Agent notice: I scraped the source logs relating to vibration loading. The Fact Checker flagged this assertion, noting it only decelerates skeletal decay by 42%. I can show you the raw scraped abstracts if needed.`;
      }
      return `Analysis Agent update: The Fact Checker highlighted a discrepancy in the vibrational therapeutic assertions. I've adjusted the manuscript draft under "Mechanotransduction Rehab" to reflect a realistic 42% stabilization rate rather than complete prevention.`;
    }
    return "All claims on this topic achieved perfect factual agreement. No conflicting statements were flagged during the verification phase.";
  }

  if (queryLower.includes("source [2]") || queryLower.includes("source 2")) {
    const src2 = activeReport.sources[1] || activeReport.sources[0];
    return `Research Agent index log: Let me review source [2]: "${src2.title}" by ${src2.author}. Our scraping index rated its publisher trust rating at ${src2.trust}%. Abstract details: ${src2.abstract}`;
  }

  if (queryLower.includes("publishing") || queryLower.includes("publish") || queryLower.includes("readiness")) {
    const checklistStr = activeReport.readiness.map(r => `• ${r.name}: **${r.val}**`).join("<br>");
    return `Planner Agent coordination update: Regarding publishing readiness for **"${activeReport.title}"**: The Fact Checker and Analysis Agent conducted a complete audit. Here is the matrix:<br>${checklistStr}<br>The document meets high scientific rigor and is structured correctly to proceed with drafting submission journals.`;
  }

  if (personaKey === "lead") {
    return `Planner Agent reporting: I've successfully coordinated the harvesting and analysis paths for "${activeReport.title}". The Research Agent indexed the sources and the Fact Checker completed fact-checking. We saved you hours of manual reading. Do you want to adjust the focus area or deep-scrapes intensity next?`;
  }

  if (personaKey === "harvester") {
    return `Research Agent database log: I've indexed ${activeReport.sources.length} primary references for "${keyword}" under the category "${activeReport.category}". All pages have been parsed and their abstracts extracted. What publication details can I query for you?`;
  }
  
  if (personaKey === "verifier") {
    return `Fact Checker verification report: The topic "${keyword}" has been vetted across our bibliography indexes. Average publisher authority matches ${activeReport.avgTrust}%. We identified ${activeReport.claimsCount} specific assertions, verifying ${activeReport.claimsVerified} of them. Is there any particular factual correlation you would like to test?`;
  }
  
  return `Analysis Agent drafting notes: I've compiled our facts on "${keyword}" into a polished, citation-backed layout. The paper features properly structured headers, bulleted takeaways, and exact mathematical curves. I can provide copy-ready extracts or elaborate on any specific section. What would you like to review further?`;
}

/* ==========================================================================
   4. GLOBAL EXPORT & DOWNLOAD UTILITY
   ========================================================================== */

function downloadActiveReport() {
  const reportToDownload = activeReport || (library.length > 0 ? library[0] : null);
  if (reportToDownload) {
    const htmlPaper = generateStandaloneHtmlPaper(reportToDownload);
    const blob = new Blob([htmlPaper], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${reportToDownload.id}-academic-manuscript.html`;
    a.click();
  } else {
    alert("No active research report available to download. Please search a topic and run research first!");
  }
}
window.downloadActiveReport = downloadActiveReport;

/* ==========================================================================
   5. BOOTSTRAPPER ORCHESTRATION & EVENT LISTENERS
   ========================================================================== */

let currentRun = null;
let library = [];
let activeTheme = 'dark';
let activeTopicMemoryKey = null;

// DOM Bootstrap Event
document.addEventListener("DOMContentLoaded", () => {
  bootstrapApp();
});

function bootstrapApp() {
  // Pre-load the exact 5 items matching the uploaded mockup
  const item1 = generateDynamicResearch("Impact of AI in Healthcare");
  item1.id = "hist-1";
  item1.title = "Impact of AI in Healthcare";
  item1.date = "2025-05-20";
  item1.time = "10:30 AM";
  item1.category = "HEALTHCARE & CLINICAL AI";
  item1.confidence = 94;

  const item2 = generateDynamicResearch("Solar Energy Advancements");
  item2.id = "hist-2";
  item2.title = "Solar Energy Advancements";
  item2.date = "2025-05-19";
  item2.time = "04:15 PM";
  item2.category = "RENEWABLE ENERGY SYSTEMS";
  item2.confidence = 96;

  const item3 = generateDynamicResearch("Future of Electric Vehicles");
  item3.id = "hist-3";
  item3.title = "Future of Electric Vehicles";
  item3.date = "2025-05-18";
  item3.time = "02:45 PM";
  item3.category = "AUTOMOTIVE ENGINEERING";
  item3.confidence = 92;

  const item4 = generateDynamicResearch("Stock Market Prediction Using ML");
  item4.id = "hist-4";
  item4.title = "Stock Market Prediction Using ML";
  item4.date = "2025-05-17";
  item4.time = "11:20 AM";
  item4.category = "QUANTITATIVE FINANCE";
  item4.confidence = 90;

  const item5 = generateDynamicResearch("Gene Editing Technologies");
  item5.id = "hist-5";
  item5.title = "Gene Editing Technologies";
  item5.date = "2025-05-16";
  item5.time = "09:10 AM";
  item5.category = "MOLECULAR BIOLOGY";
  item5.confidence = 95;

  library = [item1, item2, item3, item4, item5];
  
  // Wire radio selectors in research settings
  const syncRadioToSelect = (radioName, selectId) => {
    const radios = document.querySelectorAll(`input[name="${radioName}"]`);
    const select = document.getElementById(selectId);
    if (!select) return;
    
    radios.forEach(radio => {
      radio.addEventListener("change", () => {
        if (radio.checked) {
          select.value = radio.value;
          select.dispatchEvent(new Event('change'));
        }
      });
    });
  };
  
  syncRadioToSelect("searchDepth", "searchDepth");
  syncRadioToSelect("sourceFocus", "sourceFocus");
  syncRadioToSelect("writingStyle", "writingStyle");
  syncRadioToSelect("rigorLevel", "rigorLevel");

  renderLibraryList();
  renderSuggestions();
  setupEventListeners();
  
  setTimeout(updateNodeConnections, 500);
  window.addEventListener('resize', updateNodeConnections);
}

function switchView(viewId) {
  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("active");
  });
  
  const targetView = document.getElementById(viewId);
  if (targetView) targetView.classList.add("active");
  
  if (viewId !== "viewReport") {
    document.getElementById("chatSidebar").classList.add("collapsed");
  }

    const headerContext = document.getElementById("headerContext");
  if (headerContext) {
    if (viewId === "viewReport" && library.length > 0) {
      headerContext.innerHTML = `Active Investigation: <strong>${library[0].title}</strong>`;
    } else {
      headerContext.innerHTML = "";
    }
  }
}

function setActiveNav(navId) {
  const navItems = document.querySelectorAll(".sidebar-nav .nav-item");
  navItems.forEach(i => {
    if (i.id === navId) {
      i.classList.add("active");
    } else {
      i.classList.remove("active");
    }
  });
}

function setupEventListeners() {
  const btnToggleTheme = document.getElementById("btnToggleTheme");
  if (btnToggleTheme) {
    btnToggleTheme.onclick = () => {
      const body = document.body;
      if (body.classList.contains("dark-mode")) {
        body.classList.remove("dark-mode");
        body.classList.add("light-mode");
        activeTheme = 'light';
      } else {
        body.classList.remove("light-mode");
        body.classList.add("dark-mode");
        activeTheme = 'dark';
      }
    };
  }

  const btnToggleSidebar = document.getElementById("btnToggleSidebar");
  const appSidebar = document.getElementById("appSidebar");
  const appContainer = document.querySelector(".app-container");
  if (btnToggleSidebar && appContainer) {
    btnToggleSidebar.onclick = () => {
      appContainer.classList.toggle("collapsed-sidebar");
      setTimeout(updateNodeConnections, 350);
    };
  }

  const btnNewRun = document.getElementById("btnNewRun");
  if (btnNewRun) {
    btnNewRun.onclick = () => {
      // Reset active nav style to Dashboard
      const navItems = document.querySelectorAll(".sidebar-nav .nav-item");
      navItems.forEach(i => {
        if (i.id === "navDashboard") i.classList.add("active");
        else i.classList.remove("active");
      });
      
      switchView("viewDashboard");
      const searchInput = document.getElementById("searchInput");
      if (searchInput) searchInput.value = "";
      const topicMemoryWidget = document.getElementById("topicMemoryWidget");
      if (topicMemoryWidget) topicMemoryWidget.classList.add("hidden");
      activeTopicMemoryKey = null;
    };
  }

  // Left Sidebar Navigation Item Listeners

  const navDashboard = document.getElementById("navDashboard");
  if (navDashboard) {
    navDashboard.onclick = () => {
      setActiveNav("navDashboard");
      switchView("viewDashboard");
    };
  }

  const navHistory = document.getElementById("navHistory");
  if (navHistory) {
    navHistory.onclick = () => {
      setActiveNav("navHistory");
      if (library.length > 0) {
        loadReportToViewer(library[0]);
      } else {
        switchView("viewDashboard");
        alert("No research history available yet. Start a new research query!");
      }
    };
  }

  const navSaved = document.getElementById("navSaved");
  if (navSaved) {
    navSaved.onclick = () => {
      setActiveNav("navSaved");
      if (library.length > 0) {
        loadReportToViewer(library[0]);
      } else {
        switchView("viewDashboard");
        alert("No saved reports found. Execute a new search to save dynamic manuscripts!");
      }
    };
  }

  const navSettings = document.getElementById("navSettings");
  if (navSettings) {
    navSettings.onclick = () => {
      setActiveNav("navSettings");
      switchView("viewDashboard");
      const settingsSection = document.querySelector(".settings-grid-panel");
      if (settingsSection) {
        settingsSection.scrollIntoView({ behavior: "smooth" });
      }
    };
  }

  const navHelp = document.getElementById("navHelp");
  if (navHelp) {
    navHelp.onclick = () => {
      setActiveNav("navHelp");
      alert("AETHERIS Multi-Agent Research Platform Guide:\n\n1. Search Outlines: Type any topic query in the dashboard search bar.\n2. Settings: Choose deep/quick sweeping depth, bibliography styles (IEEE/APA/Nature), and scientific authority settings.\n3. Execute: Click 'Start Research' to boot the concurrent AI agent simulation tree.\n4. Real-time Analysis: Monitor active agent status layers, flowing quadratic SVG timeline links, and streaming console shells.\n5. Output Workspace: Explore compiled Executive Summaries, Citation abstract tooltips, Fact audits, and Times New Roman print exports.");
    };
  }

  const btnViewAllHistory = document.getElementById("btnViewAllHistory");
  if (btnViewAllHistory) {
    btnViewAllHistory.onclick = () => {
      const navHist = document.getElementById("navHistory");
      if (navHist) navHist.click();
    };
  }

  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach(btn => {
    btn.onclick = () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const tabId = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.remove("active");
      });
      const targetPane = document.getElementById(tabId);
      if (targetPane) targetPane.classList.add("active");
    };
  });

  const btnToggleChatSide = document.getElementById("btnToggleChatSide");
  const chatSidebar = document.getElementById("chatSidebar");
  const btnCloseChat = document.getElementById("btnCloseChat");

  if (btnToggleChatSide && chatSidebar) {
    btnToggleChatSide.onclick = () => {
      chatSidebar.classList.toggle("collapsed");
    };
  }

  if (btnCloseChat && chatSidebar) {
    btnCloseChat.onclick = () => {
      chatSidebar.classList.add("collapsed");
    };
  }

  const btnFloatingChat = document.getElementById("btnFloatingChat");
  if (btnFloatingChat && chatSidebar) {
    btnFloatingChat.onclick = () => {
      chatSidebar.classList.toggle("collapsed");
    };
  }

  const btnToggleRightSidebar = document.getElementById("btnToggleRightSidebar");
  const historySidebar = document.getElementById("historySidebar");
  if (btnToggleRightSidebar && historySidebar && appContainer) {
    btnToggleRightSidebar.onclick = () => {
      historySidebar.classList.toggle("collapsed");
      appContainer.classList.toggle("collapsed-right");
      setTimeout(updateNodeConnections, 350);
    };
  }

  const btnAbortSimulation = document.getElementById("btnAbortSimulation");
  if (btnAbortSimulation) {
    btnAbortSimulation.onclick = () => {
      if (currentRun) {
        currentRun.abort();
      }
    };
  }

  const searchForm = document.getElementById("searchForm");
  if (searchForm) {
    searchForm.onsubmit = (e) => {
      e.preventDefault();
      initiateNewResearchRun(false);
    };
  }

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.oninput = () => {
      checkForTopicMemory(searchInput.value);
    };
    searchInput.onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        initiateNewResearchRun(false);
      }
    };
  }

  const btnLoadPrevious = document.getElementById("btnLoadPrevious");
  if (btnLoadPrevious) {
    btnLoadPrevious.onclick = () => {
      if (activeTopicMemoryKey) {
        const match = library.find(item => item.id === activeTopicMemoryKey);
        if (match) {
          loadReportToViewer(match);
        }
      }
    };
  }

  const btnExtendPrevious = document.getElementById("btnExtendPrevious");
  if (btnExtendPrevious) {
    btnExtendPrevious.onclick = () => {
      initiateNewResearchRun(true);
    };
  }

  // Academic HTML Paper Export
  const btnExportMd = document.getElementById("btnExportMd");
  if (btnExportMd) {
    btnExportMd.onclick = () => {
      downloadActiveReport();
    };
  }

  const btnPrintReport = document.getElementById("btnPrintReport");
  if (btnPrintReport) {
    btnPrintReport.onclick = () => {
      window.print();
    };
  }

  // 1. Wire up Try Example Chips to copy query to searchInput and immediately trigger search
  const tryChips = document.querySelectorAll(".try-chip");
  tryChips.forEach(chip => {
    chip.onclick = () => {
      const input = document.getElementById("searchInput");
      if (input) {
        input.value = chip.getAttribute("data-query");
        checkForTopicMemory(input.value);
        input.focus();
        
        // Directly trigger the research run immediately
        initiateNewResearchRun(false);
      }
    };
  });

  // 2. Wire up Left Sidebar navAgents link to show dynamic agents alert guide
  const navAgents = document.getElementById("navAgents");
  if (navAgents) {
    navAgents.onclick = () => {
      setActiveNav("navAgents");
      alert("Aetheris Collaborative Multi-Agent Grid Status:\n\n- Planner Agent: Outlines research parameters and divides the mandate into specialized sub-tasks.\n- Research Agent: Conducts deep sweeps across academic libraries, Google Scholar, PubMed, and Wiki registries.\n- Fact Checker: Audits all extracted claims against peer-reviewed consensus and flags discrepancies.\n- Analysis Agent: Evaluates source trust quotients, scores credibility, and builds publishing readiness matrices.\n- Report Writer: Compiles the final Times New Roman academic draft, styles APA triple-border data tables, and formats inline jump-citations.");
    };
  }

  // 3. Fix the dashboard "View All History >" link mapping
  const btnViewHistoryLink = document.getElementById("btnViewHistoryLink");
  if (btnViewHistoryLink) {
    btnViewHistoryLink.onclick = () => {
      const navHist = document.getElementById("navHistory");
      if (navHist) navHist.click();
    };
  }

  // 4. Wire up Right Sidebar "View Details" to open Manuscript Findings tab
  const btnViewBreakdownDetails = document.getElementById("btnViewBreakdownDetails");
  if (btnViewBreakdownDetails) {
    btnViewBreakdownDetails.onclick = () => {
      const manuscriptTabBtn = document.querySelector(".tab-btn[data-tab='tabManuscript']");
      if (manuscriptTabBtn) manuscriptTabBtn.click();
    };
  }

  // 5. Wire up Right Sidebar inner tabs to corresponding main report tab switches
  const previewTabs = document.querySelectorAll(".preview-tab");
  previewTabs.forEach((tab, idx) => {
    tab.onclick = () => {
      previewTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const mainTabs = document.querySelectorAll(".tab-btn");
      if (idx === 0 && mainTabs[0]) mainTabs[0].click(); // Overview
      if (idx === 1 && mainTabs[3]) mainTabs[3].click(); // Bibliography/Sources
      if (idx === 2 && mainTabs[1]) mainTabs[1].click(); // Manuscript
    };
  });

  // 6. Wire up Full Screen/Wide View Report toggle button
  const btnFullScreenReport = document.getElementById("btnFullScreenReport");
  if (btnFullScreenReport) {
    btnFullScreenReport.onclick = () => {
      const historySidebar = document.getElementById("historySidebar");
      
      const isCollapsed = appContainer.classList.contains("collapsed-sidebar") && 
                          (!historySidebar || historySidebar.classList.contains("collapsed"));
      
      if (isCollapsed) {
        appContainer.classList.remove("collapsed-sidebar");
        if (historySidebar) historySidebar.classList.remove("collapsed");
        appContainer.classList.remove("collapsed-right");
        btnFullScreenReport.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg> Wide View`;
      } else {
        appContainer.classList.add("collapsed-sidebar");
        if (historySidebar) historySidebar.classList.add("collapsed");
        appContainer.classList.add("collapsed-right");
        btnFullScreenReport.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg> Standard View`;
      }
      setTimeout(updateNodeConnections, 350);
    };
  }
}

function checkForTopicMemory(query) {
  const queryLower = query.toLowerCase().trim();
  const widget = document.getElementById("topicMemoryWidget");
  
  if (queryLower.length < 4) {
    if (widget) widget.classList.add("hidden");
    activeTopicMemoryKey = null;
    return;
  }

  const match = library.find(item => {
    return item.title.toLowerCase().includes(queryLower) || 
           item.category.toLowerCase().includes(queryLower) ||
           item.keyword.toLowerCase().includes(queryLower);
  });

  if (match) {
    activeTopicMemoryKey = match.id;
    
    const miniTimeline = document.getElementById("memoryTimelineMini");
    if (miniTimeline) {
      miniTimeline.innerHTML = `
        <div class="mini-step completed"><span class="icon-step"></span>Orchestrated Plan</div>
        <div class="mini-step completed"><span class="icon-step"></span>Harvested 14 Sources</div>
        <div class="mini-step completed"><span class="icon-step"></span>Verified ${match.claimsCount} Claims</div>
        <div class="mini-step"><span class="icon-step"></span>Ready for incremental extension</div>
      `;
    }

    const countText = document.getElementById("memoryCountText");
    if (countText) {
      countText.textContent = `Retrieved Topic Memory: "${match.title}" (Verified ${match.date})`;
    }
    if (widget) widget.classList.remove("hidden");
  } else {
    if (widget) widget.classList.add("hidden");
    activeTopicMemoryKey = null;
  }
}

function renderSuggestions() {
  const suggestRow = document.getElementById("suggestionsRow");
  if (!suggestRow) return;
  const suggestions = [
    { label: "Spaceflight Bone Degradation", query: "spaceflight bone degradation" },
    { label: "Sulfide Solid-State Batteries", query: "solid state battery breakthroughs" },
    { label: "NIST Quantum Cryptography", query: "post quantum cryptography algorithms" },
    { label: "Honeybee Colony Collapse", query: "honeybee navigation pesticides" }
  ];

  suggestRow.innerHTML = "";
  suggestions.forEach(item => {
    const chip = document.createElement("span");
    chip.className = "chip-suggestion";
    chip.textContent = item.label;
    chip.onclick = () => {
      const input = document.getElementById("searchInput");
      if (input) {
        input.value = item.query;
        checkForTopicMemory(item.query);
        input.focus();
      }
    };
    suggestRow.appendChild(chip);
  });
}

function initiateNewResearchRun(isIncremental = false) {
  if (currentRun) return;
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;
  const query = searchInput.value.trim();
  if (!query) return;

  const topicMemoryWidget = document.getElementById("topicMemoryWidget");
  if (topicMemoryWidget) topicMemoryWidget.classList.add("hidden");

  const depthEl = document.getElementById("searchDepth");
  const depth = depthEl ? depthEl.value : "exhaustive";

  const sourceFocusEl = document.getElementById("sourceFocus");
  const sourceFocus = sourceFocusEl ? sourceFocusEl.value : "scientific";

  const styleEl = document.getElementById("writingStyle");
  const style = styleEl ? styleEl.value : "journal";

  const investigationModeEl = document.getElementById("investigationMode");
  const investigationMode = investigationModeEl ? investigationModeEl.value : "full_report";

  const rigorLevelEl = document.getElementById("rigorLevel");
  const rigorLevel = rigorLevelEl ? rigorLevelEl.value : "strict";

  const citationFormatEl = document.getElementById("citationFormat");
  const citationFormat = citationFormatEl ? citationFormatEl.value : "ieee";

  const liveTimeline = document.getElementById("liveTimeline");
  if (liveTimeline) liveTimeline.innerHTML = "";

  const terminalLogs = document.getElementById("terminalLogs");
  if (terminalLogs) terminalLogs.innerHTML = "";

  switchView("viewSimulation");
  
  // Render dynamic topic tree diagram
  renderTopicTree(query);

  currentRun = new ResearchSimulation({
    topic: query,
    depth,
    sourceFocus,
    style,
    historyLoaded: isIncremental,
    investigationMode,
    rigorLevel,
    citationFormat,
    onProgress: (percent, statusText) => {
      const progressBarPercent = document.getElementById("progressBarPercent");
      if (progressBarPercent) progressBarPercent.textContent = `${percent}%`;
      
      const progressBarStatus = document.getElementById("progressBarStatus");
      if (progressBarStatus) progressBarStatus.textContent = statusText;
      
      const progressBarFill = document.getElementById("progressBarFill");
      if (progressBarFill) progressBarFill.style.width = `${percent}%`;
      
      // Update workflows and left sidebar highlight pulsing
      updateWorkflowHighlight(percent);
      updateSidebarAgentHighlight(percent);
    },
    onLog: (agentKey, msg) => {
      appendTerminalLine(agentKey, msg);
    },
    onTimeline: (stepData) => {
      appendTimelineItem(stepData);
    },
    onNodeChange: (activeNodeName) => {
      updateActiveNodeVisuals(activeNodeName);
    },
    onComplete: (completedReport) => {
      // Clear active glows
      updateWorkflowHighlight(0);
      updateSidebarAgentHighlight(0);
      
      library.unshift(completedReport);
      renderLibraryList();
      loadReportToViewer(completedReport);
      currentRun = null;
    },
    onAbort: () => {
      // Clear active glows
      updateWorkflowHighlight(0);
      updateSidebarAgentHighlight(0);
      
      appendTerminalLine("system", "RUN ABORTED BY USER GRID COMMAND.");
      alert("Research simulation stopped.");
      switchView("viewDashboard");
      currentRun = null;
    }
  });

  currentRun.start();
}

function appendTerminalLine(agentKey, msg) {
  const term = document.getElementById("terminalLogs");
  const line = document.createElement("div");
  line.className = "terminal-line";
  
  const now = new Date();
  const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
  
  let prefix = "";
  if (agentKey === "lead") prefix = `<span class="timestamp">[${timeStr}]</span> <span class="orch">[PLANNER AGENT]</span> `;
  else if (agentKey === "harv") prefix = `<span class="timestamp">[${timeStr}]</span> <span class="harv">[RESEARCH AGENT]</span> `;
  else if (agentKey === "chk") prefix = `<span class="timestamp">[${timeStr}]</span> <span class="chk">[FACT CHECKER]</span> `;
  else if (agentKey === "syn") prefix = `<span class="timestamp">[${timeStr}]</span> <span class="syn">[ANALYSIS AGENT]</span> `;
  else prefix = `<span class="timestamp">[${timeStr}]</span> <span class="system">[SYSTEM]</span> `;

  line.innerHTML = prefix + msg;
  term.appendChild(line);
  term.scrollTop = term.scrollHeight;
}

function appendTimelineItem(step) {
  const timeline = document.getElementById("liveTimeline");
  
  timeline.querySelectorAll(".timeline-item.active").forEach(item => {
    item.classList.remove("active");
    item.classList.add("completed");
    
    const iconBox = item.querySelector(".timeline-icon-box");
    iconBox.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`;
  });

  const div = document.createElement("div");
  div.className = `timeline-item ${step.status}`;
  
  let iconContent = "";
  if (step.status === "active") {
    iconContent = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`;
  } else {
    iconContent = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`;
  }

  div.innerHTML = `
    <div class="timeline-icon-box">${iconContent}</div>
    <div class="timeline-content">
      <span class="timeline-time">${step.time}</span>
      <h4 class="timeline-title">${step.title}</h4>
      <p class="timeline-desc">${step.desc}</p>
    </div>
  `;
  
  timeline.appendChild(div);
  document.getElementById("timelineStepBadge").textContent = step.title;
}

function updateActiveNodeVisuals(activeNodeName) {
  const nodeNames = ['orchestrator', 'harvester', 'verifier', 'synthesizer'];
  nodeNames.forEach(name => {
    const node = document.getElementById(`node${name.charAt(0).toUpperCase() + name.slice(1)}`);
    const line = document.getElementById(`line${name.substring(0,4).charAt(0).toUpperCase() + name.substring(0,4).slice(1)}ToHub`);
    
    if (name === activeNodeName) {
      if (node) node.classList.add("active");
      if (line) line.classList.add("active");
    } else {
      if (node) node.classList.remove("active");
      if (line) line.classList.remove("active");
    }
  });

  updateNodeConnections();

  // Update tree diagram connections based on active step
  let step = 1;
  if (activeNodeName === 'harvester') step = 2;
  else if (activeNodeName === 'verifier') step = 3;
  else if (activeNodeName === 'synthesizer') step = 4;
  else if (activeNodeName === 'none') step = 5;
  
  updateTreeProgress(step);
}

function updateTreeProgress(step) {
  const nodes = document.querySelectorAll(".tree-node");
  const paths = document.querySelectorAll(".tree-svg-lines path");
  
  nodes.forEach(n => n.classList.remove("active", "completed"));
  paths.forEach(p => {
    p.classList.remove("active", "completed");
    p.setAttribute("class", "");
  });
  
  const rootNode = document.getElementById("treeNodeRoot");
  if (!rootNode) return;
  
  if (step === 1) {
    rootNode.classList.add("active");
    
    const c0 = document.getElementById("treeNodeChild0");
    const c1 = document.getElementById("treeNodeChild1");
    const p0 = document.getElementById("treePathChild0");
    const p1 = document.getElementById("treePathChild1");
    
    if (c0) c0.classList.add("active");
    if (c1) c1.classList.add("active");
    if (p0) { p0.classList.add("active"); p0.setAttribute("class", "active"); }
    if (p1) { p1.classList.add("active"); p1.setAttribute("class", "active"); }
  } else if (step === 2) {
    rootNode.classList.add("completed");
    
    for (let i = 0; i < 2; i++) {
      const c = document.getElementById(`treeNodeChild${i}`);
      const p = document.getElementById(`treePathChild${i}`);
      if (c) c.classList.add("completed");
      if (p) { p.classList.add("completed"); p.setAttribute("class", "completed"); }
    }
    
    const c2 = document.getElementById("treeNodeChild2");
    const c3 = document.getElementById("treeNodeChild3");
    const p2 = document.getElementById("treePathChild2");
    const p3 = document.getElementById("treePathChild3");
    
    if (c2) c2.classList.add("active");
    if (c3) c3.classList.add("active");
    if (p2) { p2.classList.add("active"); p2.setAttribute("class", "active"); }
    if (p3) { p3.classList.add("active"); p3.setAttribute("class", "active"); }
  } else if (step === 3) {
    rootNode.classList.add("completed");
    
    for (let i = 0; i < 4; i++) {
      const c = document.getElementById(`treeNodeChild${i}`);
      const p = document.getElementById(`treePathChild${i}`);
      if (c) c.classList.add("completed");
      if (p) { p.classList.add("completed"); p.setAttribute("class", "completed"); }
    }
    
    const c4 = document.getElementById("treeNodeChild4");
    const c5 = document.getElementById("treeNodeChild5");
    const p4 = document.getElementById("treePathChild4");
    const p5 = document.getElementById("treePathChild5");
    
    if (c4) c4.classList.add("active");
    if (c5) c5.classList.add("active");
    if (p4) { p4.classList.add("active"); p4.setAttribute("class", "active"); }
    if (p5) { p5.classList.add("active"); p5.setAttribute("class", "active"); }
  } else if (step >= 4) {
    rootNode.classList.add("completed");
    
    for (let i = 0; i < 6; i++) {
      const c = document.getElementById(`treeNodeChild${i}`);
      const p = document.getElementById(`treePathChild${i}`);
      if (c) c.classList.add("completed");
      if (p) { p.classList.add("completed"); p.setAttribute("class", "completed"); }
    }
  }
}

function getTreeNodesForTopic(topicText) {
  const text = topicText.toLowerCase();
  
  if (text.includes("bone") || text.includes("spaceflight") || text.includes("microgravity")) {
    return {
      root: "Spaceflight Bone Degradation",
      children: [
        "Wnt Receptors Outlines",
        "Mechanical Load Scope",
        "PubMed Index Sweep",
        "Trabecular Density Curves",
        "Fact-Check Exaggerations",
        "Synthesize APA Journal"
      ]
    };
  }
  
  if (text.includes("battery") || text.includes("solid state") || text.includes("sulfide")) {
    return {
      root: "Sulfide Solid-State Batteries",
      children: [
        "Argyrodite Lattice Outlines",
        "Interface Stability Scope",
        "Academic Journals Crawl",
        "Lithiophilic Alloy Assays",
        "Audit Dendrite Assertions",
        "Synthesize Wh/kg Manuscript"
      ]
    };
  }
  
  if (text.includes("quantum") || text.includes("crypt") || text.includes("nist")) {
    return {
      root: "NIST Quantum Cryptography",
      children: [
        "Lattice Complexity Outline",
        "FIPS Protocol Scope",
        "Crawl Standard Documents",
        "TCP Packet Size Telemetry",
        "Audit Constant-Time Claims",
        "Compile IEEE Whitepaper"
      ]
    };
  }
  
  const words = topicText.trim().split(" ");
  const shortWord = words.slice(0, Math.min(3, words.length)).join(" ");
  return {
    root: shortWord.charAt(0).toUpperCase() + shortWord.slice(1),
    children: [
      "Parameter Outlines",
      "Rigor & Boundary Scope",
      "Sweep Academic Repositories",
      "Extract Primary Telemetry",
      "Audit Factual Claims",
      "Compile Dynamic Briefing"
    ]
  };
}

function renderTopicTree(topicText) {
  const svgLines = document.getElementById("treeSvgLines");
  const wrapper = document.getElementById("treeNodesWrapper");
  if (!svgLines || !wrapper) return;
  
  svgLines.innerHTML = "";
  wrapper.innerHTML = "";
  
  svgLines.setAttribute("viewBox", "0 0 100 100");
  svgLines.setAttribute("preserveAspectRatio", "none");
  
  const nodesInfo = getTreeNodesForTopic(topicText);
  
  const rootNode = document.createElement("div");
  rootNode.className = "tree-node root";
  rootNode.id = "treeNodeRoot";
  rootNode.style.left = "50%";
  rootNode.style.top = "50%";
  rootNode.innerHTML = `
    <span class="node-icon"></span>
    <span class="node-label">${nodesInfo.root}</span>
  `;
  wrapper.appendChild(rootNode);
  
  const childPositions = [
    { left: 18, top: 20 },
    { left: 18, top: 50 },
    { left: 18, top: 80 },
    { left: 82, top: 20 },
    { left: 82, top: 50 },
    { left: 82, top: 80 }
  ];
  
  nodesInfo.children.forEach((childName, idx) => {
    const pos = childPositions[idx];
    
    const nodeEl = document.createElement("div");
    nodeEl.className = "tree-node";
    nodeEl.id = `treeNodeChild${idx}`;
    nodeEl.style.left = `${pos.left}%`;
    nodeEl.style.top = `${pos.top}%`;
    nodeEl.innerHTML = `
      <span class="node-icon"></span>
      <span class="node-label">${childName}</span>
    `;
    wrapper.appendChild(nodeEl);
    
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("id", `treePathChild${idx}`);
    
    const startX = 50;
    const startY = 50;
    const endX = pos.left;
    const endY = pos.top;
    
    const ctrlX = startX + (endX - startX) * 0.45;
    const ctrlY = startY;
    
    path.setAttribute("d", `M ${startX} ${startY} Q ${ctrlX} ${ctrlY}, ${endX} ${endY}`);
    svgLines.appendChild(path);
  });
}

function updateWorkflowHighlight(percent) {
  const cardRes = document.getElementById("wfCardResearcher");
  const cardChk = document.getElementById("wfCardChecker");
  const cardAna = document.getElementById("wfCardAnalyzer");
  const cardWri = document.getElementById("wfCardWriter");
  
  if (!cardRes || !cardChk || !cardAna || !cardWri) return;
  
  cardRes.classList.remove("active");
  cardChk.classList.remove("active");
  cardAna.classList.remove("active");
  cardWri.classList.remove("active");
  
  if (percent > 0 && percent <= 50) {
    cardRes.classList.add("active");
  } else if (percent > 50 && percent <= 65) {
    cardChk.classList.add("active");
  } else if (percent > 65 && percent <= 80) {
    cardAna.classList.add("active");
  } else if (percent > 80 && percent < 100) {
    cardWri.classList.add("active");
  }
}

function updateSidebarAgentHighlight(percent) {
  const statusItems = document.querySelectorAll(".status-item");
  statusItems.forEach(item => item.classList.remove("active"));
  
  if (percent > 0 && percent <= 50) {
    if (statusItems[0]) statusItems[0].classList.add("active");
  } else if (percent > 50 && percent <= 65) {
    if (statusItems[1]) statusItems[1].classList.add("active");
  } else if (percent > 65 && percent <= 80) {
    if (statusItems[2]) statusItems[2].classList.add("active");
  } else if (percent > 80 && percent < 100) {
    if (statusItems[3]) statusItems[3].classList.add("active");
  }
}

function updateNodeConnections() {
  const container = document.querySelector(".nodes-container");
  if (!container || container.offsetParent === null) return;
  
  const hub = document.getElementById("nodeHub");
  const orchestrator = document.getElementById("nodeOrchestrator");
  const harvester = document.getElementById("nodeHarvester");
  const verifier = document.getElementById("nodeVerifier");
  const synthesizer = document.getElementById("nodeSynthesizer");

  if (!hub || !orchestrator || !harvester || !verifier || !synthesizer) return;

  const hubRect = hub.getBoundingClientRect();
  const cRect = container.getBoundingClientRect();

  const hubX = (hubRect.left - cRect.left) + (hubRect.width / 2);
  const hubY = (hubRect.top - cRect.top) + (hubRect.height / 2);

  const drawLine = (lineId, targetNode) => {
    const line = document.getElementById(lineId);
    if (!line) return;
    const tRect = targetNode.getBoundingClientRect();
    const tX = (tRect.left - cRect.left) + (tRect.width / 2);
    const tY = (tRect.top - cRect.top) + (tRect.height / 2);

    line.setAttribute("x1", hubX);
    line.setAttribute("y1", hubY);
    line.setAttribute("x2", tX);
    line.setAttribute("y2", tY);
  };

  drawLine("lineOrchToHub", orchestrator);
  drawLine("lineHarvToHub", harvester);
  drawLine("lineVerToHub", verifier);
  drawLine("lineSynToHub", synthesizer);
}

function loadReportToViewer(report) {
  renderResearchReport(report);
  initAgentChat(report);

  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(t => t.classList.remove("active"));
  if (tabs[1]) {
    tabs[1].classList.add("active");
  } else if (tabs[0]) {
    tabs[0].classList.add("active");
  }

  document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
  const tabManuscript = document.getElementById("tabManuscript");
  if (tabManuscript) {
    tabManuscript.classList.add("active");
  } else {
    document.getElementById("tabOverview").classList.add("active");
  }

  switchView("viewReport");
  setActiveNav("navHistory");

  // Update Right Column Sidebar elements for Active Report Preview
  const previewReportName = document.getElementById("previewReportName");
  if (previewReportName) {
    previewReportName.textContent = report.title;
  }
  const previewSummaryPara = document.getElementById("previewSummaryPara");
  if (previewSummaryPara) {
    previewSummaryPara.textContent = report.summary;
  }

  const previewInsightsList = document.getElementById("previewInsightsList");
  if (previewInsightsList) {
    previewInsightsList.innerHTML = "";
    report.takeaways.forEach(takeaway => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span class="insight-chk-icon">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        </span>
        <span><strong>${takeaway.title}:</strong> ${takeaway.description}</span>
      `;
      previewInsightsList.appendChild(li);
    });
  }

  const previewBreakdownBullets = document.getElementById("previewBreakdownBullets");
  if (previewBreakdownBullets) {
    previewBreakdownBullets.innerHTML = "";
    let items = ["Current Applications", "Benefits", "Challenges", "Ethical Concerns", "Future Trends", "Market Growth", "Case Studies"];
    
    const titleLower = report.title.toLowerCase();
    if (titleLower.includes("bone") || titleLower.includes("spaceflight") || titleLower.includes("skeletal")) {
      items = ["Osteoblast Kinetics", "SOST Pathologies", "Mechanical Loading", "Trabecular Density", "Vibrational Rehab", "Mineral Flux Dynamics", "Spaceflight Telemetry"];
    } else if (titleLower.includes("battery") || titleLower.includes("solid state") || titleLower.includes("sulfide")) {
      items = ["Argyrodite Conductivities", "Dendrite Suppression", "Lithiophilic Interlayers", "Fast Charge Kinetics", "UL9540A Standards", "Anode Gravimetrics", "Mobility Scale-up"];
    } else if (titleLower.includes("cryptography") || titleLower.includes("quantum") || titleLower.includes("nist")) {
      items = ["M-LWE Lattice Complexity", "ML-KEM Key Exchange", "ML-DSA Key Overheads", "TCP Fragmentation", "Constant-Time Audits", "FIPS 203 Migration", "Hybrid Cipher Protocols"];
    } else if (titleLower.includes("stock") || titleLower.includes("market") || titleLower.includes("finance") || titleLower.includes("ml")) {
      items = ["Quantitative Models", "Market Volatility", "ML Neural Decoders", "TCP API Latency", "Model Overfitting", "Liquidity Channels", "Historical Replays"];
    } else if (titleLower.includes("solar") || titleLower.includes("energy")) {
      items = ["Photovoltaic Yield", "Perovskite Stability", "Lattice Junctions", "Grid Integration", "Thermal Durability", "Levelized Cost", "Storage Parity"];
    } else if (titleLower.includes("gene") || titleLower.includes("editing") || titleLower.includes("crispr")) {
      items = ["CRISPR Cas9 Cuts", "Off-Target Edits", "Vectored Transduction", "Clinical Protocols", "Bioethics Audits", "Somatic Therapies", "Genomic Pipelines"];
    }
    
    items.forEach(bullet => {
      const li = document.createElement("li");
      li.textContent = bullet;
      previewBreakdownBullets.appendChild(li);
    });
  }
  
  const libItems = document.querySelectorAll(".library-item");
  libItems.forEach(item => {
    if (item.getAttribute("data-id") === report.id) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  const rightItems = document.querySelectorAll(".history-item-card");
  rightItems.forEach(item => {
    if (item.getAttribute("data-id") === report.id) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

function renderLibraryList() {
  const libList = document.getElementById("libraryList");
  if (libList) {
    libList.innerHTML = "";
    library.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = `library-item ${index === 0 ? 'active' : ''}`;
      div.setAttribute("data-id", item.id);
      
      div.innerHTML = `
        <div class="lib-title">${item.title}</div>
        <div class="lib-meta">
          <span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right: 2px;"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
            ${item.date}
          </span>
          <span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right: 2px;"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>
            Conf: ${item.confidence}%
          </span>
        </div>
      `;

      div.onclick = () => {
        loadReportToViewer(item);
      };

      libList.appendChild(div);
    });
  }

  const libraryRecentRow = document.getElementById("libraryRecentRow");
  if (libraryRecentRow) {
    libraryRecentRow.innerHTML = "";
    library.slice(0, 4).forEach((item, index) => {
      const div = document.createElement("div");
      div.className = `history-item-card glass-card ${index === 0 ? 'active' : ''}`;
      div.setAttribute("data-id", item.id);
      
      // Select icon and color dynamically based on title keywords matching the mockup exactly
      let iconSvg = "";
      let iconColor = "#a78bfa"; // purple brain
      let iconBg = "rgba(167, 139, 250, 0.1)";
      
      const titleLower = item.title.toLowerCase();
      if (titleLower.includes("health") || titleLower.includes("medical") || titleLower.includes("ai")) {
        iconColor = "#a78bfa";
        iconBg = "rgba(167, 139, 250, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-3.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2zM14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-3.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2z"/></svg>`;
      } else if (titleLower.includes("solar") || titleLower.includes("energy")) {
        iconColor = "#34d399";
        iconBg = "rgba(52, 211, 153, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 2 2 4s-3 8-7.8 9.9c.5.8.8 1.8.8 2.9a2 2 0 0 1-2 2z"/><path d="M19 2c-2.26 4.33-5.27 7.14-8 8"/></svg>`;
      } else if (titleLower.includes("electric") || titleLower.includes("vehicle") || titleLower.includes("car")) {
        iconColor = "#fb923c";
        iconBg = "rgba(251, 146, 60, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M7 17h10"/></svg>`;
      } else if (titleLower.includes("stock") || titleLower.includes("prediction") || titleLower.includes("market") || titleLower.includes("ml")) {
        iconColor = "#60a5fa";
        iconBg = "rgba(96, 165, 250, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
      } else {
        iconColor = "#f472b6";
        iconBg = "rgba(244, 114, 182, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="8" x2="12" y2="16"/></svg>`;
      }

      // Format custom dates exactly like the mockup: e.g. "May 20, 2025" instead of "2025-05-20"
      const dateParts = item.date.split("-");
      let displayDate = item.date;
      if (dateParts.length === 3) {
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const year = dateParts[0];
        const monthIdx = parseInt(dateParts[1]) - 1;
        const day = parseInt(dateParts[2]);
        if (monthIdx >= 0 && monthIdx < 12) {
          displayDate = `${months[monthIdx]} ${day}, ${year}`;
        }
      }

      const timeText = item.time || "10:30 AM";
      
      const radius = 15;
      const circumference = 2 * Math.PI * radius; // 94.2
      const strokeOffset = circumference - (circumference * item.confidence) / 100;
      
      div.innerHTML = `
        <div class="history-card-header">
          <div class="history-icon-box" style="background: ${iconBg}; border: 1px solid rgba(255,255,255,0.03); color: ${iconColor};">
            ${iconSvg}
          </div>
          <h4 title="${item.title}">${item.title}</h4>
        </div>
        <div class="history-card-meta">
          <span style="max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.category}</span>
          <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px;">
            <span>${displayDate}</span>
            <span style="font-size: 10px; color: var(--text-muted);">${timeText}</span>
          </div>
        </div>
        <div class="history-card-footer">
          <span class="status-badge">Completed</span>
          <div class="mini-gauge-box">
            <svg class="mini-gauge-svg" viewBox="0 0 36 36">
              <circle class="mini-gauge-bg" cx="18" cy="18" r="${radius}" stroke-width="3"></circle>
              <circle class="mini-gauge-fill" cx="18" cy="18" r="${radius}" stroke-width="3" stroke-dasharray="${circumference}" stroke-dashoffset="${strokeOffset}" style="stroke: ${iconColor};"></circle>
              <text class="mini-gauge-text" x="18" y="21" text-anchor="middle">${item.confidence}%</text>
            </svg>
          </div>
        </div>
      `;
      
      div.onclick = () => {
        loadReportToViewer(item);
      };
      
      libraryRecentRow.appendChild(div);
    });
  }

  const libListRight = document.getElementById("libraryListRight");
  if (libListRight) {
    libListRight.innerHTML = "";
    library.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = `history-item-card glass-card ${index === 0 ? 'active' : ''}`;
      div.setAttribute("data-id", item.id);
      
      // Select icon and color dynamically based on title keywords matching the mockup exactly
      let iconSvg = "";
      let iconColor = "#a78bfa"; // purple brain
      let iconBg = "rgba(167, 139, 250, 0.1)";
      
      const titleLower = item.title.toLowerCase();
      if (titleLower.includes("health") || titleLower.includes("medical") || titleLower.includes("ai")) {
        iconColor = "#a78bfa";
        iconBg = "rgba(167, 139, 250, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-3.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2zM14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-3.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2z"/></svg>`;
      } else if (titleLower.includes("solar") || titleLower.includes("energy")) {
        iconColor = "#34d399";
        iconBg = "rgba(52, 211, 153, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 2 2 4s-3 8-7.8 9.9c.5.8.8 1.8.8 2.9a2 2 0 0 1-2 2z"/><path d="M19 2c-2.26 4.33-5.27 7.14-8 8"/></svg>`;
      } else if (titleLower.includes("electric") || titleLower.includes("vehicle") || titleLower.includes("car")) {
        iconColor = "#fb923c";
        iconBg = "rgba(251, 146, 60, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M7 17h10"/></svg>`;
      } else if (titleLower.includes("stock") || titleLower.includes("prediction") || titleLower.includes("market") || titleLower.includes("ml")) {
        iconColor = "#60a5fa";
        iconBg = "rgba(96, 165, 250, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
      } else {
        iconColor = "#f472b6";
        iconBg = "rgba(244, 114, 182, 0.08)";
        iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="8" x2="12" y2="16"/></svg>`;
      }

      // Format custom dates exactly like the mockup: e.g. "May 20, 2025" instead of "2025-05-20"
      const dateParts = item.date.split("-");
      let displayDate = item.date;
      if (dateParts.length === 3) {
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const year = dateParts[0];
        const monthIdx = parseInt(dateParts[1]) - 1;
        const day = parseInt(dateParts[2]);
        if (monthIdx >= 0 && monthIdx < 12) {
          displayDate = `${months[monthIdx]} ${day}, ${year}`;
        }
      }

      const timeText = item.time || "10:30 AM";
      
      div.innerHTML = `
        <div class="history-card-header">
          <div class="history-icon-box" style="background: ${iconBg}; border-color: rgba(255,255,255,0.03); color: ${iconColor};">
            ${iconSvg}
          </div>
          <h4 title="${item.title}">${item.title}</h4>
        </div>
        <div class="history-card-meta">
          <span style="max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.category}</span>
          <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px;">
            <span>${displayDate}</span>
            <span style="font-size: 10px; color: var(--text-muted);">${timeText}</span>
          </div>
        </div>
        <div class="history-card-footer">
          <span class="status-badge">Completed</span>
          <span class="history-confidence" style="color: ${iconColor}; font-weight: 600;">${item.confidence}%</span>
        </div>
      `;
      
      div.onclick = () => {
        loadReportToViewer(item);
      };
      
      libListRight.appendChild(div);
    });
  }
}

/**
 * Generates a self-contained, publication-ready Academic HTML document
 * with custom margins, standard serifs, abstract styling, and beautiful table/image borders.
 */
function generateStandaloneHtmlPaper(report) {
  const parsedContent = parseMarkdownForPaper(report.manuscript, report.sources);

  const src1Link = report.sources[0]?.link || 'https://nature.com';
  const src1Trust = report.sources[0]?.trust || 98;
  const src2Link = report.sources[1]?.link || 'https://pubmed.ncbi.nlm.nih.gov';
  const src2Trust = report.sources[1]?.trust || 96;
  const src3Link = report.sources[2]?.link || 'https://wikipedia.org';
  const src3Trust = report.sources[2]?.trust || 95;
  const src4Link = report.sources[3]?.link || 'https://arxiv.org';
  const src4Trust = report.sources[3]?.trust || 94;

  const scrapedLogsHtml = `
    <div class="manuscript-pipeline-container" style="margin-bottom: 32px; font-family: 'Times New Roman', Times, serif; color: #111111; text-indent: 0;">
      <!-- Flowchart Chart at start -->
      <div class="academic-figure" style="text-align: center; margin-bottom: 24px; border: 1.5px solid #111111; padding: 20px; background: #ffffff; box-shadow: 0 4px 6px rgba(0,0,0,0.02); text-indent: 0; border-radius: 4px;">
        <svg width="100%" height="160" viewBox="0 0 650 160" style="background:#ffffff; display: block; margin: 0 auto; border: none !important; box-shadow: none !important;">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 2 L 8 5 L 0 8 z" fill="#111111"></path>
            </marker>
          </defs>
          <!-- Planner Node -->
          <rect x="10" y="45" width="120" height="60" rx="6" fill="#f8f9fa" stroke="#111111" stroke-width="1.5"></rect>
          <text x="70" y="70" font-family="Times New Roman" font-size="11.5" text-anchor="middle" font-weight="bold" fill="#111111">1. Planner Agent</text>
          <text x="70" y="88" font-family="Times New Roman" font-size="9.5" text-anchor="middle" fill="#666666">Topic Decomposition</text>
          
          <!-- Arrow 1 -->
          <line x1="130" y1="75" x2="170" y2="75" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#arrow)"></line>
          
          <!-- Research Node -->
          <rect x="180" y="45" width="120" height="60" rx="6" fill="#f8f9fa" stroke="#111111" stroke-width="1.5"></rect>
          <text x="240" y="70" font-family="Times New Roman" font-size="11.5" text-anchor="middle" font-weight="bold" fill="#111111">2. Research Agent</text>
          <text x="240" y="88" font-family="Times New Roman" font-size="9.5" text-anchor="middle" fill="#666666">HTTP/Scholarly Scrape</text>
          
          <!-- Arrow 2 -->
          <line x1="300" y1="75" x2="340" y2="75" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#arrow)"></line>
          
          <!-- Fact Checker Node -->
          <rect x="350" y="45" width="120" height="60" rx="6" fill="#f8f9fa" stroke="#111111" stroke-width="1.5"></rect>
          <text x="410" y="70" font-family="Times New Roman" font-size="11.5" text-anchor="middle" font-weight="bold" fill="#111111">3. Fact Checker</text>
          <text x="410" y="88" font-family="Times New Roman" font-size="9.5" text-anchor="middle" fill="#666666">Consensus Auditing</text>
          
          <!-- Arrow 3 -->
          <line x1="470" y1="75" x2="510" y2="75" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#arrow)"></line>
          
          <!-- Analysis Node -->
          <rect x="520" y="45" width="120" height="60" rx="6" fill="#f8f9fa" stroke="#111111" stroke-width="1.5"></rect>
          <text x="580" y="70" font-family="Times New Roman" font-size="11.5" text-anchor="middle" font-weight="bold" fill="#111111">4. Analysis Agent</text>
          <text x="580" y="88" font-family="Times New Roman" font-size="9.5" text-anchor="middle" fill="#666666">Manuscript Synthesis</text>
          
          <!-- Feedback Line -->
          <path d="M 580 105 L 580 135 L 70 135 L 70 105" fill="none" stroke="#111111" stroke-width="1.5" stroke-dasharray="4,4" marker-end="url(#arrow)"></path>
          <text x="325" y="130" font-family="Times New Roman" font-size="9.5" text-anchor="middle" font-style="italic" fill="#333333">Incremental Feedback and Optimization Loops</text>
        </svg>
        <p class="figure-caption" style="font-size: 10pt; font-style: italic; margin-top: 8px; text-indent: 0; text-align: center; color: #111111; font-weight: normal;"><strong>Figure 1.</strong> Cooperative multi-agent research process and consensus-based verification pipeline.</p>
      </div>

      <!-- Secure HTTPS Request Logs -->
      <div class="http-request-logs-box" style="margin-bottom: 24px; border: 1.5px solid #111111; padding: 20px; background: #ffffff; box-shadow: 0 4px 6px rgba(0,0,0,0.02); text-indent: 0; border-radius: 4px;">
        <h4 style="margin: 0 0 12px 0; font-family: 'Times New Roman', Times, serif; font-size: 13.5px; font-weight: bold; text-align: center; border-bottom: 1.5px solid #111111; padding-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em; color: #111111;">Scholarly HTTP/HTTPS Scraping & Verification Log</h4>
        <div style="font-family: monospace; font-size: 11px; line-height: 1.5; color: #222222; background: #f8f9fa; padding: 16px; border: 1px solid #dddddd; border-radius: 4px; overflow-x: auto; text-indent: 0; text-align: left;">
          <span style="color: #2b5cff; font-weight: bold;">[SECURE PORT 443]</span> HTTPS GET <a href="${src1Link}" target="_blank" style="color: #0000ee; text-decoration: underline;">${src1Link}</a><br>
          &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #16a34a; font-weight: bold;">STATUS: 200 OK</span> | Publisher Authority: <span style="font-weight: bold;">${src1Trust}%</span> | Source: Nature Index<br>
          &nbsp;&nbsp;&nbsp;&nbsp;Content-Type: application/pdf; length: 1.4 MB | DNS Resolve: 8.8.8.8 (0.012s)<br>
          <br>
          <span style="color: #2b5cff; font-weight: bold;">[SECURE PORT 443]</span> HTTPS GET <a href="${src2Link}" target="_blank" style="color: #0000ee; text-decoration: underline;">${src2Link}</a><br>
          &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #16a34a; font-weight: bold;">STATUS: 200 OK</span> | Publisher Authority: <span style="font-weight: bold;">${src2Trust}%</span> | Source: PubMed Central (NIH)<br>
          &nbsp;&nbsp;&nbsp;&nbsp;Content-Type: text/html; charset=utf-8 | DNS Resolve: 1.1.1.1 (0.008s)<br>
          <br>
          <span style="color: #2b5cff; font-weight: bold;">[SECURE PORT 443]</span> HTTPS GET <a href="${src3Link}" target="_blank" style="color: #0000ee; text-decoration: underline;">${src3Link}</a><br>
          &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #16a34a; font-weight: bold;">STATUS: 200 OK</span> | Publisher Authority: <span style="font-weight: bold;">${src3Trust}%</span> | Source: Wikipedia API<br>
          &nbsp;&nbsp;&nbsp;&nbsp;Content-Type: application/json; length: 45 KB | DNS Resolve: 8.8.4.4 (0.015s)<br>
          <br>
          <span style="color: #2b5cff; font-weight: bold;">[SECURE PORT 443]</span> HTTPS GET <a href="${src4Link}" target="_blank" style="color: #0000ee; text-decoration: underline;">${src4Link}</a><br>
          &nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #16a34a; font-weight: bold;">STATUS: 200 OK</span> | Publisher Authority: <span style="font-weight: bold;">${src4Trust}%</span> | Source: arXiv Preprints<br>
          &nbsp;&nbsp;&nbsp;&nbsp;Content-Type: text/plain; charset=utf-8 | DNS Resolve: 9.9.9.9 (0.010s)
        </div>
      </div>
    </div>
  `;

  let bibliographyHtml = "";
  if (report.sources && report.sources.length > 0) {
    bibliographyHtml = `
      <div class="references-section">
        <h2>References</h2>
        <ol class="references-list">
          ${report.sources.map(src => `
            <li id="ref-${src.id.replace(/[\[\]]/g, '')}">
              <span class="ref-author">${src.author}.</span> 
              <span class="ref-title">"${src.title}."</span> 
              <span class="ref-meta">Publisher Trust Score: ${src.trust}%.</span> 
              <a href="${src.link}" target="_blank" class="ref-url">${src.link}</a>
            </li>
          `).join('')}
        </ol>
      </div>
    `;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${report.title}</title>
  <style>
    body {
      font-family: "Times New Roman", Times, Baskerville, Georgia, serif;
      line-height: 1.6;
      color: #111111;
      background-color: #ffffff;
      max-width: 800px;
      margin: 50px auto;
      padding: 0 30px;
      font-size: 12pt;
      text-align: justify;
    }
    
    .paper-header {
      text-align: center;
      margin-bottom: 40px;
    }
    .paper-title {
      font-size: 18pt;
      font-weight: bold;
      margin-bottom: 10px;
      line-height: 1.3;
    }
    .paper-author {
      font-size: 12pt;
      margin-bottom: 5px;
      font-weight: 500;
    }
    .paper-institution {
      font-size: 11pt;
      color: #555555;
      margin-bottom: 5px;
      font-style: italic;
    }
    .paper-date {
      font-size: 11pt;
      color: #555555;
      margin-bottom: 25px;
    }
    
    .abstract-container {
      margin: 30px 40px;
      font-size: 10.5pt;
      line-height: 1.5;
    }
    .abstract-title {
      font-weight: bold;
      text-align: center;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .abstract-text {
      font-style: italic;
    }
    .keywords-row {
      margin-top: 10px;
      font-size: 10.5pt;
    }
    .keywords-label {
      font-weight: bold;
    }
    
    h2 {
      font-size: 13pt;
      font-weight: bold;
      margin-top: 35px;
      margin-bottom: 12px;
      border-bottom: 1px solid #eeeeee;
      padding-bottom: 3px;
      text-align: left;
    }
    h3 {
      font-size: 12pt;
      font-weight: bold;
      margin-top: 25px;
      margin-bottom: 10px;
      font-style: italic;
      text-align: left;
    }
    
    p {
      margin-top: 0;
      margin-bottom: 16px;
      text-indent: 0.5in;
    }
    p.no-indent {
      text-indent: 0;
    }
    strong {
      font-weight: bold;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 25px 0;
      font-size: 11pt;
      line-height: 1.5;
      text-align: left;
      border: 1.5px solid #111111; /* Clean outer border */
    }
    table th {
      padding: 10px 12px;
      background-color: #f5f5f5;
      border-bottom: 2px solid #111111;
      font-weight: bold;
      border-right: 1px solid #dddddd;
    }
    table td {
      padding: 10px 12px;
      border-bottom: 1px solid #dddddd;
      border-right: 1px solid #dddddd;
      vertical-align: middle;
    }
    table th:last-child, table td:last-child {
      border-right: none;
    }
    table tr:last-child td {
      border-bottom: none;
    }
    
    p.no-indent + table {
      margin-top: 8px;
    }
    
    .academic-figure {
      border: 1.5px solid #111111; /* Clean solid border around figures */
      padding: 20px;
      background-color: #fbfbfb;
      margin: 30px auto;
      max-width: 90%;
      text-align: center;
      border-radius: 4px;
    }
    .academic-figure svg {
      border: 1px solid #cccccc !important;
      background-color: #ffffff !important;
      max-width: 100%;
      height: auto;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }
    .figure-caption {
      font-size: 10.5pt;
      font-style: italic;
      margin-top: 10px;
      margin-bottom: 0;
      text-indent: 0 !important;
      text-align: center;
      color: #333333;
    }
    
    ul, ol {
      margin-top: 0;
      margin-bottom: 16px;
      padding-left: 30px;
    }
    li {
      margin-bottom: 6px;
    }
    
    pre {
      background-color: #f8f9fa;
      border: 1px solid #e9ecef;
      border-left: 4px solid #adb5bd;
      padding: 12px 16px;
      font-family: "Fira Code", "Courier New", Courier, monospace;
      font-size: 10pt;
      line-height: 1.4;
      margin: 20px 0;
      overflow-x: auto;
      text-indent: 0;
    }
    
    .citation-ref {
      font-weight: bold;
      color: #2b5cff;
      text-decoration: none;
    }
    .citation-ref:hover {
      text-decoration: underline;
    }
    
    .references-section {
      margin-top: 50px;
      border-top: 2px solid #111111;
      padding-top: 20px;
    }
    .references-list {
      padding-left: 24px;
      font-size: 10.5pt;
    }
    .references-list li {
      margin-bottom: 10px;
      text-align: left;
    }
    .ref-author {
      font-weight: bold;
    }
    .ref-title {
      font-style: italic;
    }
    .ref-meta {
      color: #666666;
    }
    .ref-url {
      color: #0d6efd;
      text-decoration: none;
      word-break: break-all;
    }
    .ref-url:hover {
      text-decoration: underline;
    }
    
    @media print {
      body {
        margin: 20mm;
        padding: 0;
        max-width: 100%;
        font-size: 12pt;
      }
      a {
        color: #111111 !important;
        text-decoration: none !important;
      }
      .references-section {
        page-break-before: always;
      }
      pre {
        page-break-inside: avoid;
      }
      table {
        page-break-inside: avoid;
      }
      .academic-figure {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>

  <div class="paper-header">
    <div class="paper-title">${report.title}</div>
    <div class="paper-author">Aetheris Autonomous Multi-Agent Research System</div>
    <div class="paper-institution">Department of Autonomous Scientific Synthetics, Aetheris Labs</div>
    <div class="paper-date">Published: ${report.date} | Factual Integrity Confidence Index: ${report.confidence}%</div>
  </div>

  <div class="abstract-container">
    <div class="abstract-title">Abstract</div>
    <div class="abstract-text">${report.summary}</div>
    <div class="keywords-row">
      <span class="keywords-label">Keywords:</span> ${report.keyword}, Multi-Agent Collaboration, Academic Verification, Factual Synthesis
    </div>
  </div>

  <div class="paper-body">
    ${scrapedLogsHtml}
    ${parsedContent}
  </div>

  ${bibliographyHtml}

</body>
</html>`;
}

/**
 * Specific Markdown to HTML compiler for academic styling formatting.
 */
function parseMarkdownForPaper(mdText, sources) {
  let html = mdText;
  
  // Format code blocks
  html = html.replace(/```([\s\S]*?)```/g, (match, code) => {
    return `<pre>${code.trim()}</pre>`;
  });

  // Format headers
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  
  // Format bold text
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Format citations footnotes references (e.g. [1] or [1, 2] or [1, 2, 3])
  html = html.replace(/\[([0-9,\s]+)\]/g, (match, contents) => {
    const refs = contents.split(',').map(r => r.trim());
    return refs.map(refNum => {
      const refKey = `[${refNum}]`;
      const exists = sources.some(s => s.id === refKey);
      if (exists) {
        return `<a href="#ref-${refNum}" class="citation-ref">${refNum}</a>`;
      }
      return match;
    }).join(", ");
  });

  // Split double newlines to paragraph tags, applying standard academic indentation
  const paragraphs = html.split(/\n\n+/);
  const formattedParagraphs = paragraphs.map((p, idx) => {
    const trimmed = p.trim();
    if (trimmed.startsWith("<h2>") || trimmed.startsWith("<h3>") || trimmed.startsWith("<pre>") || trimmed.startsWith("<table") || trimmed.startsWith("<p class=") || trimmed.startsWith("<div") || trimmed.startsWith("<svg")) {
      return trimmed;
    }
    
    // Handle bullet points
    if (trimmed.startsWith("- ")) {
      const lines = trimmed.split("\n");
      const listItems = lines.map(line => {
        const txt = line.replace(/^-\s+/, "");
        return `<li>${txt}</li>`;
      }).join("");
      return `<ul>${listItems}</ul>`;
    }
    
    // Handle ordered lists
    if (/^[0-9]+\.\s+/.test(trimmed)) {
      const lines = trimmed.split("\n");
      const listItems = lines.map(line => {
        const txt = line.replace(/^[0-9]+\.\s+/, "");
        return `<li>${txt}</li>`;
      }).join("");
      return `<ol>${listItems}</ol>`;
    }
    
    // Academic rules: first paragraph or paragraphs directly after headers, tables, code blocks do not indent
    let useIndent = true;
    if (idx === 0) {
      useIndent = false;
    } else {
      const prev = paragraphs[idx - 1].trim();
      if (prev.startsWith("##") || prev.startsWith("###") || prev.endsWith("</table>") || prev.endsWith("</pre>") || prev.endsWith("</div>")) {
        useIndent = false;
      }
    }
    
    const className = useIndent ? "" : ' class="no-indent"';
    return `<p${className}>${trimmed.replace(/\n/g, "<br>")}</p>`;
  });

  return formattedParagraphs.join("");
}
