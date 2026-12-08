// Shared behaviour for every course page: copy buttons on code blocks.
(() => {
  const ar = document.documentElement.lang === 'ar';
  const label = { copy: ar ? 'نسخ' : 'Copy', done: ar ? 'تم النسخ' : 'Copied', selected: ar ? 'النص محدّد للنسخ' : 'Selected · Ctrl+C' };

  document.querySelectorAll('.copy').forEach((button) => {
    button.type = 'button';
    button.addEventListener('click', async () => {
      const code = button.closest('.code').querySelector('code');
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = label.done;
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = label.selected;
      }
      setTimeout(() => (button.textContent = label.copy), 2200);
    });
  });
})();
