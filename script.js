// The approval flow in the contact section. It only changes the page; nothing is sent.
{
  const flow = document.getElementById('flow');
  const stateLabel = document.getElementById('flow-state');
  const text = document.getElementById('flow-text');
  const approve = document.getElementById('approve');
  const reject = document.getElementById('reject');
  const reset = document.getElementById('reset');

  const states = {
    waiting: ['Awaiting approval', 'This one needs your approval.'],
    approved: ['Approved', 'Approved. Pick a channel below.'],
    rejected: ['Rejected', 'Rejected. You can always reopen it.'],
  };

  const setState = (name) => {
    const done = name !== 'waiting';
    flow.dataset.state = name;
    [stateLabel.textContent, text.textContent] = states[name];
    approve.hidden = reject.hidden = done;
    reset.hidden = !done;
    (done ? reset : approve).focus({ preventScroll: true });
  };

  approve.addEventListener('click', () => setState('approved'));
  reject.addEventListener('click', () => setState('rejected'));
  reset.addEventListener('click', () => setState('waiting'));
}

// Stickers around the photo lean toward the mouse.
{
  const hero = document.getElementById('top');
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', ((event.clientX - box.left) / box.width - 0.5) * 2);
    hero.style.setProperty('--my', ((event.clientY - box.top) / box.height - 0.5) * 2);
  });
}

// The MST Marketplace stages switch on when they scroll into view.
{
  const stages = document.querySelector('.stages');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still && 'IntersectionObserver' in window) {
    stages.classList.add('off');
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      stages.classList.remove('off');
      watcher.disconnect();
    }, { threshold: 0.4 });
    watcher.observe(stages);
  }
}
