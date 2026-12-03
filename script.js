const welcomePanel = document.getElementById('welcome-panel');
const letterPanel = document.getElementById('letter-panel');
const openButton = document.getElementById('open-note');
const letterTitle = document.getElementById('letter-title');

if (welcomePanel && letterPanel && openButton && letterTitle) {
  openButton.addEventListener('click', () => {
    // Prevent repeated clicks while the cover is opening.
    if (openButton.disabled) return;
    openButton.disabled = true;
    openButton.setAttribute('aria-expanded', 'true');
    welcomePanel.setAttribute('aria-hidden', 'true');
    welcomePanel.classList.add('opening');

    const revealLetter = () => {
      welcomePanel.hidden = true;
      letterPanel.hidden = false;
      letterPanel.classList.add('fade-in');
      letterTitle.focus({ preventScroll: true });
    };

    // Match the cover transition; reduced-motion users get an immediate reveal.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(revealLetter, prefersReducedMotion ? 0 : 420);
  });
}
