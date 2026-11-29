import { imageUrl } from '../data/media';
const $ = <T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T => root.querySelector<T>(selector)!;
const $$ = <T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T[] => Array.from(root.querySelectorAll<T>(selector));
import { categories, projects, reelMedia } from '../data/site';
const notify = (text: string) => {
  const el = $<HTMLElement>('.toast');
  el.textContent = text;
  el.classList.add('visible');
  window.setTimeout(() => el.classList.remove('visible'), 3500);
};
type Stored = { likes: string[]; saves: string[] };
let state: Stored = { likes: [], saves: [] };
try {
  const raw = JSON.parse(
    localStorage.getItem('gurbani-prototype-v1') ?? '{}',
  ) as Partial<Stored>;
  state = {
    likes: Array.isArray(raw.likes)
      ? raw.likes.filter((x) => projects.some((p) => p.slug === x))
      : [],
    saves: Array.isArray(raw.saves)
      ? raw.saves.filter((x) => projects.some((p) => p.slug === x))
      : [],
  };
} catch {
  notify(
    'Browser storage is unavailable. Changes will last for this visit only.',
  );
}
function refresh() {
  for (const kind of ['like', 'save'] as const) {
    $$<HTMLButtonElement>(`[data-${kind}]`).forEach((b) =>
      b.setAttribute(
        'aria-pressed',
        String(
          state[kind === 'like' ? 'likes' : 'saves'].includes(b.dataset[kind]!),
        ),
      ),
    );
  }
  if ($('[data-saved-list]')) {
    let count = 0;
    $$<HTMLElement>('[data-saved-list] [data-project]').forEach((el) => {
      el.hidden = !state.saves.includes(el.dataset.project!);
      if (!el.hidden) count++;
    });
    $<HTMLElement>('[data-saved-empty]').hidden = count > 0;
  }
}
function persist() {
  try {
    localStorage.setItem('gurbani-prototype-v1', JSON.stringify(state));
  } catch {
    notify('Could not save to browser storage. Changes are temporary.');
  }
  refresh();
}
function toggle(kind: 'likes' | 'saves', slug: string) {
  const list = state[kind];
  state[kind] = list.includes(slug)
    ? list.filter((x) => x !== slug)
    : [...list, slug];
  persist();
  notify(
    `${kind === 'likes' ? 'Like' : 'Saved design'} ${state[kind].includes(slug) ? 'added' : 'removed'} on this browser.`,
  );
}
$$<HTMLButtonElement>('[data-like]').forEach((b) =>
  b.addEventListener('click', () => toggle('likes', b.dataset.like!)),
);
$$<HTMLButtonElement>('[data-save]').forEach((b) =>
  b.addEventListener('click', () => toggle('saves', b.dataset.save!)),
);
$$<HTMLButtonElement>('[data-clear-storage]').forEach((b) =>
  b.addEventListener('click', () => {
    state = { likes: [], saves: [] };
    try {
      localStorage.removeItem('gurbani-prototype-v1');
      notify('Local likes and saves cleared.');
    } catch {
      notify('Browser storage could not be cleared.');
    }
    refresh();
  }),
);
refresh();
const utility = $<HTMLDialogElement>('#utility');
$('[data-utility-close]').addEventListener('click', () => utility.close());
function openUtility(title: string) {
  $<HTMLElement>('#utility-title').textContent = title;
  $<HTMLElement>('#utility-content').replaceChildren();
  utility.showModal();
  return $<HTMLElement>('#utility-content');
}
$$<HTMLButtonElement>('[data-comment]').forEach((b) =>
  b.addEventListener('click', () => {
    const box = openUtility('A space for conversation.');
    const p = document.createElement('p');
    p.textContent =
      'Prototype comments for ' +
      (projects.find((p) => p.slug === b.dataset.comment)?.title ??
        'this design') +
      '. Comments are not live. Nothing is submitted or saved. Moderation and privacy controls will be implemented before comments open.';
    box.append(p);
    const input = document.createElement('textarea');
    input.disabled = true;
    input.placeholder = 'Comments are disabled in this prototype';
    input.setAttribute('aria-label', 'Disabled comment preview');
    box.append(input);
  }),
);
async function share(path: string) {
  const url = new URL(path, location.origin).href;
  const title = 'Gurbani Interiors · Sample design';
  if (navigator.share) {
    try {
      await navigator.share({ title, url });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
  }
  const box = openUtility('Share this design');
  const input = document.createElement('input');
  input.readOnly = true;
  input.value = url;
  input.setAttribute('aria-label', 'Project link');
  box.append(input);
  const copy = document.createElement('button');
  copy.textContent = 'Copy project link';
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      notify('Project link copied.');
    } catch {
      input.focus();
      input.select();
      notify('Select and copy the project link.');
    }
  });
  box.append(copy);
  const a = document.createElement('a');
  a.href = `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = 'Share via WhatsApp (opens external site)';
  box.append(a);
  const note = document.createElement('p');
  note.textContent =
    'Local prototype links only open on this computer. Public sharing needs the approved domain.';
  box.append(note);
}
$$<HTMLButtonElement>('[data-share]').forEach((b) =>
  b.addEventListener('click', () => void share(b.dataset.share!)),
);
$$<HTMLElement>('.project').forEach((card) => {
  const gallery = $<HTMLElement>('.gallery', card);
  const move = (step: number) =>
    gallery.scrollBy({
      left: gallery.clientWidth * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  $$<HTMLButtonElement>('[data-gallery]', card).forEach((b) =>
    b.addEventListener('click', () => move(Number(b.dataset.gallery))),
  );
  gallery.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  gallery.addEventListener(
    'scroll',
    () => {
      const index = Math.round(gallery.scrollLeft / gallery.clientWidth);
      $<HTMLElement>('[data-position]', card).textContent = String(index + 1);
      $$<HTMLButtonElement>('[data-gallery]', card).forEach((b) => {
        b.disabled =
          Number(b.dataset.gallery) < 0
            ? index === 0
            : index === gallery.children.length - 1;
      });
    },
    { passive: true },
  );
  $$<HTMLButtonElement>('[data-gallery]', card)[0]!.disabled = true;
});
const viewer = $<HTMLDialogElement>('#viewer');
let ticker: number | undefined;
let mode: 'story' | 'reel' = 'story';
let category = 0;
let index = 0;
let paused = false;
let elapsed = 0;
let last = 0;
let opener: HTMLElement | null = null;
let pointer: { x: number; y: number } | null = null;
const pauseButton = $<HTMLButtonElement>('[data-pause]');
function renderViewer() {
  const project = projects[index % projects.length]!;
  $<HTMLElement>('#viewer-title').textContent =
    mode === 'story'
      ? (categories[category] ?? 'Design')
      : 'Motion studies / Poster preview';
  const media = $<HTMLElement>('#viewer-media');
  media.querySelector('video')?.pause();
  media.replaceChildren();
  const image = document.createElement('img');
  image.src = imageUrl(project.image);
  image.alt = `Sample inspiration: ${project.title}. Not studio work.`;
  image.width = 900;
  image.height = 600;
  media.append(image);
  const reel = reelMedia[project.slug];
  const mute = $<HTMLButtonElement>('[data-mute]');
  mute.hidden = true;
  if (mode === 'reel' && reel?.src) {
    image.remove();
    const v = document.createElement('video');
    v.src = reel.src;
    v.poster = reel.poster;
    v.muted = true;
    v.playsInline = true;
    v.preload = 'none';
    v.setAttribute('aria-label', reel.transcript);
    if (reel.captions) {
      const track = document.createElement('track');
      track.kind = 'captions';
      track.src = reel.captions;
      track.srclang = 'en';
      track.label = 'English';
      v.append(track);
    }
    media.append(v);
    observeVideo(v);
    mute.hidden = false;
    mute.textContent = 'Unmute';
    if (!paused)
      void v.play().catch(() => {
        paused = true;
        pauseButton.textContent = 'Play';
      });
  }
  if (mode === 'reel' && !reel?.src) {
    const note = document.createElement('span');
    note.className = 'poster-note';
    note.textContent = 'Poster preview · Licensed video pending';
    media.append(note);
  }
  $<HTMLElement>('#viewer-caption').textContent =
    mode === 'story'
      ? `${categories[category]} category preview. Illustrative stock mood: ${project.title}. Category-specific media pending.`
      : project.title;
  $<HTMLAnchorElement>('#viewer-enquiry').href =
    `/contact/?project=${project.slug}`;
  const progress = $<HTMLElement>('.story-progress');
  progress.replaceChildren(
    ...projects.map((_, i) => {
      const el = document.createElement('progress');
      el.max = 6500;
      el.value = i < index ? 6500 : 0;
      if (i === index) el.className = 'current';
      return el;
    }),
  );
  pauseButton.textContent =
    mode === 'reel'
      ? paused
        ? 'Play preview'
        : 'Pause preview'
      : paused
        ? 'Resume'
        : 'Pause';
  pauseButton.setAttribute('aria-pressed', String(paused));
  $<HTMLButtonElement>('[data-viewer-save]').setAttribute(
    'aria-pressed',
    String(state.saves.includes(project.slug)),
  );
  elapsed = 0;
  last = performance.now();
}
function advance(step: number) {
  index = (index + step + projects.length) % projects.length;
  renderViewer();
}
function openViewer(nextMode: 'story' | 'reel', cat = 0) {
  mode = nextMode;
  category = cat;
  index = 0;
  paused =
    matchMedia('(prefers-reduced-motion: reduce)').matches || mode === 'reel';
  opener = document.activeElement as HTMLElement;
  renderViewer();
  viewer.showModal();
  startTicker();
  $<HTMLButtonElement>('[data-close]').focus();
}
$$<HTMLButtonElement>('[data-story]').forEach((b) =>
  b.addEventListener('click', () =>
    openViewer('story', Number(b.dataset.story)),
  ),
);
$$<HTMLButtonElement>('[data-reels]').forEach((b) =>
  b.addEventListener('click', () => openViewer('reel')),
);
$('[data-close]').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => {
  window.clearInterval(ticker);
  viewer.querySelector('video')?.pause();
  paused = true;
  opener?.focus();
});
$('[data-prev]').addEventListener('click', () => advance(-1));
$('[data-next]').addEventListener('click', () => advance(1));
pauseButton.addEventListener('click', () => {
  paused = !paused;
  const v = viewer.querySelector('video');
  if (v) {
    if (paused) v.pause();
    else void v.play().catch(() => notify('Playback needs a browser gesture.'));
  }
  pauseButton.textContent =
    mode === 'reel'
      ? paused
        ? 'Play preview'
        : 'Pause preview'
      : paused
        ? 'Resume'
        : 'Pause';
  pauseButton.setAttribute('aria-pressed', String(paused));
  last = performance.now();
});
$('[data-viewer-share]').addEventListener('click', () => {
  paused = true;
  void share(`/projects/${projects[index]!.slug}/`);
});
$('[data-viewer-save]').addEventListener('click', () => {
  toggle('saves', projects[index]!.slug);
  $<HTMLButtonElement>('[data-viewer-save]').setAttribute(
    'aria-pressed',
    String(state.saves.includes(projects[index]!.slug)),
  );
});
viewer.addEventListener('keydown', (e) => {
  if (
    ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', ' '].includes(e.key)
  ) {
    e.preventDefault();
    if (e.key === ' ') pauseButton.click();
    else advance(['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1);
  }
});
const media = $<HTMLElement>('#viewer-media');
media.addEventListener('pointerdown', (e) => {
  pointer = { x: e.clientX, y: e.clientY };
});
media.addEventListener('pointerup', (e) => {
  if (!pointer) return;
  const dx = e.clientX - pointer.x,
    dy = e.clientY - pointer.y;
  if (mode === 'reel' && Math.abs(dy) > 45) advance(dy < 0 ? 1 : -1);
  else if (Math.abs(dx) > 45) advance(dx < 0 ? 1 : -1);
  else if (Math.abs(dy) < 15)
    advance(e.offsetX < media.clientWidth / 2 ? -1 : 1);
  pointer = null;
});
media.addEventListener('pointercancel', () => {
  pointer = null;
});
function startTicker() {
  window.clearInterval(ticker);
  ticker = window.setInterval(() => {
    const now = performance.now();
    if (viewer.open && !utility.open && !paused && !document.hidden) {
      elapsed += now - last;
      const bar = $<HTMLProgressElement>('.story-progress .current');
      if (bar) bar.value = elapsed;
      if (mode === 'story' && elapsed >= 6500) advance(1);
    }
    last = now;
  }, 100);
}
// Video-ready playback guard. No video source is attached until licensed media is approved.
const videos: HTMLVideoElement[] = [];
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) (e.target as HTMLVideoElement).pause();
    }),
  { threshold: 0.6 },
);
function observeVideo(v: HTMLVideoElement) {
  videos.push(v);
  observer.observe(v);
  v.addEventListener('play', () =>
    videos.forEach((other) => {
      if (other !== v) other.pause();
    }),
  );
}
$$<HTMLVideoElement>('video').forEach(observeVideo);
$('[data-mute]').addEventListener('click', () => {
  const v = viewer.querySelector('video');
  if (v) {
    v.muted = !v.muted;
    $<HTMLButtonElement>('[data-mute]').textContent = v.muted
      ? 'Unmute'
      : 'Mute';
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    videos.forEach((v) => v.pause());
    paused = true;
    pauseButton.textContent = 'Resume';
  }
});
const query = new URLSearchParams(location.search).get('project');
const context = $<HTMLElement>('#project-context');
if (context && query) {
  const p = projects.find((p) => p.slug === query);
  if (p) context.textContent = `Your selected sample direction: ${p.title}.`;
}

// Reveal already-visible image plates; no content depends on JS to become visible.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('image-revealed');
          reveal.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll('.editorial picture, .consult-preview picture')
    .forEach((el) => reveal.observe(el));
}
// Work discovery is progressive enhancement; the complete collection is crawlable.
const discovery = $('[data-discovery]');
if (discovery) {
  discovery.hidden = false;
  const input = $<HTMLInputElement>('[data-search-input]');
  let selected = new URLSearchParams(location.search).get('category') ?? 'All';
  const filters = $$<HTMLButtonElement>('[data-filter]');
  if (!filters.some((button) => button.dataset.filter === selected))
    selected = 'All';
  function filterStudies() {
    const term = input.value.trim().toLocaleLowerCase();
    let count = 0;
    $$<HTMLElement>('.explore-grid [data-project]').forEach((card) => {
      card.hidden = !(
        (selected === 'All' || card.dataset.category === selected) &&
        (card.dataset.search ?? '').includes(term)
      );
      if (!card.hidden) count++;
    });
    filters.forEach((button) =>
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.filter === selected),
      ),
    );
    $('[data-result-count]').textContent =
      `${count} sample ${count === 1 ? 'study' : 'studies'}`;
    $('[data-filter-empty]').hidden = count > 0;
  }
  filters.forEach((button) =>
    button.addEventListener('click', () => {
      selected = button.dataset.filter!;
      filterStudies();
    }),
  );
  input.addEventListener('input', filterStudies);
  $('[data-filter-reset]').addEventListener('click', () => {
    selected = 'All';
    input.value = '';
    filterStudies();
    input.focus();
  });
  filterStudies();
}
// User-requested, project-specific full-screen gallery; originals stay outside the repo.
$$<HTMLButtonElement>('[data-expand]').forEach((button) =>
  button.addEventListener('click', () => {
    const project = projects.find(
      (item) => item.slug === button.dataset.expand,
    )!;
    const content = openUtility(project.title);
    utility.classList.add('photo-dialog');
    const photo = document.createElement('img');
    const caption = document.createElement('p');
    caption.setAttribute('role', 'status');
    const controls = document.createElement('div');
    controls.className = 'photo-controls';
    let position = 0;
    function renderPhoto() {
      photo.src = imageUrl(project.images[position]!);
      photo.alt = `Stock sample inspiration for ${project.title}, image ${position + 1}; not studio work.`;
      caption.textContent = `${position + 1} / ${project.images.length} · Stock inspiration, not studio work`;
    }
    for (const [label, step] of [
      ['Previous image', -1],
      ['Next image', 1],
    ] as const) {
      const control = document.createElement('button');
      control.className = 'button';
      control.textContent = label;
      control.addEventListener('click', () => {
        position =
          (position + step + project.images.length) % project.images.length;
        renderPhoto();
      });
      controls.append(control);
    }
    const enquiry = document.createElement('a');
    enquiry.href = `/contact/?project=${project.slug}`;
    enquiry.textContent = 'Enquire about this direction';
    enquiry.className = 'text-link';
    content.append(photo, caption, controls, enquiry);
    renderPhoto();
  }),
);
utility.addEventListener('close', () =>
  utility.classList.remove('photo-dialog'),
);
