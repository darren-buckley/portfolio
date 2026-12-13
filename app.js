const cartridges = [...document.querySelectorAll('[data-slot]')];
const featuredProjects = [
  { title: 'SKIMMIES', image: 'assets/title_screen.png', alt: 'Skimmies: a stone skipping through a colourful river', badge: 'FEATURED WORK', description: 'An arcade adventure about stone-skimming, river hazards and the perfect run.', credit: '', steam: 'https://store.steampowered.com/app/4944280/Skimmies/', trailer: '0HKoFOYQTjA' },
  { title: 'SHIFTING SANDS', image: 'assets/shifting-sands.jpg', alt: 'Shifting Sands official artwork', badge: 'CLIENT WORK', description: 'A sci-fi desert adventure: scavenge wrecks, gather salvage and get home before the storm.', credit: 'Hired by Silent Sun Games to work on Shifting Sands.', steam: 'https://store.steampowered.com/app/3986410/Shifting_Sands/', trailer: 'Ct-8ipD8A98' },
  { title: 'KURORO WILDS', image: 'assets/kuroro-wilds.png', alt: 'Kuroro Wilds: Call of the Islands — forest and river artwork', badge: 'CLIENT WORK', description: 'Development support through the public beta release of Kuroro Wilds.', credit: 'Hired by Trudan Studios to help develop Kuroro Wilds and bring it to a public beta release.', website: 'https://kuroro.com/', gameplay: 'PyCiPwQvgys' },
  { title: 'KUMITE ORIGINS', image: 'assets/kumite-origins.png', alt: 'Kumite Origins promotional artwork — a martial artist beside a lantern-lit dojo', badge: 'IN DEVELOPMENT', description: 'A 2D martial arts fighting game currently in development.', credit: '', gameplay: 'CeB5hFkQeZM' },
  { title: 'NADALAND', image: 'assets/nadaland-cover.png', alt: 'Nadaland updated promotional artwork — flying character facing the plant boss', badge: 'PREVIOUSLY RELEASED DEMO', description: 'A 2D mobile action game released as a demo on Google Play. No longer available to download; gameplay footage is preserved here.', credit: 'Updated promotional artwork created for this portfolio.', trailer: 'QBsRq4yEWmA', videoLabel: 'WATCH GAMEPLAY' },
  { title: 'MEPP', image: 'assets/mepp-cover-v6.png', alt: 'MEPP updated promotional artwork — the fighter roster in Axel’s scrapyard', badge: 'ON HIATUS', description: 'A 2D original-character fighting game. Development is currently paused, with the possibility of returning to it.', credit: 'Updated promotional artwork created for this portfolio.', trailer: '-ldhUf7mAQA', videoLabel: 'WATCH SHOWCASE' }
];
const collaborationProjects = [
  { title: 'SHINOBI MOTO', image: 'assets/shinobi-moto.png', alt: 'Shinobi Moto cover artwork', badge: '200,000 PLAYS ON OPERA GX', description: 'A retro action endless runner made for Three Button Jam — 8 Bits to Infinity.', credit: 'Programming and design by Darren Buckley. A collaboration with Big Hitter Games; art and music by Big Hitter Games and Tristan Blue.', website: 'https://tristanblue.itch.io/shinobi-moto', linkLabel: 'VIEW ON ITCH.IO', trailer: '4sT1qj5PxX0' },
  { title: 'BOOMTOWN', image: 'assets/boomtown.jpg', alt: 'Boomtown prototype gameplay', badge: 'PROTOTYPE', description: 'A game prototype developed in collaboration with Big Hitter Games.', credit: 'Programming by Darren Buckley. A collaboration with Big Hitter Games.', trailer: 'rF_vsBSiSKU', videoLabel: 'WATCH GAMEPLAY' }
];
const jamProjects = [
  { title: 'ASTEROIDS REVENGE', image: 'assets/asteroids-revenge.png', alt: 'Asteroids Revenge cover artwork', badge: 'GARBAGE JAM #2', description: 'A 2D space shooter made for Garbage Jam #2.', credit: '', website: 'https://darren-buckley.itch.io/asteroids-revenge', linkLabel: 'PLAY ON ITCH.IO' },
  { title: 'NEON JAM ENTRY', image: 'assets/neon-jam-cover.png', alt: 'Neon Jam Entry updated promotional artwork', badge: 'GAME JAM', description: 'A neon-themed game jam entry. No longer available to download; work-in-progress footage is preserved here.', credit: 'Updated promotional artwork created for this portfolio.', trailer: 'YR1bdDAj5Y8', videoLabel: 'WATCH VIDEO' },
  { title: 'TANK BATTLE', image: 'assets/tank-battle.png', alt: 'Tank Battle cover artwork', badge: 'ARCADE 2020', description: 'A top-down tank survival arcade game made for Arcade 2020.', credit: '', website: 'https://darren-buckley.itch.io/tank-battle', linkLabel: 'VIEW ON ITCH.IO' }
];
const prototypeProjects = [
  {
    title: 'SNOWPOCALYPSE', image: 'assets/snowpocalypse-cover-v4.png', alt: 'Snowpocalypse updated title artwork', badge: 'PROTOTYPE',
    description: 'A snowy 2D action prototype featuring snow creatures, icy platforms and towering bosses.',
    credit: 'Updated title artwork created for this portfolio. Gallery images show the original prototype.',
    screenshots: [
      { image: 'assets/snowpocalypse-1.png', caption: 'Snow-covered street gameplay' },
      { image: 'assets/snowpocalypse-2.png', caption: 'Enemy and weapon test scene' },
      { image: 'assets/snowpocalypse-3.png', caption: 'Original title screen' },
      { image: 'assets/snowpocalypse-4.png', caption: 'Giant snow creature encounter' },
      { image: 'assets/snowpocalypse-5.png', caption: 'Upgrades and icy platforms' },
      { image: 'assets/snowpocalypse-6.png', caption: 'Snow creatures in the mountain stage' }
    ]
  },
  { title: 'BARRY THE SLIME EXTERMINATOR', image: 'assets/barry-cover.png', alt: 'Barry the Slime Exterminator updated promotional artwork', badge: 'PROTOTYPE', description: 'A look at Barry the Slime Exterminator in development.', credit: 'Updated promotional artwork created for this portfolio.', trailer: 'DKiU02ZorNk', videoLabel: 'WATCH VIDEO' }
];
let projects = featuredProjects;
function setCategory(category) {
  projects = { featured: featuredProjects, collaborations: collaborationProjects, jams: jamProjects, prototypes: prototypeProjects }[category] || featuredProjects;
  document.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
  cartridges.forEach((button, index) => {
    const project = projects[index];
    button.hidden = !project;
    if (!project) return;
    const label = button.querySelector('.label');
    label.classList.remove('empty');
    const image = document.createElement('img');
    image.src = project.image;
    image.alt = project.alt;
    const title = document.createElement('strong');
    title.textContent = project.title;
    label.replaceChildren(image, title);
  });
  selectProject(0);
}
let selected = 0;
function selectProject(index, focus = false) {
  selected = (index + projects.length) % projects.length;
  cartridges.forEach((button, i) => {
    button.classList.toggle('selected', i === selected);
    button.setAttribute('aria-pressed', String(i === selected));
  });
  const project = projects[selected];
  document.querySelector('#counter').textContent = `${String(selected + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
  const artwork = document.querySelector('#project-art');
  artwork.hidden = !project;
  document.querySelector('#empty-preview').hidden = Boolean(project);
  document.querySelector('#project-links').hidden = !project;
  document.querySelector('#project-title').textContent = project ? project.title : `SLOT ${String(selected + 1).padStart(2, '0')}`;
  document.querySelector('#badge').textContent = project ? project.badge : 'TO BE ADDED';
  document.querySelector('#project-description').textContent = project ? project.description : 'More from my collection of work will be added here soon.';
  document.querySelector('#project-credit').textContent = project?.credit || '';
  document.querySelector('#project-credit').hidden = !project?.credit;
  document.querySelector('[data-dialog="screenshots"]').hidden = !project?.screenshots?.length;
  if (project) {
    artwork.src = project.image;
    artwork.alt = project.alt;
    const projectLink = document.querySelector('#project-links .outline');
    projectLink.hidden = !(project.website || project.steam);
    if (project.website || project.steam) projectLink.href = project.website || project.steam;
    else projectLink.removeAttribute('href');
    projectLink.replaceChildren(document.createTextNode((project.linkLabel || (project.website ? 'VISIT WEBSITE' : 'WISHLIST ON STEAM')) + ' '));
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    projectLink.append(arrow);
    const videoButton = document.querySelector('[data-dialog="trailer"]');
    videoButton.hidden = !project.trailer;
    videoButton.textContent = `${project.videoLabel || 'WATCH TRAILER'} ▶`;
    document.querySelector('[data-video="gameplay"]').hidden = !project.gameplay;
  }
  if (focus) cartridges[selected].focus();
}
cartridges.forEach((button, i) => {
  button.addEventListener('click', () => selectProject(i));
  button.addEventListener('keydown', event => {
    const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 };
    if (event.key in moves) { event.preventDefault(); selectProject(selected + moves[event.key], true); }
    if (event.key === 'Home' || event.key === 'End') { event.preventDefault(); selectProject(event.key === 'Home' ? 0 : projects.length - 1, true); }
  });
});
document.querySelector('#previous').addEventListener('click', () => selectProject(selected - 1));
document.querySelector('#next').addEventListener('click', () => selectProject(selected + 1));
document.querySelector('#back-skimmies').addEventListener('click', () => selectProject(0, true));
let screenshotIndex = 0;
function showScreenshot(index) {
  const screenshots = projects[selected]?.screenshots;
  if (!screenshots?.length) return;
  screenshotIndex = (index + screenshots.length) % screenshots.length;
  const shot = screenshots[screenshotIndex];
  const image = document.querySelector('#screenshot-image');
  image.src = shot.image;
  image.alt = `${projects[selected].title} — ${shot.caption}`;
  document.querySelector('#screenshot-caption').textContent = shot.caption;
  document.querySelector('#screenshot-count').textContent = `${screenshotIndex + 1} / ${screenshots.length}`;
  document.querySelectorAll('[data-screenshot]').forEach(button => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.screenshot) === screenshotIndex));
  });
}
function openScreenshotGallery(project) {
  document.querySelector('#screenshots-title').textContent = `${project.title} — SCREENSHOTS`;
  const thumbnails = project.screenshots.map((shot, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.screenshot = index;
    button.setAttribute('aria-label', `Screenshot ${index + 1}: ${shot.caption}`);
    const image = document.createElement('img');
    image.src = shot.image;
    image.alt = '';
    button.append(image);
    button.addEventListener('click', () => showScreenshot(index));
    return button;
  });
  document.querySelector('#screenshot-thumbnails').replaceChildren(...thumbnails);
  showScreenshot(0);
}
document.querySelector('#screenshot-previous').addEventListener('click', () => showScreenshot(screenshotIndex - 1));
document.querySelector('#screenshot-next').addEventListener('click', () => showScreenshot(screenshotIndex + 1));
document.querySelector('#screenshots').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showScreenshot(screenshotIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
  const dialog = document.getElementById(button.dataset.dialog);
  const project = projects[selected];
  const videoId = button.dataset.video === 'gameplay' ? project?.gameplay : project?.trailer;
  if (dialog.id === 'trailer' && !videoId) return;
  // YouTube blocks embeds on pages opened straight from disk (file://), because
  // there is no web origin to verify (Error 153). Open the video on YouTube instead.
  if (dialog.id === 'trailer' && location.protocol === 'file:') {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank', 'noopener,noreferrer');
    return;
  }
  if (dialog.id === 'screenshots') {
    if (!project?.screenshots?.length) return;
    openScreenshotGallery(project);
  }
  dialog.showModal();
  if (dialog.id === 'trailer') {
    const videoTitle = button.dataset.video === 'gameplay' ? 'GAMEPLAY' : (project.videoLabel === 'LAUNCH TRAILER' ? 'LAUNCH TRAILER' : project.videoLabel ? 'VIDEO' : 'TRAILER');
    document.querySelector('#trailer-title').textContent = `${project.title} — ${videoTitle}`;
    document.querySelector('#trailer-frame').title = `${project.title} — ${videoTitle}`;
    document.querySelector('#trailer-frame').src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    document.querySelector('.trailer-fallback a').href = `https://www.youtube.com/watch?v=${videoId}`;
  }
}));
document.querySelector('#trailer').addEventListener('close', () => {
  document.querySelector('#trailer-frame').removeAttribute('src');
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelectorAll('.close,[data-close]').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
});
document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => setCategory(button.dataset.category)));
setCategory('featured');
