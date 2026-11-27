"use strict";

/* =====================================================================
   HOPE charity website: one script shared by every page.
   How it works:
   1. DATA      - the programs and demo donations live here (edit once, every page updates)
   2. HELPERS   - small tools used by many pages
   3. SHARED    - header, footer and call-to-action are built here, not copied into each page
   4. PAGES     - one function per page; the <body data-page="..."> tells us which to run
   ===================================================================== */

/* ---------- 1. DATA ---------- */
// Each program: cat = filter group, tag = label on the card, done = completed project
const programs = [
  { id: "after-school", title: "After-School Learning Centers", cat: "education", tag: "Education", desc: "Quality education and a safe space for children in rural communities.", raised: 12000, goal: 20000, img: "education" },
  { id: "scholarships", title: "Scholarships for Rural Students", cat: "education", tag: "Education", desc: "Helping talented students access higher education.", raised: 24600, goal: 40000, img: "scholarship", days: 18, supporters: 73,
    about: "We provide scholarships to talented students from rural and underserved communities, helping them pursue higher education and unlock their potential.",
    info: [["Tuition support", "Covering full or partial tuition fees"], ["Learning resources", "Access to books, courses and equipment"], ["Mentorship", "Guidance from professionals"], ["Long-term impact", "Empowering future leaders"]] },
  { id: "digital-skills", title: "Digital Skills for Youth", cat: "education", tag: "Education", desc: "Providing technology education and future-ready skills.", raised: 4200, goal: 10000, img: "digital" },
  { id: "child-health", title: "Children’s Health Support", cat: "healthcare", tag: "Healthcare", desc: "Providing essential care and medical treatment for children in need.", raised: 8500, goal: 15000, img: "health" },
  { id: "food", title: "Food Assistance for Families", cat: "families", tag: "Support for families", desc: "Delivering food packages to vulnerable families across Armenia.", raised: 14250, goal: 25000, img: "food" },
  { id: "infrastructure", title: "Community Infrastructure", cat: "community", tag: "Community development", desc: "Improving basic infrastructure for stronger, more resilient communities.", raised: 8300, goal: 16000, img: "community" },
  { id: "emergency", title: "Emergency Relief", cat: "emergency", tag: "Emergency relief", desc: "Providing urgent assistance to communities affected by natural disasters and crisis.", raised: 18000, goal: 30000, img: "emergency" },
  { id: "youth", title: "Youth Development", cat: "community", tag: "Youth development", desc: "Empowering young people through education and community projects.", raised: 10500, goal: 20000, img: "youth" },
  { id: "library", title: "School Library Renovation", cat: "education", tag: "Education", desc: "New books and furniture for village school libraries.", raised: 12000, goal: 12000, img: "about-library", done: true },
  { id: "winter", title: "Winter Warmth Packages", cat: "families", tag: "Support for families", desc: "Heating and warm clothing for families in mountain villages.", raised: 8000, goal: 8000, img: "food", done: true },
];

const donations = [
  { date: "2026-10-14", title: "Education for Every Child", img: "education", type: "Monthly", amount: 10 },
  { date: "2026-09-03", title: "Healthcare for Communities", img: "health", type: "Monthly", amount: 10 },
  { date: "2026-08-12", title: "Support for Vulnerable Families", img: "food", type: "One-time", amount: 30 },
  { date: "2026-06-01", title: "Community Development", img: "community", type: "One-time", amount: 15 },
  { date: "2026-05-15", title: "Digital Skills For Youth", img: "digital", type: "One-time", amount: 5 },
];

const monthly = [
  { id: "1", title: "Education for Every Child", amount: 10, next: "Nov 15, 2026" },
  { id: "2", title: "Healthcare for Communities", amount: 10, next: "Nov 22, 2026" },
];

