import {
  TIER_KEYS,
  TIERS,
  DEFAULT_TIER,
  DEFAULT_QTY,
  QTY_MIN,
  QTY_MAX,
  isTierKey,
  parseQty,
  clampQty,
  computeTotal,
  totalLabel,
  nextTierKey
} from "./pricing.js";
import { validateReserveForm, validateName, validatePhone, validateQty } from "./validation.js";

const params = new URLSearchParams(window.location.search);
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============================================================
   1. 档位选择（radiogroup）+ 合计联动
   ============================================================ */
const state = { tier: DEFAULT_TIER, qty: DEFAULT_QTY };

const cards = Array.from(document.querySelectorAll(".tier-card"));
const tierSelect = document.getElementById("f-tier");
const qtyInput = document.getElementById("f-qty");
const qtyMinus = document.getElementById("qty-minus");
const qtyPlus = document.getElementById("qty-plus");
const totalEl = document.getElementById("qty-hint");

function updateTotal() {
  if (totalEl) {
    totalEl.textContent = totalLabel(state.tier, state.qty);
  }
}

function updateQtyButtons() {
  if (qtyMinus) {
    qtyMinus.disabled = state.qty <= QTY_MIN;
  }
  if (qtyPlus) {
    qtyPlus.disabled = state.qty >= QTY_MAX;
  }
}

function selectTier(key, options = {}) {
  if (!isTierKey(key)) {
    return;
  }
  state.tier = key;
  cards.forEach(function (card) {
    const selected = card.dataset.key === key;
    card.setAttribute("aria-checked", String(selected));
    card.tabIndex = selected ? 0 : -1;
    if (selected && options.focusCard) {
      card.focus();
    }
  });
  if (tierSelect && tierSelect.value !== key) {
    tierSelect.value = key;
  }
  updateTotal();
  if (options.clearError) {
    clearError("tier");
  }
}

function setQty(next, options = {}) {
  state.qty = clampQty(next);
  if (qtyInput) {
    qtyInput.value = String(state.qty);
  }
  updateQtyButtons();
  updateTotal();
  if (options.clearError) {
    clearError("qty");
  }
}

cards.forEach(function (card) {
  card.addEventListener("click", function () {
    selectTier(card.dataset.key, { clearError: true });
  });
  card.addEventListener("keydown", function (event) {
    const key = event.key;
    if (key === "ArrowRight" || key === "ArrowDown") {
      event.preventDefault();
      selectTier(nextTierKey(card.dataset.key, 1), { focusCard: true });
    } else if (key === "ArrowLeft" || key === "ArrowUp") {
      event.preventDefault();
      selectTier(nextTierKey(card.dataset.key, -1), { focusCard: true });
    } else if (key === "Home") {
      event.preventDefault();
      selectTier(TIER_KEYS[0], { focusCard: true });
    } else if (key === "End") {
      event.preventDefault();
      selectTier(TIER_KEYS[TIER_KEYS.length - 1], { focusCard: true });
    } else if ((key === " " || key === "Enter") && !event.target.closest(".tier-cta")) {
      event.preventDefault();
      selectTier(card.dataset.key);
    }
  });
});

if (tierSelect) {
  tierSelect.addEventListener("change", function () {
    selectTier(tierSelect.value, { clearError: true });
  });
}

if (qtyInput) {
  qtyInput.addEventListener("input", function () {
    const parsed = parseQty(qtyInput.value);
    if (parsed !== null && parsed >= QTY_MIN && parsed <= QTY_MAX) {
      state.qty = parsed;
      updateQtyButtons();
      updateTotal();
      if (qtyInput.getAttribute("aria-invalid") === "true") {
        clearError("qty");
      }
    }
  });
  qtyInput.addEventListener("blur", function () {
    const parsed = parseQty(qtyInput.value);
    if (parsed === null) {
      qtyInput.value = String(state.qty);
    }
  });
}

if (qtyMinus) {
  qtyMinus.addEventListener("click", function () {
    setQty(state.qty - 1, { clearError: true });
  });
}
if (qtyPlus) {
  qtyPlus.addEventListener("click", function () {
    setQty(state.qty + 1, { clearError: true });
  });
}

/* ============================================================
   2. FAQ 手风琴（默认全部收起，同一时刻最多展开一项）
   ============================================================ */
const faqItems = Array.from(document.querySelectorAll(".faq-item"));
const faqButtons = faqItems.map(function (item) {
  return item.querySelector(".faq-q");
});
let openFaq = -1;

