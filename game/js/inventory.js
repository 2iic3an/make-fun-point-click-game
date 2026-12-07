// Inventory strip: one job — show the pack, hold one item at a time.
// Clicking a filled slot selects it (Wren holds it up); clicking it again,
// or pressing Esc, puts it away. Number keys 1-9 select by position.

import { ITEMS, state } from './state.js';
import { sfx } from './audio.js';

let onSelect = null;

export function initInventory(onSelectItem) {
  onSelect = onSelectItem;
}

function renderSlots() {
  const bar = document.getElementById('inventory');
  if (!bar) return;
  bar.innerHTML = '';
  const label = document.createElement('div');
  label.className = 'inv-label';
  label.textContent = 'Pack';
  bar.appendChild(label);
  for (let i = 0; i < 6; i++) {
    const id = state.inventory[i];
    const slot = document.createElement('div');
    slot.className = 'inv-slot' + (id ? '' : ' empty') + (id && state.selected === id ? ' selected' : '');
    slot.setAttribute('role', 'button');
    if (id) {
      const item = ITEMS[id];
      slot.tabIndex = 0;
      slot.title = `${item.name} — ${item.desc}`;
      slot.setAttribute('aria-label', `${item.name}. ${item.desc}`);
      slot.innerHTML = `<div class="inv-icon">${item.icon}</div><div class="inv-name">${item.name}</div><div class="inv-key">${i + 1}</div>`;
      slot.addEventListener('click', () => toggleSelect(id));
      slot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleSelect(id); }
      });
    } else {
      slot.setAttribute('aria-hidden', 'true');
      slot.innerHTML = `<div class="inv-icon">·</div><div class="inv-name">&nbsp;</div><div class="inv-key">${i + 1}</div>`;
    }
    bar.appendChild(slot);
  }
}

export function renderInventory() {
  renderSlots();
}

export function toggleSelect(id) {
  if (state.selected === id) {
    state.selected = null;
    sfx.click();
  } else {
    state.selected = id;
    sfx.click();
    if (onSelect) onSelect(id);
  }
  renderInventory();
}

export function clearSelection() {
  if (state.selected !== null) {
    state.selected = null;
    renderInventory();
  }
}

export function selectByIndex(index) {
  const id = state.inventory[index];
  if (id) toggleSelect(id);
}
