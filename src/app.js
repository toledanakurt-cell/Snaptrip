import { BUNDLES, FAQS, RENTAL_PRESETS } from "./data.js";

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const form = $("#quote-form");
const bundleSelect = $("#bundle-select");
const modeSelect = $("#duration-mode");
const presetSelect = $("#duration-preset");
const startDate = $("#start-date");
const endDate = $("#end-date");
const startDatePicker = $("#start-date-picker");
const endDatePicker = $("#end-date-picker");
const bundleById = (id) => BUNDLES.find((bundle) => bundle.id === id) ?? BUNDLES[0];

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function renderBundles() {
  $("#bundle-grid").innerHTML = BUNDLES.map((bundle) => `
    <article class="bundle-card" data-bundle="${bundle.id}">
      <div class="bundle-photo" style="--bundle-image:url('${bundle.image}')">
        <img src="${bundle.image}" alt="${escapeHTML(bundle.alt)}" loading="lazy" />
        <span class="bundle-label">${bundle.label}</span><span class="bundle-number">${bundle.number}</span>
        <button type="button" class="quick-view" data-action="details" data-id="${bundle.id}" aria-label="View ${bundle.name} details">↗</button>
      </div>
      <div class="bundle-card-body"><p class="card-use">${bundle.use}</p><h3>${bundle.name}</h3><p class="card-description">${bundle.description}</p>
        <ul class="included-preview">${bundle.inclusions.slice(0, 3).map((item) => `<li>${item}</li>`).join("")}${bundle.inclusions.length > 3 ? `<li class="more">+ ${bundle.inclusions.length - 3} more</li>` : ""}</ul>
        <div class="bundle-card-actions"><button class="card-detail" type="button" data-action="details" data-id="${bundle.id}">View details <span>↗</span></button><button class="card-quote" type="button" data-action="quote" data-id="${bundle.id}">Request a quote <span>→</span></button></div>
      </div>
    </article>`).join("");
  bundleSelect.innerHTML = `<option value="" disabled>Select a camera bundle</option>${BUNDLES.map((bundle) => `<option value="${bundle.id}">${bundle.name}</option>`).join("")}`;
  bundleSelect.value = BUNDLES[0].id;
}

function renderFaqs() {
  $("#faq-list").innerHTML = FAQS.map(([question, answer], index) => `
    <details class="faq-item" ${index === 0 ? "open" : ""}><summary><span class="faq-no">${String(index + 1).padStart(2, "0")}</span><span>${question}</span><b aria-hidden="true">+</b></summary><div class="faq-answer"><p>${answer}</p></div></details>`).join("");
}

function setupPresets() {
  presetSelect.innerHTML = RENTAL_PRESETS.map((preset) => `<option value="${preset.days}">${preset.label}</option>`).join("");
}

function parseDate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(12, 0, 0, 0);
  return date;
}

