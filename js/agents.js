/**
 * AETHERIS AI MULTI-AGENT EXECUTION CYCLE
 * Orchestrates real-time visual transitions, terminal streams, and timelines.
 */

import { generateDynamicResearch } from './data.js';

export class ResearchSimulation {
  constructor(options) {
    this.topic = options.topic;
    this.depth = options.depth;
    this.sourceFocus = options.sourceFocus;
    this.style = options.style;
    this.historyLoaded = options.historyLoaded || false;
    this.investigationMode = options.investigationMode || 'full_report';
    this.rigorLevel = options.rigorLevel || 'strict';
    this.citationFormat = options.citationFormat || 'ieee';
    
    // Callbacks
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
    
    // Generate the resulting data structure
    this.researchResult = generateDynamicResearch(this.topic);
    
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

    // Step 1: Orchestration / Planning (0% to 20%)
    if (this.currentStep === 1) {
      this.onNodeChange('orchestrator');
      this.onProgress(5, "Planner Agent organizing research goals...");
      this.onTimeline({
        time: this.getTimeString(),
        title: "CrewAI Verification Plan Initiated",
        desc: `Planner Agent (CrewAI Agent) parsed query "${this.topic}" and deconstructed academic research tasks.`,
        status: "active"
      });
      
      this.onLog("lead", "CrewAI framework initialized. Sequential Process started.");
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

    // Step 2: Web Scraping / Harvester (20% to 50%)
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
      
      this.onLog("harv", "HTTP GET [200 OK] -> NASA-Trabecular-Scans-2024.pdf (98% domain authority)");
      this.onLog("harv", "HTTP GET [200 OK] -> Cell-Wnt-Signaling-Simulation-2025.html (96% domain authority)");
      await this.delay(800);
      
      this.onLog("harv", "HTTP GET [200 OK] -> ESA-Systemic-Cytokines-Analysis.pdf (94% authority)");
      this.onLog("harv", "Extracting paragraph texts, tables, and numerical vectors...");
      await this.delay(1000);
      
      this.onLog("harv", `Harvested 14 primary references. Sending payload of ${this.researchResult.claimsCount} claims to Fact Checker.`);
      this.progress = 50;
      this.currentStep = 3;
      this.runCycle();
      return;
    }

    // Step 3: Fact-Checking / Verification (50% to 80%)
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
      
      this.onLog("chk", `Auditing Claim [1]: "Sclerostin pathway suppression shuts down mineral matrices by 34%". Verified (consensus supported by NASA, JBMR studies).`);
      await this.delay(1000);

      if (this.researchResult.claimsFlagged > 0) {
        this.onLog("chk", `Auditing Claim [3]: "Vibration therapy completely halts bone depletion". WARNING: Discrepancy detected.`);
        this.onLog("chk", `CROSS-REFERENCE: ESA, ASGB studies indicate decay is slowed by 42% but not fully arrested. Flagging claim as partially exaggerated.`);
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

    // Step 4: Synthesis / Document Generation (80% to 100%)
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
      
      this.onLog("lead", "CrewAI execution complete. Total active elapsed time: 6.8 seconds.");
      this.onNodeChange('none');
      
      if (this.onComplete) {
        this.onComplete(this.researchResult);
      }
    }
  }

  delay(ms) {
    const scale = this.depth === 'quick' ? 0.15 : 0.35;
    return new Promise(resolve => setTimeout(resolve, ms * scale));
  }

  getTimeString() {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  }
}
