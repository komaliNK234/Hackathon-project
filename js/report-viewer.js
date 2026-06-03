/**
 * AETHERIS REPORT VIEWER COMPONENT
 * Renders tab views, credibility arc gauges, audits tables, and positions hover tooltips.
 */

export function renderResearchReport(reportData) {
  // Set basic details
  document.getElementById("reportCategory").textContent = reportData.category;
  document.getElementById("reportTitle").textContent = reportData.title;
  document.getElementById("reportDate").textContent = reportData.date;
  document.getElementById("reportSourceCount").textContent = `${reportData.sources.length} Verified Sources`;
  document.getElementById("reportConfidenceText").textContent = `${reportData.confidence}% Factual Integrity`;
  
  // Set Executive Overview summary
  document.getElementById("reportSummaryPara").textContent = reportData.summary;
  
  // Render Key Takeaways
  const takeawaysList = document.getElementById("keyTakeawaysList");
  takeawaysList.innerHTML = "";
  reportData.takeaways.forEach(takeaway => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${takeaway.title}</strong>${takeaway.description}`;
    takeawaysList.appendChild(li);
  });

  // Render Credibility Score Gauge (SVG Arc)
  // Radius of the circle is 40, circumference is 2 * Math.PI * 40 ≈ 251.2
  const gaugePercent = reportData.confidence;
  const strokeDashoffset = 251.2 - (251.2 * gaugePercent) / 100;
  
  const gaugeCircleFill = document.getElementById("gaugeCircleFill");
  gaugeCircleFill.style.strokeDashoffset = strokeDashoffset;
  
  // Color code the gauge color based on confidence
  if (gaugePercent >= 90) {
    gaugeCircleFill.style.stroke = "var(--success)";
  } else if (gaugePercent >= 75) {
    gaugeCircleFill.style.stroke = "var(--warning)";
  } else {
    gaugeCircleFill.style.stroke = "var(--danger)";
  }

  document.getElementById("gaugePercentText").textContent = `${gaugePercent}%`;

  // Render Gauge stats counters
  document.getElementById("statClaimsChecked").textContent = reportData.claimsCount;
  document.getElementById("statClaimsVerified").textContent = reportData.claimsVerified;
  document.getElementById("statClaimsFlagged").textContent = reportData.claimsFlagged;
  
  // Render Publishing Readiness checklist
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

  // Render Fact Audit Ledger Table
  const ledgerBody = document.getElementById("ledgerTableBody");
  ledgerBody.innerHTML = "";
  reportData.ledger.forEach(item => {
    const tr = document.createElement("tr");
    
    // Status pill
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

  // Render Bibliography & Sources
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

  // RENDER DYNAMIC MANUSCRIPT WITH CITATIONS HOVER
  const manuscriptContent = document.getElementById("manuscriptContent");
  manuscriptContent.innerHTML = parseMarkdown(reportData.manuscript, reportData.sources);

  // Setup citation footnote hover mechanics
  setupCitationTooltips(reportData.sources);
}

/**
 * Tiny robust Markdown to HTML compiler supporting sections, bullets, blocks, and citation tags.
 */
function parseMarkdown(mdText, sources) {
  let html = mdText;
  
  // Format code blocks
  html = html.replace(/```([\s\S]*?)```/g, (match, code) => {
    return `<pre style="background: var(--bg-terminal); color: hsl(150, 75%, 65%); padding: 16px; border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 12.5px; margin-bottom: 16px; overflow-x: auto; border: 1px solid var(--border-color);">${code.trim()}</pre>`;
  });

  // Format headers
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  
  // Format bold text
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Format citations footnotes references (e.g. [1] or [1, 2] or [1, 2, 3])
  html = html.replace(/\[([0-9,\s]+)\]/g, (match, contents) => {
    // split by comma if multiple citation indices exist
    const refs = contents.split(',').map(r => r.trim());
    return refs.map(refNum => {
      const refKey = `[${refNum}]`;
      const exists = sources.some(s => s.id === refKey);
      if (exists) {
        return `<span class="citation-ref" data-ref="${refKey}">${refNum}</span>`;
      }
      return match; // Fallback
    }).join(", ");
  });

  // Split double newlines to paragraph tags, skipping around headers
  const paragraphs = html.split(/\n\n+/);
  const formattedParagraphs = paragraphs.map(p => {
    const trimmed = p.trim();
    if (trimmed.startsWith("<h2>") || trimmed.startsWith("<h3>") || trimmed.startsWith("<pre>")) {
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
      return `<ol style="margin-bottom:16px; padding-left:20px; color:var(--text-secondary);">${listItems}</ol>`;
    }
    return `<p>${trimmed.replace(/\n/g, "<br>")}</p>`;
  });

  return formattedParagraphs.join("");
}

/**
 * Registers events for hovering over citation references to show dynamic details panels.
 */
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

      // Populate tooltip card details
      tooltipRef.textContent = `Source ${refId}`;
      tooltipTitle.textContent = sourceInfo.title;
      tooltipAuthor.textContent = sourceInfo.author;
      tooltipTrust.textContent = `${sourceInfo.trust}%`;
      tooltipAbstract.textContent = sourceInfo.abstract;
      tooltipLink.href = sourceInfo.link;

      // Adjust badge
      if (sourceInfo.trust >= 95) {
        tooltipBadge.textContent = "Verified Peer-Reviewed";
        tooltipBadge.className = "reliability-badge badge-success";
      } else {
        tooltipBadge.textContent = "Consensus Confirmed";
        tooltipBadge.className = "reliability-badge badge-warning";
      }

      // Calculate placement position absolute to viewport
      const rect = ref.getBoundingClientRect();
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      // Center horizontally below or above the citation
      const tooltipWidth = 320;
      let left = rect.left + scrollLeft + (rect.width / 2) - (tooltipWidth / 2);
      
      // Keep tooltip inside screen margins
      if (left < 10) left = 10;
      if (left + tooltipWidth > window.innerWidth - 10) {
        left = window.innerWidth - tooltipWidth - 10;
      }

      // Position tooltip above the citation if it fits, else below
      const tooltipHeight = 200; // estimated
      let top = rect.top + scrollTop - tooltipHeight - 10;
      if (rect.top < tooltipHeight + 20) {
        top = rect.bottom + scrollTop + 8; // place below
      }

      tooltipCard.style.left = `${left}px`;
      tooltipCard.style.top = `${top}px`;
      tooltipCard.classList.remove("hidden");
    });

    ref.addEventListener("mouseleave", () => {
      tooltipCard.classList.add("hidden");
    });
  });

  // Keep tooltip open if mouse enters the tooltip itself
  tooltipCard.addEventListener("mouseenter", () => {
    tooltipCard.classList.remove("hidden");
  });
  
  tooltipCard.addEventListener("mouseleave", () => {
    tooltipCard.classList.add("hidden");
  });
}
