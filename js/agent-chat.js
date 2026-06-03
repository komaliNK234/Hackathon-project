/**
 * AETHERIS AGENT CONTEXTUAL CHAT
 * SIMULATES direct collaboration with individual specialist agents regarding the current report.
 */

let activeReport = null;

const agentPersonas = {
  lead: {
    name: "Aria (Lead Orchestrator)",
    avatar: "A",
    className: "orchestrator",
    greeting: "Hello, I am Aria, the Research Director. I coordinate our team, construct investigation outlines, and ensure all sub-tasks complete in minutes. How can I help clarify our structural goals?"
  },
  harvester: {
    name: "Atlas (Web Harvester)",
    avatar: "H",
    className: "harvester",
    greeting: "Hi there! I am Atlas, the Web Harvester. I scan databases, crawl academic libraries, and scrape relevant publications. Ask me regarding the URLs, PDF archives, or publishers we harvested."
  },
  verifier: {
    name: "Veritas (Fact-Checker)",
    avatar: "V",
    className: "verifier",
    greeting: "Greetings. I am Veritas, the Fact-Checker. I verify all scientific assertions against consensus registries and flag exaggerations or errors. Let me know if you would like audit details on any claims."
  },
  synthesizer: {
    name: "Scribe (Lead Writer)",
    avatar: "S",
    className: "synthesizer",
    greeting: "Hello, I am Scribe, the Synthesizer. I weave verified statements into copy-ready manuscripts with proper formatting. Ask me about the Wnt models, equations, or bibliography citations!"
  }
};

export function initAgentChat(reportData) {
  activeReport = reportData;
  
  const chatMessages = document.getElementById("chatMessages");
  const agentSelect = document.getElementById("chatAgentSelect");
  
  // Clear chat logs and reset with the current agent's greeting
  chatMessages.innerHTML = "";
  switchAgentPersona(agentSelect.value);

  // Setup form submission
  const chatForm = document.getElementById("chatForm");
  chatForm.onsubmit = (e) => {
    e.preventDefault();
    handleUserMessage();
  };

  // Setup quick prompt clicks
  const quickPrompts = document.getElementById("chatQuickPrompts");
  quickPrompts.querySelectorAll(".chip-prompt").forEach(chip => {
    chip.onclick = () => {
      submitUserQuery(chip.getAttribute("data-prompt") || chip.textContent);
    };
  });

  // Re-greet on changing agent selector
  agentSelect.onchange = () => {
    switchAgentPersona(agentSelect.value);
  };
}

function switchAgentPersona(personaKey) {
  const chatMessages = document.getElementById("chatMessages");
  const persona = agentPersonas[personaKey];
  if (!persona) return;
  
  // Add a special systems transition notification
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
  // 1. Render user bubble
  appendUserBubble(queryText);
  
  // 2. Render typing indicator bubble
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

  // 3. Generate contextual response after a minor realistic typing delay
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

/**
 * Advanced Contextual Answer Synthesizer
 * Formulates response based on active report facts, claims verified, and selected persona boundaries.
 */
function generateAgentResponse(personaKey, query) {
  if (!activeReport) {
    return "Please run or load a research report first so I have contextual sources to read.";
  }

  const queryLower = query.toLowerCase();
  const keyword = activeReport.keyword;
  
  // Custom check for citations reference queries (e.g. [1], source 1, claim 1)
  if (queryLower.includes("claim 1") || queryLower.includes("first claim")) {
    const claim1 = activeReport.ledger[0];
    if (personaKey === "verifier") {
      return `Veritas fact-checking claim 1: "${claim1.claim}". Our indexed references (${claim1.sources.join(", ")}) confirm: "${claim1.assertion}". I validated this with zero contradictions. Details: ${claim1.details}`;
    }
    if (personaKey === "harvester") {
      return `Atlas scrapers checked claim 1: I extracted this claim from standard journals in our scraped payload. Let me know if you would like me to retrieve the direct HTTP archive links for these references!`;
    }
    return `Scribe review on claim 1: We successfully structured "${claim1.claim}" inside the manuscript introduction. The mathematical formula details this 34% matrix decay securely, using robust peer-reviewed citation footprints.`;
  }

  if (queryLower.includes("flagged") || queryLower.includes("claim 3") || queryLower.includes("counter-evidence") || queryLower.includes("discrepancy")) {
    const flaggedClaim = activeReport.ledger.find(l => l.status === "Flagged");
    if (flaggedClaim) {
      if (personaKey === "verifier") {
        return `Veritas warning logs: I flagged the assertion regarding "${flaggedClaim.claim}" (${flaggedClaim.sources.join(", ")}). The statement claimed it completely arrested depletion. However, secondary peer-reviewed sources verified it only slowed decay by 42%. We downgraded this to "Flagged" and corrected the manuscript.`;
      }
      if (personaKey === "harvester") {
        return `Atlas harvesting update: I scraped the source logs relating to vibration loading. Veritas flagged this assertion, noting it only decelerates skeletal decay by 42%. I can show you the raw scraped abstracts if needed.`;
      }
      return `Scribe manuscript adjustment: Veritas highlighted a discrepancy in the vibrational therapeutic assertions. I've adjusted the manuscript draft under "Mechanotransduction Rehab" to reflect a realistic 42% stabilization rate rather than complete prevention.`;
    }
    return "All claims on this topic achieved perfect factual agreement. No conflicting statements were flagged during the verification phase.";
  }

  if (queryLower.includes("source [2]") || queryLower.includes("source 2")) {
    const src2 = activeReport.sources[1] || activeReport.sources[0];
    return `Atlas indexing log: Let me review source [2]: "${src2.title}" by ${src2.author}. Our scraping index rated its publisher trust rating at ${src2.trust}%. Abstract details: ${src2.abstract}`;
  }

  if (queryLower.includes("publishing") || queryLower.includes("publish") || queryLower.includes("readiness")) {
    const checklistStr = activeReport.readiness.map(r => `• ${r.name}: **${r.val}**`).join("<br>");
    return `Aria coordination update: Regarding publishing readiness for **"${activeReport.title}"**: Veritas and Scribe conducted a complete audit. Here is the matrix:<br>${checklistStr}<br>The document meets high scientific rigor and is structured correctly to proceed with drafting submission journals.`;
  }

  // Fallback replies tailored specifically to topics using keywords
  if (personaKey === "lead") {
    return `Aria reporting: I've successfully coordinated the harvesting and analysis paths for "${activeReport.title}". Atlas indexed the sources and Veritas completed fact-checking. We saved you hours of manual reading. Do you want to adjust the focus area or deep-scrapes intensity next?`;
  }

  if (personaKey === "harvester") {
    return `Atlas scraping log: I've indexed ${activeReport.sources.length} primary references for "${keyword}" under the category "${activeReport.category}". All pages have been parsed and their abstracts extracted. What publication details can I query for you?`;
  }
  
  if (personaKey === "verifier") {
    return `Veritas verification report: The topic "${keyword}" has been vetted across our bibliography indexes. Average publisher authority matches ${activeReport.avgTrust}%. We identified ${activeReport.claimsCount} specific assertions, verifying ${activeReport.claimsVerified} of them. Is there any particular factual correlation you would like to test?`;
  }
  
  // Synthesizer default
  return `Scribe drafting notes: I've compiled our facts on "${keyword}" into a polished, citation-backed layout. The paper features properly structured headers, bulleted takeaways, and exact mathematical curves. I can provide copy-ready extracts or elaborate on any specific section. What would you like to review further?`;
}
