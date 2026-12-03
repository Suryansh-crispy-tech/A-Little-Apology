const welcomePanel = document.getElementById('welcome-panel');
const letterPanel = document.getElementById('letter-panel');
const openButton = document.getElementById('open-note');
const backButton = document.getElementById('back-button');
const letterTitle = document.getElementById('letter-title');

function showPanel(panelToShow, panelToHide, focusTarget) {
  // Use the native hidden attribute only; CSS no longer has a competing hide class.
  panelToHide.hidden = true;
  panelToHide.classList.remove('fade-in');

  panelToShow.hidden = false;
  panelToShow.classList.remove('fade-in');
  // Reflow restarts the entrance animation when switching back and forth.
  void panelToShow.offsetWidth;
  panelToShow.classList.add('fade-in');
  focusTarget.focus();
}

openButton.addEventListener('click', () => {
  showPanel(letterPanel, welcomePanel, letterTitle);
});

backButton.addEventListener('click', () => {
  showPanel(welcomePanel, letterPanel, openButton);
});
