// Global premium no-emoji input enforcement.
// Prevents OS emoji keyboard characters from entering or pasting into any input, textarea, or editable surface,
// while preserving standard Latin, Indonesian, English, Japanese, Korean, Chinese, Arabic, and technical symbols.

const EMOJI_STRIP_REGEX: RegExp = (() => {
  try {
    return new RegExp(
      '(?:\\p{Regional_Indicator}{2}|[\\u0023\\u002A\\u0030-\\u0039]\\uFE0F?\\u20E3|(?:\\p{Extended_Pictographic}|\\p{Emoji_Presentation})(?:\\uFE0F|\\uFE0E|[\\u{1F3FB}-\\u{1F3FF}]|\\u200D(?:\\p{Extended_Pictographic}|\\p{Emoji_Presentation})\\uFE0F?)*)',
      'gu'
    );
  } catch {
    return new RegExp(
      '(?:[\\uD83C-\\uDBFF][\\uDC00-\\uDFFF]|[\\u2600-\\u27BF]\\uFE0F?|[\\u0023\\u002A\\u0030-\\u0039]\\uFE0F?\\u20E3)',
      'g'
    );
  }
})();

const VARIATION_AND_ZWJ_CLEANUP_REGEX = /[\uFE0F\u200D\u20E3]/g;

export function stripEmojis(input: string): string {
  if (!input) return input;
  const cleaned = input.replace(EMOJI_STRIP_REGEX, '');
  // Clean up any dangling variation selectors / keycap combiners left behind
  return cleaned.replace(VARIATION_AND_ZWJ_CLEANUP_REGEX, '');
}

export function containsEmoji(input: string): boolean {
  if (!input) return false;
  EMOJI_STRIP_REGEX.lastIndex = 0;
  return EMOJI_STRIP_REGEX.test(input);
}

function setNativeInputValue(
  el: HTMLInputElement | HTMLTextAreaElement,
  nextValue: string
): void {
  const proto =
    el instanceof HTMLTextAreaElement
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
  if (descriptor && typeof descriptor.set === 'function') {
    descriptor.set.call(el, nextValue);
  } else {
    el.value = nextValue;
  }
}

function sanitizeTargetElement(target: EventTarget | null): void {
  if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
    const raw = target.value;
    if (!raw || !containsEmoji(raw)) return;
    const sanitized = stripEmojis(raw);
    if (sanitized === raw) return;
    const caret = target.selectionStart ?? sanitized.length;
    const removedCount = raw.length - sanitized.length;
    const nextCaret = Math.max(0, caret - removedCount);
    setNativeInputValue(target, sanitized);
    try {
      target.setSelectionRange(nextCaret, nextCaret);
    } catch {
      // Ignore unsupported input types
    }
    target.dispatchEvent(new Event('input', { bubbles: true }));
  } else if (target instanceof HTMLElement && target.isContentEditable) {
    const text = target.textContent || '';
    if (containsEmoji(text)) {
      const sanitized = stripEmojis(text);
      if (sanitized !== text) {
        target.textContent = sanitized;
      }
    }
  }
}

let guardInstalled = false;

export function installGlobalNoEmojiGuard(): void {
  if (guardInstalled || typeof document === 'undefined') return;
  guardInstalled = true;

  // Block emoji keyboard keystrokes & emoji composition before insertion
  document.addEventListener(
    'beforeinput',
    (event) => {
      const target = event.target;
      if (
        !(target instanceof HTMLInputElement) &&
        !(target instanceof HTMLTextAreaElement) &&
        !(target instanceof HTMLElement && target.isContentEditable)
      ) {
        return;
      }
      const data = (event as InputEvent).data;
      if (data && containsEmoji(data)) {
        const sanitized = stripEmojis(data);
        event.preventDefault();
        if (sanitized && (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
          const start = target.selectionStart ?? target.value.length;
          const end = target.selectionEnd ?? target.value.length;
          const nextValue = target.value.slice(0, start) + sanitized + target.value.slice(end);
          setNativeInputValue(target, nextValue);
          const caret = start + sanitized.length;
          try {
            target.setSelectionRange(caret, caret);
          } catch {
            // Ignore unsupported input types
          }
          target.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    },
    true
  );

  // Clean pasted text if clipboard contains OS emojis
  document.addEventListener(
    'paste',
    (event) => {
      const target = event.target;
      if (
        !(target instanceof HTMLInputElement) &&
        !(target instanceof HTMLTextAreaElement) &&
        !(target instanceof HTMLElement && target.isContentEditable)
      ) {
        return;
      }
      const pasted = event.clipboardData?.getData('text/plain');
      if (!pasted || !containsEmoji(pasted)) return;

      const sanitized = stripEmojis(pasted);
      event.preventDefault();

      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        const start = target.selectionStart ?? target.value.length;
        const end = target.selectionEnd ?? target.value.length;
        const nextValue = target.value.slice(0, start) + sanitized + target.value.slice(end);
        setNativeInputValue(target, nextValue);
        const caret = start + sanitized.length;
        try {
          target.setSelectionRange(caret, caret);
        } catch {
          // Input types like email may not support setSelectionRange
        }
        target.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (target instanceof HTMLElement && target.isContentEditable) {
        document.execCommand('insertText', false, sanitized);
      }
    },
    true
  );

  // Fallback sanitizer on input & compositionend events (catches Android Gboard/SwiftKey IME commits)
  document.addEventListener(
    'input',
    (event) => {
      sanitizeTargetElement(event.target);
    },
    true
  );

  document.addEventListener(
    'compositionend',
    (event) => {
      sanitizeTargetElement(event.target);
    },
    true
  );
}
