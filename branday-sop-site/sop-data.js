/* ══ Branday SOP — content data ══ */

const STEPS = [
  { id:1, title:"Intake", track:"both", owner:"Client Success Manager (CSM)",
    trigger:"Client submits a request via the Branday intake form.",
    sla:{ v:"24 hrs", starts:"When intake is submitted by the client.", pauses:"Waiting on the client to complete incomplete fields." },
    cols:[
      { k:"Required brief fields", items:["Asset type (social post, ad, landing page, logo, packaging)","Objective / use case (campaign, brand refresh, launch)","Platform / channel (Instagram, web, email, print)","Dimensions & technical specs (if known)","Client timeline expectation","Reference examples or mood-board links"] },
      { k:"Intake evaluation", items:["Review clarity and completeness","Confirm the request is within scope","Evaluate deadline realism (ownership & feasibility)","Push back if information is incomplete, out of scope, or timing is unrealistic","Define deliverables, objective, assets, deadline, and priority"] }
    ],
    rule:{ k:"Out-of-scope examples", t:"New functionality or features · design layout changes (beyond swapping images and copy) · logic rework · research or discovery work · video recording · complex VFX or cinematic production · complex SFX or advanced audio." },
    ops:{ k:"Ops actions at intake", items:["Product assigns the Product complexity tier","Ops assigns the Design complexity tier","Ops sets the Track field in Asana: Standard or Design-only"] },
    out:[ {c:"ok", t:"All fields complete → Creative team review"}, {c:"rev", t:"Incomplete, unclear, or out of scope → Clarification needed"} ] },

  { id:2, title:"Clarification", track:"both", owner:"Client Success Manager (CSM)",
    trigger:"Incomplete or unclear intake submitted by the client.",
    sla:{ v:"24–48 hrs", starts:"When the task enters Clarification needed.", pauses:"Waiting on the client response." },
    cols:[ { k:"Actions", items:["The CSM resolves open questions with the client","Product is optionally consulted for early feasibility flags","Task moves on only when fully defined"] } ],
    rule:{ k:"Rule", t:"No task may enter Creative team review unless all intake fields are fully defined." },
    out:[ {c:"ok", t:"All fields complete → Creative team review"} ] },

  { id:3, title:"Creative team review", track:"both", owner:"Design Director / Creative team",
    trigger:"A completed, fully defined brief (see Appendix A).",
    sla:{ v:"24 hrs", starts:"When the task enters Creative team review.", pauses:"Waiting on internal alignment or missing inputs." },
    cols:[
      { k:"Review", items:["Is this net-new, or based on existing work?","Does it need thinking, or just execution?","Is there a little concepting followed by a lot of production?"] },
      { k:"Outputs before advancing", items:["Update the Design complexity tier if needed","Set Task type: Concept / Production-only / Hybrid","Confirm Product can meet the due date","Client kickoff call for Medium and High complexity","Translate the request into a Work Order (WO)"] }
    ],
    rule:{ k:"Rule", t:"No task may enter Client review until all intake fields are defined and complexity and Task type are set. Product may optionally be looped in here for High-complexity requests." },
    out:[ {c:"ok", t:"Work Order created → Client review"} ] },

  { id:4, title:"Client review", track:"both", gate:"★ Mandatory gate", owner:"Client Success Manager (CSM)",
    extra:"Creative team added as collaborator — mandatory on every task.",
    trigger:"Work Order created by the Creative team.",
    sla:{ v:"48 hrs", starts:"When the task enters Client review.", pauses:"Waiting on client approval of the Work Order." },
    cols:[ { k:"Gate criteria — all must be true", items:["Client reviewed and confirmed the brief in writing","Work Order completed by the CSM and attached to Asana","No open questions remain","Complexity tier set or confirmed","Internal deadline calculated and recorded","Work Order version-controlled if updates were required"] } ],
    out:[ {c:"ok", t:"Approval received → Step 5 (Copy)"}, {c:"rev", t:"Scope change → restart Intake"} ] },

  { id:5, title:"Copy", track:"both", owner:"Creative team (copy) — client sign-off via CSM",
    trigger:"Approved Client review (Step 4).",
    sla:{ v:"Per tier", starts:"When the task enters Copy after Client review approval.", pauses:"Waiting on the client to approve the copy document." },
    rule:{ k:"Copy-first rule", t:"No task may enter Design in progress until the copy document is written and approved by the client. Design uses the approved copy verbatim. Any later copy change returns the task to this step." },
    cols:[
      { k:"Actions", items:[
        "Draft the copy from the approved brief: headline, subhead, body, CTA, and any legal or disclaimer lines",
        "Build it in the asset-specific copy template (see below) so the structure matches the deliverable",
        "Hold the copy to the brand voice and to the key message and supporting points in the Creative Brief",
        "Send the draft to the client for review and approval through the CSM (single channel)",
        "Capture client edits, finalize, and lock the approved version",
        "Note character or length limits where the channel constrains them"
      ] },
      { k:"Output", items:[
        "A separate Google Doc holding the final, client-approved copy — one doc per task, linked in the Asana task",
        "Client approval recorded in the doc (approver name and date) or in an Asana comment",
        "Locked copy version handed to design as the verbatim source of truth for all on-asset text",
        "The copy template filled per the table below, by deliverable type"
      ] }
    ],
    table:{ head:["Deliverable","Copy doc template — sections to complete"], rows:[
      ["Social media asset","Platform · hook / first line · caption body · hashtags · CTA · link · alt text"],
      ["Video","Working title · logline · script (VO and on-screen text, by scene) · captions · end-card CTA"],
      ["Website / landing page","Page title · meta description · H1 · section headings · body blocks · CTAs · form labels · microcopy"],
      ["Email","Subject lines (2–3) · preview text · header · body · CTA · footer / unsubscribe line"],
      ["Branding","Brand-name treatment · tagline options · boilerplate / about · key messages · tone notes"],
      ["Packaging","Front-of-pack headline · product descriptor · features and benefits · directions / usage · legal and regulatory · SKU / barcode notes"]
    ] },
    out:[ {c:"ok", t:"Copy approved by the client → Step 6 (Design in progress)"}, {c:"rev", t:"Copy not approved → revise and re-submit (stays in Copy)"} ] },

  { id:6, title:"Design in progress", track:"both", owner:"Design team",
    extra:"Product added as collaborator — mandatory on 100% of tasks, at this stage, no exceptions.",
    trigger:"Approved copy document (Step 5).",
    sla:{ v:"Per tier", starts:"When the task enters Design in progress.", pauses:"Waiting on client inputs or internal dependencies." },
    rule:{ k:"Next step", t:"After Step 6, both tracks go to Step 7 (QA / QC). The track split happens after QA: the Standard track adds Product review (Step 8); the Design-only track skips it." },
    table:{ head:["Deliverable","Initial concept output"], rows:[
      ["Social media asset","Static mockup in Figma (or image export): layout, approved copy, visual direction"],
      ["Video","Rough cut or storyboard: structure, pacing, visual approach"],
      ["Website / landing page","Low-to-mid fidelity wireframe, Figma layout, or PDF: structure, hierarchy, key sections"],
      ["Branding","Concept routes (logo + visual direction) in Figma or slides"],
      ["Packaging","Static mockup: layout, content placement, visual direction"] ] },
    cols:[ { k:"Product role", items:["Product reviews work-in-progress for early feasibility flags","No assumptions about simplicity — Product validates every request"] } ],
    out:[ {c:"ok", t:"Both tracks → Step 7 (QA / QC)"} ] },

  { id:7, title:"QA / QC", track:"both", gate:"★ Quality gate", owner:"Design team (self, AI-assisted) → CSM review",
    extra:"Runs right after design — before Product review and before the client sees the work. Two sub-steps: (7a) the designer self-QAs with AI tools using the checklist below, then (7b) the CSM does a final review. No separate peer reviewer.",
    trigger:"Design complete (Step 6) — both tracks.",
    sla:{ v:"48 hrs", starts:"When the completed design enters QA / QC.", pauses:"Waiting on corrected files or on the CSM review." },
    cols:[
      { k:"7a · Self QA — AI-assisted (Design)", items:[
        "Export the asset and gather the brief and the approved copy document",
        "Run the asset through an AI tool (e.g. ChatGPT or Claude) using the QA / QC checklist below — paste in the export, the brief, and the approved copy",
        "Fix every issue the AI flags, then re-run until it returns a clean pass",
        "Attach the AI QA report (or a short summary) to the Asana task"
      ] },
      { k:"AI QA / QC checklist — paste into your AI tool with the asset, brief & approved copy", items:[
        "Spelling, grammar, and punctuation across all visible text",
        "On-asset copy matches the approved copy document word for word — flag any difference",
        "Brand: colors match the Branday hex values, type is Cabin, the logo is correct and undistorted",
        "Layout: alignment, even spacing, nothing clipped or overlapping, safe margins respected",
        "Specs: correct dimensions, aspect ratio, and resolution for the target platform",
        "Required elements present: logo, CTA, URL, and any legal / disclaimer lines from the brief",
        "Accessibility: text contrast meets WCAG AA and text is legible at the smallest size",
        "Consistency across every size and variant in the set",
        "Export hygiene: correct file format and color profile, no placeholder or lorem text",
        "Ask the AI to return pass / fail per item, with the specific issue and where it is"
      ] },
      { k:"7b · CSM review", items:[
        "CSM reviews the AI-passed asset against the brief and the approved copy",
        "Confirms brand, message, and client requirements are met",
        "Signs off in Asana, or returns the task to Step 6 with specific notes"
      ] },
      { k:"Output — what QA / QC produces", items:[
        "AI QA report attached to the Asana task, with a pass noted per checklist item",
        "CSM sign-off (name and date) in Asana",
        "A QA-passed asset package, ready for Product review or the client, with clean exports",
        "Defect log: issues the AI or CSM flagged and how each was resolved"
      ] }
    ],
    rule:{ k:"AI-assisted QA rule", t:"Self QA is done with AI tools, not a peer reviewer. The designer must clear every AI-flagged issue before the CSM review. Defects route back to Step 6, and QA / QC re-runs on every revision loop." },
    out:[
      {c:"ok", t:"QA passed → Standard: Step 8 (Product review) · Design-only: Step 9 (Client feedback)"},
      {c:"rev", t:"Issues found by AI or CSM → Step 6 (Design in progress), then re-QA"}
    ] },

  { id:8, title:"Product review", track:"std", gate:"★ Mandatory gate", owner:"Product team",
    trigger:"QA-passed concepts — the output of Step 7 (QA / QC), Standard track.",
    sla:{ v:"48 hrs / per tier", starts:"When the task enters the Product review column.", pauses:"Waiting on client clarification (routed via the CSM)." },
    rule:{ k:"Revision-loop cap", t:"The design ↔ product review loop is capped at 2 cycles. A 3rd cycle must be escalated to Ops before continuing." },
    cols:[ { k:"Product responsibilities", items:["Feasibility — can this be productized as designed? (materials, scale, cost, platform, tooling)","Design feedback — adjustments for production viability, in Asana to Design","Clarifying questions — routed through the CSM to the client","Production estimate — days, dependencies, risks","Update the Product complexity tier if needed","Confirm the Product ETA in Asana"] } ],
    out:[ {c:"ok", t:"Approved for production → Step 9 (Client feedback)"}, {c:"rev", t:"Needs revision → Step 6 (Design in progress) (counts toward the 2-cycle cap)"} ] },

  { id:9, title:"Client feedback", track:"both", owner:"Client Success Manager (CSM)",
    extra:"Light-touch model. The Standard track enters from Product review (Step 8); the Design-only track enters from QA / QC (Step 7). The client only sees QA-passed work.",
    trigger:"QA-passed design — approved at Product review (Step 8, Standard) or straight from QA / QC (Step 7, Design-only).",
    sla:{ v:"2–3 business days", starts:"When the design is presented to the client.", pauses:"None — if the client is unresponsive at 3 days, escalate to Ops." },
    rule:{ k:"Rule", t:"Max 2 client feedback cycles in either track. Each cycle returns the task to Step 6 (and re-runs QA / QC at Step 7). On the Design-only track, Product is not required during revision loops unless the Creative Director flags a technical question." },
    cols:[ { k:"Actions", items:["Present the refined, QA-passed design (link the Figma)","Push toward a single decision — avoid open-ended back-and-forth","Changes → return to Step 6 (counts toward the cap)"] } ],
    out:[ {c:"ok", t:"Standard: approval → Step 10 (Ready for production)"}, {c:"ok", t:"Design-only: approval → Step 12 (Delivery)"}, {c:"rev", t:"Changes requested → Step 6 (max 2 cycles)"} ] },

  { id:10, title:"Ready for production", track:"std", gate:"Hard gate", owner:"All stakeholders (gate check)",
    trigger:"Client approval at Client feedback (Step 9), Standard track.",
    cols:[ { k:"All must be true before In production", items:["QA / QC passed with documented sign-off","Design finalized and approved by the client","Product feasibility confirmed with sign-off","Production timeline estimated and agreed","No open questions or unresolved items"] } ],
    rule:{ k:"No exceptions", t:"A task cannot enter In production unless every gate criterion is confirmed." },
    out:[ {c:"ok", t:"All criteria met → In production"} ] },

  { id:11, title:"In production", track:"std", owner:"Product team",
    trigger:"Passed the Ready-for-production hard gate.",
    sla:{ v:"Per estimate", starts:"When the task enters In production; runs against the Product-review estimate.", pauses:"A blocker is flagged and acknowledged by Ops." },
    cols:[
      { k:"Actions", items:["Build the final asset per approved design and brief","QA for platform / channel compatibility","Track progress against the estimate in Asana","Flag new blockers immediately to the CSM / Creative Director"] },
      { k:"Delivery formats (one or more)", items:["Link to the live asset","Screenshot(s)","Email test(s) sent to client stakeholders"] }
    ],
    out:[ {c:"ok", t:"Final asset complete → Step 12 (Delivery)"} ] },

  { id:12, title:"Delivery", track:"both", owner:"Client Success Manager (CSM)",
    trigger:"Client approval at Client feedback (Step 9). Standard track: built in production (Step 11). Design-only: straight from Client feedback.",
    sla:{ v:"24 hrs", starts:"When the asset is ready to deliver.", pauses:"None." },
    cols:[ { k:"Actions", items:["Deliver the final asset in the agreed format (link, file, screenshot, email test)","Confirm the client received and can access it","Note delivery date and format in Asana","Do not close the task — leave it open pending written acceptance"] } ],
    out:[ {c:"ok", t:"Client confirms receipt → Step 13"} ] },

  { id:13, title:"Completion & close", track:"both", owner:"Client Success Manager (CSM)",
    trigger:"Client confirms receipt and acceptance.",
    sla:{ v:"3 business days", starts:"When delivery is confirmed by the CSM.", pauses:"None — deemed-accepted rule applies at 5 business days." },
    cols:[ { k:"Actions", items:["Obtain written acceptance (email or Asana comment)","Close the task with delivery confirmation and acceptance documented","Flag recurring issues to Ops for the monthly health check"] } ],
    rule:{ k:"Deemed-accepted rule", t:"If no response within 3 business days, follow up once. If still no response after 5 business days total, close the task, note “No objection received — deemed accepted” in Asana, and notify Ops." },
    out:[ {c:"ok", t:"Task closed with documented or deemed acceptance"} ] }
];

