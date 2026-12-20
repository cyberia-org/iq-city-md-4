const FALLBACK = [
  { id: 1, name: "Tower Lobby & Lifts", category: "Tower Info", note: "Ground-floor reception and passenger elevator access." },
  { id: 2, name: "Resident & Visitor Parking", category: "Tower Info", note: "Designated parking bays within IQ City campus." },
  { id: 3, name: "Landscaped Walkways & Open Lawns", category: "Amenities", note: "Shaded internal paths and shared green spaces." },
  { id: 4, name: "Power Backup & Water Supply", category: "Amenities", note: "Campus utility lines managed via the facility desk." },
  { id: 5, name: "24x7 Gated Campus Security", category: "Amenities", note: "Entry verification at IQ City main and block gates." },
  { id: 6, name: "IQ City Complex Directory", category: "Nearby", note: "Campus-wide directory of towers, services, and dining." },
  { id: 7, name: "IQ City Facility Office", category: "Nearby", note: "Maintenance, housekeeping, and resident helpdesk." },
  { id: 8, name: "IQ City Badminton Court", category: "Nearby", note: "Community court near Kids Play Area on MD Block Rd." },
];

let wasm = null;
try {
  wasm = await import("./pkg/md4_wasm.js");
  await wasm.default();
} catch (e) {
  console.info("WASM unavailable, using fallback", e.message);
  wasm = null;
}

const getGuide = (c) =>
  wasm
    ? JSON.parse(wasm.guide_json(c))
    : FALLBACK.filter((g) => c === "All" || g.category === c);

const getCount = (ids) =>
  wasm
    ? wasm.saved_count(ids.join(","))
    : new Set(ids.filter((id) => FALLBACK.some((g) => g.id === id))).size;

const cats = ["All", "Tower Info", "Amenities", "Nearby"];
let cur = "All";
let picks = [];
const tabs = document.getElementById("tabs");
const list = document.getElementById("items");
const cnt = document.getElementById("count");

function upd() {
  if (cnt) cnt.textContent = String(getCount(picks));
}

function render() {
  if (!tabs || !list) return;
  tabs.replaceChildren(
    ...cats.map((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = c;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(c === cur));
      b.onclick = () => {
        cur = c;
        render();
      };
      return b;
    })
  );
  list.replaceChildren(
    ...getGuide(cur).map((g) => {
      const li = document.createElement("li");
      const info = document.createElement("div");
      info.className = "item-info";
      const title = document.createElement("strong");
      title.textContent = g.name;
      const meta = document.createElement("span");
      meta.className = "item-meta";
      meta.textContent = `${g.category} · ${g.note}`;
      info.append(title, meta);
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = "Save to Visit Notes";
      b.onclick = () => {
        picks.push(g.id);
        upd();
      };
      li.append(info, b);
      return li;
    })
  );
  upd();
}

const clearBtn = document.getElementById("clear");
if (clearBtn) {
  clearBtn.onclick = () => {
    picks = [];
    upd();
  };
}
render();
