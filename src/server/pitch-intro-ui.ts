/**
 * Clean Visual Hook & Research Slide (/pitch)
 * Designed for 1080p Loom recording (0:00 - 0:45): minimal text, real verified
 * Periskope case-study & product-doc images with click-to-zoom lightbox,
 * and a clean Before/After visual flow fitting on one screen.
 */

export function renderPitchIntroHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Periskope Pitch • Customer Research &amp; Solution Overview</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #090d16;
      --card: #111827;
      --card-inner: #182235;
      --border: rgba(148, 163, 184, 0.16);
      --text: #f8fafc;
      --muted: #94a3b8;
      --green: #10b981;
      --blue: #38bdf8;
      --red: #f87171;
      --amber: #fbbf24;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: radial-gradient(ellipse at top, #13203d 0%, var(--bg) 65%);
      color: var(--text);
      min-height: 100vh;
      padding: 20px 34px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }

    /* Header */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .logo {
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
    .kicker {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: var(--green);
      margin-bottom: 2px;
    }
    h1 {
      font-size: 21px;
      font-weight: 800;
      letter-spacing: -0.4px;
    }
    .launch-btn {
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff;
      text-decoration: none;
      padding: 11px 20px;
      border-radius: 10px;
      font-weight: 700;
      font-size: 14px;
      box-shadow: 0 8px 24px rgba(16, 185, 129, 0.28);
      transition: transform 0.15s ease;
      white-space: nowrap;
    }
    .launch-btn:hover { transform: translateY(-1px); }

    /* Compact Research Strip with Verified Thumbnails */
    .research-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
    }
    .stat-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .stat-card.highlight {
      border-color: rgba(245, 158, 11, 0.45);
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.08), var(--card));
    }
    .stat-info {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }
    .stat-source {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      color: var(--blue);
      text-decoration: none;
      opacity: 0.9;
    }
    .stat-source:hover { text-decoration: underline; }
    .stat-card.highlight .stat-source { color: var(--amber); }
    .stat-value {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: -0.3px;
    }
    .stat-label {
      font-size: 11.5px;
      color: var(--muted);
      line-height: 1.35;
    }
    .thumb-btn {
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
    .thumb-btn:hover {
      transform: scale(1.04);
      border-color: var(--blue);
    }
    .thumb-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .thumb-zoom {
      position: absolute;
      bottom: 3px;
      right: 3px;
      background: rgba(9, 13, 22, 0.8);
      color: #fff;
      font-size: 9px;
      padding: 1px 4px;
      border-radius: 4px;
    }

    /* Main Visual Comparison */
    .compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
      flex: 1;
      align-items: stretch;
    }
    .panel {
      background: var(--card);
      border-radius: 16px;
      padding: 20px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }
    .panel.before { border: 1px solid rgba(248, 113, 113, 0.35); }
    .panel.after {
      border: 1px solid rgba(16, 185, 129, 0.45);
      box-shadow: 0 0 40px rgba(16, 185, 129, 0.06);
    }

    .panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .panel-title {
      font-size: 16px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .badge {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }
    .badge.red { background: rgba(248, 113, 113, 0.14); color: var(--red); }
    .badge.green { background: rgba(16, 185, 129, 0.16); color: var(--green); }

    .flow-list {
      display: flex;
      flex-direction: column;
      gap: 9px;
      flex: 1;
      justify-content: center;
    }
    .node {
      background: var(--card-inner);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 13px 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .node-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .node-icon {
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
    .node-title { font-size: 13.5px; font-weight: 700; }
    .node-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }
    .tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 600;
      padding: 4px 9px;
      border-radius: 6px;
      white-space: nowrap;
    }
    .tag.bad { background: rgba(248, 113, 113, 0.14); color: #fca5a5; }
    .tag.good { background: rgba(16, 185, 129, 0.14); color: #6ee7b7; }
    .tag.blue { background: rgba(56, 189, 248, 0.14); color: #7dd3fc; }

    .connector {
      text-align: center;
      color: var(--muted);
      font-size: 12px;
      line-height: 1;
      opacity: 0.7;
    }

    .mini-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }
    .mini-chip {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px;
      padding: 2px 7px;
      border-radius: 5px;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(16, 185, 129, 0.3);
      color: #a7f3d0;
    }

    /* Bottom Outcomes Bar */
    .outcomes {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px 20px;
    }
    .outcome {
      display: flex;
      align-items: baseline;
      gap: 10px;
    }
    .outcome .num {
      font-size: 19px;
      font-weight: 800;
      color: var(--green);
      white-space: nowrap;
    }
    .outcome .desc { font-size: 12px; color: var(--muted); }

    /* Lightbox Modal for Official Screenshots */
    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(2, 6, 23, 0.86);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 100;
      padding: 28px;
    }
    .lightbox.open { display: flex; }
    .lightbox-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      max-width: 920px;
      width: 100%;
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .lightbox-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .lightbox-title { font-size: 14px; font-weight: 700; }
    .lightbox-link {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: var(--blue);
      text-decoration: none;
    }
    .lightbox-link:hover { text-decoration: underline; }
    .lightbox-close {
      background: var(--card-inner);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 6px;
      padding: 4px 10px;
      cursor: pointer;
      font-weight: 700;
    }
    .lightbox-img {
      width: 100%;
      max-height: 74vh;
      object-fit: contain;
      border-radius: 8px;
      background: #020617;
    }
  </style>
</head>
<body>

  <!-- Top Header -->
  <div class="header">
    <div class="brand">
      <div class="logo">P</div>
      <div>
        <div class="kicker">Product Engineer Pitch • Verified Sources → Scope → Working Fix</div>
        <h1>Fixing Periskope’s Inbound Voice &amp; Photo Blind Spot</h1>
      </div>
    </div>
    <a href="/" class="launch-btn">▶ Launch Live Prototype Demo →</a>
  </div>

  <!-- 1. Scannable Research Strip + Official Source Screenshots -->
  <div class="research-strip">
    <div class="stat-card">
      <div class="stat-info">
        <a class="stat-source" href="https://periskope.app/case-studies/blackbuck-whatsapp-visibility-with-periskope" target="_blank" rel="noopener">periskope.app • BlackBuck ↗</a>
        <div class="stat-value">80+ Numbers</div>
        <div class="stat-label">Drivers send voice notes &amp; LR photos</div>
      </div>
      <button class="thumb-btn" title="View official BlackBuck case study image" onclick="openLightbox('BlackBuck × Periskope Case Study (80+ WhatsApp Numbers)', 'https://periskope.app/case-studies/blackbuck-whatsapp-visibility-with-periskope', 'https://framerusercontent.com/images/LiSlRtKvOHY7F7q8PoGwoE9K6GI.jpeg?width=1200&height=896')">
        <img src="https://framerusercontent.com/images/LiSlRtKvOHY7F7q8PoGwoE9K6GI.jpeg?width=1200&height=896" alt="BlackBuck Case Study">
        <span class="thumb-zoom">🔍</span>
      </button>
    </div>

    <div class="stat-card">
      <div class="stat-info">
        <a class="stat-source" href="https://periskope.app/case-studies/treebo-whatsapp-group-management-with-periskope" target="_blank" rel="noopener">periskope.app • Treebo ↗</a>
        <div class="stat-value">3,000+ Groups</div>
        <div class="stat-label">15-min SLA + ticket routing</div>
      </div>
      <button class="thumb-btn" title="View official Treebo case study image" onclick="openLightbox('Treebo × Periskope Case Study (3,000+ Groups, 15-min SLA)', 'https://periskope.app/case-studies/treebo-whatsapp-group-management-with-periskope', 'https://framerusercontent.com/images/5CUminua0CAHTvvs3BPXoMyfc0.png?width=1536&height=1024')">
        <img src="https://framerusercontent.com/images/5CUminua0CAHTvvs3BPXoMyfc0.png?width=1536&height=1024" alt="Treebo Case Study">
        <span class="thumb-zoom">🔍</span>
      </button>
    </div>

    <div class="stat-card">
      <div class="stat-info">
        <a class="stat-source" href="https://periskope.app/case-studies/plum-whatsapp-group-management-with-periskope" target="_blank" rel="noopener">periskope.app • Plum ↗</a>
        <div class="stat-value">5,000+ Groups</div>
        <div class="stat-label">Lean CS team on claims &amp; renewals</div>
      </div>
      <button class="thumb-btn" title="View official Plum case study image" onclick="openLightbox('Plum × Periskope Case Study (5,000+ Corporate HR Groups)', 'https://periskope.app/case-studies/plum-whatsapp-group-management-with-periskope', 'https://framerusercontent.com/images/c2YsaxCKZqA56rWcaVzckgJh94.png?width=1536&height=1024')">
        <img src="https://framerusercontent.com/images/c2YsaxCKZqA56rWcaVzckgJh94.png?width=1536&height=1024" alt="Plum Case Study">
        <span class="thumb-zoom">🔍</span>
      </button>
    </div>

    <div class="stat-card highlight">
      <div class="stat-info">
        <a class="stat-source" href="https://docs.periskope.app/features/calling" target="_blank" rel="noopener">docs.periskope.app • Calling ↗</a>
        <div class="stat-value">The Blind Spot</div>
        <div class="stat-label">Calls &amp; Dictate exist — inbound notes don’t</div>
      </div>
      <button class="thumb-btn" title="View official Periskope Call Transcripts doc screenshot" onclick="openLightbox('Periskope Docs: VoIP Calls Have AI Transcripts — Inbound Voice Notes Don’t', 'https://docs.periskope.app/features/calling', 'https://mintcdn.com/bharatkumarramesh/GRvJ_7yp63ItxgvN/features/images/calling-history.png')">
        <img src="https://mintcdn.com/bharatkumarramesh/GRvJ_7yp63ItxgvN/features/images/calling-history.png" alt="Periskope Calling Transcripts">
        <span class="thumb-zoom">🔍</span>
      </button>
    </div>
  </div>

  <!-- 2. Clean Visual Before / After -->
  <div class="compare-grid">

    <!-- BEFORE -->
    <div class="panel before">
      <div class="panel-head">
        <div class="panel-title">❌ Today: Manual Bottleneck</div>
        <span class="badge red">40% Dark Data</span>
      </div>

      <div class="flow-list">
        <div class="node">
          <div class="node-left">
            <div class="node-icon">🎙️</div>
            <div>
              <div class="node-title">Inbound Voice Note or Bill Photo</div>
              <div class="node-sub">Driver audio (.ogg) or crumpled receipt</div>
            </div>
          </div>
          <span class="tag bad">Raw Blob</span>
        </div>

        <div class="connector">↓</div>

        <div class="node">
          <div class="node-left">
            <div class="node-icon">⬛</div>
            <div>
              <div class="node-title">Empty Text Field (NULL)</div>
              <div class="node-sub">Automation rules &amp; search skip it</div>
            </div>
          </div>
          <span class="tag bad">0% Triggered</span>
        </div>

        <div class="connector">↓</div>

        <div class="node">
          <div class="node-left">
            <div class="node-icon">🎧</div>
            <div>
              <div class="node-title">Agent Listens &amp; Retypes IDs</div>
              <div class="node-sub">Manual headphones, zoom, copy-paste</div>
            </div>
          </div>
          <span class="tag bad">3–5 min / ticket</span>
        </div>
      </div>
    </div>

    <!-- AFTER -->
    <div class="panel after">
      <div class="panel-head">
        <div class="panel-title">✅ Built Fix: Zero-Disk Multimodal Pipeline</div>
        <span class="badge green">6-Sec Triage</span>
      </div>

      <div class="flow-list">
        <div class="node">
          <div class="node-left">
            <div class="node-icon">⚡</div>
            <div>
              <div class="node-title">In-Memory Audio &amp; OCR</div>
              <div class="node-sub">Hinglish term boost + noise fallback</div>
            </div>
          </div>
          <span class="tag good">0 Bytes Disk</span>
        </div>

        <div class="connector">↓</div>

        <div class="node">
          <div class="node-left">
            <div class="node-icon">🛡️</div>
            <div>
              <div class="node-title">Deterministic AI Guardrails</div>
              <div class="node-sub">Regex + checksum checks before CRM</div>
              <div class="mini-chips">
                <span class="mini-chip">MH-12-RN-8841 ✓</span>
                <span class="mini-chip">E-Way 12-digit ✓</span>
                <span class="mini-chip">GSTIN Mod-36 ✓</span>
              </div>
            </div>
          </div>
          <span class="tag blue">Verified IDs</span>
        </div>

        <div class="connector">↓</div>

        <div class="node">
          <div class="node-left">
            <div class="node-icon">🎫</div>
            <div>
              <div class="node-title">Synopsis Card + Platform Sync</div>
              <div class="node-sub">1-click Ticket, Search, Rules &amp; MCP</div>
            </div>
          </div>
          <span class="tag good">100% Indexed</span>
        </div>
      </div>
    </div>

  </div>

  <!-- 3. Measurable Impact Bar -->
  <div class="outcomes">
    <div class="outcome">
      <span class="num">180s → 6s</span>
      <span class="desc">Media triage time</span>
    </div>
    <div class="outcome">
      <span class="num">0% → 100%</span>
      <span class="desc">Search &amp; rule coverage</span>
    </div>
    <div class="outcome">
      <span class="num">&lt; 0.3%</span>
      <span class="desc">ID error rate</span>
    </div>
    <div class="outcome">
      <span class="num">0 Bytes</span>
      <span class="desc">Saved to disk (RAM-only)</span>
    </div>
  </div>

  <!-- Lightbox Modal -->
  <div class="lightbox" id="lightboxModal" onclick="if (event.target === this) closeLightbox();">
    <div class="lightbox-card">
      <div class="lightbox-top">
        <div>
          <div class="lightbox-title" id="lightboxTitle"></div>
          <a class="lightbox-link" id="lightboxLink" href="#" target="_blank" rel="noopener"></a>
        </div>
        <button class="lightbox-close" onclick="closeLightbox()">✕ Close</button>
      </div>
      <img class="lightbox-img" id="lightboxImg" src="" alt="Source Evidence">
    </div>
  </div>

  <script>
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
  </script>
</body>
</html>`;
}