function formatDate(date) {
  if (!date || Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-PH", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function dateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + Number(days));
  return result;
}

function computePeriod() {
  const start = parseDate(startDate.value);
  const mode = modeSelect.value;
  if (mode === "fixed") {
    endDate.readOnly = true;
    const days = Number(presetSelect.value);
    if (!start) {
      endDate.value = "";
      return { start: null, end: null, days };
    }
    const end = addDays(start, days);
    endDate.value = dateValue(end);
    return { start, end, days };
  }
  endDate.readOnly = false;
  const end = parseDate(endDate.value);
  const days = start && end ? Math.round((end - start) / 86400000) : null;
  return { start, end, days };
}

function updateSummary() {
  const bundle = bundleById(bundleSelect.value);
  const period = computePeriod();
  const destination = $("#destination").value.trim();
  const shipping = $("input[name='shipping']:checked", form)?.value ?? "Standard shipping";
  $("#summary-bundle").textContent = bundle.name;
  $("#summary-thumb").style.backgroundImage = `url('${bundle.image}')`;
  $("#summary-shipping").textContent = shipping;
  $("#summary-destination").textContent = destination || "—";
  $("#summary-name").textContent = $("#full-name").value.trim() || "—";
  $("#summary-email").textContent = $("#email").value.trim() || "—";
  $("#summary-mobile").textContent = $("#mobile").value.trim() || "—";
  $("#summary-address").textContent = $("#address").value.trim() || "—";
  $("#summary-dates").textContent = period.start ? `${formatDate(period.start)}${period.end ? ` – ${formatDate(period.end)}` : " – choose end date"}` : "Choose your dates";
  $("#summary-duration").textContent = modeSelect.value === "fixed" && !period.start
    ? `${presetSelect.value} days · choose a start date`
    : period.days > 0
      ? `${period.days} days${modeSelect.value === "custom" ? " · custom" : ""}`
      : "Custom dates";
}

function showFieldError(name, message) {
  const node = $(`[data-error="${name}"]`);
  if (node) node.textContent = message;
  const input = $(`[name="${name}"]`, form);
  input?.setAttribute("aria-invalid", message ? "true" : "false");
}

function clearErrors() {
  $$(".field-error", form).forEach((node) => { node.textContent = ""; });
  $$("[aria-invalid='true']", form).forEach((node) => node.setAttribute("aria-invalid", "false"));
  $("#form-error").textContent = "";
}

function validateQuote() {
  clearErrors();
  let valid = true;
  const required = [
    ["bundle", bundleSelect.value, "Choose a camera bundle."],
    ["startDate", startDate.value, "Choose a rental start date."],
    ["destination", $("#destination").value.trim(), "Enter a destination or event location."],
    ["fullName", $("#full-name").value.trim(), "Enter your full name."],
    ["email", $("#email").value.trim(), "Enter your email address."],
    ["mobile", $("#mobile").value.trim(), "Enter your mobile number."],
    ["address", $("#address").value.trim(), "Enter a delivery address."],
  ];
  for (const [name, value, message] of required) {
    if (!value) { showFieldError(name, message); valid = false; }
  }
  const email = $("#email").value.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFieldError("email", "Enter a valid email address."); valid = false; }
  const period = computePeriod();
  const today = parseDate(dateValue(new Date()));
  if (period.start && period.start < today) { showFieldError("startDate", "The rental start date must be today or later."); valid = false; }
  if (modeSelect.value === "custom" && !endDate.value) { showFieldError("endDate", "Choose a rental end date."); valid = false; }
  if (period.start && period.end && period.days <= 0) { showFieldError("endDate", "The end date must be after the start date."); valid = false; }
  if (period.start && modeSelect.value === "custom" && period.end && period.days > 0) showFieldError("endDate", "");
  if (!valid) $("#form-error").textContent = "A few details need your attention. Review the marked fields above.";
  return valid;
}

function openBundleDetails(id) {
  const bundle = bundleById(id);
  const dialog = $("#bundle-dialog");
  $("#dialog-body").innerHTML = `
    <div class="dialog-image" style="--bundle-image:url('${bundle.image}')"><img src="${bundle.image}" alt="${escapeHTML(bundle.alt)}" /></div>
    <div class="dialog-info"><p class="eyebrow violet"><span class="eyebrow-line"></span> ${bundle.label}</p><h2 id="dialog-title">${bundle.name.toUpperCase()}</h2><p>${bundle.longDescription}</p><p class="dialog-intended"><b>BEST FOR</b><span>${bundle.use}</span></p><h3>IN THIS BUNDLE</h3><ul class="dialog-inclusions">${bundle.inclusions.map((item) => `<li><span>+</span>${item}</li>`).join("")}</ul><div class="dialog-duration"><label for="dialog-preset">Example rental duration</label><select id="dialog-preset">${RENTAL_PRESETS.map((preset) => `<option value="${preset.days}">${preset.label}</option>`).join("")}</select><p>Custom start and end dates are also available in the quote form. Pricing is provided through a personalized quotation.</p></div><button class="button button-primary dialog-quote" data-id="${bundle.id}" type="button">Request a quote <span aria-hidden="true">↗</span></button></div>`;
  dialog.showModal();
}

function syncDateMode() {
  const fixed = modeSelect.value === "fixed";
  $("#preset-field").hidden = !fixed;
  endDate.readOnly = fixed;
  endDate.setAttribute("aria-readonly", fixed ? "true" : "false");
  endDatePicker.disabled = fixed;
  if (!fixed && startDate.value && endDate.value === dateValue(addDays(parseDate(startDate.value), Number(presetSelect.value)))) endDate.value = "";
  updateSummary();
}

