/**
 * favourites.js
 * Shared script for men.html and women.html.
 * Reads/writes favourites to localStorage as a JSON array of outfit objects.
 * Each object: { id, img, label, link }
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'stylematch_favourites';

  /* ── Helpers ── */

  function getFavourites() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveFavourites(favs) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
  }

  function isFavourited(id) {
    return getFavourites().some(function (f) { return f.id === id; });
  }

  function addFavourite(item) {
    var favs = getFavourites();
    if (!favs.some(function (f) { return f.id === item.id; })) {
      favs.push(item);
      saveFavourites(favs);
    }
  }

  function removeFavourite(id) {
    var favs = getFavourites().filter(function (f) { return f.id !== id; });
    saveFavourites(favs);
  }

  /* ── Apply saved state to all heart buttons on page load ── */

  function applyInitialState() {
    var cards = document.querySelectorAll('.outfit-card');
    cards.forEach(function (card) {
      var id = card.getAttribute('data-id');
      var btn = card.querySelector('.fav-icon');
      if (!btn) return;
      if (isFavourited(id)) {
        btn.classList.add('is-fav');
        btn.textContent = '♥';
        btn.setAttribute('aria-label', 'Remove from favourites');
      }
    });
  }

  /* ── Toggle handler ── */

  function handleFavClick(e) {
    // Find the button
    var btn = e.currentTarget;
    var card = btn.closest('.outfit-card');
    if (!card) return;

    var id    = card.getAttribute('data-id');
    var img   = card.getAttribute('data-img');
    var label = card.getAttribute('data-label');
    var link  = card.getAttribute('data-link');

    // Remove old pop class so animation can re-trigger
    btn.classList.remove('pop');

    // Force reflow to restart animation
    void btn.offsetWidth;

    btn.classList.add('pop');

    if (isFavourited(id)) {
      // Un-favourite
      removeFavourite(id);
      btn.classList.remove('is-fav');
      btn.textContent = '♡';
      btn.setAttribute('aria-label', 'Add to favourites');
    } else {
      // Favourite
      addFavourite({ id: id, img: img, label: label, link: link });
      btn.classList.add('is-fav');
      btn.textContent = '♥';
      btn.setAttribute('aria-label', 'Remove from favourites');
    }
  }

  /* ── Bind events ── */

  function init() {
    applyInitialState();

    var btns = document.querySelectorAll('.fav-icon');
    btns.forEach(function (btn) {
      btn.addEventListener('click', handleFavClick);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();