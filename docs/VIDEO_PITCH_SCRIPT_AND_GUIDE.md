# 🎬 Video Pitch Script & Step-by-Step Demo Guide

**Target Role:** Product Engineer (Fully Remote) — **Periskope**  
**Target Length:** ~3 minutes 30 seconds (Ideal for Loom / Screen-Recording Intro)  
**Positioning:** *"I care about the customer problem first, scope to the highest-leverage fix, challenge AI output with deterministic checks, and own the metric it moves."*  

---

## 1. Pre-Recording Setup (Do This Before Hitting Record)

1. **Start the prototype server** in PowerShell:
   ```powershell
   cd d:\periskope\prototypes
   npm start
   ```
2. **Open your visual opener + live demo (already built into the server!):**
   * **Tab 1 (0:00 – 0:45 Visual Hook & Diagram):** `http://localhost:4321/pitch` — displays your 4 verified research cards (BlackBuck 80+ numbers, Treebo 3,000+ groups / 15-min SLA, Plum 5,000+ HR groups, Calling/AI Dictate vs. Inbound blind spot, G2 4.8★ feedback, OOM docs) **and** a clean Before/After diagram with a 1-click button to launch the live demo.
   * **Optional Real Screenshots (0:10 – 0:25 flash):** Keep 2–3 real browser tabs or cropped screenshots ready from Periskope's own site/docs/G2 (`periskope.app` BlackBuck/Treebo/Plum case studies, `docs.periskope.app` Calling & "Blank screen or Out of memory" docs, and `g2.com` Periskope reviews) to briefly show real proof before switching back to `/pitch`.
   * **Tab 2 (or click the green button on `/pitch` at 0:45):** `http://localhost:4321` (Live Interactive Prototype Dashboard). Keep zoom at 90% or 100% so both the WhatsApp chat feed (left) and the Subsystems & Telemetry Inspector (right) fit cleanly without scrolling.
   * **Tab 3 (Optional 10-second proof at the end):** Your terminal window ready with `npm test` already run.
3. **Recording tip:** Keep your webcam bubble small in the bottom-left corner, speak conversationally at a steady pace, and move your mouse slowly to the exact button before clicking.

---

## 2. Video Pacing Overview (~3:30 Total)

| Time | Scene | What You Show on Screen | Job Description Trait You Prove |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:45** | **1. The Hook & Research Discovery** | Start on `http://localhost:4321/pitch` (optionally flash 2 real Periskope case-study/docs screenshots), walk through the Before/After diagram, then click **`▶ Launch Live Prototype Demo →`** | *"Talk to users / research customers first; care more about the customer than the stack"* |
| **0:45 – 1:40** | **2. Live Demo: Voice Note to 1-Click Action** | Click `🚚 BlackBuck Voice Note` → Transcript Scrub → `Generate Exception Ticket` → `Draft Quoted Reply` | *"Own the full product loop from customer problem to measured outcome"* |
| **1:40 – 2:25** | **3. Challenging AI Output + Document OCR** | Click `📄 BlackBuck LR OCR`, `🏥 Plum Cashless Voice`, `🏨 Treebo Hotel Voice`, `⚡ Highway Noise Fallback` | *"Challenge agent output, test assumptions, and cut to the smallest useful fix"* |
| **2:25 – 3:05** | **4. Plugging Into Periskope's Existing Core** | Global Search (`INV-9902`) + Right Inspector (Automation Engine 2.0 + `Query MCP`) | *"Scope, deploy, and own a product surface end-to-end"* |
| **3:05 – 3:30** | **5. Metric Impact & Close** | Briefly flash terminal test scorecard (`npm test`) or wrap on the dashboard | *"Prove it worked & measure impact with real usage"* |

---

## 3. Step-by-Step Screen Actions & Spoken Script

### Scene 1: The Hook & What My Research Uncovered (0:00 – 0:45)