function setMinimumDates() {
  const today = new Date();
  const todayValue = dateValue(today);
  startDate.min = todayValue;
  if (modeSelect.value === "custom") endDate.min = startDate.value ? dateValue(addDays(parseDate(startDate.value), 1)) : todayValue;
}

function openDatePicker(input) {
  if (typeof input.showPicker === "function") {
    try {
      input.showPicker();
      return;
    } catch {
      // Fall back to the native input interaction if the browser blocks showPicker().
    }
  }
  input.focus();
  input.click();
}

function initNavigation() {
  const toggle = $(".menu-toggle");
  const nav = $("#primary-nav");
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !expanded);
    document.body.classList.toggle("menu-open", !expanded);
  });
  $$("#primary-nav a").forEach((link) => link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); document.body.classList.remove("menu-open");
  }));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); } });
}

function initActions() {
  startDatePicker.addEventListener("click", () => openDatePicker(startDate));
  endDatePicker.addEventListener("click", () => openDatePicker(endDate));
  $("#bundle-grid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "details") openBundleDetails(button.dataset.id);
    else {
      bundleSelect.value = button.dataset.id; updateSummary();
      document.querySelector("#request-quote").scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => $("#full-name").focus({ preventScroll: true }), 550);
    }
  });
  $("#bundle-dialog").addEventListener("click", (event) => {
    if (event.target === event.currentTarget || event.target.closest(".dialog-close")) event.currentTarget.close();
    const quoteButton = event.target.closest(".dialog-quote");
    if (quoteButton) {
      bundleSelect.value = quoteButton.dataset.id;
      modeSelect.value = "fixed";
      presetSelect.value = $("#dialog-preset").value;
      syncDateMode();
      event.currentTarget.close(); updateSummary();
      document.querySelector("#request-quote").scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => $("#full-name").focus({ preventScroll: true }), 550);
    }
  });
  $$(".dialog-close").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
  $("#confirmation-dialog").addEventListener("click", (event) => { if (event.target === event.currentTarget || event.target.closest(".confirmation-close")) event.currentTarget.close(); });
  form.addEventListener("input", updateSummary);
  form.addEventListener("change", (event) => {
    if (event.target === modeSelect) syncDateMode();
    if (event.target === startDate) {
      setMinimumDates();
      if (modeSelect.value === "fixed") endDate.value = dateValue(addDays(parseDate(startDate.value), Number(presetSelect.value)));
      else if (endDate.value && parseDate(endDate.value) <= parseDate(startDate.value)) endDate.value = "";
    }
    if (event.target === presetSelect && startDate.value) endDate.value = dateValue(addDays(parseDate(startDate.value), Number(presetSelect.value)));
    updateSummary();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateQuote()) { $(".field-error:not(:empty)", form)?.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    const period = computePeriod();
    const name = $("#full-name").value.trim();
    $("#confirmation-title").innerHTML = `YOUR SNAPTRIP<br /><span>RENTAL INQUIRY IS READY.</span>`;
    $("#confirmation-copy").textContent = `Thank you, ${name}. Your ${bundleById(bundleSelect.value).name} inquiry for ${period.days} day${period.days === 1 ? "" : "s"} has been recorded in this demonstration.`;
    $("#confirmation-dialog").showModal();
  });
  $("#tracking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = $("#tracking-code").value.trim();
    $("#tracking-result").textContent = value ? `Demo only: “${value}” is not checked against a courier. No live tracking service is connected.` : "Enter a demo code to see the demonstration notice. No courier tracking service is connected.";
    $("#tracking-code").setAttribute("aria-invalid", value ? "false" : "true");
  });
  $("#contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const contact = event.currentTarget;
    const name = $("#contact-name").value.trim();
    const email = $("#contact-email").value.trim();
    const message = $("#contact-message").value.trim();
    const feedback = $("#contact-feedback");
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { feedback.textContent = "Enter your name, a valid email address and a message."; feedback.classList.add("error"); return; }
    feedback.textContent = "Your message is ready in this demo, but has not been sent or stored."; feedback.classList.remove("error"); contact.reset();
  });
}

renderBundles();
renderFaqs();
setupPresets();
initNavigation();
initActions();
$("#year").textContent = String(new Date().getFullYear());
modeSelect.value = "fixed";
setMinimumDates();
syncDateMode();
updateSummary();