/* ---------- 2. HELPERS ---------- */
const $ = (selector, root = document) => root.querySelector(selector);          // find one element
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)]; // find many
const money = (n) => "$" + Number(n).toLocaleString("en-US");
const percent = (p) => Math.round((p.raised / p.goal) * 100);
const param = (name) => new URLSearchParams(location.search).get(name);        // reads ?name=value from the URL
const formatDate = (iso) => new Date(iso + "T00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

// Icons: write <i data-icon="heart"></i> in HTML and it becomes an SVG
const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6", back: "M19 12H5M11 6l-6 6 6 6", heart: "M12 20s-7-4.500-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.500-7 10-7 10z",
  book: "M3 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h7z", users: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 11a2.500 2.500 0 1 0 0-5M17 15c2.500 0 4 1.500 4 4",
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l8-8", kit: "M4 8h16v11H4zM9 8V5h6v3M12 11v5M9.500 13.500h5", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-4 4-6 8-6s8 2 8 6",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12l3 3 5-6", globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2", calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", hand: "M3 14l4-1 5 2 6-3a1.500 1.500 0 0 1 1.500 2.500L13 19H7l-4-2z",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M5.600 18.400l2-2M16.400 7.600l2-2",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6", phone: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", chat: "M4 5h16v11H9l-5 4z", shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z",
  down: "M6 9l6 6 6-6", grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", sprout: "M12 21v-9M12 12c0-4-3-6-6-6 0 4 2 6 6 6zM12 14c0-3 2-5 6-5 0 3-2 5-6 5z",
};
const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const drawIcons = () => $$("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon)));

// A small message at the bottom of the screen
function toast(message) {
  const box = document.createElement("div");
  box.className = "toast";
  box.textContent = message;
  document.body.append(box);
  setTimeout(() => box.remove(), 2600);
}

// Chip buttons: one is "on" at a time; calls onPick with the chip's data-value
function chipGroup(selector, onPick) {
  const chips = $$(selector);
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.toggle("on", c === chip));
      onPick(chip.dataset.value);
    })
  );
}

// Form checking: shows a red message under every field that is wrong
function validate(form) {
  let allGood = true;
  $$("input[required], select[required], textarea[required]", form).forEach((field) => {
    let message = "";
    const value = field.value.trim();
    if (!value) message = "This field is required.";
    else if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) message = "Enter a valid email, like name@example.com.";
    else if (field.type === "number" && Number(value) < 1) message = "Enter an amount of at least $1.";
    else if (field.dataset.digits && value.replace(/\D/g, "").length < field.dataset.digits) message = `Enter all ${field.dataset.digits} digits.`;

    let box = field.nextElementSibling;
    if (!box || !box.classList.contains("error")) {
      box = document.createElement("div");
      box.className = "error";
      field.after(box);
    }
    box.textContent = message;
    field.classList.toggle("bad", Boolean(message));
    if (message) allGood = false;
  });
  return allGood;
}

function handleForm(form, onValid) {
  form.noValidate = true; // we show our own messages instead of the browser's
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validate(form)) onValid();
  });
}

/* ---------- 3. SHARED: header, sidebar, call-to-action, footer ---------- */
const demoUser = { name: "Anna Manukyan", email: "anna@gmail.com" };
const user = JSON.parse(localStorage.getItem("hopeUser") || "null"); // null = signed out
const initials = demoUser.name.split(" ").map((w) => w[0]).join("");

function renderHeader() {
  const here = (location.pathname.split("/").pop() || "index.html") + location.search;
  const links = [["about.html", "About Us"], ["programs.html", "Programs"], ["contact.html?topic=Volunteering", "Volunteering"], ["contact.html", "Contact Us"]];
  const account = user
    ? `<details class="account"><summary aria-label="Account menu"><span class="avatar">${icon("user")}</span>${icon("down")}</summary>
         <div><a href="history.html">Donation history</a><a href="settings.html">Settings</a><button id="signout">Sign out</button></div></details>`
    : `<a href="#" id="signin">Sign In</a>`;

  $("#site-header").className = "site-header";
  $("#site-header").innerHTML = `<div class="wrap">
    <a class="logo" href="index.html">HOPE</a>
    <button class="menu-btn" aria-label="Open menu">☰</button>
    <nav class="nav">
      ${links.map(([href, text]) => `<a href="${href}" class="${href === here ? "current" : ""}">${text}</a>`).join("")}
      ${account}
      <a class="btn btn-yellow" href="donate.html">Donate</a>
      <span>${icon("globe")} En</span>
    </nav></div>`;

  $(".menu-btn").onclick = () => $(".nav").classList.toggle("open");
  if ($("#signin")) $("#signin").onclick = (e) => { e.preventDefault(); localStorage.setItem("hopeUser", JSON.stringify(demoUser)); location.href = "history.html"; };
  if ($("#signout")) $("#signout").onclick = () => { localStorage.removeItem("hopeUser"); location.href = "index.html"; };
}

