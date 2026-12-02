import { isValidSoundKey } from '../config/sfxConfig';
import { soundManager } from './soundManager';

const INTERACTIVE_SELECTOR =
  '[data-sfx], button, a[href], [role="button"], [role="tab"], [role="switch"]';

function isElementDisabled(el: Element): boolean {
  if ((el as HTMLButtonElement).disabled) return true;
  if (el.getAttribute('aria-disabled') === 'true') return true;
  const closestDisabled = el.closest('[aria-disabled="true"], button:disabled');
  return Boolean(closestDisabled);
}

export function handleDelegatedClick(event: MouseEvent): void {
  if (typeof event.button === 'number' && event.button !== 0) return;

  const rawTarget = event.target;
  if (!rawTarget || typeof (rawTarget as Element).closest !== 'function') return;
  const target = rawTarget as Element;

  const interactive = target.closest(INTERACTIVE_SELECTOR);
  if (!interactive || isElementDisabled(interactive)) return;

  const explicitSfxEl = target.closest('[data-sfx]');
  if (explicitSfxEl) {
    const explicitAttr = explicitSfxEl.getAttribute('data-sfx');
    if (explicitAttr === 'none') {
      return;
    }
    if (interactive.contains(explicitSfxEl) || explicitSfxEl.contains(interactive)) {
      if (isValidSoundKey(explicitAttr)) {
        soundManager.playSound(explicitAttr);
        return;
      }
    }
  }

  const interactiveAttr = interactive.getAttribute('data-sfx');
  if (interactiveAttr === 'none') return;
  if (isValidSoundKey(interactiveAttr)) {
    soundManager.playSound(interactiveAttr);
    return;
  }

  const tagName = interactive.tagName?.toUpperCase();
  const role = interactive.getAttribute('role');
  if (role === 'switch') {
    const ariaChecked = interactive.getAttribute('aria-checked');
    if (ariaChecked === 'true' || ariaChecked === 'false') {
      soundManager.playSound(ariaChecked === 'true' ? 'toggleOff' : 'toggleOn');
      return;
    }
  }

  if (tagName === 'A') {
    soundManager.playSound('navigation');
    return;
  }

  if (tagName === 'BUTTON' || role === 'button' || role === 'tab') {
    soundManager.playSound('regular');
  }
}

export function installGlobalSfxDelegation(): () => void {
  if (typeof document === 'undefined') {
    return () => {};
  }
  document.addEventListener('click', handleDelegatedClick, { capture: true });
  return () => {
    document.removeEventListener('click', handleDelegatedClick, { capture: true });
  };
}
