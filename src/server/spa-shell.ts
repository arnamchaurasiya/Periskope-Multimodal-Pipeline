/**
 * Unified Zero-Refresh SPA Shell
 * Renders both the Pitch Visual Opener (#pitchView) and the Live Interactive Dashboard (#dashboardView)
 * in a single HTML document so switching between /pitch and / is instantaneous with zero page reload.
 */

import { renderDashboardHtml } from './static-ui.ts';
import { getPitchParts } from './pitch-intro-ui.ts';

function extractBetween(source: string, startMarker: string, endMarker: string): string {
  const startIdx = source.indexOf(startMarker);
  const endIdx = source.indexOf(endMarker, startIdx + startMarker.length);
  if (startIdx === -1 || endIdx === -1) {
    throw new Error(`Could not extract SPA section between "${startMarker}" and "${endMarker}"`);
  }
  return source.slice(startIdx + startMarker.length, endIdx);
}

export function renderUnifiedAppHtml(initialView: 'pitch' | 'dashboard' = 'dashboard'): string {
  const dashHtml = renderDashboardHtml();
  const dashStyles = extractBetween(dashHtml, '<style>', '</style>');
  const dashMarkup = extractBetween(dashHtml, '<body>', '<!-- Frontend Logic Script -->');
  const dashScript = extractBetween(dashHtml, '<!-- Frontend Logic Script -->\n  <script>', '</script>\n</body>');

  const pitch = getPitchParts();

  const pitchDisplay = initialView === 'pitch' ? 'flex' : 'none';
  const dashDisplay = initialView === 'dashboard' ? 'flex' : 'none';
  const initialTitle =
    initialView === 'pitch'
      ? 'Periskope Pitch • Customer Research & Solution Overview'
      : 'Periskope Multimodal Intelligence Pipeline • Interactive Dashboard';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${initialTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    ${dashStyles}
    ${pitch.styles}
    /* Override initial view visibility cleanly */
    #pitchView { display: ${pitchDisplay}; }
    #dashboardView { display: ${dashDisplay}; }
  </style>
</head>
<body>
  <div id="pitchView" style="display: ${pitchDisplay};">${pitch.markup}</div>
  ${dashMarkup.replace('<div id="dashboardView">', `<div id="dashboardView" style="display: ${dashDisplay};">`)}

  <script>
    window.navigatePeriskopeView = function(targetView, skipPush) {
      var pitchEl = document.getElementById('pitchView');
      var dashEl = document.getElementById('dashboardView');
      if (!pitchEl || !dashEl) return;

      if (targetView === 'dashboard') {
        pitchEl.style.display = 'none';
        dashEl.style.display = 'flex';
        document.title = 'Periskope Multimodal Intelligence Pipeline • Interactive Dashboard';
        if (!skipPush && window.location.pathname !== '/') {
          window.history.pushState({ view: 'dashboard' }, '', '/');
        }
      } else {
        if (typeof activeAudio !== 'undefined' && activeAudio && !activeAudio.paused) {
          activeAudio.pause();
        }
        dashEl.style.display = 'none';
        pitchEl.style.display = 'flex';
        document.title = 'Periskope Pitch • Customer Research & Solution Overview';
        if (!skipPush && window.location.pathname !== '/pitch') {
          window.history.pushState({ view: 'pitch' }, '', '/pitch');
        }
      }
    };

    window.addEventListener('popstate', function(event) {
      var view = (event.state && event.state.view) || (window.location.pathname === '/pitch' ? 'pitch' : 'dashboard');
      window.navigatePeriskopeView(view, true);
    });
  </script>
  <script>${pitch.script}</script>
  <script>${dashScript}</script>
</body>
</html>`;
}