const SLAS = [
  { stage:"Intake → Ready for design", target:"24–48 hrs", starts:"Request received by the CSM via any channel", pauses:"Awaiting client completion of intake fields", track:"both" },
  { stage:"Clarification", target:"24 hrs", starts:"Task enters Clarification needed", pauses:"Awaiting client response", track:"both" },
  { stage:"Creative review", target:"24 hrs", starts:"Task enters Creative review", pauses:"Awaiting internal alignment or missing inputs", track:"both" },
  { stage:"Client review", target:"48 hrs", starts:"Task enters Client review", pauses:"Awaiting client approval of the Work Order", track:"both" },
  { stage:"Copy", target:"Per tier", starts:"Task enters Copy after Client review approval", pauses:"Awaiting client approval of the copy document", track:"both" },
  { stage:"Design in progress", target:"Per tier", starts:"Task enters Design in progress", pauses:"Awaiting client inputs or dependencies", track:"both" },
  { stage:"QA / QC", target:"48 hrs", starts:"Completed design enters QA / QC", pauses:"Awaiting corrected files or missing source assets", track:"both" },
  { stage:"Product review", target:"48 hrs / per tier", starts:"Task enters Product review", pauses:"Awaiting client clarification", track:"std" },
  { stage:"Client feedback", target:"2–3 bus. days", starts:"Design presented to the client", pauses:"None — escalate at 3 days", track:"both" },
  { stage:"Production", target:"Per estimate", starts:"Task enters In production", pauses:"Blocker flagged and acknowledged by Ops", track:"std" },
  { stage:"Escalation response", target:"4 hrs", starts:"Escalation flagged to Ops (business hours)", pauses:"None — Ops must respond within SLA", track:"both" },
  { stage:"Delivery", target:"24 hrs", starts:"Asset ready to deliver", pauses:"None", track:"both" },
  { stage:"Completion / acceptance", target:"3 business days", starts:"Delivery confirmed by the CSM", pauses:"None — deemed accepted at 5 days", track:"both" }
];

