// popup.js
document.addEventListener('DOMContentLoaded', async () => {
  const data = await chrome.storage.local.get(['apiKey', 'provider', 'instruction']);
  if (data.apiKey) document.getElementById('apiKey').value = data.apiKey;
  if (data.provider) document.getElementById('provider').value = data.provider;
  if (data.instruction) document.getElementById('instruction').value = data.instruction;

  document.getElementById('save').onclick = async () => {
    await chrome.storage.local.set({
      apiKey: document.getElementById('apiKey').value,
      provider: document.getElementById('provider').value,
      instruction: document.getElementById('instruction').value
    });
    document.getElementById('status').textContent = 'Saved! Select text on any page to improve it.';
  };
});
