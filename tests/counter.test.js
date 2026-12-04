import { expect, test } from 'vite-plus/test';
import { setupCounter } from '../src/js/counter.js';

test('starts at zero and increments on each click', () => {
  const button = Object.assign(new EventTarget(), { textContent: '' });

  setupCounter(button);
  expect(button.textContent).toBe('Count is 0');

  button.dispatchEvent(new Event('click'));
  expect(button.textContent).toBe('Count is 1');

  button.dispatchEvent(new Event('click'));
  expect(button.textContent).toBe('Count is 2');
});
