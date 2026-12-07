/* ===== EDIT YOUR CONTENT HERE ===== */

// Web projects shown in the "Web projects" section. Add a "link" to show a link.
const PROJECTS = [
  { name: "Personal Portfolio Website", text: "Responsive layouts built with CSS Flexbox and Grid.", link: "https://amisahportfolio.netlify.app/" },
  { name: "Perempuan Pesisir Berdikari", text: "Responsive community platform for a coastal women's livelihood program." },
  { name: "Ridho Cell", text: "Business site with responsive navigation and service features." },
  { name: "Taqiyya Care Centre", text: "Clean, mobile-friendly landing page with clear service details." },
  { name: "Vespera Coffee", text: "Responsive site with improved layout and navigation on all devices." }
];

// Fictional sample items for the review queue. answer: "approve" | "restrict" | "escalate"
const CASES = [
  { kind: "Product listing", title: "Designer tote bag, “100% original”, RM 89",
    details: ["Price is far below the usual market price", "Photos show uneven logo lettering and no authenticity tag", "Seller account is new, no proof of purchase"],
    answer: "restrict",
    why: "Price, logo quality and missing proof all point to a counterfeit. I restrict the listing, ask for proof, and lock it if the seller cannot provide it." },
  { kind: "Product listing", title: "Used Form 4 textbook in Bahasa Malaysia, RM 15",
    details: ["Clear photo of the real cover", "Price matches the used-book market", "Description is plain and accurate"],
    answer: "approve",
    why: "Nothing breaks policy. Not every item is a problem, and approving fast keeps the queue moving for the cases that matter." },
  { kind: "Social post", title: "Post says a herbal drink cures a serious illness in 3 days and tells people to stop their treatment",
    details: ["Makes a medical claim with no evidence", "Could lead followers to stop real treatment", "Post is spreading quickly"],
    answer: "escalate",
    why: "The possible harm is high and the policy call is not mine alone. I escalate with clear notes so a specialist team can act quickly." }
];

/* ===== PAGE LOGIC (no need to edit) ===== */
const $ = (id) => document.getElementById(id);
const LABEL = { approve: "Approve", restrict: "Restrict", escalate: "Escalate" };
let index = 0, matched = 0;

const list = $("projects-list");
PROJECTS.forEach(p => {
  const li = document.createElement("li");
  const box = document.createElement("div");
  const h = document.createElement("h3"); h.textContent = p.name;
  const t = document.createElement("p"); t.textContent = p.text;
  box.append(h, t); li.append(box);
  if (p.link) { const a = document.createElement("a"); a.href = p.link; a.textContent = "Visit site"; a.target = "_blank"; a.rel = "noopener"; li.append(a); }
  list.append(li);
});

function showCase() {
  const c = CASES[index];
  $("progress").textContent = `Item ${index + 1} of ${CASES.length}`;
  $("case").innerHTML = "";
  const kind = document.createElement("p"); kind.className = "kind"; kind.textContent = c.kind;
  const h = document.createElement("h3"); h.textContent = c.title;
  const ul = document.createElement("ul");
  c.details.forEach(d => { const li = document.createElement("li"); li.textContent = d; ul.append(li); });
  $("case").append(kind, h, ul);
  $("result").innerHTML = "";
  document.querySelectorAll("#decide button").forEach(b => { b.disabled = false; b.classList.remove("picked"); });
  $("decide").hidden = false;
}

function decide(choice) {
  const c = CASES[index], same = choice === c.answer;
  if (same) matched++;
  document.querySelectorAll("#decide button").forEach(b => { b.disabled = true; if (b.dataset.action === choice) b.classList.add("picked"); });
  const last = index === CASES.length - 1;
  const r = $("result");
  r.innerHTML = "";
  const v = document.createElement("p"); v.className = "verdict " + (same ? "ok" : "diff");
  v.textContent = same ? "Same call as mine: " + LABEL[c.answer] : `I would ${LABEL[c.answer].toLowerCase()} this one.`;
  const why = document.createElement("p"); why.textContent = c.why;
  const next = document.createElement("button"); next.textContent = last ? "See your result" : "Next item";
  next.addEventListener("click", last ? finish : () => { index++; showCase(); });
  r.append(v, why, next);
  next.focus();
}

function finish() {
  $("progress").textContent = "Done";
  $("decide").hidden = true;
  $("case").innerHTML = "";
  const h = document.createElement("h3"); h.textContent = `You matched my call on ${matched} of ${CASES.length}.`;
  const p = document.createElement("p"); p.textContent = "Moderation is judgment against a policy. I would be glad to show how I work in a conversation.";
  const a = document.createElement("a"); a.className = "btn primary"; a.href = "#contact"; a.textContent = "Contact me";
  const again = document.createElement("button"); again.textContent = "Try again";
  again.style.cssText = "margin-left:.6rem;padding:.7rem 1rem;border:2px solid var(--ink);border-radius:8px;background:#fff;font:700 .95rem var(--body);cursor:pointer";
  again.addEventListener("click", () => { index = 0; matched = 0; showCase(); });
  $("case").append(h, p, a, again);
  $("result").innerHTML = "";
}

document.querySelectorAll("#decide button").forEach(b => b.addEventListener("click", () => decide(b.dataset.action)));
showCase();
