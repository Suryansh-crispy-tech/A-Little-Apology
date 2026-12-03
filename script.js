const welcomePanel = document.getElementById('welcome-panel');
const letterPanel = document.getElementById('letter-panel');
const openButton = document.getElementById('open-note');
const backButton = document.getElementById('back-button');

function showPanel(panelToShow, panelToHide, focusTarget) {
  panelToHide.hidden = true;
  panelToHide.classList.remove('fade-in');

  panelToShow.hidden = false;
  panelToShow.classList.remove('fade-in');
  // Restart the animation when returning to a panel.
  void panelToShow.offsetWidth;
  panelToShow.classList.add('fade-in');
  focusTarget.focus();
}

openButton.addEventListener('click', () => {
  showPanel(letterPanel, welcomePanel, document.getElementById('letter-title'));
});

backButton.addEventListener('click', () => {
  showPanel(welcomePanel, letterPanel, openButton);
});
