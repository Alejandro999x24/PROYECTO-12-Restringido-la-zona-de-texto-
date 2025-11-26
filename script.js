(() => {
  const textarea = document.getElementById('message');
  const counter = document.getElementById('counter');
  const wrap = document.getElementById('wrap');
  const MAX = 250;

  function updateCounter() {
    const len = textarea.value.length;
    counter.textContent = `${len} / ${MAX}`;
    if (len >= MAX) {
      wrap.classList.add('limit-reached');
    } else {
      wrap.classList.remove('limit-reached');
    }
  }

  function enforceLimitAndUpdate() {
    if (textarea.value.length > MAX) {
      textarea.value = textarea.value.slice(0, MAX);
    }
    updateCounter();
  }

  // Update on input (typing, delete, mobile keyboards)
  textarea.addEventListener('input', (e) => {
    enforceLimitAndUpdate();
  });

  // Prevent entering more characters via keydown when at limit
  textarea.addEventListener('keydown', (e) => {
    const allowedKeys = ['Backspace','Delete','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Tab','Home','End'];
    if (allowedKeys.includes(e.key)) return;
    const selStart = textarea.selectionStart;
    const selEnd = textarea.selectionEnd;
    const currentLen = textarea.value.length;
    const selectedLen = selEnd - selStart;
    // If typing would exceed limit, prevent
    if (currentLen - selectedLen >= MAX) {
      e.preventDefault();
      textarea.value = textarea.value.slice(0, MAX);
      updateCounter();
    }
  });

  // Handle paste: trim pasted content so it never exceeds MAX
  textarea.addEventListener('paste', (e) => {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData('text');
    const selStart = textarea.selectionStart;
    const selEnd = textarea.selectionEnd;
    const before = textarea.value.slice(0, selStart);
    const after = textarea.value.slice(selEnd);
    const spaceLeft = MAX - (before.length + after.length);
    const toInsert = paste.slice(0, Math.max(0, spaceLeft));
    textarea.value = before + toInsert + after;
    const caret = before.length + toInsert.length;
    textarea.setSelectionRange(caret, caret);
    updateCounter();
  });

  // Initialize
  updateCounter();
})();