const RULES = [
  { n:1, t:"Product inclusion is mandatory", d:"Product is added to 100% of tasks when they enter Design in progress. No exceptions, regardless of perceived complexity or timeline pressure." },
  { n:2, t:"No design → production skip", d:"Every task passes through Product review before production. Bypassing it is not permitted under any circumstance, including rush requests." },
  { n:3, t:"No assumptions", d:"Design cannot assume a request is simple. Product validates every request independently. Assumptions that cause rework are a process failure, reviewed in the monthly health check." },
  { n:4, t:"Single communication channel", d:"All client-facing communication routes through the CSM. Product and Design do not contact clients directly. All Product questions for clients route through the CSM." },
  { n:5, t:"Light-touch client model", d:"Client feedback cycles are capped at 2 rounds per task. Present polished, aligned work. Beyond 2 cycles, escalate to Ops and start a scope-reset conversation." },
  { n:6, t:"Revision-loop cap", d:"The design ↔ product review loop is capped at 2 cycles. A 3rd cycle needs Ops review first. Both counters are tracked as custom fields in Asana." },
  { n:7, t:"Design-only track exception (non-web deliverables)", d:"Tasks with no web development, code, or technical production follow the Design-only track, bypassing Steps 8, 10, and 11. QA / QC (Step 7) and Client feedback (Step 9) stay mandatory in both tracks, with the same 2-cycle feedback cap. After QA sign-off at Step 7 and approval at Step 9, Design-only tasks go straight to Step 12 (Delivery), then Step 13.", more:{
    qualifies:["Static social media assets with no technical implementation","Print-ready files (packaging, collateral, print ads)","Brand identity deliverables (logos, guidelines, type systems) with no web component","Video content with no platform integration","Standalone image assets for client-side use"],
    declare:["Ops marks Task type as “Design-only track” at Step 3","Rationale noted in a one-line Asana comment: “No web/technical production required — bypassing Steps 8, 10–11”"],
    notWhen:["The asset will be implemented on a website, app, or platform by Branday","The deliverable involves code, CMS updates, or integration with existing systems","The Creative Director is uncertain — in ambiguous cases, the standard track applies"],
    escalation:"If Ops or Product disagrees with the bypass after review, the task reverts to the standard track immediately. No production proceeds until alignment is reached."
  } }
];

