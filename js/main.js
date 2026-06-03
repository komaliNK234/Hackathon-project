/**
 * AETHERIS AI - MAIN GRID BOOTSTRAPPER
 * Orchestrates views routing, orbits line coordinate draws, suggestion clicks, and exports.
 */

import { topicsLibrary } from './data.js';
import { ResearchSimulation } from './agents.js';
import { renderResearchReport } from './report-viewer.js';
import { initAgentChat } from './agent-chat.js';

// Application State
let currentRun = null;
let library = [];
let activeTheme = 'dark';
let activeTopicMemoryKey = null;

document.addEventListener("DOMContentLoaded", () => {
  bootstrapApp();
});

function bootstrapApp() {
  // 1. Initialize predefined library items
  library = [
    { ...topicsLibrary["bone-degradation"] },
    { ...topicsLibrary["solid-state-batteries"] }
  ];
  
  renderLibraryList();
  renderSuggestions();
  setupEventListeners();
  
  // Initially position SVG connection lines
  setTimeout(updateNodeConnections, 500);
  window.addEventListener('resize', updateNodeConnections);
}

/* ==========================================================================
   ROUTING & VIEW MANAGEMENT
   ========================================================================== */

function switchView(viewId) {
  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("active");
  });
  
  const targetView = document.getElementById(viewId);
  targetView.classList.add("active");
  
  // Close chat sidebar unless in report view
  if (viewId !== "viewReport") {
    document.getElementById("chatSidebar").classList.add("collapsed");
  }

  // Adjust header search context
  const headerContext = document.getElementById("headerContext");
  if (viewId === "viewReport" && library.length > 0) {
    headerContext.innerHTML = `Active Investigation: <strong>${library[0].title}</strong>`;
  } else {
    headerContext.innerHTML = "";
  }
}

/* ==========================================================================
   EVENT BINDINGS & INTERACTIONS
   ========================================================================== */

