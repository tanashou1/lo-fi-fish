'use strict';
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.error);
}
const installButton = document.getElementById('install-app');
const installHelp = document.getElementById('install-help');
let installPrompt;
if (!matchMedia('(display-mode: standalone)').matches && !navigator.standalone) {
  installButton.hidden = false;
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
  if (!installPrompt) {
    installHelp.hidden = !installHelp.hidden;
    installButton.setAttribute('aria-expanded', String(!installHelp.hidden));
    return;
  }
  const prompt = installPrompt;
  installPrompt = null;
  await prompt.prompt();
});
window.addEventListener('appinstalled', () => {
  installPrompt = null;
  installButton.hidden = true;
  installHelp.hidden = true;
});