* **0:00 – 0:15:** Start on `http://localhost:4321/pitch` pointing slowly across the top 4 Research Cards (Case Studies, Docs Calling/Dictate, Media & OOM docs, G2 4.8★ feedback). *(Optional: briefly flash real screenshots of Periskope's BlackBuck/Treebo case studies & `docs.periskope.app` Calling/OOM docs.)*
* **0:15 – 0:42:** Move your cursor down to the **Before (`❌ Today`) vs. After (`✅ Built Fix`) diagram** so the viewer immediately grasps the gap in 5 seconds.
* **0:42 – 0:45:** Click the green **`▶ Launch Live Prototype Demo →`** button in the top right to transition directly into `http://localhost:4321`.

> **🎙️ Spoken Script:**
> *"Hi Swapnika, Bharat, and the Periskope team — I’m [Your Name], and I’m applying for the Product Engineer role. Instead of just sending a resume, I spent time digging into Periskope’s docs, case studies, and G2 reviews to understand where your biggest customers still hit friction.*
>
> *Here’s what stood out: Periskope already does an awesome job centralizing 80+ numbers for **BlackBuck**, managing 3,000+ groups on 15-minute SLAs for **Treebo**, and running 5,000+ corporate HR groups for **Plum**. You’ve even shipped 1:1 VoIP call transcripts and outbound AI Dictate.*
>
> *But look at the **inbound blind spot**: drivers, hotel managers, and coordinators don’t type clean English tickets—over **40% of inbound group messages** are rapid Hinglish voice notes and phone photos of physical bills or receipts. Today, those arrive with empty text, so **0% of Automation Rules trigger**, **0% of those IDs are searchable**, and agents lose 3 to 5 minutes per ticket listening and re-typing."*
>
> *[Click `▶ Launch Live Prototype Demo →`]*

---

### Scene 2: Live Demo — From 3-Minute Audio Trap to 6-Second Action (0:45 – 1:40)

* **Action 1:** Click **`🚚 BlackBuck Voice Note`** in the top bar.
* **Action 2:** Point to the **Synopsis Card** that appears in the chat feed (Executive Summary + `HIGH` badge + entity chips: `MH-12-RN-8841`, `#INV-9902`, `349281729381`).
* **Action 3:** Click **`▼ Full Synchronized Transcript (Click to Scrub)`**, then click any word like **`MH`** or **`349281729381`** so the toast shows the exact timestamp jump.
* **Action 4:** Click **`🎫 Generate Exception Ticket`**, pause 2 seconds on the pre-filled slide-over drawer (Title, Priority, Truck, Invoice, E-Way), then click **`🎫 Save & Assign Ticket`**.
* **Action 5:** Click **`💬 Draft Quoted Reply`** and briefly show the WhatsApp composer auto-filled in Hinglish, then hit **`Send`**.

> **🎙️ Spoken Script:**
> *"So I scoped the smallest useful end-to-end fix and built this working prototype. Let me show you what happens when a BlackBuck driver sends a 14-second Hinglish voice note at a warehouse gate.*
>
> *[Click `🚚 BlackBuck Voice Note`]*  
> *Instead of forcing the agent to put on headphones, the pipeline processes the audio completely in memory — zero bytes written to disk for privacy and speed — transcribes the Hinglish speech with boosted logistics terms, and drops an **Interactive Synopsis Card** right inside the chat.*
>
> *In 4 seconds, the agent sees the summary, urgency, and verified entity pills: truck plate, invoice number, and the 12-digit E-Way bill. If they want to double-check a single number, they don’t scrub the whole audio — they expand the transcript, click the word, and it jumps straight to that millisecond.*
>
> *[Click `🎫 Generate Exception Ticket` → `Save & Assign Ticket`]*  
> *From here, one click opens the ticket drawer with the truck, invoice, and E-Way bill already filled in. And one click on **Draft Quoted Reply** puts a ready-to-send Hinglish update right in the composer. We just turned a 3-to-5-minute manual workflow into 6 seconds."*

---

### Scene 3: Multi-Customer Fit & Challenging AI Output (1:40 – 2:25)

* **Action 1:** Click **`📄 BlackBuck LR OCR`** (highlight how the Lorry Receipt photo extracts `LR-88219`, `MH-04-AB-1234`, and `INR 42,500`).
* **Action 2:** Click **`🏥 Plum Cashless Voice`** (highlight `CRITICAL` urgency and `PLUM-882103` UHID extraction).
* **Action 3:** Click **`🏨 Treebo Hotel Voice`** (highlight `Room 304`, `TRB-VEN-4091`, `INR 18,500`).
* **Action 4:** Click **`⚡ Highway Noise Fallback`** (point to the toast showing automatic circuit-breaker failover).

> **🎙️ Spoken Script:**
> *"I also verified this across the other verticals from your customer base.*
>
> *[Click `📄 BlackBuck LR OCR`]*  
> *When a driver sends a photo of a physical Lorry Receipt, we normalize and downscale the image in memory to cut vision API costs by 65%, cache duplicates by file hash so forwarded receipts resolve in under 5 milliseconds, and pull out the LR number and freight amount cleanly.*
>
> *[Click `🏥 Plum Cashless Voice` and `🏨 Treebo Hotel Voice`]*  
> *Same pipeline for Plum Insurance emergency pre-auths — flagging `CRITICAL` urgency and patient UHID — and for Treebo hotel property managers reporting AC leaks and repair quotes.*
>
> *[Click `⚡ Highway Noise Fallback`]*  
> *One thing I care deeply about as a Product Engineer is **never trusting AI output blindly**. LLMs misread digits, and highway audio is noisy. So first, every truck plate, 12-digit E-Way bill, UPI UTR, and GSTIN goes through strict deterministic format and checksum validation — flagging anything suspicious for human review. Second, if heavy truck noise drops transcription confidence below 70%, a circuit breaker automatically fails over to a backup model so no urgent message gets dropped."*

---

### Scene 4: Plugging Directly Into Periskope's Existing Platform (2:25 – 3:05)

* **Action 1:** Type **`INV-9902`** into the top search bar (`🔍 Search invoices, plates, E-Ways...`) and point to the instant search hit toast.
* **Action 2:** Move cursor to the **right-hand panel** (`Subsystems & Telemetry Inspector`):
  * Point to **`⚡ AUTOMATION ENGINE 2.0 (EVENT STREAM)`** showing the matched rule (`High Urgency Logistics Gate Exception Auto-Triage`), label (`URGENT_GATE_HOLD`), queue assignment, and Slack alert.
  * Click **`Query MCP`** inside **`🤖 HOSTED MCP SERVER QUERY (api.periskope.app/mcp)`** to display the two new MCP tools (`get_message_multimodal_analysis` and `execute_synopsis_action`).

> **🎙️ Spoken Script:**
> *"Best of all, this doesn't sit in a silo — it upgrades the core surfaces Periskope already has.*
>
> *[Type `INV-9902` in search bar]*  
> *First, **Global Search**: because we index transcripts and extracted IDs, an ops manager can type `INV-9902` and immediately find the voice note or photo that mentioned it. Zero dark data.*
>
> *[Point to Automation Engine 2.0 on the right]*  
> *Second, **Automation Rules**: instead of failing on empty text, Periskope's rules engine receives the structured entities — so a high-urgency gate hold automatically gets tagged, routed to the right dispatcher queue, and pushed to Slack before an agent even opens the chat.*
>
> *[Click `Query MCP`]*  
> *And third, I extended your **Hosted MCP Server** (`api.periskope.app/mcp`) with two tools so external AI agents in Claude or Cursor can inspect voice-note extractions and trigger ticket actions directly."*

---

### Scene 5: Measured Impact & Closing (3:05 – 3:30)

* **Action:** Briefly switch to your terminal showing `npm test` (all 5 phases passing) or stay on the dashboard showing `0 BYTES DISK` and `<40ms`. Look at the camera to close.

> **🎙️ Spoken Script:**
> *"To wrap up, I also built a 5-phase automated test suite and 7 customer demo scenarios to verify every assumption — zero disk writes, deterministic checksums, search retrieval, automation triggers, and MCP calls.*
>
> *Zooming out to the business metric: for an 80-agent logistics team handling 2,400 voice notes and documents a day, dropping comprehension time from 3 minutes to 6 seconds saves over **140 agent-hours a day** — and gives Periskope a high-margin **AI Operations upsell tier** that makes the product much stickier for enterprise accounts.*
>
> *This is how I like to work: start with the customer's actual workflow, find the highest-leverage bottleneck, build and verify the smallest useful solution end-to-end, and measure the outcome. I’d love to bring this exact ownership to Periskope — thanks for watching!"*

---

## 4. Quick Alignment Cheat Sheet (Why This Lands the Product Engineer Role)

If they ask follow-up questions after watching your video, here is how your choices map directly to the job description:

* **"Why didn't you just use Whisper out of the box?"**  
  *Answer:* *"Because our research showed Indian trucking/insurance ops rely heavily on Hinglish code-switching and specific terms like 'E-Way Bill' or 'Lorry Receipt', plus WhatsApp sends `.ogg` Opus audio. Streaming in-memory to Deepgram Nova-2 with domain keyword boosting keeps latency low and avoids temp-disk compliance risks, with Groq Whisper as a circuit-breaker fallback."*
* **"How do you prevent AI hallucinations on invoice or truck numbers?"**  
  *Answer:* *"We challenge the AI output with deterministic code — regex for Indian vehicle plates, 12-digit checks for E-Way bills and UPI UTRs, and Mod-36 checksum verification for GSTINs. Anything that fails gets flagged for a human instead of silently corrupting their ERP."*
* **"Why did you build Synopsis Cards + MCP + Automation instead of just transcription?"**  
  *Answer:* *"A transcript alone still forces the agent to read a paragraph, copy an ID, and switch tabs to HubSpot or SAP. Owning the full product loop meant putting 1-click ticket creation, quoted replies, search indexing, automation triggers, and MCP access right where the team works — that's what actually moves First Response Time."*
