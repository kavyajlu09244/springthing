/* =========================================================
   Spring Thing – script.js
   Used by both pages. It does four small jobs:
   1. Bag: "Add" buttons, bag count, bag panel (saved in the browser)
   2. Carousel arrows on the home page
   3. Collection filters on the collections page
   4. Enquiry form: checks the fields, then opens WhatsApp
   ========================================================= */

// Your WhatsApp number: country code + number, no "+" or spaces.
const WHATSAPP_NUMBER = "919744486703";

// Web3Forms access key: enquiries from the form are emailed to you.
// (This key is public and safe to keep in the code.)
const WEB3FORMS_KEY = "799ce5b9-787c-4990-a36c-6ebcb84ac523";

// Opens WhatsApp in a new tab with a ready-made message.
function openWhatsApp(message) {
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener");
}

/* ---------- 1. BAG ---------- */

const BAG_KEY = "springthing-bag";

// Read the bag from the browser's storage (an empty list if nothing is saved).
function getBag() {
  try {
    return JSON.parse(localStorage.getItem(BAG_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveBag(bag) {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  } catch (error) {
    // storage can be switched off; the bag then just lasts for this page
  }
}

let bag = getBag();

const bagCount = document.getElementById("bag-count");
const bagButton = document.getElementById("bag-button");
const bagPanel = document.getElementById("bag-panel");
const bagOverlay = document.getElementById("bag-overlay");
const bagItems = document.getElementById("bag-items");
const bagTotal = document.getElementById("bag-total");
const toast = document.getElementById("toast");

// Update the little number on the bag icon and the list inside the panel.
function renderBag() {
  bagCount.textContent = bag.length;
  bagCount.hidden = bag.length === 0;
  bagButton.setAttribute("aria-label", bag.length ? "Open bag, " + bag.length + " items" : "Open bag");

  bagItems.innerHTML = "";
  if (bag.length === 0) {
    const empty = document.createElement("li");
    empty.className = "bag-empty";
    empty.textContent = 'Your bag is empty. Tap "Add" on any pouch.';
    bagItems.appendChild(empty);
    bagTotal.textContent = "";
    return;
  }

  let total = 0;
  bag.forEach(function (item, index) {
    total += item.price;
    const li = document.createElement("li");
    const text = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = item.name;
    text.append(name, "from Rs " + item.price);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-btn";
    remove.dataset.index = index;
    remove.textContent = "Remove";
    li.append(text, remove);
    bagItems.appendChild(li);
  });
  bagTotal.innerHTML = "Estimated total: <strong>from Rs " + total + "</strong>";
}

// Small message at the bottom of the screen.
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.hidden = true; }, 1800);
}

// Every button with the class "js-add" adds its pouch to the bag.
document.querySelectorAll(".js-add").forEach(function (button) {
  const normalLabel = button.dataset.label || button.textContent;

  button.addEventListener("click", function () {
    bag.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    saveBag(bag);
    renderBag();
    showToast(button.dataset.name + " added to your bag");

    // show "Added ✓" for a moment
    button.textContent = "Added ✓";
    button.classList.add("added");
    setTimeout(function () {
      button.textContent = normalLabel;
      button.classList.remove("added");
    }, 1500);
  });
});

function openBag() {
  bagPanel.hidden = false;
  bagOverlay.hidden = false;
  document.getElementById("bag-close").focus();
}

function closeBag() {
  bagPanel.hidden = true;
  bagOverlay.hidden = true;
  bagButton.focus();
}

bagButton.addEventListener("click", openBag);
document.getElementById("bag-close").addEventListener("click", closeBag);
bagOverlay.addEventListener("click", closeBag);
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !bagPanel.hidden) closeBag();
});

// "Remove" buttons inside the bag list
bagItems.addEventListener("click", function (event) {
  if (event.target.classList.contains("remove-btn")) {
    bag.splice(Number(event.target.dataset.index), 1);
    saveBag(bag);
    renderBag();
  }
});

document.getElementById("bag-clear").addEventListener("click", function () {
  bag = [];
  saveBag(bag);
  renderBag();
});

