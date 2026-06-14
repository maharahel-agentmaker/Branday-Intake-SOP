/* ══ Branday SOP — render + interactions ══ */
(function(){
  const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const trackPill = t => t==="std" ? '<span class="pill pill-std">Standard only</span>'
    : t==="dot" ? '<span class="pill pill-dot">Design-only</span>'
    : '<span class="pill pill-both">Both tracks</span>';

  /* ---- Steps ---- */
  const stepsEl = document.getElementById("steps");
  STEPS.forEach(s=>{
    const det = document.createElement("details");
    det.className = "step" + (s.gate ? " gate" : "");
    det.id = "step"+s.id; det.open = true;
    if(s.track==="std") det.setAttribute("data-track","std");

    let meta = trackPill(s.track);
    if(s.gate) meta = '<span class="gate-tag">'+esc(s.gate)+'</span>' + meta;
    if(s.sla) meta = '<span class="pill pill-both" style="background:var(--surface-warm);color:#9c6a00">SLA '+esc(s.sla.v)+'</span>' + meta;

    let body = "";
    if(s.extra) body += '<div class="callout callout-warn" style="margin-top:14px"><span class="callout-k">Note</span>'+esc(s.extra)+'</div>';

    // info grid: trigger + sla
    body += '<div class="sgrid">';
    body += '<div><div class="srow"><div class="k">Owner</div><div class="v">'+esc(s.owner)+'</div></div>';
    if(s.trigger) body += '<div class="srow"><div class="k">Trigger</div><div class="v">'+esc(s.trigger)+'</div></div>';
    body += '</div>';
    if(s.sla){
      body += '<div><div class="sla-chip"><span class="big">'+esc(s.sla.v)+'</span>'
        + '<span class="meta"><b>Clock starts:</b> '+esc(s.sla.starts)+'<br><b>Pauses:</b> '+esc(s.sla.pauses)+'</span></div></div>';
    }
    body += '</div>';

    if(s.rule) body += '<div class="callout callout-rule" style="margin-top:16px"><span class="callout-k">'+esc(s.rule.k)+'</span>'+esc(s.rule.t)+'</div>';

    (s.cols||[]).forEach(c=>{
      const isChecklist = /checklist/i.test(c.k);
      body += '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:18px 0 8px">'
        + '<h3 class="subh" style="font-size:14px;margin:0">'+esc(c.k)+'</h3>'
        + (isChecklist ? '<button type="button" class="copy-cl" style="font-family:var(--font-sans);font-size:12px;font-weight:700;cursor:pointer;border:1px solid var(--border-strong);background:#fff;color:var(--fg);border-radius:8px;padding:6px 12px">Copy checklist</button>' : '')
        + '</div><ul class="clean">';
      c.items.forEach(i=> body += '<li>'+esc(i)+'</li>');
      body += '</ul>';
    });

    if(s.table){
      body += '<div class="tbl-wrap scroll" style="margin-top:14px"><table class="btable"><thead><tr>';
      s.table.head.forEach(h=> body += '<th>'+esc(h)+'</th>'); body += '</tr></thead><tbody>';
      s.table.rows.forEach(r=>{ body += '<tr>'; r.forEach((c,i)=> body += '<td'+(i===0?' style="font-weight:700;width:200px"':'')+'>'+esc(c)+'</td>'); body += '</tr>'; });
      body += '</tbody></table></div>';
    }

    if(s.out){
      body += '<h3 class="subh" style="font-size:14px;margin:18px 0 8px">Output</h3>';
      s.out.forEach(o=> body += '<div class="outcome '+o.c+'"><span class="mk">'+(o.c==="ok"?"✓":"↻")+'</span><span>'+esc(o.t)+'</span></div>');
    }

    det.innerHTML =
      '<summary><span class="snum">'+String(s.id).padStart(2,"0")+'</span>'
      + '<div><div class="stitle">'+esc(s.title)+'</div><div class="sowner">'+esc(s.owner)+'</div></div>'
      + '<div class="smeta">'+meta
      + '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg></div></summary>'
      + '<div class="sbody">'+body+'</div>';
    stepsEl.appendChild(det);
  });

  /* ---- Copy-checklist buttons (e.g. the AI QA / QC checklist) ---- */
  const copyText = (text) => new Promise(resolve=>{
    const fallback = () => {
      try{
        const ta=document.createElement("textarea"); ta.value=text;
        ta.style.position="fixed"; ta.style.top="-9999px"; ta.setAttribute("readonly","");
        document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
        const ok=document.execCommand("copy"); document.body.removeChild(ta); resolve(ok);
      }catch(e){ resolve(false); }
    };
    if(navigator.clipboard && window.isSecureContext){
      navigator.clipboard.writeText(text).then(()=>resolve(true)).catch(fallback);
    } else { fallback(); }
  });
  stepsEl.addEventListener("click", e=>{
    const btn = e.target.closest(".copy-cl"); if(!btn) return;
    const wrap = btn.parentElement;
    const head = (wrap.querySelector(".subh")||{}).textContent || "Checklist";
    const ul = wrap.nextElementSibling;
    const items = ul ? [...ul.querySelectorAll("li")].map(li=> "- " + li.textContent) : [];
    const text = head + "\n" + items.join("\n");
    const o = btn.textContent;
    copyText(text).then(ok=>{ btn.textContent = ok ? "Copied ✓" : "Select & copy manually"; setTimeout(()=> btn.textContent = o, 1600); });
  });

  /* ---- SLA cheat-sheet ---- */
  const slaGrid = document.getElementById("slaGrid");
  SLAS.forEach(s=>{
    const c = document.createElement("div");
    c.className = "sla-card";
    if(s.track==="std") c.setAttribute("data-track","std");
    c.innerHTML = '<div class="top"><span class="stage">'+esc(s.stage)+'</span><span class="target">'+esc(s.target)+'</span></div>'
      + (s.track==="std" ? '<div>'+trackPill("std")+'</div>' : '')
      + '<div class="cs"><b>Starts:</b> '+esc(s.starts)+'</div>'
      + '<div class="cs"><b>Pauses:</b> '+esc(s.pauses)+'</div>';
    slaGrid.appendChild(c);
  });

  /* ---- Rules ---- */
  const rulesEl = document.getElementById("rules");
  RULES.forEach(r=>{
    const d = document.createElement("div");
    d.className = "rule"; if(r.n===7) d.setAttribute("data-track","dot");
    let inner = '<div class="rn">'+r.n+'</div><div style="flex:1"><div class="rt">Rule '+r.n+' — '+esc(r.t)+'</div><div class="rd">'+esc(r.d)+'</div>';
    if(r.more){
      const block = (title,items,cls) => '<h3 class="subh" style="font-size:13px;margin:14px 0 6px">'+title+'</h3><ul class="clean '+(cls||"")+'">'+items.map(i=>'<li>'+esc(i)+'</li>').join("")+'</ul>';
      inner += block("Qualifies for the design-only track", r.more.qualifies);
      inner += block("How to declare the bypass", r.more.declare);
      inner += block("Not permitted when", r.more.notWhen, "sub");
      inner += '<div class="callout callout-warn" style="margin-top:10px"><span class="callout-k">Exception escalation</span>'+esc(r.more.escalation)+'</div>';
    }
    inner += '</div>';
    d.innerHTML = inner;
    rulesEl.appendChild(d);
  });

  /* ---- Appendix A: fillable Creative Brief ---- */
  const mount = document.getElementById("briefMount");
  const field = (key,label,q,area) => {
    const id = "bf_"+key;
    const ctrl = area
      ? '<textarea data-brief id="'+id+'" rows="2"></textarea>'
      : '<input type="text" data-brief id="'+id+'">';
    return '<div class="bf"><label for="'+id+'">'+label+(q?'<span class="q">'+esc(q)+'</span>':'')+'</label>'+ctrl+'</div>';
  };
  let metaHtml = '<div class="bf-meta">';
  BRIEF_META.forEach((m,i)=> metaHtml += field("meta"+i, esc(m), "", false));
  metaHtml += '</div>';

  let fullHtml = metaHtml;
  BRIEF_FULL.forEach((f,i)=> fullHtml += field("full"+i, '<span class="bf-num">'+(i+1)+'</span>'+esc(f[0]), f[1], true));
  // timing
  fullHtml += '<div class="bf"><label><span class="bf-num">'+(BRIEF_FULL.length+1)+'</span>Timing<span class="q">Key dates for this project.</span></label><div class="timing-grid">';
  BRIEF_TIMING.forEach((t,i)=> fullHtml += '<div class="bf" style="margin:0"><label for="bf_time'+i+'" style="font-size:11px">'+esc(t)+'</label><input type="text" data-brief id="bf_time'+i+'"></div>');
  fullHtml += '</div></div>';
  fullHtml += field("approval", '<span class="bf-num">'+(BRIEF_FULL.length+2)+'</span>Approval', "Confirm this brief reflects the scope, deliverables, timing, and direction so we can proceed.", true);

  let confHtml = '<p class="note-mini" style="margin-bottom:14px">Use when the client has already submitted a strong brief.</p>' + metaHtml.replace(/bf_meta/g,"bf_cmeta");
  BRIEF_CONFIRM.forEach((f,i)=> confHtml += field("conf"+i, '<span class="bf-num">'+(i+1)+'</span>'+esc(f[0]), f[1], true));
  confHtml += field("confapproval", '<span class="bf-num">'+(BRIEF_CONFIRM.length+1)+'</span>Confirmation & approval', "Confirm the above, including open questions and assumptions, so we can proceed.", true);

  mount.innerHTML =
    '<div class="brief">'
    + '<div class="brief-head"><div class="orb"></div><h3>Creative brief</h3><p>Internal working document and client approval record. Fill it in, then print to PDF or copy into the Asana task.</p></div>'
    + '<div class="brief-bar"><span class="hint">Saved to this browser as you type.</span><span class="spacer"></span>'
    + '<button class="mini-btn" id="briefReset">Clear</button><button class="mini-btn primary" id="briefPrint">Print / save PDF</button></div>'
    + '<div class="brief-body">'
    + '<div class="brief-tabs"><button class="brief-tab active" data-panel="full">Full creative brief</button><button class="brief-tab" data-panel="conf">Brief confirmation</button></div>'
    + '<div class="brief-panel active" data-panel="full">'+fullHtml+'</div>'
    + '<div class="brief-panel" data-panel="conf">'+confHtml+'</div>'
    + '</div></div>';

  // tabs
  mount.querySelectorAll(".brief-tab").forEach(b=> b.addEventListener("click",()=>{
    mount.querySelectorAll(".brief-tab").forEach(x=>x.classList.remove("active"));
    mount.querySelectorAll(".brief-panel").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    mount.querySelector('.brief-panel[data-panel="'+b.dataset.panel+'"]').classList.add("active");
  }));
  // persistence
  const KEY = "branday_brief_v3";
  const fields = () => mount.querySelectorAll("[data-brief]");
  const load = () => { try{ const d=JSON.parse(localStorage.getItem(KEY)||"{}"); fields().forEach(f=>{ if(d[f.id]!=null) f.value=d[f.id]; }); }catch(e){} };
  const save = () => { const d={}; fields().forEach(f=> d[f.id]=f.value); localStorage.setItem(KEY, JSON.stringify(d)); };
  fields().forEach(f=> f.addEventListener("input", save));
  load();

  /* ---- Attachments: reference links + mood-board images ---- */
  const AKEY = "branday_brief_assets_v3";
  let assets = {}; try{ assets = JSON.parse(localStorage.getItem(AKEY)||"{}"); }catch(e){}
  const saveAssets = () => { try{ localStorage.setItem(AKEY, JSON.stringify(assets)); }
    catch(e){ alert("These images are too large to store in the browser. They'll stay until you reload — for big or many files, paste a link to Figma/Drive instead."); } };
  const linkLabel = u => { try{ return new URL(u).hostname.replace(/^www\./,""); }catch(e){ return u.length>40?u.slice(0,40)+"…":u; } };
  const fileToThumb = (file, cb) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const max=1000; let w=img.naturalWidth, h=img.naturalHeight;
      const sc = Math.min(1, max/Math.max(w,h)); w=Math.round(w*sc); h=Math.round(h*sc);
      const c = document.createElement("canvas"); c.width=w; c.height=h;
      c.getContext("2d").drawImage(img,0,0,w,h); URL.revokeObjectURL(url);
      cb(c.toDataURL("image/jpeg",0.72), file.name); };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  };
  const attachWidgets = [];
  function buildAttach(key, linkPh){
    if(!assets[key]) assets[key] = { links:[], imgs:[] };
    const st = assets[key];
    const w = document.createElement("div"); w.className = "attach";
    w.innerHTML =
      '<div class="attach-sub">Reference links <span>Figma, Drive, Pinterest, live site, mood board</span></div>'
      + '<div class="link-row"><input type="url" placeholder="'+esc(linkPh)+'"><button type="button" class="mini-btn add-link">Add link</button></div>'
      + '<div class="link-chips"></div>'
      + '<div class="attach-sub">Mood board & images <span>drag in or click to add JPG, PNG, wireframe screenshots</span></div>'
      + '<div class="dropzone" tabindex="0"><b>Drop images here</b> or click to browse<input type="file" accept="image/*" multiple hidden></div>'
      + '<div class="thumb-grid"></div>';
    const inp = w.querySelector(".link-row input");
    const chips = w.querySelector(".link-chips");
    const dz = w.querySelector(".dropzone");
    const fileInp = w.querySelector('input[type=file]');
    const grid = w.querySelector(".thumb-grid");

    const renderChips = () => { chips.innerHTML = "";
      st.links.forEach((u,i)=>{ const c=document.createElement("span"); c.className="chip";
        c.innerHTML = '<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(linkLabel(u))+'</a><button type="button" class="x" aria-label="Remove">×</button>';
        c.querySelector(".x").onclick = () => { st.links.splice(i,1); saveAssets(); renderChips(); };
        chips.appendChild(c); }); };
    const renderThumbs = () => { grid.innerHTML = "";
      st.imgs.forEach((im,i)=>{ const t=document.createElement("div"); t.className="thumb";
        t.innerHTML = '<img src="'+im.d+'" alt="'+esc(im.n||"")+'">'+(im.n?'<span class="cap">'+esc(im.n)+'</span>':'')+'<button type="button" class="x" aria-label="Remove">×</button>';
        t.querySelector(".x").onclick = () => { st.imgs.splice(i,1); saveAssets(); renderThumbs(); };
        grid.appendChild(t); }); };
    const addLink = () => { const v=inp.value.trim(); if(!v) return;
      st.links.push(/^https?:\/\//i.test(v)?v:"https://"+v); inp.value=""; saveAssets(); renderChips(); };
    w.querySelector(".add-link").onclick = addLink;
    inp.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); addLink(); } });
    const handleFiles = list => { [...list].filter(f=>f.type.startsWith("image/")).forEach(f=>
      fileToThumb(f,(d,n)=>{ st.imgs.push({d,n}); saveAssets(); renderThumbs(); })); };
    dz.onclick = () => fileInp.click();
    dz.addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); fileInp.click(); } });
    fileInp.onchange = () => { handleFiles(fileInp.files); fileInp.value=""; };
    ["dragover","dragenter"].forEach(ev=> dz.addEventListener(ev, e=>{ e.preventDefault(); dz.classList.add("drag"); }));
    ["dragleave","dragend"].forEach(ev=> dz.addEventListener(ev, ()=> dz.classList.remove("drag")));
    dz.addEventListener("drop", e=>{ e.preventDefault(); dz.classList.remove("drag"); if(e.dataTransfer) handleFiles(e.dataTransfer.files); });

    renderChips(); renderThumbs();
    attachWidgets.push({ refresh:()=>{ renderChips(); renderThumbs(); } });
    return w;
  }
  const insertAttach = (afterId, key, ph) => { const host=document.getElementById(afterId);
    if(host) host.closest(".bf").insertAdjacentElement("afterend", buildAttach(key, ph)); };
  insertAttach("bf_full7","mood","Paste a Figma, Pinterest, Drive or site link");      // Creative direction
  insertAttach("bf_full10","assets","Paste a link to provided files (Drive, Figma, Dropbox)"); // Assets provided
  insertAttach("bf_conf0","confref","Paste a link to the original brief or materials"); // Confirmation · Brief reference

  document.getElementById("briefReset").addEventListener("click",()=>{ if(confirm("Clear all brief fields, links, and images on this device?")){ fields().forEach(f=>f.value=""); save(); assets={}; saveAssets(); attachWidgets.forEach(w=>w.refresh()); } });
  // Print only the Creative brief (not the whole document).
  (function(){
    const ps = document.createElement("style");
    ps.textContent =
      "@media print{"
      + "*,*::before,*::after{-webkit-print-color-adjust:exact !important;print-color-adjust:exact !important;}"
      + "body.print-brief-only *{visibility:hidden !important;}"
      + "body.print-brief-only #briefMount,body.print-brief-only #briefMount *{visibility:visible !important;}"
      + "body.print-brief-only #briefMount{position:absolute;left:0;top:0;width:100%;margin:0;}"
      + "body.print-brief-only .brief{border:none !important;box-shadow:none !important;}"
      + "body.print-brief-only .brief-bar,body.print-brief-only .brief-tabs{display:none !important;}"
      + "body.print-brief-only .brief-panel{display:block !important;}"
      + "body.print-brief-only .brief-panel[data-panel=\"conf\"]{break-before:page;}"
      + "body.print-brief-only .dropzone,body.print-brief-only .link-row{display:none !important;}"
      + "}";
    document.head.appendChild(ps);
  })();
  const clearBriefPrint = () => document.body.classList.remove("print-brief-only");
  document.getElementById("briefPrint").addEventListener("click",()=>{
    document.body.classList.add("print-brief-only");
    window.print();
    setTimeout(clearBriefPrint, 800);
  });
  window.addEventListener("afterprint", clearBriefPrint);

  /* ---- Interactive checklist ---- */
  const clTable = document.getElementById("checklistTable");
  if(clTable){
    const CLKEY = "branday_checklist_v3";
    let clState = {}; try{ clState = JSON.parse(localStorage.getItem(CLKEY)||"{}"); }catch(e){}
    const rows = [...clTable.tBodies[0].rows];
    const prog = document.getElementById("clProgress");
    prog.innerHTML = '<button type="button" class="cl-reset" id="clReset">Reset</button>'
      + '<div class="cl-bar"><span></span></div><div class="cl-count"><b>0</b> / '+rows.length+' done</div>';
    const bar = prog.querySelector(".cl-bar span");
    const count = prog.querySelector(".cl-count");
    const persist = () => localStorage.setItem(CLKEY, JSON.stringify(clState));
    const update = () => {
      const applicable = rows.filter(r=> !(document.body.classList.contains("f-dot") && r.getAttribute("data-track")==="std"));
      const done = applicable.filter(r=> r.querySelector(".cl-check").checked).length;
      const pct = applicable.length ? Math.round(done/applicable.length*100) : 0;
      bar.style.width = pct+"%";
      count.innerHTML = "<b>"+done+"</b> / "+applicable.length+" done";
    };
    rows.forEach((tr,i)=>{
      const key = "c"+i;
      const td = document.createElement("td"); td.className = "clcell";
      const cb = document.createElement("input"); cb.type = "checkbox"; cb.className = "cl-check";
      cb.checked = !!clState[key]; cb.setAttribute("aria-label","Mark complete");
      td.appendChild(cb); tr.insertBefore(td, tr.firstChild);
      if(cb.checked) tr.classList.add("done");
      const toggle = () => { tr.classList.toggle("done", cb.checked); clState[key] = cb.checked; persist(); update(); };
      cb.addEventListener("change", toggle);
      tr.addEventListener("click", e=>{ if(e.target!==cb && e.target.tagName!=="A"){ cb.checked = !cb.checked; toggle(); } });
    });
    document.getElementById("clReset").addEventListener("click", e=>{ e.stopPropagation();
      rows.forEach((tr,i)=>{ tr.querySelector(".cl-check").checked = false; tr.classList.remove("done"); clState["c"+i] = false; });
      persist(); update();
    });
    document.querySelectorAll(".tf").forEach(b=> b.addEventListener("click", ()=> setTimeout(update,0)));
    update();
  }

  /* ---- Track filter ---- */
  const body = document.body;
  document.querySelectorAll(".tf").forEach(btn=> btn.addEventListener("click",()=>{
    document.querySelectorAll(".tf").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    body.classList.remove("f-all","f-std","f-dot");
    body.classList.add("f-"+btn.dataset.tf);
  }));
  // dim std-only rows/cards/steps when Design-only selected
  const styleTag = document.createElement("style");
  styleTag.textContent =
    'body.f-dot [data-track="std"]{ opacity:.34; }'
    + 'body.f-dot [data-track="std"] td:first-child::after,body.f-dot .step[data-track="std"] .stitle::after{ content:" · bypassed"; color:var(--color-ooorange); font-weight:700; font-size:.85em; }'
    + 'body.f-std .snode.t-dot-only{ }';
  document.head.appendChild(styleTag);

  /* ---- Expand / collapse all ---- */
  const exp = document.getElementById("expandAll");
  let allOpen = true;
  exp.addEventListener("click",()=>{
    allOpen = !allOpen;
    document.querySelectorAll("details.step").forEach(d=> d.open = allOpen);
    exp.textContent = allOpen ? "Collapse all" : "Expand all";
  });

  /* ---- Scrollspy ---- */
  const links = [...document.querySelectorAll("#toc a")];
  const map = {}; links.forEach(l=> map[l.getAttribute("href").slice(1)] = l);
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ links.forEach(l=>l.classList.remove("active")); const l=map[e.target.id]; if(l) l.classList.add("active"); } });
  },{ rootMargin:"-10% 0px -78% 0px", threshold:0 });
  document.querySelectorAll("main section, #cover").forEach(s=> obs.observe(s));

  // smooth-scroll for in-page anchors (window scroll; avoids scrollIntoView)
  document.querySelectorAll('a[href^="#"]').forEach(a=> a.addEventListener("click",ev=>{
    const t = document.getElementById(a.getAttribute("href").slice(1));
    if(t){ ev.preventDefault();
      const y = t.getBoundingClientRect().top + window.scrollY - 12;
      window.scrollTo({ top:y, behavior:"smooth" });
    }
  }));
})();
