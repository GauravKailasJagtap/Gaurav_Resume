/**
 * Gaurav Jagtap — Interactive PCB & Datasheet Resume Controller
 * --------------------------------------------------------------------------
 * Pure vanilla JS consuming window.RESUME_DATA (data.js).
 * Designed to run 100% locally under file:// without build steps or fetch().
 */

(function () {
  "use strict";

  var DATA = window.RESUME_DATA;
  if (!DATA) {
    return;
  }

  var state = {
    theme: document.documentElement.getAttribute("data-theme") || "dark",
    activeCategory: "All",
    activeSkill: null,
    drawerOpen: {},
    activeModalIndex: null,
    lastFocusedElement: null
  };

  // Initialize default drawer expansion from data.js
  DATA.experience.forEach(function (item) {
    state.drawerOpen[item.id] = Boolean(item.defaultExpanded);
  });

  // ========================================================================
  // Helpers & Utilities
  // ========================================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function calculateExperience(startDateStr) {
    var start = new Date(startDateStr);
    var now = new Date();
    if (isNaN(start.getTime())) {
      return { years: 5, months: 0, display: "5+ Years" };
    }
    var totalMonths =
      (now.getFullYear() - start.getFullYear()) * 12 +
      (now.getMonth() - start.getMonth());
    if (now.getDate() < start.getDate()) {
      totalMonths -= 1;
    }
    totalMonths = Math.max(0, totalMonths);
    var years = Math.floor(totalMonths / 12);
    var months = totalMonths % 12;
    return {
      years: years,
      months: months,
      display: years + "+ Years"
    };
  }

  function getIconSvg(name) {
    var icons = {
      mail: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
      phone: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
      pin: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
      copy: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>',
      check: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
      chevron: '<svg class="drawer-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>',
      sun: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>',
      moon: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',
      linkedin: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
      github: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>',
      external: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>'
    };
    return icons[name] || "";
  }

  // ========================================================================
  // Custom Inline SVG Graphics (IC Package, Certifications, Architecture Blocks)
  // ========================================================================
  function getHeroSiliconPackageSVG() {
    return (
      '<svg class="chip-die-svg" viewBox="0 0 260 220" role="img" aria-label="GJ-SAE QFN Semiconductor Package Graphic">' +
      '  <defs>' +
      '    <linearGradient id="dieGrad" x1="0" y1="0" x2="1" y2="1">' +
      '      <stop offset="0%" stop-color="currentColor" stop-opacity="0.06"/>' +
      '      <stop offset="100%" stop-color="currentColor" stop-opacity="0.01"/>' +
      '    </linearGradient>' +
      '  </defs>' +
      '  <!-- Outer Routing Fanout Leads -->' +
      '  <g class="svg-stroke-cyan" stroke-width="1.6" fill="none" opacity="0.65">' +
      '    <path d="M72 30 L72 14 L56 14"/><path d="M100 30 L100 10"/><path d="M130 30 L130 10"/><path d="M160 30 L160 10"/><path d="M188 30 L188 14 L204 14"/>' +
      '    <path d="M72 190 L72 206 L56 206"/><path d="M100 190 L100 210"/><path d="M130 190 L130 210"/><path d="M160 190 L160 210"/><path d="M188 190 L188 206 L204 206"/>' +
      '    <path d="M48 64 L26 64 L16 54"/><path d="M48 92 L22 92"/><path d="M48 128 L22 128"/><path d="M48 156 L26 156 L16 166"/>' +
      '    <path d="M212 64 L234 64 L244 54"/><path d="M212 92 L238 92"/><path d="M212 128 L238 128"/><path d="M212 156 L234 156 L244 166"/>' +
      '  </g>' +
      '  <!-- Via Pads at Lead Ends -->' +
      '  <g class="svg-fill-gold">' +
      '    <circle cx="56" cy="14" r="3"/><circle cx="100" cy="10" r="3"/><circle cx="160" cy="10" r="3"/><circle cx="204" cy="14" r="3"/>' +
      '    <circle cx="56" cy="206" r="3"/><circle cx="130" cy="210" r="3"/><circle cx="204" cy="206" r="3"/>' +
      '    <circle cx="16" cy="54" r="3"/><circle cx="22" cy="92" r="3"/><circle cx="16" cy="166" r="3"/>' +
      '    <circle cx="244" cy="54" r="3"/><circle cx="238" cy="128" r="3"/><circle cx="244" cy="166" r="3"/>' +
      '  </g>' +
      '  <!-- QFN Package Body -->' +
      '  <rect x="48" y="34" width="164" height="152" rx="10" class="svg-box-surface" stroke-width="2"/>' +
      '  <!-- Copper Gold Pin Pads -->' +
      '  <g class="svg-fill-gold">' +
      '    <rect x="67" y="29" width="10" height="7" rx="1"/><rect x="95" y="29" width="10" height="7" rx="1"/><rect x="125" y="29" width="10" height="7" rx="1"/><rect x="155" y="29" width="10" height="7" rx="1"/><rect x="183" y="29" width="10" height="7" rx="1"/>' +
      '    <rect x="67" y="184" width="10" height="7" rx="1"/><rect x="95" y="184" width="10" height="7" rx="1"/><rect x="125" y="184" width="10" height="7" rx="1"/><rect x="155" y="184" width="10" height="7" rx="1"/><rect x="183" y="184" width="10" height="7" rx="1"/>' +
      '    <rect x="43" y="59" width="7" height="10" rx="1"/><rect x="43" y="87" width="7" height="10" rx="1"/><rect x="43" y="123" width="7" height="10" rx="1"/><rect x="43" y="151" width="7" height="10" rx="1"/>' +
      '    <rect x="210" y="59" width="7" height="10" rx="1"/><rect x="210" y="87" width="7" height="10" rx="1"/><rect x="210" y="123" width="7" height="10" rx="1"/><rect x="210" y="151" width="7" height="10" rx="1"/>' +
      '  </g>' +
      '  <!-- Pin 1 Fiducial -->' +
      '  <circle cx="64" cy="50" r="4.5" class="svg-fill-cyan"/>' +
      '  <!-- Inner Silicon Die -->' +
      '  <rect x="74" y="58" width="112" height="104" rx="6" class="svg-box-cyan" stroke-width="1.6"/>' +
      '  <text x="130" y="101" text-anchor="middle" font-size="23" font-weight="800" class="svg-diagram-text">GJ // SAE</text>' +
      '  <text x="130" y="121" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-fill-cyan">PSoC™ • ARM® • PCB</text>' +
      '  <line x1="88" y1="132" x2="172" y2="132" class="svg-stroke-gold" stroke-width="1" stroke-dasharray="3 3"/>' +
      '  <text x="130" y="147" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">PDN • POWER • FW</text>' +
      '</svg>'
    );
  }

  function getAchievementBadgeSVG(type) {
    if (type === "facilitator") {
      return (
        '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '  <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" class="svg-box-gold" stroke-width="2"/>' +
        '  <circle cx="32" cy="32" r="14" class="svg-stroke-gold" stroke-width="1.6" stroke-dasharray="4 2"/>' +
        '  <circle cx="32" cy="18" r="3" class="svg-fill-gold"/>' +
        '  <circle cx="20" cy="39" r="3" class="svg-fill-cyan"/>' +
        '  <circle cx="44" cy="39" r="3" class="svg-fill-emerald"/>' +
        '  <path d="M32 21 L22 37 M32 21 L42 37 M23 39 L41 39" class="svg-stroke-gold" stroke-width="1.5"/>' +
        '  <circle cx="32" cy="32" r="4" class="svg-fill-gold"/>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
      '  <rect x="10" y="10" width="44" height="44" rx="8" class="svg-box-gold" stroke-width="2"/>' +
      '  <path d="M18 22 H28 L34 28 H46" class="svg-stroke-gold" stroke-width="2" stroke-linecap="round"/>' +
      '  <path d="M18 42 H30 L36 36 H46" class="svg-stroke-cyan" stroke-width="2" stroke-linecap="round"/>' +
      '  <circle cx="18" cy="22" r="3" class="svg-fill-gold"/>' +
      '  <circle cx="46" cy="28" r="3" class="svg-fill-gold"/>' +
      '  <circle cx="18" cy="42" r="3" class="svg-fill-cyan"/>' +
      '  <circle cx="46" cy="36" r="3" class="svg-fill-cyan"/>' +
      '  <rect x="27" y="27" width="10" height="10" rx="2" class="svg-box-surface" stroke-width="1.6"/>' +
      '</svg>'
    );
  }

  function getArchitectureDiagramSVG(diagramKey) {
    var gridDefs =
      '<defs>' +
      '  <marker id="arrCyan-' + diagramKey + '" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">' +
      '    <path d="M0,0 L0,6 L7,3 z" class="svg-fill-cyan"/>' +
      '  </marker>' +
      '  <marker id="arrGold-' + diagramKey + '" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">' +
      '    <path d="M0,0 L0,6 L7,3 z" class="svg-fill-gold"/>' +
      '  </marker>' +
      '  <marker id="arrEmerald-' + diagramKey + '" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">' +
      '    <path d="M0,0 L0,6 L7,3 z" class="svg-fill-emerald"/>' +
      '  </marker>' +
      '</defs>';

    if (diagramKey === "psoc") {
      return (
        '<svg viewBox="0 0 760 330" role="img" aria-label="Infineon PSoC System Enablement Block Diagram">' +
        gridDefs +
        '<text x="18" y="24" font-size="11" font-weight="700" class="svg-fill-gold">FIG 1.0 // INFINEON PSoC™ TECHNICAL MARKETING &amp; CUSTOMER ENABLEMENT FLOW</text>' +
        '<!-- Left: Target Market Segments -->' +
        '<rect x="18" y="46" width="190" height="252" rx="8" class="svg-box-surface" stroke-width="1.5"/>' +
        '<text x="113" y="68" text-anchor="middle" font-size="11" font-weight="700" class="svg-diagram-text">TARGET MARKETS</text>' +
        '<rect x="34" y="84" width="158" height="54" rx="6" class="svg-box-cyan" stroke-width="1.3"/>' +
        '<text x="113" y="107" text-anchor="middle" font-size="11" font-weight="700" class="svg-diagram-text">Industrial Segment</text>' +
        '<text x="113" y="124" text-anchor="middle" font-size="9" class="svg-diagram-muted">Control • Robust I/O</text>' +
        '<rect x="34" y="152" width="158" height="54" rx="6" class="svg-box-emerald" stroke-width="1.3"/>' +
        '<text x="113" y="175" text-anchor="middle" font-size="11" font-weight="700" class="svg-diagram-text">IoT Edge Nodes</text>' +
        '<text x="113" y="192" text-anchor="middle" font-size="9" class="svg-diagram-muted">Low Power • Sensors</text>' +
        '<rect x="34" y="220" width="158" height="54" rx="6" class="svg-box-gold" stroke-width="1.3"/>' +
        '<text x="113" y="243" text-anchor="middle" font-size="11" font-weight="700" class="svg-diagram-text">Consumer Devices</text>' +
        '<text x="113" y="260" text-anchor="middle" font-size="9" class="svg-diagram-muted">Touch / HMI • Smart UI</text>' +
        '<!-- Connectors Left -> Center -->' +
        '<line x1="208" y1="111" x2="258" y2="111" class="svg-stroke-cyan" stroke-width="2" marker-end="url(#arrCyan-psoc)"/>' +
        '<line x1="208" y1="179" x2="258" y2="179" class="svg-stroke-emerald" stroke-width="2" marker-end="url(#arrEmerald-psoc)"/>' +
        '<line x1="208" y1="247" x2="258" y2="247" class="svg-stroke-gold" stroke-width="2" marker-end="url(#arrGold-psoc)"/>' +
        '<!-- Center: Infineon PSoC Core -->' +
        '<rect x="266" y="46" width="234" height="252" rx="10" class="svg-box-cyan" stroke-width="2"/>' +
        '<text x="383" y="72" text-anchor="middle" font-size="13" font-weight="800" class="svg-diagram-text">INFINEON PSoC™ MCU</text>' +
        '<text x="383" y="89" text-anchor="middle" font-size="9.5" class="svg-fill-cyan">HIGH-PERFORMANCE ARCHITECTURE</text>' +
        '<rect x="284" y="104" width="198" height="46" rx="5" class="svg-box-surface" stroke-width="1.3"/>' +
        '<text x="383" y="124" text-anchor="middle" font-size="11" font-weight="700" class="svg-diagram-text">Arm® Cortex®-M Core</text>' +
        '<text x="383" y="140" text-anchor="middle" font-size="9" class="svg-diagram-muted">Embedded-C Firmware &amp; Control</text>' +
        '<rect x="284" y="160" width="198" height="54" rx="5" class="svg-box-surface" stroke-width="1.3"/>' +
        '<text x="383" y="182" text-anchor="middle" font-size="10.5" font-weight="700" class="svg-diagram-text">Programmable Subsystems</text>' +
        '<text x="383" y="199" text-anchor="middle" font-size="9" class="svg-diagram-muted">Analog • Digital • Sensing Blocks</text>' +
        '<rect x="284" y="224" width="198" height="54" rx="5" class="svg-box-surface" stroke-width="1.3"/>' +
        '<text x="383" y="246" text-anchor="middle" font-size="10.5" font-weight="700" class="svg-diagram-text">Serial &amp; System Interfaces</text>' +
        '<text x="383" y="263" text-anchor="middle" font-size="9" class="svg-diagram-muted">UART • I2C • SPI • GPIO</text>' +
        '<!-- Connector Center -> Right -->' +
        '<line x1="500" y1="172" x2="546" y2="172" class="svg-stroke-emerald" stroke-width="2.4" marker-end="url(#arrEmerald-psoc)"/>' +
        '<!-- Right: SAE Enablement Outcome -->' +
        '<rect x="554" y="46" width="188" height="252" rx="8" class="svg-box-surface" stroke-width="1.5"/>' +
        '<text x="648" y="68" text-anchor="middle" font-size="11" font-weight="700" class="svg-fill-emerald">SAE ENABLEMENT</text>' +
        '<rect x="570" y="88" width="156" height="54" rx="6" class="svg-box-surface" stroke-width="1.2"/>' +
        '<text x="648" y="111" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Technical Showcase</text>' +
        '<text x="648" y="128" text-anchor="middle" font-size="8.8" class="svg-diagram-muted">SMD I2C3 TM Promotion</text>' +
        '<rect x="570" y="154" width="156" height="54" rx="6" class="svg-box-surface" stroke-width="1.2"/>' +
        '<text x="648" y="177" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Customer Design-In</text>' +
        '<text x="648" y="194" text-anchor="middle" font-size="8.8" class="svg-diagram-muted">System Solution Guidance</text>' +
        '<rect x="570" y="220" width="156" height="58" rx="6" class="svg-box-emerald" stroke-width="1.4"/>' +
        '<text x="648" y="244" text-anchor="middle" font-size="10.5" font-weight="700" class="svg-diagram-text">Faster Dev Cycles</text>' +
        '<text x="648" y="262" text-anchor="middle" font-size="8.8" class="svg-diagram-muted">Accelerated Time-to-Market</text>' +
        '</svg>'
      );
    }

    if (diagramKey === "winning-combo") {
      return (
        '<svg viewBox="0 0 760 330" role="img" aria-label="Renesas Monthly Winning Combo Architecture Diagram">' +
        gridDefs +
        '<text x="18" y="24" font-size="11" font-weight="700" class="svg-fill-gold">FIG 2.0 // RENESAS MONTHLY "WINNING COMBO" (WC) — MS VISIO SYSTEM ARCHITECTURE</text>' +
        '<!-- Top Power Domain -->' +
        '<rect x="18" y="42" width="724" height="74" rx="8" class="svg-box-gold" stroke-width="1.5"/>' +
        '<text x="34" y="61" font-size="10" font-weight="700" class="svg-fill-gold">POWER MANAGEMENT SUBSYSTEM</text>' +
        '<rect x="34" y="70" width="142" height="34" rx="5" class="svg-box-surface" stroke-width="1.2"/>' +
        '<text x="105" y="91" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">DC / Battery Input</text>' +
        '<line x1="176" y1="87" x2="212" y2="87" class="svg-stroke-gold" stroke-width="2" marker-end="url(#arrGold-winning-combo)"/>' +
        '<rect x="220" y="70" width="236" height="34" rx="5" class="svg-box-surface" stroke-width="1.2"/>' +
        '<text x="338" y="91" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Buck / Boost + ORing + Load Switch</text>' +
        '<line x1="456" y1="87" x2="492" y2="87" class="svg-stroke-gold" stroke-width="2" marker-end="url(#arrGold-winning-combo)"/>' +
        '<rect x="500" y="70" width="224" height="34" rx="5" class="svg-box-surface" stroke-width="1.2"/>' +
        '<text x="612" y="91" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Low-Noise LDO Sensor Rails</text>' +
        '<!-- Vertical Power Drop Lines -->' +
        '<line x1="338" y1="116" x2="338" y2="146" class="svg-stroke-gold" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrGold-winning-combo)"/>' +
        '<line x1="612" y1="116" x2="612" y2="146" class="svg-stroke-gold" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrGold-winning-combo)"/>' +
        '<line x1="120" y1="116" x2="120" y2="146" class="svg-stroke-gold" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrGold-winning-combo)"/>' +
        '<!-- Middle Compute, Mixed-Signal & Sensor Row -->' +
        '<rect x="18" y="154" width="214" height="96" rx="8" class="svg-box-cyan" stroke-width="1.8"/>' +
        '<text x="125" y="179" text-anchor="middle" font-size="12" font-weight="800" class="svg-diagram-text">Renesas RA MCU</text>' +
        '<text x="125" y="198" text-anchor="middle" font-size="9.5" class="svg-diagram-muted">Arm® Cortex®-M Host</text>' +
        '<text x="125" y="216" text-anchor="middle" font-size="9" class="svg-fill-cyan">e² studio • Embedded-C</text>' +
        '<text x="125" y="234" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Pin Map + Firmware Control</text>' +
        '<line x1="232" y1="202" x2="270" y2="202" class="svg-stroke-cyan" stroke-width="2" marker-end="url(#arrCyan-winning-combo)"/>' +
        '<rect x="278" y="154" width="204" height="96" rx="8" class="svg-box-emerald" stroke-width="1.6"/>' +
        '<text x="380" y="179" text-anchor="middle" font-size="11.5" font-weight="800" class="svg-diagram-text">GreenPAK™ ASIC</text>' +
        '<text x="380" y="198" text-anchor="middle" font-size="9.5" class="svg-diagram-muted">Programmable Mixed-Signal</text>' +
        '<text x="380" y="217" text-anchor="middle" font-size="9" class="svg-fill-emerald">Sequencing • Glue Logic</text>' +
        '<text x="380" y="234" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Reset &amp; Timing Supervision</text>' +
        '<line x1="482" y1="202" x2="520" y2="202" class="svg-stroke-cyan" stroke-width="2" marker-end="url(#arrCyan-winning-combo)"/>' +
        '<rect x="528" y="154" width="214" height="96" rx="8" class="svg-box-surface" stroke-width="1.6"/>' +
        '<text x="635" y="179" text-anchor="middle" font-size="11.5" font-weight="800" class="svg-diagram-text">Renesas Sensors</text>' +
        '<text x="635" y="198" text-anchor="middle" font-size="9.5" class="svg-diagram-muted">Portfolio Data Acquisition</text>' +
        '<text x="635" y="217" text-anchor="middle" font-size="9" class="svg-fill-cyan">I2C / UART / Analog Out</text>' +
        '<text x="635" y="234" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">PMOD™ Compatible</text>' +
        '<!-- Bottom Deliverable Strip -->' +
        '<rect x="18" y="268" width="724" height="44" rx="6" class="svg-box-surface" stroke-width="1.3"/>' +
        '<text x="380" y="295" text-anchor="middle" font-size="10.5" font-weight="700" class="svg-diagram-text">MONTHLY DELIVERABLE: MS Visio Technical Block Diagram + Multi-IC Portfolio Integration + Solution Release</text>' +
        '</svg>'
      );
    }

    if (diagramKey === "pmod") {
      return (
        '<svg viewBox="0 0 760 330" role="img" aria-label="Digilent PMOD Sensor Ecosystem Diagram">' +
        gridDefs +
        '<text x="18" y="24" font-size="11" font-weight="700" class="svg-fill-gold">FIG 3.0 // DIGILENT PMOD™ SENSOR ECOSYSTEM (QUICK CONNECT STUDIO — TYPE 2A / 3A / 6A)</text>' +
        '<!-- Left: Renesas Sensor ICs -->' +
        '<rect x="18" y="50" width="166" height="248" rx="8" class="svg-box-surface" stroke-width="1.6"/>' +
        '<text x="101" y="75" text-anchor="middle" font-size="11" font-weight="700" class="svg-diagram-text">RENESAS SENSORS</text>' +
        '<rect x="32" y="94" width="138" height="48" rx="5" class="svg-box-emerald" stroke-width="1.2"/>' +
        '<text x="101" y="116" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Sensor Silicon</text>' +
        '<text x="101" y="132" text-anchor="middle" font-size="8.8" class="svg-diagram-muted">VCC • GND • Signal Pins</text>' +
        '<rect x="32" y="156" width="138" height="56" rx="5" class="svg-box-surface" stroke-width="1.2"/>' +
        '<text x="101" y="180" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-diagram-text">Altium PCB Carrier</text>' +
        '<text x="101" y="197" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Decoupling &amp; Pull-Ups</text>' +
        '<rect x="32" y="226" width="138" height="52" rx="5" class="svg-box-gold" stroke-width="1.2"/>' +
        '<text x="101" y="249" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-diagram-text">Quick Connect</text>' +
        '<text x="101" y="265" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Modular Standard</text>' +
        '<!-- Bus Lines Sensor -> PMOD -->' +
        '<line x1="184" y1="96" x2="236" y2="96" class="svg-stroke-cyan" stroke-width="2" marker-end="url(#arrCyan-pmod)"/>' +
        '<line x1="184" y1="176" x2="236" y2="176" class="svg-stroke-gold" stroke-width="2" marker-end="url(#arrGold-pmod)"/>' +
        '<line x1="184" y1="256" x2="236" y2="256" class="svg-stroke-emerald" stroke-width="2" marker-end="url(#arrEmerald-pmod)"/>' +
        '<!-- Center: Three PMOD Standard Connectors -->' +
        '<rect x="244" y="50" width="268" height="72" rx="7" class="svg-box-cyan" stroke-width="1.5"/>' +
        '<text x="260" y="72" font-size="11" font-weight="800" class="svg-diagram-text">PMOD™ TYPE 2A (Expanded SPI)</text>' +
        '<text x="260" y="92" font-size="9" class="svg-diagram-muted">Pins 1-6: CS | MOSI | MISO | SCK | GND | VCC</text>' +
        '<text x="260" y="108" font-size="9" class="svg-fill-cyan">Pins 7-12: INT | RST | GPIO | NC | GND | VCC</text>' +
        '<rect x="244" y="138" width="268" height="72" rx="7" class="svg-box-gold" stroke-width="1.5"/>' +
        '<text x="260" y="160" font-size="11" font-weight="800" class="svg-diagram-text">PMOD™ TYPE 3A (Expanded UART)</text>' +
        '<text x="260" y="180" font-size="9" class="svg-diagram-muted">Pins 1-6: CTS | TXD | RXD | RTS | GND | VCC</text>' +
        '<text x="260" y="196" font-size="9" class="svg-fill-gold">Pins 7-12: INT | RST | GPIO | NC | GND | VCC</text>' +
        '<rect x="244" y="226" width="268" height="72" rx="7" class="svg-box-emerald" stroke-width="1.5"/>' +
        '<text x="260" y="248" font-size="11" font-weight="800" class="svg-diagram-text">PMOD™ TYPE 6A (Dual I2C)</text>' +
        '<text x="260" y="268" font-size="9" class="svg-diagram-muted">Pins 1-6: INT | RST | SCL1 | SDA1 | GND | VCC</text>' +
        '<text x="260" y="284" font-size="9" class="svg-fill-emerald">Pins 7-12: GPIO | NC | SCL2 | SDA2 | GND | VCC</text>' +
        '<!-- Bus Lines PMOD -> Host MCU -->' +
        '<line x1="512" y1="86" x2="554" y2="128" class="svg-stroke-cyan" stroke-width="2" marker-end="url(#arrCyan-pmod)"/>' +
        '<line x1="512" y1="174" x2="554" y2="174" class="svg-stroke-gold" stroke-width="2" marker-end="url(#arrGold-pmod)"/>' +
        '<line x1="512" y1="262" x2="554" y2="220" class="svg-stroke-emerald" stroke-width="2" marker-end="url(#arrEmerald-pmod)"/>' +
        '<!-- Right: Host MCU Evaluation -->' +
        '<rect x="562" y="68" width="180" height="212" rx="9" class="svg-box-surface" stroke-width="1.8"/>' +
        '<text x="652" y="96" text-anchor="middle" font-size="11.5" font-weight="800" class="svg-diagram-text">HOST MCU BOARD</text>' +
        '<rect x="578" y="114" width="148" height="48" rx="5" class="svg-box-cyan" stroke-width="1.2"/>' +
        '<text x="652" y="135" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Renesas RA / STM32</text>' +
        '<text x="652" y="151" text-anchor="middle" font-size="8.6" class="svg-diagram-muted">Arm® Cortex®-M MCU</text>' +
        '<rect x="578" y="176" width="148" height="44" rx="5" class="svg-box-surface" stroke-width="1.2"/>' +
        '<text x="652" y="196" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-diagram-text">Embedded-C Drivers</text>' +
        '<text x="652" y="211" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">e² studio / STM32CubeIDE</text>' +
        '<text x="652" y="252" text-anchor="middle" font-size="9" font-weight="700" class="svg-fill-emerald">Plug &amp; Play Validation</text>' +
        '</svg>'
      );
    }

    // power-pdn
    return (
      '<svg viewBox="0 0 760 330" role="img" aria-label="Power Architecture, PDN and GreenPAK PoC Diagram">' +
      gridDefs +
      '<text x="18" y="24" font-size="11" font-weight="700" class="svg-fill-gold">FIG 4.0 // POWER TREE ARCHITECTURE, GREENPAK™ ASIC &amp; ALTIUM PDN BRING-UP FLOW</text>' +
      '<!-- Top: Power Tree -->' +
      '<rect x="18" y="42" width="724" height="148" rx="8" class="svg-box-surface" stroke-width="1.5"/>' +
      '<text x="34" y="62" font-size="10" font-weight="700" class="svg-fill-gold">POWER SUPPLY &amp; MIXED-SIGNAL ARCHITECTURE</text>' +
      '<rect x="34" y="82" width="106" height="54" rx="6" class="svg-box-gold" stroke-width="1.3"/>' +
      '<text x="87" y="106" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">VIN / Dual Src</text>' +
      '<text x="87" y="122" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Primary Supply</text>' +
      '<line x1="140" y1="109" x2="168" y2="109" class="svg-stroke-gold" stroke-width="2" marker-end="url(#arrGold-power-pdn)"/>' +
      '<rect x="176" y="82" width="124" height="54" rx="6" class="svg-box-gold" stroke-width="1.3"/>' +
      '<text x="238" y="105" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">ORing + Load Sw</text>' +
      '<text x="238" y="122" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Reverse / Slew Ctrl</text>' +
      '<line x1="300" y1="109" x2="334" y2="88" class="svg-stroke-gold" stroke-width="2" marker-end="url(#arrGold-power-pdn)"/>' +
      '<line x1="300" y1="109" x2="334" y2="136" class="svg-stroke-gold" stroke-width="2" marker-end="url(#arrGold-power-pdn)"/>' +
      '<rect x="342" y="66" width="152" height="44" rx="6" class="svg-box-cyan" stroke-width="1.3"/>' +
      '<text x="418" y="86" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Buck Switcher</text>' +
      '<text x="418" y="101" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">High-Eff Core Rail</text>' +
      '<rect x="342" y="118" width="152" height="44" rx="6" class="svg-box-cyan" stroke-width="1.3"/>' +
      '<text x="418" y="138" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Boost Switcher</text>' +
      '<text x="418" y="153" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Step-Up Peripheral Rail</text>' +
      '<line x1="494" y1="88" x2="532" y2="88" class="svg-stroke-cyan" stroke-width="2" marker-end="url(#arrCyan-power-pdn)"/>' +
      '<line x1="494" y1="140" x2="532" y2="140" class="svg-stroke-emerald" stroke-width="2" marker-end="url(#arrEmerald-power-pdn)"/>' +
      '<rect x="540" y="66" width="184" height="44" rx="6" class="svg-box-surface" stroke-width="1.3"/>' +
      '<text x="632" y="86" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">Low-Noise LDO Rails</text>' +
      '<text x="632" y="101" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Analog / Sensor Domain</text>' +
      '<rect x="540" y="118" width="184" height="44" rx="6" class="svg-box-emerald" stroke-width="1.4"/>' +
      '<text x="632" y="138" text-anchor="middle" font-size="10" font-weight="700" class="svg-diagram-text">GreenPAK™ ASIC</text>' +
      '<text x="632" y="153" text-anchor="middle" font-size="8.5" class="svg-diagram-muted">Power Seq &amp; Mixed-Signal</text>' +
      '<!-- Bottom: Altium EDA to Board Bring-Up Pipeline -->' +
      '<rect x="18" y="206" width="724" height="106" rx="8" class="svg-box-surface" stroke-width="1.5"/>' +
      '<text x="34" y="227" font-size="10" font-weight="700" class="svg-fill-cyan">ALTIUM DESIGNER END-TO-END PoC EXECUTION PIPELINE</text>' +
      '<rect x="34" y="242" width="122" height="52" rx="5" class="svg-box-surface" stroke-width="1.2"/>' +
      '<text x="95" y="264" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-diagram-text">1. Simulation</text>' +
      '<text x="95" y="280" text-anchor="middle" font-size="8.2" class="svg-diagram-muted">Circuit Verification</text>' +
      '<line x1="156" y1="268" x2="172" y2="268" class="svg-stroke-cyan" stroke-width="1.8" marker-end="url(#arrCyan-power-pdn)"/>' +
      '<rect x="178" y="242" width="126" height="52" rx="5" class="svg-box-surface" stroke-width="1.2"/>' +
      '<text x="241" y="264" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-diagram-text">2. Schematic</text>' +
      '<text x="241" y="280" text-anchor="middle" font-size="8.2" class="svg-diagram-muted">BOM &amp; Pin Mapping</text>' +
      '<line x1="304" y1="268" x2="320" y2="268" class="svg-stroke-cyan" stroke-width="1.8" marker-end="url(#arrCyan-power-pdn)"/>' +
      '<rect x="326" y="242" width="128" height="52" rx="5" class="svg-box-cyan" stroke-width="1.3"/>' +
      '<text x="390" y="264" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-diagram-text">3. PCB &amp; PDN</text>' +
      '<text x="390" y="280" text-anchor="middle" font-size="8.2" class="svg-diagram-muted">Layout &amp; PDN Analysis</text>' +
      '<line x1="454" y1="268" x2="470" y2="268" class="svg-stroke-cyan" stroke-width="1.8" marker-end="url(#arrCyan-power-pdn)"/>' +
      '<rect x="476" y="242" width="120" height="52" rx="5" class="svg-box-surface" stroke-width="1.2"/>' +
      '<text x="536" y="264" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-diagram-text">4. Gerber / Fab</text>' +
      '<text x="536" y="280" text-anchor="middle" font-size="8.2" class="svg-diagram-muted">Vendor Assembly</text>' +
      '<line x1="596" y1="268" x2="612" y2="268" class="svg-stroke-emerald" stroke-width="1.8" marker-end="url(#arrEmerald-power-pdn)"/>' +
      '<rect x="618" y="242" width="108" height="52" rx="5" class="svg-box-emerald" stroke-width="1.4"/>' +
      '<text x="672" y="264" text-anchor="middle" font-size="9.5" font-weight="700" class="svg-diagram-text">5. Bring-Up</text>' +
      '<text x="672" y="280" text-anchor="middle" font-size="8.2" class="svg-diagram-muted">Lab PoC Debug</text>' +
      '</svg>'
    );
  }

  // ========================================================================
  // DOM Rendering Functions
  // ========================================================================
  function renderHeroAndKPIs() {
    var profile = DATA.profile;
    var expCalc = calculateExperience(profile.careerStartDate);

    var headerMonogram = document.getElementById("header-monogram");
    if (headerMonogram) {
      headerMonogram.textContent = profile.monogram;
    }

    var optionalLinksHtml = "";
    if (Array.isArray(profile.links) && profile.links.length > 0) {
      optionalLinksHtml = profile.links
        .map(function (lnk) {
          return (
            '<a class="contact-chip" href="' +
            escapeHtml(lnk.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            getIconSvg(lnk.icon || "external") +
            "<span>" +
            escapeHtml(lnk.label) +
            "</span></a>"
          );
        })
        .join("");
    }

    var heroContent = document.getElementById("hero-content");
    if (heroContent) {
      heroContent.innerHTML =
        '<div class="datasheet-meta-bar">' +
        '  <span class="meta-badge status-active"><span class="status-pulse" aria-hidden="true"></span>' +
        escapeHtml(DATA.meta.statusText) +
        "</span>" +
        '  <span class="meta-badge">' +
        escapeHtml(DATA.meta.docId) +
        " // " +
        escapeHtml(DATA.meta.revision) +
        "</span>" +
        "</div>" +
        '<h1 class="hero-name" id="hero-name">' +
        escapeHtml(profile.name) +
        "</h1>" +
        '<p class="hero-role">' +
        escapeHtml(profile.title) +
        "</p>" +
        '<p class="hero-subtitle">' +
        escapeHtml(profile.subtitle) +
        "</p>" +
        '<p class="hero-summary">' +
        escapeHtml(profile.summary) +
        "</p>" +
        '<div class="hero-contact-bar">' +
        '  <button type="button" class="contact-chip" data-copy="' +
        escapeHtml(profile.email) +
        '" aria-label="Copy email address ' +
        escapeHtml(profile.email) +
        '">' +
        getIconSvg("mail") +
        "<span>" +
        escapeHtml(profile.email) +
        '</span><span class="copy-pill-tag">COPY</span></button>' +
        '  <button type="button" class="contact-chip" data-copy="' +
        escapeHtml(profile.phone) +
        '" aria-label="Copy phone number ' +
        escapeHtml(profile.phone) +
        '">' +
        getIconSvg("phone") +
        "<span>" +
        escapeHtml(profile.phone) +
        '</span><span class="copy-pill-tag">COPY</span></button>' +
        '  <span class="contact-chip contact-chip-static">' +
        getIconSvg("pin") +
        "<span>" +
        escapeHtml(profile.location) +
        "</span></span>" +
        optionalLinksHtml +
        "</div>";
    }

    var chipPanel = document.getElementById("hero-chip-panel");
    if (chipPanel) {
      var avatarBlock = profile.avatarImage
        ? '<img class="chip-avatar-photo" src="' +
          escapeHtml(profile.avatarImage) +
          '" alt="' +
          escapeHtml(profile.name) +
          '" />'
        : getHeroSiliconPackageSVG();

      chipPanel.innerHTML =
        '<div class="chip-panel-head">' +
        "  <span>PKG // QFN-SILICON</span>" +
        "  <span>PIN-1 VERIFIED</span>" +
        "</div>" +
        '<div class="chip-die-svg-wrap">' +
        avatarBlock +
        "</div>" +
        '<div class="chip-spec-table">' +
        '  <div class="chip-spec-row"><span class="chip-spec-key">Current Org</span><span class="chip-spec-val">Infineon Technologies</span></div>' +
        '  <div class="chip-spec-row"><span class="chip-spec-key">Division</span><span class="chip-spec-val">SMD I2C3 TM</span></div>' +
        '  <div class="chip-spec-row"><span class="chip-spec-key">Core Silicon</span><span class="chip-spec-val">PSoC™, RA, STM32, GreenPAK™</span></div>' +
        '  <div class="chip-spec-row"><span class="chip-spec-key">EDA Authority</span><span class="chip-spec-val">Altium APAC Facilitator</span></div>' +
        "</div>";
    }

    var kpiStrip = document.getElementById("kpi-strip");
    if (kpiStrip) {
      kpiStrip.innerHTML = DATA.telemetryKPIs
        .map(function (kpi) {
          var valueText = kpi.isDynamicExperience ? expCalc.display : kpi.value;
          var detailText = kpi.isDynamicExperience
            ? "Aug 2021 – Present (" + expCalc.years + "y " + expCalc.months + "m)"
            : kpi.detail;
          return (
            '<div class="kpi-card">' +
            '  <div class="kpi-value"' +
            (kpi.isDynamicExperience
              ? ' data-count-years="' + expCalc.years + '"'
              : "") +
            ">" +
            escapeHtml(valueText) +
            "</div>" +
            '  <div class="kpi-label">' +
            escapeHtml(kpi.label) +
            "</div>" +
            '  <div class="kpi-detail">' +
            escapeHtml(detailText) +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function renderExperienceSection() {
    var filtersEl = document.getElementById("experience-filters");
    if (filtersEl) {
      filtersEl.innerHTML = DATA.experienceFilters
        .map(function (cat) {
          var isActive = state.activeCategory === cat;
          return (
            '<button type="button" class="filter-pill' +
            (isActive ? " is-active" : "") +
            '" data-filter-category="' +
            escapeHtml(cat) +
            '" aria-pressed="' +
            String(isActive) +
            '">' +
            escapeHtml(cat) +
            "</button>"
          );
        })
        .join("");
    }

    var timelineEl = document.getElementById("experience-timeline");
    if (!timelineEl) return;

    timelineEl.innerHTML = DATA.experience
      .map(function (item) {
        var isOpen = Boolean(state.drawerOpen[item.id]);
        var drawerId = "drawer-" + item.id;
        var tagsHtml = item.badges
          .map(function (tag) {
            return '<span class="spec-tag">' + escapeHtml(tag) + "</span>";
          })
          .join("");

        var highlightsHtml = item.highlights
          .map(function (bullet) {
            return "<li>" + escapeHtml(bullet) + "</li>";
          })
          .join("");

        return (
          '<article class="timeline-item' +
          (item.isCurrent ? " is-current" : "") +
          '" data-exp-id="' +
          escapeHtml(item.id) +
          '">' +
          '  <span class="timeline-node-marker" aria-hidden="true"></span>' +
          '  <div class="timeline-card">' +
          '    <div class="timeline-card-top">' +
          "      <div>" +
          '        <div class="timeline-pin-row">' +
          '          <span class="pin-code-badge">' +
          escapeHtml(item.pinCode) +
          "</span>" +
          '          <span class="matched-badge" hidden>MATCHED SKILL</span>' +
          "        </div>" +
          '        <h3 class="timeline-role">' +
          escapeHtml(item.role) +
          "</h3>" +
          '        <p class="timeline-company">' +
          escapeHtml(item.company) +
          "</p>" +
          '        <p class="timeline-team">' +
          escapeHtml(item.team) +
          "</p>" +
          "      </div>" +
          '      <div class="timeline-meta-right">' +
          '        <span class="timeline-duration">' +
          escapeHtml(item.duration) +
          "</span>" +
          '        <span class="timeline-location">' +
          escapeHtml(item.location) +
          "</span>" +
          "      </div>" +
          "    </div>" +
          '    <p class="timeline-overview">' +
          escapeHtml(item.overview) +
          "</p>" +
          '    <div class="timeline-card-actions">' +
          '      <div class="tag-row">' +
          tagsHtml +
          "</div>" +
          '      <button type="button" class="drawer-toggle-btn" data-drawer-toggle="' +
          escapeHtml(item.id) +
          '" aria-expanded="' +
          String(isOpen) +
          '" aria-controls="' +
          escapeHtml(drawerId) +
          '">' +
          '        <span class="drawer-btn-label">' +
          (isOpen ? "Hide Technical Details" : "Show Technical Details") +
          "</span>" +
          getIconSvg("chevron") +
          "      </button>" +
          "    </div>" +
          '    <div class="timeline-drawer' +
          (isOpen ? " is-open" : "") +
          '" id="' +
          escapeHtml(drawerId) +
          '">' +
          '      <div class="timeline-drawer-inner">' +
          '        <ul class="timeline-highlights">' +
          highlightsHtml +
          "</ul>" +
          "      </div>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    updateToggleAllDrawersLabel();
  }

  function renderAchievementsSection() {
    var grid = document.getElementById("achievements-grid");
    if (!grid) return;

    grid.innerHTML = DATA.achievements
      .map(function (cert) {
        return (
          '<article class="cert-card">' +
          '  <div class="cert-emblem">' +
          getAchievementBadgeSVG(cert.badgeType) +
          "  </div>" +
          '  <div class="cert-body">' +
          '    <div class="cert-meta-row">' +
          '      <span class="cert-tag">' +
          escapeHtml(cert.credentialTag) +
          "</span>" +
          '      <span class="cert-date">' +
          escapeHtml(cert.date) +
          "</span>" +
          "    </div>" +
          '    <h3 class="cert-title">' +
          escapeHtml(cert.title) +
          "</h3>" +
          '    <p class="cert-issuer">' +
          escapeHtml(cert.issuer) +
          "</p>" +
          '    <p class="cert-desc">' +
          escapeHtml(cert.description) +
          "</p>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderSkillsMatrix() {
    var matrixEl = document.getElementById("skills-matrix");
    if (!matrixEl) return;

    matrixEl.innerHTML = DATA.skillCategories
      .map(function (cat) {
        var chipsHtml = cat.skills
          .map(function (skillName) {
            return (
              '<button type="button" class="skill-chip" data-skill="' +
              escapeHtml(skillName) +
              '" aria-pressed="false">' +
              escapeHtml(skillName) +
              "</button>"
            );
          })
          .join("");

        return (
          '<article class="skill-category-card">' +
          '  <div class="skill-cat-head">' +
          '    <h3 class="skill-cat-title">' +
          escapeHtml(cat.title) +
          "</h3>" +
          '    <span class="skill-cat-code">' +
          escapeHtml(cat.code) +
          "</span>" +
          "  </div>" +
          '  <div class="skill-chips-wrap">' +
          chipsHtml +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderArchitecturesSection() {
    var gridEl = document.getElementById("architectures-grid");
    if (!gridEl) return;

    gridEl.innerHTML = DATA.architectures
      .map(function (arch, index) {
        var toolsHtml = arch.tools
          .slice(0, 4)
          .map(function (tool) {
            return '<span class="spec-tag">' + escapeHtml(tool) + "</span>";
          })
          .join("");

        return (
          '<button type="button" class="arch-card" data-arch-index="' +
          index +
          '" data-arch-id="' +
          escapeHtml(arch.id) +
          '" aria-label="Inspect ' +
          escapeHtml(arch.title) +
          ' block diagram and engineering scope">' +
          '  <div class="arch-preview">' +
          '    <span class="arch-code-pill">' +
          escapeHtml(arch.code) +
          "</span>" +
          getArchitectureDiagramSVG(arch.diagramKey) +
          "  </div>" +
          '  <div class="arch-card-body">' +
          '    <div class="arch-card-meta">' +
          '      <span class="arch-context">' +
          escapeHtml(arch.companyContext) +
          "</span>" +
          '      <span class="matched-badge" hidden>MATCHED SKILL</span>' +
          "    </div>" +
          '    <h3 class="arch-title">' +
          escapeHtml(arch.title) +
          "</h3>" +
          '    <p class="arch-summary">' +
          escapeHtml(arch.summary) +
          "</p>" +
          '    <div class="arch-card-footer">' +
          '      <div class="tag-row">' +
          toolsHtml +
          "</div>" +
          '      <span class="arch-cta">Inspect Block Diagram &rarr;</span>' +
          "    </div>" +
          "  </div>" +
          "</button>"
        );
      })
      .join("");
  }

  function renderSpecsFooterGrid() {
    var specsEl = document.getElementById("specs-footer-grid");
    if (specsEl) {
      var languagesHtml = DATA.languages
        .map(function (lang) {
          var barsHtml = "";
          for (var i = 1; i <= lang.maxLevel; i++) {
            barsHtml +=
              '<span class="signal-bar' +
              (i <= lang.level ? " is-filled" : "") +
              '"></span>';
          }
          return (
            '<div class="language-row">' +
            "  <div>" +
            '    <div class="lang-name">' +
            escapeHtml(lang.name) +
            "</div>" +
            '    <div class="lang-proficiency">' +
            escapeHtml(lang.proficiency) +
            "</div>" +
            "  </div>" +
            '  <div class="signal-meter" data-level="' +
            lang.level +
            '" role="img" aria-label="' +
            escapeHtml(lang.name + ": " + lang.level + " out of " + lang.maxLevel + " proficiency") +
            '">' +
            barsHtml +
            "  </div>" +
            "</div>"
          );
        })
        .join("");

      var interestsHtml = DATA.interests
        .map(function (interest) {
          return (
            '<button type="button" class="interest-chip" data-interest-category="' +
            escapeHtml(interest.relatedCategory) +
            '">' +
            '<span class="interest-dot" aria-hidden="true"></span>' +
            "<span>" +
            escapeHtml(interest.name) +
            "</span>" +
            "</button>"
          );
        })
        .join("");

      specsEl.innerHTML =
        '<article class="spec-panel">' +
        '  <div class="spec-panel-head">' +
        '    <h3 class="spec-panel-title">Languages &amp; Signal Proficiency</h3>' +
        '    <span class="spec-panel-tag">COMM // 4 CHANNELS</span>' +
        "  </div>" +
        '  <div class="languages-list">' +
        languagesHtml +
        "</div>" +
        "</article>" +
        '<article class="spec-panel">' +
        '  <div class="spec-panel-head">' +
        '    <h3 class="spec-panel-title">Technical Engineering Interests</h3>' +
        '    <span class="spec-panel-tag">CORE FOCUS</span>' +
        "  </div>" +
        '  <div class="interests-grid">' +
        interestsHtml +
        "</div>" +
        '  <p class="interests-hint">Tip: Click any interest chip to filter matching experience in the timeline.</p>' +
        "</article>";
    }

    var footerEl = document.getElementById("site-footer");
    if (footerEl) {
      footerEl.innerHTML =
        '<div class="container footer-inner">' +
        '  <div class="footer-id">' +
        escapeHtml(DATA.profile.name) +
        " // " +
        escapeHtml(DATA.profile.title) +
        " // " +
        escapeHtml(DATA.meta.docId) +
        "</div>" +
        '  <div class="footer-actions">' +
        '    <button type="button" class="btn-secondary-sm" data-copy="' +
        escapeHtml(DATA.profile.email) +
        '">Copy Email</button>' +
        '    <button type="button" class="btn-secondary-sm" data-copy="' +
        escapeHtml(DATA.profile.phone) +
        '">Copy Phone</button>' +
        '    <a href="#top" class="btn-secondary-sm">Back to Top &uarr;</a>' +
        "  </div>" +
        "</div>";
    }
  }

  // ========================================================================
  // Filtering, Cross-Highlighting & Drawers
  // ========================================================================
  function applyFiltersAndHighlights() {
    var activeCat = state.activeCategory;
    var activeSkill = state.activeSkill;

    // Update category filter pills
    document.querySelectorAll("[data-filter-category]").forEach(function (btn) {
      var isSelected = btn.getAttribute("data-filter-category") === activeCat;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    // Update skill chips
    document.querySelectorAll("[data-skill]").forEach(function (chip) {
      var isSelected = chip.getAttribute("data-skill") === activeSkill;
      chip.classList.toggle("is-selected", isSelected);
      chip.setAttribute("aria-pressed", String(isSelected));
    });

    var matchedTimelineCount = 0;
    var matchedArchCount = 0;

    // Apply timeline category filter + skill cross-highlight
    DATA.experience.forEach(function (item) {
      var node = document.querySelector('[data-exp-id="' + item.id + '"]');
      if (!node) return;

      var catMatch =
        activeCat === "All" || item.categories.indexOf(activeCat) !== -1;
      node.classList.toggle("is-hidden-filter", !catMatch);

      var badge = node.querySelector(".matched-badge");
      if (activeSkill) {
        var skillMatch = item.skills.indexOf(activeSkill) !== -1;
        node.classList.toggle("is-matched", skillMatch);
        node.classList.toggle("is-dimmed", !skillMatch);
        if (badge) {
          badge.hidden = !skillMatch;
          badge.textContent = "MATCH: " + activeSkill;
        }
        if (skillMatch) {
          matchedTimelineCount += 1;
          setDrawerState(item.id, true);
        }
      } else {
        node.classList.remove("is-matched", "is-dimmed");
        if (badge) badge.hidden = true;
      }
    });

    // Apply architecture card skill cross-highlight
    DATA.architectures.forEach(function (arch) {
      var card = document.querySelector('[data-arch-id="' + arch.id + '"]');
      if (!card) return;
      var badge = card.querySelector(".matched-badge");

      if (activeSkill) {
        var skillMatch = arch.skills.indexOf(activeSkill) !== -1;
        card.classList.toggle("is-matched", skillMatch);
        card.classList.toggle("is-dimmed", !skillMatch);
        if (badge) {
          badge.hidden = !skillMatch;
          badge.textContent = "MATCH";
        }
        if (skillMatch) {
          matchedArchCount += 1;
        }
      } else {
        card.classList.remove("is-matched", "is-dimmed");
        if (badge) badge.hidden = true;
      }
    });

    // Update skill filter status banner
    var banner = document.getElementById("skill-filter-banner");
    var nameEl = document.getElementById("active-skill-name");
    var countsEl = document.getElementById("active-skill-counts");
    if (banner && nameEl && countsEl) {
      if (activeSkill) {
        banner.hidden = false;
        nameEl.textContent = activeSkill;
        countsEl.textContent =
          " — " +
          matchedTimelineCount +
          " timeline " +
          (matchedTimelineCount === 1 ? "role" : "roles") +
          ", " +
          matchedArchCount +
          " architecture " +
          (matchedArchCount === 1 ? "card" : "cards");
      } else {
        banner.hidden = true;
      }
    }

    updateToggleAllDrawersLabel();
  }

  function setDrawerState(expId, isOpen) {
    state.drawerOpen[expId] = isOpen;
    var drawer = document.getElementById("drawer-" + expId);
    var btn = document.querySelector('[data-drawer-toggle="' + expId + '"]');
    if (drawer) {
      drawer.classList.toggle("is-open", isOpen);
    }
    if (btn) {
      btn.setAttribute("aria-expanded", String(isOpen));
      var label = btn.querySelector(".drawer-btn-label");
      if (label) {
        label.textContent = isOpen
          ? "Hide Technical Details"
          : "Show Technical Details";
      }
    }
  }

  function updateToggleAllDrawersLabel() {
    var toggleAllBtn = document.getElementById("toggle-all-drawers");
    if (!toggleAllBtn) return;
    var anyOpen = DATA.experience.some(function (item) {
      return state.drawerOpen[item.id];
    });
    toggleAllBtn.textContent = anyOpen
      ? "Collapse All Drawers"
      : "Expand All Drawers";
  }

  // ========================================================================
  // Modal Deep-Dive Dialog
  // ========================================================================
  function openArchitectureModal(index, triggerEl) {
    if (index < 0 || index >= DATA.architectures.length) return;
    state.activeModalIndex = index;
    state.lastFocusedElement = triggerEl || document.activeElement;

    var arch = DATA.architectures[index];
    var backdrop = document.getElementById("arch-modal-backdrop");
    var codeEl = document.getElementById("modal-code");
    var titleEl = document.getElementById("modal-title");
    var subtitleEl = document.getElementById("modal-subtitle");
    var diagramFrame = document.getElementById("modal-diagram-frame");
    var scopeList = document.getElementById("modal-scope-list");
    var toolsList = document.getElementById("modal-tools-list");
    var companyNote = document.getElementById("modal-company-note");
    var prevBtn = document.getElementById("modal-prev-btn");
    var nextBtn = document.getElementById("modal-next-btn");

    if (!backdrop) return;

    codeEl.textContent = arch.code;
    titleEl.textContent = arch.title;
    subtitleEl.textContent = arch.subtitle;
    diagramFrame.innerHTML = getArchitectureDiagramSVG(arch.diagramKey);
    scopeList.innerHTML = arch.scope
      .map(function (s) {
        return "<li>" + escapeHtml(s) + "</li>";
      })
      .join("");
    toolsList.innerHTML = arch.tools
      .map(function (t) {
        return '<span class="spec-tag">' + escapeHtml(t) + "</span>";
      })
      .join("");
    companyNote.textContent = "Context: " + arch.companyContext;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === DATA.architectures.length - 1;

    backdrop.hidden = false;
    document.body.classList.add("modal-open");

    var closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeArchitectureModal() {
    var backdrop = document.getElementById("arch-modal-backdrop");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    state.activeModalIndex = null;

    if (
      state.lastFocusedElement &&
      typeof state.lastFocusedElement.focus === "function"
    ) {
      state.lastFocusedElement.focus();
    }
    state.lastFocusedElement = null;
  }

  function handleModalKeydown(e) {
    var backdrop = document.getElementById("arch-modal-backdrop");
    if (!backdrop || backdrop.hidden) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeArchitectureModal();
      return;
    }

    if (e.key === "Tab") {
      var dialog = document.getElementById("arch-modal-dialog");
      var focusables = dialog.querySelectorAll(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  // ========================================================================
  // Copy-to-Clipboard & Toast Notification
  // ========================================================================
  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopyText(text);
      });
    }
    return fallbackCopyText(text);
  }

  function fallbackCopyText(text) {
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error("execCommand copy failed"));
      } catch (err) {
        document.body.removeChild(textarea);
        reject(err);
      }
    });
  }

  function showToast(message) {
    var container = document.getElementById("toast-container");
    if (!container) return;

    var toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML =
      '<span class="toast-icon">' +
      getIconSvg("check") +
      "</span><span>" +
      escapeHtml(message) +
      "</span>";

    container.appendChild(toast);

    window.setTimeout(function () {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    }, 2400);
  }

  // ========================================================================
  // Theme Toggle & Persistence
  // ========================================================================
  function syncThemeUI() {
    var isLight = state.theme === "light";
    document.documentElement.setAttribute("data-theme", state.theme);

    var toggleBtn = document.getElementById("theme-toggle");
    var iconWrap = document.getElementById("theme-icon");
    var labelEl = document.getElementById("theme-label");

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isLight));
      toggleBtn.setAttribute(
        "aria-label",
        isLight
          ? "Switch to Dark Solder-Mask theme"
          : "Switch to Engineering Datasheet light theme"
      );
    }
    if (iconWrap) {
      iconWrap.innerHTML = getIconSvg(isLight ? "moon" : "sun");
    }
    if (labelEl) {
      labelEl.textContent = isLight ? "Solder-Mask Dark" : "Datasheet Light";
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("gj_resume_theme", state.theme);
    } catch (err) {
      // Ignore storage failure under restricted file:// policies
    }
    syncThemeUI();
    if (pcbController) {
      pcbController.drawFrame();
    }
  }

  // ========================================================================
  // Scroll-Spy & KPI Animation
  // ========================================================================
  function initScrollSpy() {
    var sectionIds = ["experience", "achievements", "skills", "architectures", "profile"];
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".nav-link, .mobile-nav-link")
    );

    function updateActiveNav() {
      var scrollPos = window.scrollY + 130;
      var activeId = sectionIds[0];

      // Activate bottom section when near page bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        activeId = sectionIds[sectionIds.length - 1];
      } else {
        sectionIds.forEach(function (id) {
          var sec = document.getElementById(id);
          if (sec && sec.offsetTop <= scrollPos) {
            activeId = id;
          }
        });
      }

      navLinks.forEach(function (link) {
        var matches = link.getAttribute("data-section") === activeId;
        link.classList.toggle("is-active", matches);
      });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  function initKpiCounter() {
    var el = document.querySelector("[data-count-years]");
    if (!el || prefersReducedMotion()) return;
    var target = parseInt(el.getAttribute("data-count-years"), 10);
    if (isNaN(target) || target <= 0) return;

    var current = 0;
    var duration = 420;
    var stepTime = Math.max(50, Math.floor(duration / target));

    el.textContent = "0+ Years";
    var timer = window.setInterval(function () {
      current += 1;
      el.textContent = current + "+ Years";
      if (current >= target) {
        window.clearInterval(timer);
      }
    }, stepTime);
  }

  // ========================================================================
  // Animated HTML5 Canvas PCB Traces (Orthogonal + 45 deg Chamfers)
  // ========================================================================
  var pcbController = null;

  function initPcbCanvas() {
    var canvas = document.getElementById("pcb-canvas");
    var hero = document.getElementById("hero");
    if (!canvas || !hero || !canvas.getContext) return null;

    var ctx = canvas.getContext("2d");
    var width = 0;
    var height = 0;
    var dpr = 1;
    var traces = [];
    var pulses = [];
    var rafId = null;
    var lastTime = 0;
    var heroVisible = true;

    function getPalette() {
      if (state.theme === "light") {
        return {
          trace: "rgba(2, 132, 199, 0.14)",
          viaRing: "rgba(180, 83, 9, 0.28)",
          viaHole: "#F8FAFC",
          pulses: ["#0284C7", "#B45309", "#059669"]
        };
      }
      return {
        trace: "rgba(0, 229, 255, 0.13)",
        viaRing: "rgba(224, 164, 88, 0.28)",
        viaHole: "#090D16",
        pulses: ["#00E5FF", "#E0A458", "#10B981"]
      };
    }

    function buildTraceLayout(w, h) {
      traces = [];
      pulses = [];
      var palette = getPalette();

      // Normalized PCB trace templates with authentic 45-degree chamfer routing
      var blueprints = [
        [
          [0.02, 0.18],
          [0.14, 0.18],
          [0.19, 0.25],
          [0.34, 0.25],
          [0.39, 0.16],
          [0.54, 0.16]
        ],
        [
          [0.04, 0.72],
          [0.16, 0.72],
          [0.22, 0.62],
          [0.36, 0.62],
          [0.42, 0.75],
          [0.58, 0.75]
        ],
        [
          [0.48, 0.08],
          [0.56, 0.08],
          [0.62, 0.18],
          [0.78, 0.18],
          [0.84, 0.28],
          [0.96, 0.28]
        ],
        [
          [0.52, 0.88],
          [0.64, 0.88],
          [0.70, 0.76],
          [0.86, 0.76],
          [0.92, 0.64],
          [0.98, 0.64]
        ],
        [
          [0.12, 0.44],
          [0.24, 0.44],
          [0.29, 0.52],
          [0.44, 0.52],
          [0.49, 0.42],
          [0.63, 0.42]
        ],
        [
          [0.66, 0.46],
          [0.74, 0.46],
          [0.79, 0.37],
          [0.91, 0.37],
          [0.95, 0.44]
        ],
        [
          [0.25, 0.06],
          [0.25, 0.14],
          [0.31, 0.21],
          [0.31, 0.38],
          [0.37, 0.45]
        ],
        [
          [0.76, 0.94],
          [0.76, 0.84],
          [0.82, 0.76],
          [0.82, 0.56],
          [0.88, 0.49]
        ]
      ];

      blueprints.forEach(function (normPts, idx) {
        var pts = normPts.map(function (p) {
          return { x: p[0] * w, y: p[1] * h };
        });

        // Precompute segment lengths for constant-speed pulse travel
        var segs = [];
        var totalLen = 0;
        for (var i = 0; i < pts.length - 1; i++) {
          var dx = pts[i + 1].x - pts[i].x;
          var dy = pts[i + 1].y - pts[i].y;
          var len = Math.hypot(dx, dy);
          segs.push({ a: pts[i], b: pts[i + 1], len: len, start: totalLen });
          totalLen += len;
        }

        traces.push({
          pts: pts,
          segs: segs,
          totalLen: totalLen
        });

        pulses.push({
          traceIndex: idx,
          progress: (idx * 0.23) % 1,
          speed: 0.08 + (idx % 3) * 0.035,
          colorIdx: idx % palette.pulses.length
        });
      });
    }

    function pointOnTrace(trace, dist) {
      var clamped = Math.max(0, Math.min(trace.totalLen, dist));
      for (var i = 0; i < trace.segs.length; i++) {
        var seg = trace.segs[i];
        if (clamped <= seg.start + seg.len || i === trace.segs.length - 1) {
          var local = seg.len > 0 ? (clamped - seg.start) / seg.len : 0;
          return {
            x: seg.a.x + (seg.b.x - seg.a.x) * local,
            y: seg.a.y + (seg.b.y - seg.a.y) * local
          };
        }
      }
      return trace.pts[0];
    }

    function resize() {
      var rect = hero.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTraceLayout(width, height);
      drawFrame();
    }

    function drawFrame() {
      var palette = getPalette();
      ctx.clearRect(0, 0, width, height);

      // Draw PCB traces & annular copper via pads
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      traces.forEach(function (trace) {
        ctx.beginPath();
        trace.pts.forEach(function (pt, idx) {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = palette.trace;
        ctx.stroke();

        // Via pads on start and end nodes
        [trace.pts[0], trace.pts[trace.pts.length - 1]].forEach(function (pad) {
          ctx.beginPath();
          ctx.arc(pad.x, pad.y, 4.2, 0, Math.PI * 2);
          ctx.fillStyle = palette.viaHole;
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = palette.viaRing;
          ctx.stroke();
        });
      });

      // Draw signal pulses (skipped when reduced motion is preferred)
      if (prefersReducedMotion()) return;

      pulses.forEach(function (pulse) {
        var trace = traces[pulse.traceIndex];
        if (!trace || trace.totalLen <= 0) return;

        var headDist = pulse.progress * trace.totalLen;
        var tailDist = Math.max(0, headDist - 54);
        var color = palette.pulses[pulse.colorIdx];

        var headPt = pointOnTrace(trace, headDist);
        var tailPt = pointOnTrace(trace, tailDist);

        var grad = ctx.createLinearGradient(tailPt.x, tailPt.y, headPt.x, headPt.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, color);

        // Draw segmented pulse tail accurately along bends
        ctx.beginPath();
        var steps = 8;
        for (var s = 0; s <= steps; s++) {
          var d = tailDist + ((headDist - tailDist) * s) / steps;
          var p = pointOnTrace(trace, d);
          if (s === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Glowing packet head
        ctx.beginPath();
        ctx.arc(headPt.x, headPt.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });
    }

    function tick(timestamp) {
      if (prefersReducedMotion() || document.hidden || !heroVisible) {
        rafId = null;
        return;
      }
      if (!lastTime) lastTime = timestamp;
      var dt = Math.min(0.05, (timestamp - lastTime) / 1000);
      lastTime = timestamp;

      pulses.forEach(function (pulse) {
        pulse.progress = (pulse.progress + pulse.speed * dt) % 1;
      });

      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (!rafId && !prefersReducedMotion() && !document.hidden && heroVisible) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          heroVisible = entries[0] ? entries[0].isIntersecting : true;
          if (heroVisible) startLoop();
        },
        { threshold: 0.05 }
      );
      observer.observe(hero);
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) startLoop();
    });

    var resizeTimeout = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(resize, 120);
    });

    if (typeof window.matchMedia === "function") {
      var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", function () {
          drawFrame();
          startLoop();
        });
      }
    }

    resize();
    startLoop();

    return {
      drawFrame: drawFrame
    };
  }

  // ========================================================================
  // Event Wiring
  // ========================================================================
  function bindEvents() {
    // Theme toggle
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", toggleTheme);
    }

    // Export PDF / Print
    var printBtn = document.getElementById("print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    // Mobile nav drawer
    var mobileMenuBtn = document.getElementById("mobile-menu-btn");
    var mobileDrawer = document.getElementById("mobile-nav-drawer");
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener("click", function () {
        var nextHidden = !mobileDrawer.hidden;
        mobileDrawer.hidden = nextHidden;
        mobileMenuBtn.setAttribute("aria-expanded", String(!nextHidden));
      });

      mobileDrawer.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          mobileDrawer.hidden = true;
          mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Delegated click handler for copy buttons, filters, drawers, skills, cards, interests
    document.addEventListener("click", function (e) {
      // Copy-to-clipboard buttons
      var copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        var val = copyBtn.getAttribute("data-copy");
        copyTextToClipboard(val)
          .then(function () {
            copyBtn.classList.add("is-copied");
            var pill = copyBtn.querySelector(".copy-pill-tag");
            if (pill) pill.textContent = "COPIED";
            showToast("Copied " + val + " to clipboard");
            window.setTimeout(function () {
              copyBtn.classList.remove("is-copied");
              if (pill) pill.textContent = "COPY";
            }, 1800);
          })
          .catch(function () {
            showToast("Copy unavailable — value: " + val);
          });
        return;
      }

      // Experience category filter pills
      var filterBtn = e.target.closest("[data-filter-category]");
      if (filterBtn) {
        state.activeCategory = filterBtn.getAttribute("data-filter-category");
        applyFiltersAndHighlights();
        return;
      }

      // Individual timeline drawer toggle
      var drawerBtn = e.target.closest("[data-drawer-toggle]");
      if (drawerBtn) {
        var expId = drawerBtn.getAttribute("data-drawer-toggle");
        setDrawerState(expId, !state.drawerOpen[expId]);
        updateToggleAllDrawersLabel();
        return;
      }

      // Skill matrix cross-filter chip
      var skillBtn = e.target.closest("[data-skill]");
      if (skillBtn) {
        var skillName = skillBtn.getAttribute("data-skill");
        state.activeSkill = state.activeSkill === skillName ? null : skillName;
        if (state.activeSkill) {
          state.activeCategory = "All";
        }
        applyFiltersAndHighlights();
        return;
      }

      // Engineering interest chip -> filter experience & scroll cleanly
      var interestBtn = e.target.closest("[data-interest-category]");
      if (interestBtn) {
        var relCat = interestBtn.getAttribute("data-interest-category");
        state.activeSkill = null;
        state.activeCategory = relCat;
        applyFiltersAndHighlights();
        var expSection = document.getElementById("experience");
        if (expSection) {
          expSection.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
        }
        showToast('Filtered timeline by "' + relCat + '"');
        return;
      }

      // Engineering architecture showcase card -> open modal
      var archCard = e.target.closest("[data-arch-index]");
      if (archCard) {
        var idx = parseInt(archCard.getAttribute("data-arch-index"), 10);
        openArchitectureModal(idx, archCard);
      }
    });

    // Expand / Collapse all timeline drawers
    var toggleAllBtn = document.getElementById("toggle-all-drawers");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", function () {
        var anyOpen = DATA.experience.some(function (item) {
          return state.drawerOpen[item.id];
        });
        var targetState = !anyOpen;
        DATA.experience.forEach(function (item) {
          setDrawerState(item.id, targetState);
        });
        updateToggleAllDrawersLabel();
      });
    }

    // Reset skill cross-filter
    var resetBtn = document.getElementById("reset-skill-filter");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.activeSkill = null;
        applyFiltersAndHighlights();
      });
    }

    // Modal controls
    var modalBackdrop = document.getElementById("arch-modal-backdrop");
    var modalCloseBtn = document.getElementById("modal-close-btn");
    var modalPrevBtn = document.getElementById("modal-prev-btn");
    var modalNextBtn = document.getElementById("modal-next-btn");

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeArchitectureModal);
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", function (e) {
        if (e.target === modalBackdrop) {
          closeArchitectureModal();
        }
      });
    }

    if (modalPrevBtn) {
      modalPrevBtn.addEventListener("click", function () {
        if (state.activeModalIndex !== null && state.activeModalIndex > 0) {
          openArchitectureModal(
            state.activeModalIndex - 1,
            state.lastFocusedElement
          );
        }
      });
    }

    if (modalNextBtn) {
      modalNextBtn.addEventListener("click", function () {
        if (
          state.activeModalIndex !== null &&
          state.activeModalIndex < DATA.architectures.length - 1
        ) {
          openArchitectureModal(
            state.activeModalIndex + 1,
            state.lastFocusedElement
          );
        }
      });
    }

    document.addEventListener("keydown", handleModalKeydown);
  }

  // ========================================================================
  // Bootstrap Application
  // ========================================================================
  function init() {
    syncThemeUI();
    renderHeroAndKPIs();
    renderExperienceSection();
    renderAchievementsSection();
    renderSkillsMatrix();
    renderArchitecturesSection();
    renderSpecsFooterGrid();
    applyFiltersAndHighlights();
    bindEvents();
    initScrollSpy();
    initKpiCounter();
    pcbController = initPcbCanvas();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