/* Appendix A — the real two-part Creative Brief template */
const BRIEF_META = ["Client","Brand / Product","Project name","Date","Prepared by"];
const BRIEF_FULL = [
  ["Project overview","What are we creating, and what is this for? Short summary of the request plus important background."],
  ["Objective","What should this work accomplish? What should the audience understand, feel, or do after seeing it?"],
  ["Audience","Who is this for? Describe the intended audience simply and clearly."],
  ["Key message","What is the main thing this piece should communicate?"],
  ["Supporting points","What details, proof points, or product facts support the main message?"],
  ["Deliverables & specs","Format, size, duration, versions, quantity — everything that defines the scope."],
  ["Channel / placement","Where will this appear? Website, email, social, paid media, print, sales, presentation, in-office, HCP materials."],
  ["Creative direction","How should this feel? Tone, style, mood, visual direction, helpful references."],
  ["Required elements","What must be included? Logo, product name, CTA, URL, offer, legal line, disclaimer, product image, headline direction."],
  ["Compliance / legal / brand notes","Any restrictions or required rules: legal, medical, regulatory, claim, or brand guidance."],
  ["Assets provided","What has been shared? Logos, guidelines, images, videos, references, copy docs, previous work, links, working files."],
  ["Still needed","What is needed to begin or complete the work? Missing assets, approvals, copy, references, or legal language."],
  ["Notes / open questions","Anything else the team or client should know: open questions, assumptions, decisions in progress."]
];
const BRIEF_TIMING = ["First draft","Feedback due","Revisions","Final approval","Final delivery"];
const BRIEF_CONFIRM = [
  ["Brief reference","Which brief or materials are we referencing? Title, date, or source of the original."],
  ["Alignment","What is already clear and aligned? Only the essentials being confirmed."],
  ["Open questions","What still needs clarification before work begins?"],
  ["Assumptions","What are we assuming based on the brief and materials received?"],
  ["Recommendations / scope notes","Any suggested refinements, scope clarifications, or timing concerns to flag before proceeding?"],
  ["Still needed","What is still needed from the client to begin or complete the work?"]
];