function setFaq(index) {
  openFaq = index;
  faqItems.forEach(function (item, i) {
    const open = i === index;
    const button = faqButtons[i];
    const panel = item.querySelector(".faq-a");
    item.classList.toggle("is-open", open);
    if (button) {
      button.setAttribute("aria-expanded", String(open));
    }
    if (panel) {
      panel.hidden = !open;
    }
  });
}

faqButtons.forEach(function (button, index) {
  if (!button) {
    return;
  }
  button.addEventListener("click", function () {
    setFaq(openFaq === index ? -1 : index);
  });
  button.addEventListener("keydown", function (event) {
    const key = event.key;
    let target = -1;
    if (key === "ArrowDown") {
      target = (index + 1) % faqButtons.length;
    } else if (key === "ArrowUp") {
      target = (index - 1 + faqButtons.length) % faqButtons.length;
    } else if (key === "Home") {
      target = 0;
    } else if (key === "End") {
      target = faqButtons.length - 1;
    } else if (key === "Escape" && openFaq === index) {
      setFaq(-1);
      return;
    }
    if (target >= 0) {
      event.preventDefault();
      faqButtons[target].focus();
    }
  });
});

/* ============================================================
   3. 移动端抽屉
   ============================================================ */
const menuToggle = document.querySelector(".menu-toggle");
const drawer = document.getElementById("mobile-drawer");
const drawerPanel = drawer ? drawer.querySelector(".drawer-panel") : null;
let drawerLastFocus = null;

function drawerFocusables() {
  if (!drawerPanel) {
    return [];
  }
  return Array.from(
    drawerPanel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
  );
}

function openDrawer(options = {}) {
  if (!drawer || !menuToggle) {
    return;
  }
  drawerLastFocus = options.silent ? null : document.activeElement;
  drawer.hidden = false;
  menuToggle.setAttribute("aria-expanded", "true");
  const first = drawerFocusables()[0];
  if (first && !options.silent) {
    first.focus();
  }
}

function closeDrawer(options = {}) {
  if (!drawer || drawer.hidden) {
    return;
  }
  drawer.hidden = true;
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
  }
  if (options.restoreFocus !== false && menuToggle) {
    menuToggle.focus();
  }
  drawerLastFocus = null;
}

if (menuToggle && drawer) {
  menuToggle.addEventListener("click", function () {
    if (drawer.hidden) {
      openDrawer();
    } else {
      closeDrawer();
    }
  });
  drawer.querySelectorAll("[data-drawer-close]").forEach(function (el) {
    el.addEventListener("click", function () {
      closeDrawer();
    });
  });
  drawer.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function () {
      closeDrawer({ restoreFocus: false });
    });
  });
  drawer.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDrawer();
      return;
    }
    if (event.key !== "Tab") {
      return;
    }
    const items = drawerFocusables();
    if (items.length === 0) {
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  const desktopQuery = window.matchMedia("(min-width: 960px)");
  const onBreakpoint = function (event) {
    if (event.matches) {
      closeDrawer({ restoreFocus: false });
    }
  };
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", onBreakpoint);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(onBreakpoint);
  }
}

/* ============================================================
   4. 锚点滚动（Hero 两个按钮为 <button data-scroll>）
   ============================================================ */
document.querySelectorAll("[data-scroll]").forEach(function (button) {
  button.addEventListener("click", function () {
    const target = document.querySelector(button.dataset.scroll);
    if (!target) {
      return;
    }
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    if (target.id === "reserve") {
      const nameInput = document.getElementById("f-name");
      if (nameInput) {
        nameInput.focus({ preventScroll: true });
      }
    }
  });
});

/* ============================================================
   5. 预订表单：校验、错误提示、成功反馈
   ============================================================ */
const form = document.getElementById("reserve-form");
const formHint = document.getElementById("form-hint");
const DEFAULT_HINT = "仅用于本次预订联系；示例页面不会真正发送数据。";

const fields = {
  name: document.getElementById("f-name"),
  phone: document.getElementById("f-phone"),
  tier: tierSelect,
  qty: qtyInput
};
const errorEls = {
  name: document.getElementById("f-name-error"),
  phone: document.getElementById("f-phone-error"),
  tier: document.getElementById("f-tier-error"),
  qty: document.getElementById("f-qty-error")
};

