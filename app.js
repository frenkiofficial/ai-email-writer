// Built by @frenkiofficial — https://github.com/frenkiofficial
// NOTE: all shared content lives in EMAIL_DATA (data.js). This file only
// declares ew-* names, so the two classic scripts never collide in global scope.

var ewState = {
  tone: "friendly",
  length: "medium",
  subjects: [],
  selectedSubject: 0,
  body: ""
};

var EW_HISTORY_KEY = "ew_history_v1";
var EW_HISTORY_MAX = 12;

function ewEl(id) {
  return document.getElementById(id);
}

function ewFillTemplate(str, ctx) {
  return String(str).replace(/\{(\w+)\}/g, function (m, key) {
    var v = ctx[key];
    return v === undefined || v === null || v === "" ? "" : String(v);
  });
}

function ewSentence(point) {
  var s = String(point || "").trim();
  if (!s) return "";
  s = s.charAt(0).toUpperCase() + s.slice(1);
  if (!/[.!?…]$/.test(s)) s += ".";
  return s;
}

function ewHash(str) {
  var h = 0;
  str = String(str || "");
  for (var i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function ewPick(arr, seed) {
  if (!arr || !arr.length) return "";
  return arr[ewHash(seed) % arr.length];
}

function ewPointsList(raw) {
  return String(raw || "")
    .split("\n")
    .map(function (p) { return p.trim(); })
    .filter(function (p) { return p.length > 0; });
}

function ewBuildSubjectLines(purposeId, ctx) {
  var templates = (EMAIL_DATA.subjectTemplates[purposeId] || []).slice();
  var out = [];
  var i, filled, hasEmpty;
  for (i = 0; i < templates.length && out.length < 3; i++) {
    hasEmpty = /\{(recipient|sender|role|offer|point0)\}/.test(templates[i]) &&
      ["recipient", "sender", "role", "offer", "point0"].some(function (k) {
        return templates[i].indexOf("{" + k + "}") !== -1 && !ctx[k];
      });
    if (hasEmpty) continue;
    filled = ewFillTemplate(templates[i], ctx).replace(/\s+/g, " ").trim();
    if (filled && out.indexOf(filled) === -1) out.push(filled);
  }
  var purpose = EMAIL_DATA.purposes.filter(function (p) { return p.id === purposeId; })[0];
  var label = purpose ? purpose.label : "Email";
  var fallbacks = [
    label + " — " + (ctx.sender || "from me"),
    "A note from " + (ctx.sender || "me"),
    ctx.point0 ? "Regarding: " + ctx.point0 : label
  ];
  for (i = 0; i < fallbacks.length && out.length < 3; i++) {
    if (out.indexOf(fallbacks[i]) === -1) out.push(fallbacks[i]);
  }
  return out.slice(0, 3);
}

function ewBuildEmailBody(form) {
  var ctx = {
    recipient: form.recipient || "there",
    sender: form.senderName || "",
    role: form.senderRole || "",
    offer: (form.offer || "").trim(),
    point0: ""
  };
  var points = ewPointsList(form.points);
  if (points.length) ctx.point0 = ewSentence(points[0]).replace(/\.$/, "");
  var seed = form.purpose + "|" + form.tone + "|" + form.recipient + "|" + points.join("|");
  var paragraphs = [];

  paragraphs.push(ewFillTemplate(ewPick(EMAIL_DATA.greetings[form.tone], seed + "g"), ctx));
  paragraphs.push(ewFillTemplate(ewPick(EMAIL_DATA.openings[form.purpose][form.tone], seed + "o"), ctx));

  if (points.length) {
    if (form.length === "short") {
      paragraphs.push(points.slice(0, 3).map(ewSentence).join(" "));
    } else {
      var block = EMAIL_DATA.pointsIntro[form.length] + "\n" +
        points.map(function (p) { return "•  " + ewSentence(p); }).join("\n");
      paragraphs.push(block);
      if (form.length === "detailed") {
        paragraphs.push("A little more context: " + points.map(ewSentence).join(" "));
      }
    }
  }

  if (ctx.offer) {
    paragraphs.push(ewFillTemplate(EMAIL_DATA.offerLines[form.tone], ctx));
  }

  paragraphs.push(ewFillTemplate(ewPick(EMAIL_DATA.ctas[form.purpose], seed + "c"), ctx));
  paragraphs.push(ewFillTemplate(ewPick(EMAIL_DATA.closings[form.tone], seed + "x"), ctx));

  var signature = form.senderName || "Your Name";
  if (form.senderRole) signature += "\n" + form.senderRole;
  paragraphs.push(signature);

  return paragraphs.join("\n\n");
}

function ewReadForm() {
  return {
    purpose: ewEl("ewPurpose").value,
    tone: ewState.tone,
    length: ewState.length,
    recipient: ewEl("ewRecipient").value.trim(),
    senderName: ewEl("ewSenderName").value.trim(),
    senderRole: ewEl("ewSenderRole").value.trim(),
    points: ewEl("ewPoints").value,
    offer: ewEl("ewOffer").value.trim()
  };
}

function ewApplyForm(form) {
  ewEl("ewPurpose").value = form.purpose;
  ewEl("ewRecipient").value = form.recipient || "";
  ewEl("ewSenderName").value = form.senderName || "";
  ewEl("ewSenderRole").value = form.senderRole || "";
  ewEl("ewPoints").value = form.points || "";
  ewEl("ewOffer").value = form.offer || "";
  ewSetTone(form.tone || "friendly");
  ewSetLength(form.length || "medium");
  var hint = EMAIL_DATA.purposes.filter(function (p) { return p.id === form.purpose; })[0];
  ewEl("ewPurposeHint").textContent = hint ? hint.hint : "";
}

function ewSetTone(tone) {
  ewState.tone = tone;
  Array.prototype.forEach.call(document.querySelectorAll(".tone-pill"), function (b) {
    b.classList.toggle("active", b.getAttribute("data-tone") === tone);
  });
}

function ewSetLength(length) {
  ewState.length = length;
  Array.prototype.forEach.call(document.querySelectorAll(".length-seg"), function (b) {
    b.classList.toggle("active", b.getAttribute("data-length") === length);
  });
}

function ewRenderSubjects() {
  var box = ewEl("ewSubjects");
  box.innerHTML = "";
  ewState.subjects.forEach(function (s, i) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "subject-chip" + (i === ewState.selectedSubject ? " active" : "");
    btn.textContent = s;
    btn.addEventListener("click", function () {
      ewState.selectedSubject = i;
      ewRenderSubjects();
    });
    box.appendChild(btn);
  });
  ewEl("ewSubjectCopy").disabled = ewState.subjects.length === 0;
}

function ewRenderBody() {
  ewEl("ewBody").textContent = ewState.body || "Your email will appear here. Fill in the details on the left and press Generate.";
  ewEl("ewBodyCopy").disabled = !ewState.body;
  ewEl("ewWordCount").textContent = ewState.body
    ? ewState.body.split(/\s+/).filter(Boolean).length + " words"
    : "";
}

function ewLoadHistory() {
  try {
    return JSON.parse(localStorage.getItem(EW_HISTORY_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function ewSaveHistory(entry) {
  var list = ewLoadHistory();
  list.unshift(entry);
  if (list.length > EW_HISTORY_MAX) list = list.slice(0, EW_HISTORY_MAX);
  try {
    localStorage.setItem(EW_HISTORY_KEY, JSON.stringify(list));
  } catch (e) {}
  ewRenderHistory();
}

function ewRenderHistory() {
  var list = ewLoadHistory();
  var box = ewEl("ewHistory");
  box.innerHTML = "";
  ewEl("ewHistoryEmpty").style.display = list.length ? "none" : "block";
  list.forEach(function (entry) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "history-item";
    var date = new Date(entry.ts);
    btn.innerHTML = "";
    var title = document.createElement("span");
    title.className = "history-title";
    title.textContent = entry.subject;
    var meta = document.createElement("span");
    meta.className = "history-meta";
    meta.textContent = entry.purposeLabel + " · " + entry.toneLabel + " · " + date.toLocaleDateString() + " " + date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    btn.appendChild(title);
    btn.appendChild(meta);
    btn.addEventListener("click", function () {
      ewApplyForm(entry.form);
      ewState.subjects = entry.subjects;
      ewState.selectedSubject = entry.selectedSubject || 0;
      ewState.body = entry.body;
      ewRenderSubjects();
      ewRenderBody();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    box.appendChild(btn);
  });
}

function ewGenerate() {
  var form = ewReadForm();
  var ctx = {
    recipient: form.recipient || "there",
    sender: form.senderName || "",
    role: form.senderRole || "",
    offer: form.offer,
    point0: ""
  };
  var points = ewPointsList(form.points);
  if (points.length) ctx.point0 = ewSentence(points[0]).replace(/\.$/, "");

  ewState.subjects = ewBuildSubjectLines(form.purpose, ctx);
  ewState.selectedSubject = 0;
  ewState.body = ewBuildEmailBody(form);
  ewRenderSubjects();
  ewRenderBody();

  var purpose = EMAIL_DATA.purposes.filter(function (p) { return p.id === form.purpose; })[0];
  var tone = EMAIL_DATA.tones.filter(function (t) { return t.id === form.tone; })[0];
  ewSaveHistory({
    ts: Date.now(),
    form: form,
    subjects: ewState.subjects,
    selectedSubject: 0,
    subject: ewState.subjects[0],
    body: ewState.body,
    purposeLabel: purpose ? purpose.label : form.purpose,
    toneLabel: tone ? tone.label : form.tone
  });
}

function ewCopyText(text, btn) {
  function done() {
    if (!btn) return;
    var old = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(function () { btn.textContent = old; }, 1500);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () { ewCopyFallback(text, done); });
  } else {
    ewCopyFallback(text, done);
  }
}

function ewCopyFallback(text, done) {
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  done();
}

function ewLoadExample() {
  var ex = EMAIL_DATA.example;
  ewApplyForm({
    purpose: ex.purpose,
    tone: ex.tone,
    length: ex.length,
    recipient: ex.recipient,
    senderName: ex.senderName,
    senderRole: ex.senderRole,
    points: ex.points,
    offer: ex.offer
  });
  ewGenerate();
}

function ewClearAll() {
  ewApplyForm({
    purpose: "follow-up",
    tone: "friendly",
    length: "medium",
    recipient: "",
    senderName: "",
    senderRole: "",
    points: "",
    offer: ""
  });
  ewState.subjects = [];
  ewState.selectedSubject = 0;
  ewState.body = "";
  ewRenderSubjects();
  ewRenderBody();
}

function ewInit() {
  var sel = ewEl("ewPurpose");
  EMAIL_DATA.purposes.forEach(function (p) {
    var opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.label;
    sel.appendChild(opt);
  });
  sel.value = "follow-up";
  ewEl("ewPurposeHint").textContent = EMAIL_DATA.purposes[0].hint;
  sel.addEventListener("change", function () {
    var hint = EMAIL_DATA.purposes.filter(function (p) { return p.id === sel.value; })[0];
    ewEl("ewPurposeHint").textContent = hint ? hint.hint : "";
  });

  Array.prototype.forEach.call(document.querySelectorAll(".tone-pill"), function (b) {
    b.addEventListener("click", function () { ewSetTone(b.getAttribute("data-tone")); });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".length-seg"), function (b) {
    b.addEventListener("click", function () { ewSetLength(b.getAttribute("data-length")); });
  });
  ewSetTone(ewState.tone);
  ewSetLength(ewState.length);

  ewEl("ewGenerate").addEventListener("click", ewGenerate);
  ewEl("ewExample").addEventListener("click", ewLoadExample);
  ewEl("ewClear").addEventListener("click", ewClearAll);
  ewEl("ewSubjectCopy").addEventListener("click", function () {
    if (ewState.subjects.length) ewCopyText(ewState.subjects[ewState.selectedSubject], ewEl("ewSubjectCopy"));
  });
  ewEl("ewBodyCopy").addEventListener("click", function () {
    if (ewState.body) ewCopyText(ewState.body, ewEl("ewBodyCopy"));
  });
  ewEl("ewClearHistory").addEventListener("click", function () {
    try { localStorage.removeItem(EW_HISTORY_KEY); } catch (e) {}
    ewRenderHistory();
  });

  ewRenderSubjects();
  ewRenderBody();
  ewRenderHistory();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ewInit);
} else {
  ewInit();
}

// Exposed for tests / console use (no global name collisions).
globalThis.EmailWriter = {
  buildEmailBody: ewBuildEmailBody,
  buildSubjectLines: ewBuildSubjectLines,
  fillTemplate: ewFillTemplate,
  pointsList: ewPointsList
};
