// content.js - adds floating improve button on selection
let btn = null;

document.addEventListener('mouseup', async () => {
  const selection = window.getSelection().toString().trim();
  if (selection.length < 10) {
    if (btn) btn.remove();
    return;
  }

  const data = await chrome.storage.local.get(['apiKey', 'provider', 'instruction']);
  if (!data.apiKey) return;

  if (btn) btn.remove();
  btn = document.createElement('button');
  btn.textContent = '✨ Improve';
  btn.style.cssText = `
    position: absolute; z-index: 999999; background: #3b82f6; color: white;
    border: none; padding: 4px 10px; border-radius: 4px; cursor: pointer;
    font-size: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.2);
  `;
  const range = window.getSelection().getRangeAt(0);
  const rect = range.getBoundingClientRect();
  btn.style.top = (window.scrollY + rect.bottom + 5) + 'px';
  btn.style.left = (window.scrollX + rect.left) + 'px';
  document.body.appendChild(btn);

  btn.onclick = async () => {
    btn.textContent = 'Improving...';
    const endpoint = data.provider === 'xai' 
      ? 'https://api.x.ai/v1/chat/completions'
      : 'https://api.openai.com/v1/chat/completions';
    const model = data.provider === 'xai' ? 'grok-beta' : 'gpt-4o-mini';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${data.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model,
          messages: [{ role: 'user', content: `${data.instruction || 'Improve this text'}:\n\n${selection}` }],
          temperature: 0.7
        })
      });
      const json = await res.json();
      if (json.choices?.[0]) {
        // Replace selection (simplified - works best in editable fields)
        document.execCommand('insertText', false, json.choices[0].message.content);
        btn.remove();
      } else {
        btn.textContent = 'Error';
        console.error(json);
      }
    } catch (e) {
      btn.textContent = 'Failed';
      console.error(e);
    }
  };
});