function setupEventListeners() {
  // Theme Toggle
  document.getElementById("btnToggleTheme").onclick = () => {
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

  // Sidebar toggles
  const btnToggleSidebar = document.getElementById("btnToggleSidebar");
  const appSidebar = document.getElementById("appSidebar");
  btnToggleSidebar.onclick = () => {
    appSidebar.classList.toggle("collapsed");
    setTimeout(updateNodeConnections, 350); // Recalculate orbits after slide transition completes
  };

  // New investigation trigger
  document.getElementById("btnNewRun").onclick = () => {
    switchView("viewDashboard");
    document.getElementById("searchInput").value = "";
    document.getElementById("topicMemoryWidget").classList.add("hidden");
    activeTopicMemoryKey = null;
  };

  // Handle report tabs switches
  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach(btn => {
    btn.onclick = () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const tabId = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.remove("active");
      });
      document.getElementById(tabId).classList.add("active");
    };
  });

  // Sidebar Q&A Chat Toggles
  const btnToggleChatSide = document.getElementById("btnToggleChatSide");
  const chatSidebar = document.getElementById("chatSidebar");
  const btnCloseChat = document.getElementById("btnCloseChat");

  btnToggleChatSide.onclick = () => {
    chatSidebar.classList.toggle("collapsed");
  };

  btnCloseChat.onclick = () => {
    chatSidebar.classList.add("collapsed");
  };

  // Abort Run Trigger
  document.getElementById("btnAbortSimulation").onclick = () => {
    if (currentRun) {
      currentRun.abort();
    }
  };

  // Core Search Form submission
  const searchForm = document.getElementById("searchForm");
  searchForm.onsubmit = (e) => {
    e.preventDefault();
    initiateNewResearchRun(false); // fresh search
  };

  // Check matching history when typing
  const searchInput = document.getElementById("searchInput");
  searchInput.oninput = () => {
    checkForTopicMemory(searchInput.value);
  };

  // Memory widget triggers
  document.getElementById("btnLoadPrevious").onclick = () => {
    if (activeTopicMemoryKey) {
      const match = library.find(item => item.id === activeTopicMemoryKey);
      if (match) {
        loadReportToViewer(match);
      }
    }
  };

  document.getElementById("btnExtendPrevious").onclick = () => {
    initiateNewResearchRun(true); // incremental build
  };

  // Academic HTML Paper Export
  document.getElementById("btnExportMd").onclick = () => {
    if (library.length > 0) {
      const activeReport = library[0]; // Active report is always sorted at library index 0
      const htmlPaper = generateStandaloneHtmlPaper(activeReport);
      const blob = new Blob([htmlPaper], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${activeReport.id}-academic-manuscript.html`;
      a.click();
    }
  };

  // Print Screen triggering
  document.getElementById("btnPrintReport").onclick = () => {
    window.print();
  };

  // 1. Wire up Try Example Chips to copy query to searchInput
  const tryChips = document.querySelectorAll(".try-chip");
  tryChips.forEach(chip => {
    chip.onclick = () => {
      const input = document.getElementById("searchInput");
      if (input) {
        input.value = chip.getAttribute("data-query");
        checkForTopicMemory(input.value);
        input.focus();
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
      const navHistory = document.getElementById("navHistory");
      if (navHistory) navHistory.click();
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
      const appSidebar = document.getElementById("appSidebar");
      const historySidebar = document.getElementById("historySidebar");
      const appContainer = document.querySelector(".app-container");
      
      const isCollapsed = appSidebar.classList.contains("collapsed") && historySidebar.classList.contains("collapsed");
      
      if (isCollapsed) {
        appSidebar.classList.remove("collapsed");
        historySidebar.classList.remove("collapsed");
        if (appContainer) appContainer.classList.remove("collapsed-right");
        btnFullScreenReport.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg> Wide View`;
      } else {
        appSidebar.classList.add("collapsed");
        historySidebar.classList.add("collapsed");
        if (appContainer) appContainer.classList.add("collapsed-right");
        btnFullScreenReport.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg> Standard View`;
      }
      setTimeout(updateNodeConnections, 350);
    };
  }
}

/* ==========================================================================
   SEARCH & TOPIC MEMORY RECALL SYSTEM
   ========================================================================== */

function checkForTopicMemory(query) {
  const queryLower = query.toLowerCase().trim();
  const widget = document.getElementById("topicMemoryWidget");
  
  if (queryLower.length < 4) {
    widget.classList.add("hidden");
    activeTopicMemoryKey = null;
    return;
  }

  // Look for a close match in library
  const match = library.find(item => {
    return item.title.toLowerCase().includes(queryLower) || 
           item.category.toLowerCase().includes(queryLower) ||
           item.keyword.toLowerCase().includes(queryLower);
  });

  if (match) {
    activeTopicMemoryKey = match.id;
    
    // Fill mini timeline step markers
    const miniTimeline = document.getElementById("memoryTimelineMini");
    miniTimeline.innerHTML = `
      <div class="mini-step completed"><span class="icon-step"></span>Orchestrated Plan</div>
      <div class="mini-step completed"><span class="icon-step"></span>Harvested 14 Sources</div>
      <div class="mini-step completed"><span class="icon-step"></span>Verified ${match.claimsCount} Claims</div>
      <div class="mini-step"><span class="icon-step"></span>Ready for incremental extension</div>
    `;

    document.getElementById("memoryCountText").textContent = `Retrieved Topic Memory: "${match.title}" (Verified ${match.date})`;
    widget.classList.remove("hidden");
  } else {
    widget.classList.add("hidden");
    activeTopicMemoryKey = null;
  }
}

function renderSuggestions() {
  const suggestRow = document.getElementById("suggestionsRow");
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
      input.value = item.query;
      checkForTopicMemory(item.query);
      input.focus();
    };
    suggestRow.appendChild(chip);
  });
}

/* ==========================================================================
   SIMULATION ENGINE ORCHESTRATION
   ========================================================================== */

function initiateNewResearchRun(isIncremental = false) {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  // Clear memory checks widget
  document.getElementById("topicMemoryWidget").classList.add("hidden");

  // Read config settings
  const depth = document.getElementById("searchDepth").value;
  const sourceFocus = document.getElementById("sourceFocus").value;
  const style = document.getElementById("writingStyle").value;

  // Clear live simulation components
  document.getElementById("liveTimeline").innerHTML = "";
  document.getElementById("terminalLogs").innerHTML = "";

  // Switch view to Active Simulation Screen
  switchView("viewSimulation");

  // Define and run simulation
  currentRun = new ResearchSimulation({
    topic: query,
    depth,
    sourceFocus,
    style,
    historyLoaded: isIncremental,
    onProgress: (percent, statusText) => {
      document.getElementById("progressBarPercent").textContent = `${percent}%`;
      document.getElementById("progressBarStatus").textContent = statusText;
      document.getElementById("progressBarFill").style.width = `${percent}%`;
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
      // Add result to library list
      library.unshift(completedReport);
      renderLibraryList();
      
      // Load resulting details to viewer
      loadReportToViewer(completedReport);
      currentRun = null;
    },
    onAbort: () => {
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
  if (agentKey === "lead") prefix = `<span class="timestamp">[${timeStr}]</span> <span class="orch">[ARIA - ORCHESTRATOR]</span> `;
  else if (agentKey === "harv") prefix = `<span class="timestamp">[${timeStr}]</span> <span class="harv">[ATLAS - HARVESTER]</span> `;
  else if (agentKey === "chk") prefix = `<span class="timestamp">[${timeStr}]</span> <span class="chk">[VERITAS - FACT-CHECKER]</span> `;
  else if (agentKey === "syn") prefix = `<span class="timestamp">[${timeStr}]</span> <span class="syn">[SCRIBE - SYNTHESIZER]</span> `;
  else prefix = `<span class="timestamp">[${timeStr}]</span> <span class="system">[SYSTEM]</span> `;

  line.innerHTML = prefix + msg;
  term.appendChild(line);
  
  // Auto Scroll
  term.scrollTop = term.scrollHeight;
}

function appendTimelineItem(step) {
  const timeline = document.getElementById("liveTimeline");
  
  // Find and update the previous active items to 'completed'
  timeline.querySelectorAll(".timeline-item.active").forEach(item => {
    item.classList.remove("active");
    item.classList.add("completed");
    
    // Change inner icon checkmark
    const iconBox = item.querySelector(".timeline-icon-box");
    iconBox.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`;
  });

  // Create new active item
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
  
  // Set badge header text based on step title
  document.getElementById("timelineStepBadge").textContent = step.title;
}

