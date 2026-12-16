import { watch, price, describe } from "../lib/watch";
import { metals, bands, faces, options, presets } from "../data/catalog";
import { storeBag } from "../services/storage";
const $ = (s) => document.querySelector(s);
const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
const names = ["Jade", "Midnight", "Champagne"];
const valid = (key) => /^[0-2][0-3][0-2]$/.test(key);
const decode = (key) => key.split("").map(Number);
let selection = [...presets[0]],
  index = 0,
  cart = {};
const key = new URLSearchParams(location.search).get("design");
if (key && valid(key)) selection = decode(key);
try {
  const stored = JSON.parse(localStorage.getItem("veyra-bag") || "{}");
  for (const [k, v] of Object.entries(stored))
    if (valid(k) && Number.isSafeInteger(v) && v > 0 && v <= 20) cart[k] = v;
} catch {}
function feature(n) {
  index = (n + 3) % 3;
  $("#showcase").innerHTML = watch(presets[index]);
  $("#edition").textContent = "0" + (index + 1) + "   /   " + names[index];
}
$("#prev").onclick = () => feature(index - 1);
$("#next").onclick = () => feature(index + 1);
$(".hero .gold").onclick = () => choose(presets[index]);
function choose(config) {
  selection = [...config];
  $("#notice").textContent = "";
  $("#preview").innerHTML = watch(selection);
  $("#price").textContent = money(price(selection));
  options.forEach((list, i) => {
    $("#name" + i).textContent = list[selection[i]][0];
    document
      .querySelectorAll("#group" + i + " button")
      .forEach((el, j) =>
        el.setAttribute("aria-pressed", String(selection[i] === j)),
      );
  });
  $("#add").disabled = cart[selection.join("")] === 20;
}
presets.forEach((config, i) => {
  const card = document.createElement("a");
  card.href = "#atelier";
  card.innerHTML = `<div>${watch(config)}</div><h3>Meridian ${names[i]}</h3><span>${money(price(config))} &nbsp; · &nbsp; Customize →</span>`;
  card.onclick = () => choose(config);
  $(".cards").append(card);
});
options.forEach((list, i) => {
  const group = document.createElement("fieldset");
  group.id = "group" + i;
  group.innerHTML =
    "<legend>" +
    ["Case", "Dial", "Strap"][i] +
    ' &nbsp; / &nbsp; <span id="name' +
    i +
    '"></span></legend>';
  list.forEach((entry, j) => {
    const button = document.createElement("button");
    button.setAttribute("aria-label", entry[0]);
    button.title = entry[0];
    button.style.background =
      i === 0
        ? "linear-gradient(130deg," +
          entry[3] +
          "," +
          entry[2] +
          "," +
          entry[4] +
          ")"
        : i === 2 && !j
          ? "repeating-linear-gradient(90deg,#98703c,#ffdf94 5px,#9a7939 6px)"
          : entry[1];
    button.onclick = () => {
      const next = [...selection];
      next[i] = j;
      choose(next);
    };
    group.append(button);
  });
  $("#choices").append(group);
});
$("#share").onclick = async () => {
  const link = new URL(location.href);
  link.searchParams.set("design", selection.join(""));
  link.hash = "atelier";
  try {
    await navigator.clipboard.writeText(link.href);
    $("#notice").textContent = "Design link copied.";
  } catch {
    prompt("Copy your design link", link.href);
  }
};
function persist() {
  $("#count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  $("#add").disabled = cart[selection.join("")] === 20;
  try {
    storeBag(cart);
  } catch {}
}
const dialog = $("dialog");
function drawBag() {
  let sum = 0;
  $("#heading").textContent = "Your bag";
  $("#items").innerHTML =
    Object.entries(cart)
      .map(([k, qty]) => {
        const c = decode(k),
          subtotal = price(c) * qty;
        sum += subtotal;
        return `<section class="item"><div>${watch(c)}</div><div><h3>Meridian 39</h3><p>${describe(c)}</p><div class="line"><div><button data-key="${k}" data-step="-1" aria-label="Decrease">−</button> ${qty} <button data-key="${k}" data-step="1" aria-label="Increase" ${qty === 20 ? "disabled" : ""}>+</button></div>${money(subtotal)}</div><button data-edit="${k}">Use this design</button></div></section>`;
      })
      .join("") +
    (sum
      ? `<div class="line">Subtotal <strong>${money(sum)}</strong></div><p>Simulation only. No payment or shipping.</p><button class="gold" id="order">Place demo order →</button>`
      : '<p>Your bag is empty.</p><button class="gold" id="continue">Design a watch</button>');
}
function openBag() {
  drawBag();
  dialog.showModal();
}
$("#bag").onclick = openBag;
$("#close").onclick = () => dialog.close();
$("#add").onclick = () => {
  const k = selection.join("");
  cart[k] = (cart[k] || 0) + 1;
  persist();
  openBag();
};
$("#items").onclick = (e) => {
  const { key, step, edit } = e.target.dataset;
  if (key) {
    cart[key] += Number(step);
    if (!cart[key]) delete cart[key];
    persist();
    drawBag();
  }
  if (edit || e.target.id === "continue") {
    if (edit) choose(decode(edit));
    dialog.close();
    location.hash = "atelier";
  }
  if (e.target.id === "order") {
    cart = {};
    persist();
    $("#heading").textContent = "Thank you";
    $("#items").innerHTML = "<p>Demo complete. No charge was made.</p>";
  }
};
feature(0);
choose(selection);
persist();

document.body.dataset.ready = "true";