function showError(key, message) {
  const el = errorEls[key];
  if (el) {
    el.textContent = message;
    el.hidden = false;
  }
  const field = fields[key];
  if (field) {
    field.setAttribute("aria-invalid", "true");
    if (key === "qty" && qtyInput) {
      qtyInput.setAttribute("aria-invalid", "true");
    }
  }
}

function clearError(key) {
  const el = errorEls[key];
  if (el) {
    el.textContent = "";
    el.hidden = true;
  }
  const field = fields[key];
  if (field) {
    field.removeAttribute("aria-invalid");
  }
}

function clearErrors() {
  Object.keys(errorEls).forEach(clearError);
}

function resetHint() {
  if (formHint) {
    formHint.textContent = DEFAULT_HINT;
    formHint.classList.remove("is-success");
  }
}

function successMessage(result) {
  const view = computeTotal(result.tier, result.qty);
  return `预订已登记（示例）：${TIERS[view.key].name} × ${view.qty} 盒，合计 ¥${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(view.total)}`;
}

function handleSuccess(values) {
  clearErrors();
  if (formHint) {
    formHint.textContent = successMessage(values);
    formHint.classList.add("is-success");
  }
  if (fields.name) {
    fields.name.value = "";
  }
  if (fields.phone) {
    fields.phone.value = "";
  }
  setQty(DEFAULT_QTY);
  selectTier(values.tier);
}

function handleSubmit(event) {
  if (event) {
    event.preventDefault();
  }
  resetHint();
  const raw = {
    name: fields.name ? fields.name.value : "",
    phone: fields.phone ? fields.phone.value : "",
    tier: fields.tier ? fields.tier.value : "",
    qty: fields.qty ? fields.qty.value : ""
  };
  const result = validateReserveForm(raw);
  Object.keys(errorEls).forEach(function (key) {
    if (result.errors[key]) {
      showError(key, result.errors[key]);
    } else {
      clearError(key);
    }
  });
  if (!result.valid) {
    const firstKey = ["name", "phone", "tier", "qty"].find(function (key) {
      return Boolean(result.errors[key]);
    });
    if (firstKey && fields[firstKey]) {
      fields[firstKey].focus();
    }
    return false;
  }
  const parsedQty = parseQty(raw.qty);
  handleSuccess({ tier: raw.tier, qty: parsedQty });
  return true;
}

if (form) {
  form.addEventListener("submit", handleSubmit);
}

if (fields.name) {
  fields.name.addEventListener("input", function () {
    if (fields.name.getAttribute("aria-invalid") === "true" && !validateName(fields.name.value)) {
      clearError("name");
    }
  });
}
if (fields.phone) {
  fields.phone.addEventListener("input", function () {
    if (fields.phone.getAttribute("aria-invalid") === "true" && !validatePhone(fields.phone.value)) {
      clearError("phone");
    }
  });
}
if (qtyInput) {
  qtyInput.addEventListener("input", function () {
    if (qtyInput.getAttribute("aria-invalid") === "true" && !validateQty(qtyInput.value)) {
      clearError("qty");
    }
  });
}

/* ============================================================
   6. 启动：读取 URL 状态参数（仅用于生成本包设计状态图）
      ?tier=yihe|wugu|mancang  ?qty=1..20  ?faq=1..6  ?form=errors|success  ?drawer=1
   ============================================================ */
function initFromUrl() {
  const tierParam = params.get("tier");
  if (tierParam && isTierKey(tierParam)) {
    selectTier(tierParam);
  } else {
    selectTier(DEFAULT_TIER);
  }

  const qtyParam = parseQty(params.get("qty"));
  if (qtyParam !== null && qtyParam >= QTY_MIN && qtyParam <= QTY_MAX) {
    setQty(qtyParam);
  } else {
    setQty(DEFAULT_QTY);
  }

  const faqParam = Number(params.get("faq"));
  if (Number.isInteger(faqParam) && faqParam >= 1 && faqParam <= faqItems.length) {
    setFaq(faqParam - 1);
  } else {
    setFaq(-1);
  }

  const formParam = params.get("form");
  if (formParam === "errors") {
    if (fields.name) {
      fields.name.value = "";
    }
    if (fields.phone) {
      fields.phone.value = "12345";
    }
    if (fields.qty) {
      fields.qty.value = "0";
    }
    handleSubmit(null);
  } else if (formParam === "success") {
    handleSuccess({ tier: state.tier, qty: state.qty });
  }

  if (params.get("drawer") === "1") {
    openDrawer({ silent: true });
  }
}

initFromUrl();