function renderSidebar() {
  const box = $("#sidebar");
  if (!box) return;
  const active = { history: "history", monthly: "monthly", manage: "monthly", settings: "settings" }[document.body.dataset.page];
  const item = (id, href, ico, text) => `<a href="${href}" class="${id === active ? "current" : ""}">${icon(ico)} ${text}</a>`;
  box.innerHTML = `<div class="who"><span class="avatar">${initials}</span><div><b>${active === "settings" ? "" : demoUser.name}</b>${demoUser.email}</div></div>
    ${item("history", "history.html", "clock", "Donation history")}${item("monthly", "monthly.html", "calendar", "Monthly donations")}
    ${item("vol", "contact.html?topic=Volunteering", "hand", "My volunteering")}<hr>${item("settings", "settings.html", "settings", "Settings")}`;
}

function renderFooter() {
  const isPrivate = document.body.dataset.private;
  $("#site-cta").className = "cta";
  $("#site-cta").innerHTML = `<div class="wrap"><h2>${icon("sprout")} Be part of a kinder, stronger Armenia</h2>
    <p>Your support helps us create opportunities and brighter futures for those who need it most.</p>
    ${isPrivate ? "" : `<a class="btn" href="donate.html">Make a donation ${icon("arrow")}</a>`}</div>`;

  $("#site-footer").className = "footer";
  $("#site-footer").innerHTML = `<div class="wrap"><div class="cols">
      <div><h3>Hope</h3><p><b>People. Communities. Brighter Futures.</b></p>
        <p>We believe in a more inclusive and empowered Armenia, where every person has the opportunity to grow and thrive.</p>
        <div class="social"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="YouTube">yt</a></div></div>
      <nav><a href="about.html">About Us</a><a href="programs.html">Programs</a><a href="contact.html?topic=Volunteering">Volunteering</a><a href="contact.html">Contact Us</a></nav>
      <div><h3>Get updates</h3><p>Subscribe to our newsletter to receive news about our programs and upcoming opportunities.</p>
        <form class="signup" id="newsletter"><input type="email" placeholder="Your email" aria-label="Your email" required><button aria-label="Subscribe">${icon("arrow")}</button></form></div></div>
    <div class="bottom"><span>© 2026 Hope. All rights reserved.</span><span>Privacy Policy &nbsp; Terms of Use</span></div></div>`;

  $("#newsletter").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("input", e.target);
    if (/^\S+@\S+\.\S+$/.test(input.value)) { toast("Thank you for subscribing!"); e.target.reset(); }
    else toast("Please enter a valid email address.");
  });
}

// One program card, used on the home page and the programs page
function programCard(p) {
  const pct = percent(p);
  const buttons = p.done
    ? `<a class="btn btn-out" href="program.html?id=${p.id}">View details</a>`
    : `<a class="btn" href="donate.html?program=${p.id}">Donate</a><a class="btn btn-out" href="contact.html?topic=Volunteering">Volunteer</a>`;
  return `<article class="card">
    <a href="program.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="${p.title}" loading="lazy"></a>
    <span class="tag">${p.tag}</span>
    <div class="body"><h3><a href="program.html?id=${p.id}">${p.title}</a></h3><p>${p.desc}</p></div>
    <div class="body"><div class="meta"><span>${money(p.raised)} raised of ${money(p.goal)}</span><span>${pct}%</span></div>
      <div class="progress"><i style="width:${pct}%"></i></div></div>
    <div class="buttons">${buttons}</div></article>`;
}