/* ==========================================================================
   ORBITS SVG NODES DRAW COORDINATES MECHANICS
   ========================================================================== */

function updateActiveNodeVisuals(activeNodeName) {
  // Update node CSS active states
  const nodeNames = ['orchestrator', 'harvester', 'verifier', 'synthesizer'];
  nodeNames.forEach(name => {
    const node = document.getElementById(`node${name.charAt(0).toUpperCase() + name.slice(1)}`);
    const line = document.getElementById(`line${name.substring(0,4).charAt(0).toUpperCase() + name.substring(0,4).slice(1)}ToHub`);
    
    if (name === activeNodeName) {
      node.classList.add("active");
      if (line) line.classList.add("active");
    } else {
      node.classList.remove("active");
      if (line) line.classList.remove("active");
    }
  });

  updateNodeConnections();
}

function updateNodeConnections() {
  const container = document.querySelector(".nodes-container");
  if (!container || container.offsetParent === null) return; // Node container is hidden in other views
  
  const hub = document.getElementById("nodeHub");
  const orchestrator = document.getElementById("nodeOrchestrator");
  const harvester = document.getElementById("nodeHarvester");
  const verifier = document.getElementById("nodeVerifier");
  const synthesizer = document.getElementById("nodeSynthesizer");

  const hubRect = hub.getBoundingClientRect();
  const cRect = container.getBoundingClientRect();

  // Coordinates relative to nodes-container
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

/* ==========================================================================
   REPORT DISPATCHER & LIBRARY CONTROLLERS
   ========================================================================== */

function loadReportToViewer(report) {
  // Render report details
  renderResearchReport(report);
  
  // Boot chat module mapped to this report
  initAgentChat(report);

  // Switch tabs to first pane
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(t => t.classList.remove("active"));
  tabs[0].classList.add("active");

  document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
  document.getElementById("tabOverview").classList.add("active");

  // Change view
  switchView("viewReport");
  
  // Re-highlight active in library
  const libItems = document.querySelectorAll(".library-item");
  libItems.forEach(item => {
    if (item.getAttribute("data-id") === report.id) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

function renderLibraryList() {
  const libList = document.getElementById("libraryList");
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

/**
 * Generates a self-contained, publication-ready Academic HTML document
 * with custom margins, standard serifs, abstract styling, and APA table borders.
 */
function generateStandaloneHtmlPaper(report) {
  const parsedContent = parseMarkdownForPaper(report.manuscript, report.sources);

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
      font-size: 10.5pt;
      line-height: 1.4;
      text-align: left;
    }
    table th, table td {
      padding: 6px 10px;
      vertical-align: top;
      border: none;
    }
    table thead th {
      border-top: 1.5px solid #111111;
      border-bottom: 1.5px solid #111111;
      font-weight: bold;
      text-align: left;
    }
    table tbody tr:last-child td {
      border-bottom: 1.5px solid #111111;
    }
    
    p.no-indent + table {
      margin-top: 8px;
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
    if (trimmed.startsWith("<h2>") || trimmed.startsWith("<h3>") || trimmed.startsWith("<pre>") || trimmed.startsWith("<table") || trimmed.startsWith("<p class=")) {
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
      if (prev.startsWith("##") || prev.startsWith("###") || prev.endsWith("</table>") || prev.endsWith("</pre>")) {
        useIndent = false;
      }
    }
    
    const className = useIndent ? "" : ' class="no-indent"';
    return `<p${className}>${trimmed.replace(/\n/g, "<br>")}</p>`;
  });

  return formattedParagraphs.join("");
}
