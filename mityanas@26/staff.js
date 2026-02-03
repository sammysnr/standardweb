document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.staff-card');
  const modal = document.getElementById('staffModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalRole = document.getElementById('modalRole');
  const modalBody = document.getElementById('modalBody');
  const modalAvatar = document.getElementById('modalAvatar');
  const modalClose = document.getElementById('modalClose');
  const search = document.getElementById('staffSearch');
  const grid = document.getElementById('staffGrid');

  function openModal(name, role, initials) {
    modalTitle.textContent = name;
    modalRole.textContent = role;
    modalAvatar.textContent = initials;
    modalBody.textContent = 'More information about ' + name + ' will be added soon.';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('h3')?.textContent?.trim() || '';
      const role = card.querySelector('.role')?.textContent?.trim() || '';
      const initials = card.querySelector('.avatar')?.textContent?.trim() || '';
      openModal(name, role, initials);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Search/filter
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    cards.forEach(card => {
      const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
      const role = (card.querySelector('.role')?.textContent || '').toLowerCase();
      const match = name.includes(q) || role.includes(q);
      card.style.display = match ? '' : 'none';
    });
  });

  // Make cards focusable for keyboard
  cards.forEach(c => c.setAttribute('tabindex', '0'));
});