/* ---------- 4. PAGES: one function per page ---------- */
const pages = {
  home() {
    const slider = $("#slider");
    const show = (cat) => (slider.innerHTML = programs.filter((p) => !p.done && p.cat === cat).map(programCard).join(""));
    show("education");
    chipGroup("#areas .chip", show);
    $("#prev").onclick = () => slider.scrollBy({ left: -360, behavior: "smooth" });
    $("#next").onclick = () => slider.scrollBy({ left: 360, behavior: "smooth" });
  },

  programs() {
    let status = param("status") === "completed" ? "done" : "active";
    let cat = "all";
    const draw = () => {
      const list = programs.filter((p) => Boolean(p.done) === (status === "done") && (cat === "all" || p.cat === cat));
      $("#grid").innerHTML = list.map(programCard).join("") || "<p>No programs here yet.</p>";
    };
    $$("#status .chip").forEach((b) => b.classList.toggle("on", b.dataset.value === status));
    chipGroup("#status .chip", (value) => { status = value; draw(); });
    chipGroup("#filters .chip", (value) => { cat = value; draw(); });
    draw();
  },

  program() {
    const p = programs.find((x) => x.id === param("id")) || programs[1];
    const pct = percent(p);
    document.title = p.title + " · Hope";
    $("#content").innerHTML = `
      <p class="crumbs">Home › <a href="programs.html">Programs</a> › ${p.tag} › <b>${p.title}</b></p>
      <div class="detail"><div>
        <div class="top"><img src="images/${p.img}.jpg" alt="${p.title}">
          <div><span class="tag">${p.tag}</span><h1>${p.title}</h1><p>${p.about || p.desc}</p>
            <p>${icon("pin")} Across Armenia &nbsp; ${icon("users")} ${p.group || "Communities in need"}</p></div></div>
        <div class="panel"><h2>About the Program</h2><p>${p.about || p.desc} Every donation goes directly to the people and communities we serve.</p></div>
        ${p.info ? `<div class="panel"><h2>Key Information</h2><div class="info">${p.info.map(([t, d]) => `<div><b>${t}</b>${d}</div>`).join("")}</div></div>` : ""}
        <div class="panel"><h2>Who We Support</h2><p>Motivated people from rural and underserved communities across Armenia, especially those who show commitment to personal and community development.</p></div></div>
      <aside>
        <div class="panel"><h3>Funds Raised</h3>
          <div class="row-between"><span class="big">${money(p.raised)}</span><span>Goal<br><b>${money(p.goal)}</b></span></div>
          <div class="meta"><div class="progress" style="flex:1;margin:12px 12px 12px 0"><i style="width:${pct}%"></i></div><span>${pct}%</span></div>
          <p>${icon("clock")} ${p.done ? "Completed" : (p.days || 30) + " days left"} &nbsp; ${icon("users")} ${p.supporters || 40} supporters</p><br>
          <a class="btn btn-block" href="donate.html?program=${p.id}">${icon("heart")} Donate Now</a><br><br>
          <a class="btn btn-out btn-block" href="contact.html?topic=Volunteering">Become a Volunteer</a></div>
        <div class="panel"><h3>Program Details</h3><br><div class="dl">
          <p><b>Duration</b>Sep 2024 – Aug 2025</p><p><b>Location</b>Across Armenia</p><p><b>Organized by</b>Hope Foundation</p><p><b>Contact</b>info@hope.am</p></div></div></aside></div>`;
  },

  donate() {
    const state = { freq: "Monthly", program: param("program") || "", amount: 100 };
    const select = $("#program");
    const amount = $("#amount");
    select.innerHTML = `<option value="">Select a program</option>` + programs.filter((p) => !p.done).map((p) => `<option value="${p.id}">${p.title}</option>`).join("");
    select.value = state.program;
    amount.value = state.amount;

    const syncProgram = (id) => { state.program = id; select.value = id; $$(".thumb").forEach((t) => t.classList.toggle("on", t.dataset.value === id)); };
    const syncAmount = (value) => { state.amount = value; amount.value = value; $$("#amounts .chip").forEach((c) => c.classList.toggle("on", c.dataset.value === String(value))); };
    syncProgram(state.program);
    syncAmount(state.amount);

    chipGroup("#freq .chip", (v) => { state.freq = v; $("#freq-note").hidden = v !== "Monthly"; });
    select.onchange = () => syncProgram(select.value);
    $$(".thumb").forEach((t) => (t.onclick = () => syncProgram(t.dataset.value)));
    $$("#amounts .chip").forEach((c) => c.addEventListener("click", () => (c.dataset.value === "other" ? (amount.value = "", amount.focus()) : syncAmount(c.dataset.value))));
    amount.oninput = () => syncAmount(amount.value);

    handleForm($("#donate-form"), () => {
      const chosen = programs.find((p) => p.id === select.value);
      sessionStorage.setItem("donation", JSON.stringify({ program: chosen.title, freq: state.freq, amount: Number(amount.value) }));
      location.href = "payment.html";
    });
  },

  payment() {
    const donation = JSON.parse(sessionStorage.getItem("donation") || "null");
    if (!donation) return location.replace("donate.html"); // nothing chosen yet
    $("#s-program").textContent = donation.program;
    $("#s-freq").textContent = donation.freq;
    $("#s-amount").textContent = money(donation.amount);
    $("#pay-label").textContent = `Donate ${money(donation.amount)}`;

    // Make the card fields easier to read as the person types
    $("#card").oninput = (e) => (e.target.value = e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim());
    $("#expiry").oninput = (e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); e.target.value = d.length > 2 ? d.slice(0, 2) + " / " + d.slice(2) : d; };

    handleForm($("#pay-form"), () => {
      sessionStorage.removeItem("donation"); // card details are never stored
      $("#pay-card").innerHTML = `<div class="done"><span class="avatar">${icon("check")}</span><h1>Thank you!</h1>
        <p>Your ${donation.freq.toLowerCase()} gift of ${money(donation.amount)} to ${donation.program} will make a real difference.</p><br>
        <a class="btn" href="programs.html">See more programs</a></div>`;
    });
  },

  contact() {
    if (param("topic")) $("#topic").value = param("topic");
    handleForm($("#contact-form"), () => { toast("Thank you! We will get back to you soon."); $("#contact-form").reset(); });
  },

  history() {
    const draw = (order) => {
      const sorted = [...donations].sort((a, b) => (order === "old" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
      $("#rows").innerHTML = sorted.map((d) => `<div class="row"><span>${formatDate(d.date)}</span>
        <span class="thumb-sm"><img src="images/${d.img}.jpg" alt="">${d.title}</span><span>${d.type}</span><b>${d.amount} $</b>
        <a href="programs.html" style="color:var(--blue);font-weight:800">View details</a></div>`).join("");
    };
    $("#sort").onchange = (e) => draw(e.target.value);
    draw("new");
  },

  monthly() {
    $("#count").textContent = `${monthly.length} programs`;
    $("#list").innerHTML = monthly.map((m) => `<div class="row list"><div><h3>${m.title}</h3><p>${m.amount} $ / month</p><br><p>Next payment<br><b>${m.next}</b></p></div>
      <div style="text-align:right"><span class="status">● Active</span><br><br><a class="btn btn-out" href="manage.html?id=${m.id}">Manage ${icon("arrow")}</a></div></div>`).join("");
  },

  manage() {
    const m = monthly.find((x) => x.id === param("id")) || monthly[0];
    $("#m-title").textContent = m.title;
    $("#m-line").textContent = `${m.amount} $ / month`;
    $("#m-next").textContent = `Next payment: ${m.next}`;
    const amount = $("#m-amount");
    const sync = (value) => { amount.value = value; $$("#m-amounts .chip").forEach((c) => c.classList.toggle("on", c.dataset.value === String(value))); };
    sync(m.amount);
    $$("#m-amounts .chip").forEach((c) => c.addEventListener("click", () => (c.dataset.value === "other" ? (amount.value = "", amount.focus()) : sync(c.dataset.value))));
    $("#m-save").onclick = () => toast("Your monthly amount was updated.");
    $("#m-cancel").onclick = () => {
      if (confirm("Cancel this monthly donation?")) { toast("Monthly donation cancelled."); setTimeout(() => (location.href = "monthly.html"), 1200); }
    };
  },

  settings() {
    handleForm($("#settings-form"), () => toast("Your changes were saved."));
  },
};

/* ---------- START: run everything when the page loads ---------- */
if (document.body.dataset.private && !user) location.replace("index.html"); // account pages need a signed-in user
else {
  renderHeader();
  renderSidebar();
  renderFooter();
  const run = pages[document.body.dataset.page];
  if (run) run();
  drawIcons();
}
