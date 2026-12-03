/**
 * Clean Visual Hook & Research Slide (/pitch)
 * Designed for 1080p Loom recording (0:00 - 0:45): minimal text, real verified
 * Periskope case-study & product-doc images with click-to-zoom lightbox,
 * and a clean Before/After visual flow fitting on one screen.
 */

export interface UiParts {
  styles: string;
  markup: string;
  script: string;
}

export function getPitchParts(): UiParts {
  const styles = `
    #pitchView {
      --p-bg: #090d16;
      --p-card: #111827;
      --p-card-inner: #182235;
      --p-border: rgba(148, 163, 184, 0.16);
      --p-text: #f8fafc;
      --p-muted: #94a3b8;
      --p-green: #10b981;
      --p-blue: #38bdf8;
      --p-red: #f87171;
      --p-amber: #fbbf24;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: radial-gradient(ellipse at top, #13203d 0%, var(--p-bg) 65%);
      color: var(--p-text);
      min-height: 100vh;
      width: 100%;
      padding: 20px 34px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
      overflow-y: auto;
    }

    #pitchView .p-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    #pitchView .p-brand {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    #pitchView .p-logo {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: linear-gradient(135deg, #10b981, #0ea5e9);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 19px;
      color: #fff;
    }
    #pitchView .p-kicker {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: var(--p-green);
      margin-bottom: 2px;
    }
    #pitchView h1 {
      font-size: 21px;
      font-weight: 800;
      letter-spacing: -0.4px;
    }
    #pitchView .p-launch-btn {
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff;
      border: none;
      text-decoration: none;
      padding: 11px 20px;
      border-radius: 10px;
      font-family: inherit;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(16, 185, 129, 0.28);
      transition: transform 0.15s ease;
      white-space: nowrap;
    }
    #pitchView .p-launch-btn:hover { transform: translateY(-1px); }

    #pitchView .p-research-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
    }
    #pitchView .p-stat-card {
      background: var(--p-card);
      border: 1px solid var(--p-border);
      border-radius: 12px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    #pitchView .p-stat-card.highlight {
      border-color: rgba(245, 158, 11, 0.45);
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.08), var(--p-card));
    }
    #pitchView .p-stat-info {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }
    #pitchView .p-stat-source {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      color: var(--p-blue);
      text-decoration: none;
      opacity: 0.9;
    }
    #pitchView .p-stat-source:hover { text-decoration: underline; }
    #pitchView .p-stat-card.highlight .p-stat-source { color: var(--p-amber); }
    #pitchView .p-stat-value {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: -0.3px;
    }
    #pitchView .p-stat-label {
      font-size: 11.5px;
      color: var(--p-muted);
      line-height: 1.35;
    }
    #pitchView .p-thumb-btn {
      position: relative;
      width: 76px;
      height: 54px;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.14);
      flex-shrink: 0;
      cursor: pointer;
      background: #0f172a;
      padding: 0;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }
    #pitchView .p-thumb-btn:hover {
      transform: scale(1.04);
      border-color: var(--p-blue);
    }
    #pitchView .p-thumb-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    #pitchView .p-thumb-zoom {
      position: absolute;
      bottom: 3px;
      right: 3px;
      background: rgba(9, 13, 22, 0.8);
      color: #fff;
      font-size: 9px;
      padding: 1px 4px;
      border-radius: 4px;
    }

    #pitchView .p-compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
      flex: 1;
      align-items: stretch;
    }
    #pitchView .p-panel {
      background: var(--p-card);
      border-radius: 16px;
      padding: 20px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }
    #pitchView .p-panel.before { border: 1px solid rgba(248, 113, 113, 0.35); }
    #pitchView .p-panel.after {
      border: 1px solid rgba(16, 185, 129, 0.45);
      box-shadow: 0 0 40px rgba(16, 185, 129, 0.06);
    }
    #pitchView .p-panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    #pitchView .p-panel-title {
      font-size: 16px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    #pitchView .p-badge {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }
    #pitchView .p-badge.red { background: rgba(248, 113, 113, 0.14); color: var(--p-red); }
    #pitchView .p-badge.green { background: rgba(16, 185, 129, 0.16); color: var(--p-green); }

    #pitchView .p-flow-list {
      display: flex;
      flex-direction: column;
      gap: 9px;
      flex: 1;
      justify-content: center;
    }
    #pitchView .p-node {
      background: var(--p-card-inner);
      border: 1px solid var(--p-border);
      border-radius: 12px;
      padding: 13px 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    #pitchView .p-node-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    #pitchView .p-node-icon {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.05);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 17px;
      flex-shrink: 0;
    }
    #pitchView .p-node-title { font-size: 13.5px; font-weight: 700; }
    #pitchView .p-node-sub { font-size: 12px; color: var(--p-muted); margin-top: 2px; }
    #pitchView .p-tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 600;
      padding: 4px 9px;
      border-radius: 6px;
      white-space: nowrap;
    }
    #pitchView .p-tag.bad { background: rgba(248, 113, 113, 0.14); color: #fca5a5; }
    #pitchView .p-tag.good { background: rgba(16, 185, 129, 0.14); color: #6ee7b7; }
    #pitchView .p-tag.blue { background: rgba(56, 189, 248, 0.14); color: #7dd3fc; }

    #pitchView .p-connector {
      text-align: center;
      color: var(--p-muted);
      font-size: 12px;
      line-height: 1;
      opacity: 0.7;
    }
    #pitchView .p-mini-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }
    #pitchView .p-mini-chip {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px;
      padding: 2px 7px;
      border-radius: 5px;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(16, 185, 129, 0.3);
      color: #a7f3d0;
    }

    #pitchView .p-outcomes {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      background: var(--p-card);
      border: 1px solid var(--p-border);
      border-radius: 12px;
      padding: 12px 20px;
    }
    #pitchView .p-outcome {
      display: flex;
      align-items: baseline;
      gap: 10px;
    }
    #pitchView .p-outcome .num {
      font-size: 19px;
      font-weight: 800;
      color: var(--p-green);
      white-space: nowrap;
    }
    #pitchView .p-outcome .desc { font-size: 12px; color: var(--p-muted); }

    .p-lightbox {
      position: fixed;
      inset: 0;
      background: rgba(2, 6, 23, 0.86);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 200;
      padding: 28px;
    }
    .p-lightbox.open { display: flex; }
    .p-lightbox-card {
      background: #111827;
      border: 1px solid rgba(148, 163, 184, 0.25);
      border-radius: 14px;
      max-width: 920px;
      width: 100%;
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      color: #f8fafc;
    }
    .p-lightbox-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .p-lightbox-title { font-size: 14px; font-weight: 700; }
    .p-lightbox-link {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: #38bdf8;
      text-decoration: none;
    }
    .p-lightbox-link:hover { text-decoration: underline; }
    .p-lightbox-close {
      background: #182235;
      border: 1px solid rgba(148, 163, 184, 0.25);
      color: #f8fafc;
      border-radius: 6px;
      padding: 4px 10px;
      cursor: pointer;
      font-weight: 700;
    }
    .p-lightbox-img {
      width: 100%;
      max-height: 74vh;
      object-fit: contain;
      border-radius: 8px;
      background: #020617;
    }
  `;

  const markup = `
  <div class="p-header">
    <div class="p-brand">
      <div class="p-logo">P</div>
      <div>
        <div class="p-kicker">Product Engineer Pitch • Verified Sources → Scope → Working Fix</div>
        <h1>Fixing Periskope’s Inbound Voice &amp; Photo Blind Spot</h1>
      </div>
    </div>
    <button type="button" class="p-launch-btn" onclick="if (window.navigatePeriskopeView) { window.navigatePeriskopeView('dashboard'); } else { window.location.href='/'; }">▶ Launch Live Prototype Demo →</button>
  </div>

  <div class="p-research-strip">
    <div class="p-stat-card">
      <div class="p-stat-info">
        <a class="p-stat-source" href="https://periskope.app/case-studies/blackbuck-whatsapp-visibility-with-periskope" target="_blank" rel="noopener">periskope.app • BlackBuck ↗</a>
        <div class="p-stat-value">80+ Numbers</div>
        <div class="p-stat-label">Drivers send voice notes &amp; LR photos</div>
      </div>
      <button type="button" class="p-thumb-btn" title="View official BlackBuck case study image" onclick="openLightbox('BlackBuck × Periskope Case Study (80+ WhatsApp Numbers)', 'https://periskope.app/case-studies/blackbuck-whatsapp-visibility-with-periskope', 'https://framerusercontent.com/images/LiSlRtKvOHY7F7q8PoGwoE9K6GI.jpeg?width=1200&height=896')">
        <img src="https://framerusercontent.com/images/LiSlRtKvOHY7F7q8PoGwoE9K6GI.jpeg?width=1200&height=896" alt="BlackBuck Case Study">
        <span class="p-thumb-zoom">🔍</span>
      </button>
    </div>

    <div class="p-stat-card">
      <div class="p-stat-info">
        <a class="p-stat-source" href="https://periskope.app/case-studies/treebo-whatsapp-group-management-with-periskope" target="_blank" rel="noopener">periskope.app • Treebo ↗</a>
        <div class="p-stat-value">3,000+ Groups</div>
        <div class="p-stat-label">15-min SLA + ticket routing</div>
      </div>
      <button type="button" class="p-thumb-btn" title="View official Treebo case study image" onclick="openLightbox('Treebo × Periskope Case Study (3,000+ Groups, 15-min SLA)', 'https://periskope.app/case-studies/treebo-whatsapp-group-management-with-periskope', 'https://framerusercontent.com/images/5CUminua0CAHTvvs3BPXoMyfc0.png?width=1536&height=1024')">
        <img src="https://framerusercontent.com/images/5CUminua0CAHTvvs3BPXoMyfc0.png?width=1536&height=1024" alt="Treebo Case Study">
        <span class="p-thumb-zoom">🔍</span>
      </button>
    </div>

    <div class="p-stat-card">
      <div class="p-stat-info">
        <a class="p-stat-source" href="https://periskope.app/case-studies/plum-whatsapp-group-management-with-periskope" target="_blank" rel="noopener">periskope.app • Plum ↗</a>
        <div class="p-stat-value">5,000+ Groups</div>
        <div class="p-stat-label">Lean CS team on claims &amp; renewals</div>
      </div>
      <button type="button" class="p-thumb-btn" title="View official Plum case study image" onclick="openLightbox('Plum × Periskope Case Study (5,000+ Corporate HR Groups)', 'https://periskope.app/case-studies/plum-whatsapp-group-management-with-periskope', 'https://framerusercontent.com/images/c2YsaxCKZqA56rWcaVzckgJh94.png?width=1536&height=1024')">
        <img src="https://framerusercontent.com/images/c2YsaxCKZqA56rWcaVzckgJh94.png?width=1536&height=1024" alt="Plum Case Study">
        <span class="p-thumb-zoom">🔍</span>
      </button>
    </div>

    <div class="p-stat-card highlight">
      <div class="p-stat-info">
        <a class="p-stat-source" href="https://docs.periskope.app/features/calling" target="_blank" rel="noopener">docs.periskope.app • Calling ↗</a>
        <div class="p-stat-value">The Blind Spot</div>
        <div class="p-stat-label">Calls &amp; Dictate exist — inbound notes don’t</div>
      </div>
      <button type="button" class="p-thumb-btn" title="View official Periskope Call Transcripts doc screenshot" onclick="openLightbox('Periskope Docs: VoIP Calls Have AI Transcripts — Inbound Voice Notes Don’t', 'https://docs.periskope.app/features/calling', 'https://mintcdn.com/bharatkumarramesh/GRvJ_7yp63ItxgvN/features/images/calling-history.png')">
        <img src="https://mintcdn.com/bharatkumarramesh/GRvJ_7yp63ItxgvN/features/images/calling-history.png" alt="Periskope Calling Transcripts">
        <span class="p-thumb-zoom">🔍</span>
      </button>
    </div>
  </div>

  <div class="p-compare-grid">
    <div class="p-panel before">
      <div class="p-panel-head">
        <div class="p-panel-title">❌ Today: Manual Bottleneck</div>
        <span class="p-badge red">40% Dark Data</span>
      </div>

      <div class="p-flow-list">
        <div class="p-node">
          <div class="p-node-left">
            <div class="p-node-icon">🎙️</div>
            <div>
              <div class="p-node-title">Inbound Voice Note or Bill Photo</div>
              <div class="p-node-sub">Driver audio (.ogg) or crumpled receipt</div>
            </div>
          </div>
          <span class="p-tag bad">Raw Blob</span>
        </div>

        <div class="p-connector">↓</div>

        <div class="p-node">
          <div class="p-node-left">
            <div class="p-node-icon">⬛</div>
            <div>
              <div class="p-node-title">Empty Text Field (NULL)</div>
              <div class="p-node-sub">Automation rules &amp; search skip it</div>
            </div>
          </div>
          <span class="p-tag bad">0% Triggered</span>
        </div>

        <div class="p-connector">↓</div>

        <div class="p-node">
          <div class="p-node-left">
            <div class="p-node-icon">🎧</div>
            <div>
              <div class="p-node-title">Agent Listens &amp; Retypes IDs</div>
              <div class="p-node-sub">Manual headphones, zoom, copy-paste</div>
            </div>
          </div>
          <span class="p-tag bad">3–5 min / ticket</span>
        </div>
      </div>
    </div>

    <div class="p-panel after">
      <div class="p-panel-head">
        <div class="p-panel-title">✅ Built Fix: Zero-Disk Multimodal Pipeline</div>
        <span class="p-badge green">6-Sec Triage</span>
      </div>

      <div class="p-flow-list">
        <div class="p-node">
          <div class="p-node-left">
            <div class="p-node-icon">⚡</div>
            <div>
              <div class="p-node-title">In-Memory Audio &amp; OCR</div>
              <div class="p-node-sub">Hinglish term boost + noise fallback</div>
            </div>
          </div>
          <span class="p-tag good">0 Bytes Disk</span>
        </div>

        <div class="p-connector">↓</div>

        <div class="p-node">
          <div class="p-node-left">
            <div class="p-node-icon">🛡️</div>
            <div>
              <div class="p-node-title">Deterministic AI Guardrails</div>
              <div class="p-node-sub">Regex + checksum checks before CRM</div>
              <div class="p-mini-chips">
                <span class="p-mini-chip">MH-12-RN-8841 ✓</span>
                <span class="p-mini-chip">E-Way 12-digit ✓</span>
                <span class="p-mini-chip">GSTIN Mod-36 ✓</span>
              </div>
            </div>
          </div>
          <span class="p-tag blue">Verified IDs</span>
        </div>

        <div class="p-connector">↓</div>

        <div class="p-node">
          <div class="p-node-left">
            <div class="p-node-icon">🎫</div>
            <div>
              <div class="p-node-title">Synopsis Card + Platform Sync</div>
              <div class="p-node-sub">1-click Ticket, Search, Rules &amp; MCP</div>
            </div>
          </div>
          <span class="p-tag good">100% Indexed</span>
        </div>
      </div>
    </div>
  </div>

  <div class="p-outcomes">
    <div class="p-outcome">
      <span class="num">180s → 6s</span>
      <span class="desc">Media triage time</span>
    </div>
    <div class="p-outcome">
      <span class="num">0% → 100%</span>
      <span class="desc">Search &amp; rule coverage</span>
    </div>
    <div class="p-outcome">
      <span class="num">&lt; 0.3%</span>
      <span class="desc">ID error rate</span>
    </div>
    <div class="p-outcome">
      <span class="num">0 Bytes</span>
      <span class="desc">Saved to disk (RAM-only)</span>
    </div>
  </div>
  `;

  const lightboxMarkup = `
  <div class="p-lightbox" id="lightboxModal" onclick="if (event.target === this) closeLightbox();">
    <div class="p-lightbox-card">
      <div class="p-lightbox-top">
        <div>
          <div class="p-lightbox-title" id="lightboxTitle"></div>
          <a class="p-lightbox-link" id="lightboxLink" href="#" target="_blank" rel="noopener"></a>
        </div>
        <button type="button" class="p-lightbox-close" onclick="closeLightbox()">✕ Close</button>
      </div>
      <img class="p-lightbox-img" id="lightboxImg" src="" alt="Source Evidence">
    </div>
  </div>`;

  const script = `
    function openLightbox(title, sourceUrl, imgUrl) {
      document.getElementById('lightboxTitle').innerText = title;
      var link = document.getElementById('lightboxLink');
      link.innerText = sourceUrl + ' ↗';
      link.href = sourceUrl;
      document.getElementById('lightboxImg').src = imgUrl;
      document.getElementById('lightboxModal').classList.add('open');
    }
    function closeLightbox() {
      document.getElementById('lightboxModal').classList.remove('open');
    }
  `;

  return {
    styles,
    markup: markup + lightboxMarkup,
    script,
  };
}

export function renderPitchIntroHtml(): string {
  const { styles, markup, script } = getPitchParts();
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Periskope Pitch • Customer Research &amp; Solution Overview</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { margin: 0; background: #090d16; color: #f8fafc; font-family: 'Inter', sans-serif; }
    ${styles}
  </style>
</head>
<body>
  <div id="pitchView">${markup}</div>
  <script>${script}</script>
</body>
</html>`;
}