// Send the whole bag as one WhatsApp message.
document.getElementById("bag-whatsapp").addEventListener("click", function () {
  if (bag.length === 0) {
    showToast("Add a pouch first");
    return;
  }
  const lines = bag.map(function (item, i) {
    return (i + 1) + ". " + item.name + " (from Rs " + item.price + ")";
  });
  openWhatsApp("Hi Spring Thing! I'd like to order:\n" + lines.join("\n"));
});

renderBag();

/* ---------- 2. CAROUSEL (home page only) ---------- */

const track = document.getElementById("carousel-track");
if (track) {
  // move by the width of one card plus the gap
  function step() {
    const card = track.querySelector(".arrival-card");
    return card ? card.offsetWidth + 24 : 300;
  }
  document.getElementById("next-btn").addEventListener("click", function () {
    track.scrollBy({ left: step(), behavior: "smooth" });
  });
  document.getElementById("prev-btn").addEventListener("click", function () {
    track.scrollBy({ left: -step(), behavior: "smooth" });
  });
}

/* ---------- 3. FILTERS (collections page only) ---------- */

const filterButtons = document.querySelectorAll(".filter-btn");
if (filterButtons.length) {
  const cards = document.querySelectorAll(".product-card");

  function applyFilter(name) {
    filterButtons.forEach(function (btn) {
      const on = btn.dataset.filter === name;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on);
    });
    cards.forEach(function (card) {
      card.hidden = !(name === "all" || card.dataset.collection === name);
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () { applyFilter(btn.dataset.filter); });
  });

  // links like collections.html?filter=gingham open with that filter on
  const fromLink = new URLSearchParams(window.location.search).get("filter");
  if (fromLink && document.querySelector('.filter-btn[data-filter="' + fromLink + '"]')) {
    applyFilter(fromLink);
  }
}

/* ---------- 4. ENQUIRY FORM (home page only) ---------- */

const form = document.getElementById("enquiry-form");
if (form) {
  const nameInput = document.getElementById("name");
  const phoneInput = document.getElementById("phone");
  const submitBtn = document.getElementById("submit-btn");
  const success = document.getElementById("form-success");

  function setError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    input.parentElement.classList.toggle("has-error", message !== "");
  }

  function showResult(text, isError) {
    success.textContent = text;
    success.classList.toggle("is-error", isError);
    success.hidden = false;
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();   // stay on the page

    const name = nameInput.value.trim();
    const phone = phoneInput.value.replace(/\D/g, "");   // keep digits only
    let ok = true;

    if (name.length < 2) {
      setError(nameInput, "Please enter your name.");
      ok = false;
    } else {
      setError(nameInput, "");
    }

    // a 10-digit number, or 12 digits starting with 91
    if (!(phone.length === 10 || (phone.length === 12 && phone.startsWith("91")))) {
      setError(phoneInput, "Please enter a 10-digit mobile number.");
      ok = false;
    } else {
      setError(phoneInput, "");
    }

    if (!ok) return;

    const category = document.getElementById("category").value;
    const notes = document.getElementById("notes").value.trim();

    // show that it's working
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    success.hidden = true;

    try {
      // send the enquiry to Web3Forms, which emails it to you
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "New Spring Thing enquiry from " + name,
          from_name: "Spring Thing website",
          name: name,
          phone: phoneInput.value.trim(),
          category: category,
          message: notes || "(no notes)",
          botcheck: document.getElementById("botcheck").checked
        })
      });
      const result = await response.json();

      if (result.success) {
        showResult("Done! Your enquiry has been sent, " + name + ". We'll reply soon about your " + category + ".", false);
        form.reset();
      } else {
        throw new Error(result.message || "Could not send");
      }
    } catch (error) {
      showResult("Sorry, your enquiry could not be sent right now. Please try again, or message us on WhatsApp.", true);
      document.getElementById("whatsapp-backup").hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send enquiry";
    }
  });

  // backup button: send the same details on WhatsApp
  document.getElementById("whatsapp-backup").addEventListener("click", function () {
    openWhatsApp(
      "Hi Spring Thing! I'd like to order a pouch.\n" +
      "Name: " + nameInput.value.trim() + "\n" +
      "Phone: " + phoneInput.value.trim() + "\n" +
      "Category: " + document.getElementById("category").value +
      (document.getElementById("notes").value.trim() ? "\nNotes: " + document.getElementById("notes").value.trim() : "")
    );
  });
}
