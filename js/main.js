// ==========================================================================
// js/main.js — Interactive UI Controller (Pure Frontend ES Module)
// ==========================================================================

import { ROTATIONS } from './data.js';

function initSignatureReplay() {
  const sigBox = document.getElementById('signature-trigger');
  if (!sigBox) return;

  sigBox.addEventListener('click', () => {
    const paths = sigBox.querySelectorAll('.signature-stroke');
    paths.forEach((p) => {
      p.style.animation = 'none';
      void p.offsetWidth;
      p.style.animation = '';
    });
  });
}

function initRotationTabs() {
  const rotButtons = document.querySelectorAll('[data-rotation-id]');
  const rotBadge = document.getElementById('rot-badge');
  const rotTitle = document.getElementById('rot-title');
  const rotSummary = document.getElementById('rot-summary');
  const rotList = document.getElementById('rot-highlights');

  if (!rotButtons.length || !rotBadge || !rotTitle || !rotSummary || !rotList) return;

  rotButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-rotation-id');
      const found = ROTATIONS.find((r) => r.id === targetId);
      if (!found) return;

      rotButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      rotBadge.textContent = `${found.code} // ${found.dept}`;
      rotTitle.textContent = found.title;
      rotSummary.textContent = found.summary;
      rotList.innerHTML = found.highlights
        .map(
          (item) =>
            `<div class="rot-highlight-item"><span class="rot-check">✓</span><span>${item}</span></div>`
        )
        .join('');
    });
  });
}

function initSkillFilters() {
  const filterBtns = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('[data-skill-cat]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-skill-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      skillCards.forEach((card) => {
        const cardCat = card.getAttribute('data-skill-cat');
        card.style.display = cat === 'All' || cardCat === cat ? 'flex' : 'none';
      });
    });
  });
}

function initCopyButtons() {
  const copyBtns = document.querySelectorAll('[data-copy]');
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy');
      const originalLabel = btn.getAttribute('data-label') || btn.textContent;
      if (navigator.clipboard && val) {
        navigator.clipboard.writeText(val);
        btn.textContent = '✓ Copied';
        setTimeout(() => {
          btn.textContent = originalLabel;
        }, 1800);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSignatureReplay();
  initRotationTabs();
  initSkillFilters();
  initCopyButtons();
});
