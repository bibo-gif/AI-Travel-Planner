const steps = document.querySelectorAll('.step');
steps.forEach(step => {
  const header = step.querySelector('.step-header');
  const content = step.querySelector('.step-content');
  header.addEventListener('click', () => {
    const isOpen = step.classList.toggle('open');
    content.style.display = isOpen ? 'block' : 'none';
  });
});
