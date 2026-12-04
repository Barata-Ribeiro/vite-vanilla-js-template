export function setupCounter(element) {
  let count = 0;
  element.textContent = `Count is ${count}`;

  element.addEventListener('click', () => {
    count += 1;
    element.textContent = `Count is ${count}`;
  });
}
