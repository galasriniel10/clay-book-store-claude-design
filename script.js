const filters = document.querySelectorAll('.filter');
const books = document.querySelectorAll('.book-card');
const newsletter = document.querySelector('.newsletter');

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;

    filters.forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');

    books.forEach((book) => {
      const shouldShow = category === 'all' || book.dataset.category === category;
      book.classList.toggle('hidden', !shouldShow);
    });
  });
});

newsletter?.addEventListener('submit', (event) => {
  event.preventDefault();
  const label = newsletter.querySelector('label');
  const input = newsletter.querySelector('input');

  if (!input.value.trim()) {
    input.focus();
    return;
  }

  label.textContent = 'You are on the list. See you in the stacks.';
  input.value = '';
});
