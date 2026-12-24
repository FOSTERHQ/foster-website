import type { KeyboardEvent as ReactKeyboardEvent } from 'react';

export function handleTabListKeyDown<T extends string>(
  event: ReactKeyboardEvent<HTMLButtonElement>,
  items: readonly { id: T }[],
  currentIndex: number,
  idPrefix: string,
  onSelect: (id: T) => void,
): void {
  const count = items.length;
  let nextIndex = -1;

  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    nextIndex = (currentIndex + 1) % count;
  } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    nextIndex = (currentIndex - 1 + count) % count;
  } else if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = count - 1;
  }

  if (nextIndex >= 0) {
    event.preventDefault();
    const nextItem = items[nextIndex];
    onSelect(nextItem.id);
    document.getElementById(`${idPrefix}${nextItem.id}`)?.focus();
  }
}
