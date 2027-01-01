(() => {
  'use strict';
  const scene = document.querySelector('.island');
  const panorama = document.querySelector('picture source');
  const times = document.querySelector('.times');
  times.hidden = false;
  for (const button of times.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      panorama.srcset = 'images/' + button.dataset.image + '-wide.jpg';
      scene.src = 'images/' + button.dataset.image + '.jpg';
      for (const b of times.children) b.setAttribute('aria-pressed', String(b === button));
    });
  }

  const dialog = document.querySelector('dialog');
  if (!dialog.showModal) return;
  const caption = dialog.querySelector('p');
  const video = dialog.querySelector('video');
  const image = dialog.querySelector('img');
  const launch = document.querySelector('#watch');
  const open = (title, movie) => {
    caption.textContent = title;
    dialog.setAttribute('aria-label', title);
    video.hidden = !movie;
    image.hidden = movie;
    dialog.showModal();
  };
  launch.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    video.src = launch.href;
    open('The Fourth Cup · Silent trailer · 30 seconds', true);
    video.play().catch(() => { /* Native controls remain available. */ });
  });
  for (const link of document.querySelectorAll('.photo')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      open(link.querySelector('span').lastChild.textContent.trim(), false);
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => video.pause());
})();
