import { createIcons, HeartHandshake, ArrowUpRight, ArrowDownRight, ArrowDown, ArrowRight, MoveUpRight, Heart, MapPin, CalendarDays, SlidersHorizontal, ArrowDownWideNarrow, Sparkles, Search, Send, Coffee, X, Users, Clock3, Utensils, Gift, Check, ShieldCheck, LockKeyhole } from 'lucide';
import './style.css';

const iconSet = { HeartHandshake, ArrowUpRight, ArrowDownRight, ArrowDown, ArrowRight, MoveUpRight, Heart, MapPin, CalendarDays, SlidersHorizontal, ArrowDownWideNarrow, Sparkles, Search, Send, Coffee, X, Users, Clock3, Utensils, Gift, Check, ShieldCheck, LockKeyhole };

const events = [
  { id: 'e1', title: 'Christmas Eve, around one table', group: 'The Neighbourhood Table', date: 'Dec 24', dateISO: '2026-12-24', weekday: 'Thursday', time: '6:00 PM – 9:00 PM', area: 'Indiranagar', city: 'Bengaluru', seats: 4, total: 14, kind: 'meal', verified: true, tags: ['Shared meal', 'All are welcome'], color: 'rose', photo: 'https://images.moneycontrol.com/static-mcnews/2023/03/kashic-umashankar.png', description: 'A relaxed Christmas Eve dinner with good food, easy conversation, and room for anyone who would rather not spend the evening alone.', bring: 'A small dessert or just yourself', host: 'The Neighbourhood Table', initials: 'NT', hostNote: 'We’re a local group of neighbours who believe good food is even better when there’s enough to share.' },
  { id: 'e2', title: 'A little Christmas morning magic', group: 'Sunday Kindness Collective', date: 'Dec 25', dateISO: '2026-12-25', weekday: 'Friday', time: '10:30 AM – 1:00 PM', area: 'Jubilee Hills', city: 'Hyderabad', seats: 6, total: 18, kind: 'volunteer', tags: ['Volunteer friendly', 'Brunch'], color: 'green', photo: 'https://media.telanganatoday.com/wp-content/uploads/2021/09/Air-Quality-3.jpg', description: 'Start the day with a warm brunch, a few simple games, and a friendly group of people. Help set the table if you would like; joining just to share the morning is just as welcome.', bring: 'Optional: fruit, juice, or helping hands', host: 'Sunday Kindness Collective', initials: 'SK', hostNote: 'A volunteer-run neighbourhood group making space for connection, one shared morning at a time.' },
  { id: 'e3', title: 'Cocoa, carols & cosy company', group: 'The Open Door Circle', date: 'Dec 25', dateISO: '2026-12-25', weekday: 'Friday', time: '4:00 PM – 6:30 PM', area: 'Koregaon Park', city: 'Pune', seats: 3, total: 10, kind: 'quiet', verified: true, tags: ['Cosy & quiet', 'Indoors'], color: 'blue', photo: 'https://images.unsplash.com/photo-1614716194506-ef3694ae131a?auto=format&fit=crop&w=1200&q=82', description: 'A gentle, low-key afternoon with hot chocolate, soft music, and board games. Come for a little while or stay the whole time—there is no pressure to be festive.', bring: 'A favourite board game, if you have one', host: 'The Open Door Circle', initials: 'OD', hostNote: 'We make small, calm spaces where people can meet at their own pace.' },
  { id: 'e4', title: 'A shared supper, no fuss', group: 'Cityside Community Kitchen', date: 'Dec 25', dateISO: '2026-12-25', weekday: 'Friday', time: '7:00 PM – 9:30 PM', area: 'Adyar', city: 'Chennai', seats: 5, total: 16, kind: 'meal', tags: ['Shared meal', 'Step-free venue'], color: 'amber', photo: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=82', description: 'A simple, hearty supper made together. There is no dress code, no need to bring anything, and always a little extra food for one more person.', bring: 'Nothing needed—just come along', host: 'Cityside Community Kitchen', initials: 'CK', hostNote: 'Our volunteers host shared meals throughout the year and welcome new faces at every table.' },
  { id: 'e5', title: 'Christmas craft & chai afternoon', group: 'Little Lanterns', date: 'Dec 25', dateISO: '2026-12-25', weekday: 'Friday', time: '2:00 PM – 5:00 PM', area: 'Salt Lake', city: 'Kolkata', seats: 7, total: 20, kind: 'volunteer', verified: true, tags: ['Volunteer friendly', 'Creative'], color: 'lilac', photo: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=82', description: 'Make simple decorations, sip chai, and share stories in a bright community hall. You can join the crafts or simply keep us company.', bring: 'Optional: coloured paper or an idea to share', host: 'Little Lanterns', initials: 'LL', hostNote: 'A neighbourhood volunteer group bringing people together through creative afternoons.' },
  { id: 'e6', title: 'A quiet walk & warm tea', group: 'Walk Together Bengaluru', date: 'Dec 26', dateISO: '2026-12-26', weekday: 'Saturday', time: '8:30 AM – 10:30 AM', area: 'Cubbon Park', city: 'Bengaluru', seats: 8, total: 16, kind: 'quiet', verified: false, tags: ['Cosy & quiet', 'Outdoors'], color: 'sky', photo: 'https://images.unsplash.com/photo-1577601409487-cd4b5b45ecf2?auto=format&fit=crop&w=1200&q=82', description: 'Take an easy morning stroll with a small group, then stop for tea nearby. The route is gentle, and you are welcome to join for only the tea.', bring: 'Comfortable shoes; tea is on us', host: 'Walk Together Bengaluru', initials: 'WT', hostNote: 'Friendly neighbourhood walks for anyone who would like a little company outdoors.' },
  { id: 'e7', title: 'Warm supper & new neighbours', group: 'Common Table Chennai', date: 'Dec 24', dateISO: '2026-12-24', weekday: 'Thursday', time: '7:00 PM – 9:00 PM', area: 'Mylapore', city: 'Chennai', seats: 5, total: 12, kind: 'meal', verified: false, tags: ['Shared meal', 'All are welcome'], color: 'amber', photo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=82', description: 'A relaxed shared supper with familiar South Indian favourites and plenty of time to talk.', bring: 'Nothing needed', host: 'Common Table Chennai', initials: 'CT', hostNote: 'A fictional neighbourhood group gathering around simple food and conversation.' },
  { id: 'e8', title: 'Carols and cocoa for everyone', group: 'Open Hearth Hyderabad', date: 'Dec 26', dateISO: '2026-12-26', weekday: 'Saturday', time: '5:00 PM – 7:00 PM', area: 'Banjara Hills', city: 'Hyderabad', seats: 9, total: 20, kind: 'quiet', verified: true, tags: ['Cosy & quiet', 'Indoors'], color: 'green', photo: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=82', description: 'Drop by for warm drinks, gentle music, and a welcoming evening with neighbours.', bring: 'A favourite song to share, if you like', host: 'Open Hearth Hyderabad', initials: 'OH', hostNote: 'A fictional community centred on low-pressure gatherings.' },
  { id: 'e9', title: 'A little festive kindness', group: 'Kindred Kolkata', date: 'Dec 26', dateISO: '2026-12-26', weekday: 'Saturday', time: '11:00 AM – 1:30 PM', area: 'New Town', city: 'Kolkata', seats: 6, total: 15, kind: 'volunteer', verified: false, tags: ['Volunteer friendly', 'Brunch'], color: 'lilac', photo: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=82', description: 'Share brunch and help put together small welcome packs for local neighbours.', bring: 'Optional: notebooks or art supplies', host: 'Kindred Kolkata', initials: 'KK', hostNote: 'A fictional community for the GatherNear preview.' }
];

const locationPhotos = {
  e1: 'https://images.moneycontrol.com/static-mcnews/2023/03/kashic-umashankar.png',
  e2: 'https://media.telanganatoday.com/wp-content/uploads/2021/09/Air-Quality-3.jpg',
  e3: 'https://mytourlogs.weebly.com/uploads/2/6/8/0/26805303/4040660_orig.jpg',
  e4: 'https://img.staticmb.com/mbphoto/locality/cropped_images/2025/Apr/8/Photo_h470_w1080/96099_Residential-Area_470_1080.jpeg',
  e5: 'https://files.yappe.in/place/full/bsf-salt-lake-campus-10873698.webp',
  e6: 'https://images.unsplash.com/photo-1623041940560-3318138bc0f5?auto=format&fit=crop&w=1500&q=88',
  e7: 'https://4.bp.blogspot.com/-FnKQFSyj5qI/WjPgrBrqBPI/AAAAAAABAiM/PNyXlwyrsnEICkNo4JuFEGZIgx2K_wpVACLcBGAs/s1600/2017-04-16.jpg',
  e8: 'https://img.staticmb.com/mbphoto/locality/cropped_images/2025/Jul/10/Photo_h470_w1080/98907_Street_470_1080.jpg',
  e9: 'https://cdn.yatrigo.com/6iqhnqtdi8l.jpg'
};

// Set this to the Lambda Function URL in .env.local for AWS-backed preview.
const apiBaseUrl = (import.meta.env.VITE_GATHERNEAR_API_URL || '').trim().replace(/\/$/, '');

const grid = document.querySelector('#event-grid');
const search = document.querySelector('#area-search');
const dateSearch = document.querySelector('#date-search');
const resultsCount = document.querySelector('#results-count');
const emptyState = document.querySelector('#empty-state');
const pagination = document.querySelector('#pagination');
const verifiedOnly = document.querySelector('#verified-only');
const dialog = document.querySelector('#event-dialog');
const dialogContent = document.querySelector('#dialog-content');
const toast = document.querySelector('#toast');
let activeFilter = 'all';
let sorted = false;
let activePage = 1;
const pageSize = 3;
let toastTimer;

function icon(name, className = '') {
  return `<i data-lucide="${name}"${className ? ` class="${className}"` : ''} aria-hidden="true"></i>`;
}

function photoUrl(id, width = 780) {
  return id.startsWith('http') ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
}

function renderEvents() {
  const query = search.value.trim().toLowerCase();
  let visible = events.filter((event) => {
    const matchesQuery = !query || `${event.area} ${event.city} ${event.group} ${event.title}`.toLowerCase().includes(query);
    const matchesFilter = activeFilter === 'all' || event.kind === activeFilter;
    const matchesDate = !dateSearch.value || event.dateISO === dateSearch.value;
    const matchesVerification = !verifiedOnly.checked || event.verified;
    return matchesQuery && matchesFilter && matchesDate && matchesVerification;
  });
  if (sorted) visible = [...visible].reverse();
  resultsCount.textContent = `Showing ${visible.length} ${visible.length === 1 ? 'gathering' : 'gatherings'}`;
  grid.hidden = visible.length === 0;
  emptyState.hidden = visible.length > 0;
  const pageCount = Math.ceil(visible.length / pageSize);
  activePage = Math.min(activePage, Math.max(pageCount, 1));
  const pageEvents = visible.slice((activePage - 1) * pageSize, activePage * pageSize);
  grid.innerHTML = pageEvents.map((event, index) => `
    <article class="event-card" style="--card-delay:${index * 55}ms">
      <button class="card-open" type="button" data-event="${event.id}" aria-label="View ${event.title}">
        <div class="event-image event-image-${event.color} event-image-kind-${event.kind}" style="background-image:url('${photoUrl(locationPhotos[event.id], 1200)}')">
          <span class="image-date"><strong>${event.date.split(' ')[1]}</strong><small>${event.date.split(' ')[0]}</small></span>
          <span class="image-type">${event.kind === 'meal' ? 'Shared meal' : event.kind === 'volunteer' ? 'Volunteer welcome' : 'Calm & cosy'}</span>
          <span class="image-save" aria-hidden="true">${icon('heart')}</span>
        </div>
        <div class="event-card-body">
          <div class="event-group"><span class="group-avatar avatar-${event.color}">${event.initials}</span><span>${event.group}</span>${event.verified ? `<span class="verified-tag" title="Fictional badge only — no real identity checks">${icon('shield-check')} Listed verified*</span>` : `<span class="unverified-tag" title="This fictional host has not been verified">Not verified</span>`}</div>
          <h3>${event.title}</h3>
          <div class="event-meta"><span><small>AREA</small>${event.area}, ${event.city}</span><span><small>STARTS</small>${event.time.split(' – ')[0]}</span></div>
          <div class="event-card-bottom"><div class="seat-status"><span class="seat-dots"><i></i><i></i><i></i></span><span><strong>${event.seats} places</strong> left</span></div><span class="card-arrow">${icon('arrow-up-right')}</span></div><p class="event-capacity">Maximum ${event.total} people can participate</p>
        </div>
      </button>
    </article>`).join('');
  pagination.innerHTML = pageCount > 1 ? `<button type="button" class="page-arrow" data-page="${Math.max(1, activePage - 1)}" aria-label="Previous page" ${activePage === 1 ? 'disabled' : ''}>‹</button>${Array.from({ length: pageCount }, (_, i) => `<button type="button" class="page-number ${activePage === i + 1 ? 'current' : ''}" data-page="${i + 1}" aria-current="${activePage === i + 1 ? 'page' : 'false'}">${i + 1}</button>`).join('')}<button type="button" class="page-arrow" data-page="${Math.min(pageCount, activePage + 1)}" aria-label="Next page" ${activePage === pageCount ? 'disabled' : ''}>›</button>` : '';
  pagination.hidden = pageCount <= 1;
  createIcons({ icons: iconSet });
}

function eventDetail(event) {
  const placesWord = event.seats === 1 ? 'place' : 'places';
  dialogContent.innerHTML = `
    <div class="detail-cover" style="background-image:url('${photoUrl(locationPhotos[event.id], 1600)}')"><span class="image-date"><strong>${event.date.split(' ')[1]}</strong><small>${event.date.split(' ')[0]}</small></span><span class="detail-pill">${event.kind === 'meal' ? 'Shared meal' : event.kind === 'volunteer' ? 'Volunteer friendly' : 'Cosy & quiet'}</span></div>
    <div class="detail-body"><div class="detail-eyebrow">A GATHERING FOR EVERYONE</div><h2 id="dialog-title">${event.title}</h2><div class="detail-host"><span class="group-avatar avatar-${event.color}">${event.initials}</span><div><strong>${event.group}</strong><small>${event.verified ? 'Listed as verified · fictional badge only, not a real identity check' : 'Fictional host profile · not verified'}</small></div></div>
      <p class="detail-description">${event.description}</p>
      <ul class="detail-facts"><li><span class="fact-dot"></span><div><strong>Date &amp; time</strong><p>${event.weekday}, ${event.date} · ${event.time}</p></div></li><li><span class="fact-dot"></span><div><strong>Location</strong><p>${event.area}, ${event.city} · Near ${event.area} community centre</p><small>General landmark only; exact venue shared with confirmed guests.</small></div></li><li><span class="fact-dot"></span><div><strong>Places available</strong><p>${event.seats} ${placesWord} remaining · ${event.total} places in this group</p></div></li></ul>
      <ul class="detail-highlights"><li><span>From the host</span><p>${event.hostNote}</p></li><li><span>What to bring</span><p>${event.bring}</p></li><li><span>Meeting details</span><p>Group gathering at a suitable venue. The exact meeting location is shared by the host with confirmed guests.</p></li></ul>
      <form id="signup-form" class="signup-form" novalidate><div class="form-heading"><div><div class="detail-eyebrow">YOUR PLACE AT THE TABLE</div><h3>Request a place</h3></div><span class="form-step">01 <i></i> 02</span></div><p class="form-intro">Use fictional details only. These fictional gatherings do not have real hosts.</p>
        <label class="form-label">Your name<input name="name" type="text" placeholder="How should the host address you?" autocomplete="name" maxlength="80" required /></label>
        <label class="form-label">Email or phone number<input name="contact" type="text" placeholder="A way for the host to reach you" autocomplete="email" maxlength="120" required /></label>
        <label class="form-label">Anything you’d like to bring? <span class="optional-label">Optional</span><textarea name="bring" placeholder="A dessert, a board game, or just yourself…" rows="3" maxlength="240"></textarea></label>
        <label class="age-check"><input name="adult" type="checkbox" required /><span class="custom-check">${icon('check')}</span><span>I confirm I’m 18 or older and understand this is a group gathering.</span></label>
        <p class="form-privacy">${icon('lock-keyhole')} ${apiBaseUrl ? 'Your request is sent to AWS for this fictional listing. Use fictional contact details only.' : 'Your request is saved only in this browser. This fictional listing has no real host.'}</p>
        <p class="form-error" id="form-error" aria-live="polite"></p>
        <button class="button button-primary submit-request" type="submit">Request my place <i data-lucide="arrow-right"></i></button>
      </form>
    </div>`;
  createIcons({ icons: iconSet });
  document.querySelector('#signup-form').addEventListener('submit', (e) => submitSignup(e, event));
  dialog.showModal();
  dialog.scrollLeft = 0;
  document.body.classList.add('dialog-open');
}

async function submitSignup(e, event) {
  e.preventDefault();
  const form = e.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get('name') || '').trim();
  const contact = String(formData.get('contact') || '').trim();
  const adult = formData.get('adult') === 'on';
  const error = document.querySelector('#form-error');
  if (!name || !contact || !adult) {
    error.textContent = !adult ? 'Please confirm you’re 18 or older to continue.' : 'Please add your name and a way for the host to contact you.';
    return;
  }
  const signup = { eventId: event.id, name, contact, bring: String(formData.get('bring') || '').trim(), adultConfirmed: adult };
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.innerHTML = 'Sending request…';
  try {
    if (apiBaseUrl) {
      const response = await fetch(apiBaseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signup)
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      showConfirmation(event, name, 'aws');
    } else {
      const localSignup = { ...signup, id: `demo-${Date.now()}`, createdAt: new Date().toISOString(), mode: 'local-demo' };
      const saved = JSON.parse(localStorage.getItem('gathernear-demo-signups') || '[]');
      saved.push(localSignup);
      localStorage.setItem('gathernear-demo-signups', JSON.stringify(saved));
      showConfirmation(event, name, 'local');
    }
  } catch (err) {
    console.error('Could not save sign-up:', err.message);
    error.textContent = 'We couldn’t save your request. Please try again.';
    submitButton.disabled = false;
    submitButton.innerHTML = 'Request my place <i data-lucide="arrow-right"></i>';
    createIcons({ icons: iconSet });
  }
}

function showConfirmation(event, name, saveMode) {
  const details = saveMode === 'aws'
    ? 'Your request was saved to private application storage. This fictional event has no real host, so nobody will contact you.'
    : 'Your request is saved only in this browser. This fictional event has no real host, so nobody will contact you.';
  dialogContent.innerHTML = `<div class="confirmation"><div class="confirmation-photo" style="background-image:url('${photoUrl(locationPhotos[event.id], 1600)}')" role="img" aria-label="People gathered together"></div><div class="eyebrow muted">A little more together</div><h2 id="dialog-title">Your request is<br /><em>on its way, ${escapeHtml(name.split(' ')[0])}.</em></h2><p>We’ve saved your request for <strong>${escapeHtml(event.title)}</strong>.</p><ul class="confirmation-summary"><li>${icon('calendar-days')} ${event.weekday}, ${event.date} · ${event.time}</li><li>${icon('map-pin')} ${event.area}, ${event.city} · Near ${event.area} community centre</li></ul><p class="confirmation-demo">${details}</p><button class="button button-primary confirmation-close" type="button">Back to gatherings <i data-lucide="arrow-right"></i></button></div>`;
  createIcons({ icons: iconSet });
  document.querySelector('.confirmation-close').addEventListener('click', closeDialog);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function closeDialog() {
  dialog.close();
  document.body.classList.remove('dialog-open');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

grid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-event]');
  if (card) eventDetail(events.find((event) => event.id === card.dataset.event));
});
document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
  document.querySelector('.filter-chip.selected')?.classList.remove('selected');
  button.classList.add('selected');
  activeFilter = button.dataset.filter;
  activePage = 1;
  renderEvents();
}));
document.querySelector('#search-button').addEventListener('click', renderEvents);
search.addEventListener('input', () => { activePage = 1; renderEvents(); });
dateSearch.addEventListener('change', () => { activePage = 1; renderEvents(); });
verifiedOnly.addEventListener('change', () => { activePage = 1; renderEvents(); });
pagination.addEventListener('click', (e) => { const button = e.target.closest('[data-page]'); if (!button || button.disabled) return; activePage = Number(button.dataset.page); renderEvents(); document.querySelector('#gatherings').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
document.querySelector('#clear-search').addEventListener('click', () => { search.value = ''; dateSearch.value = ''; verifiedOnly.checked = false; activeFilter = 'all'; activePage = 1; document.querySelector('.filter-chip.selected')?.classList.remove('selected'); document.querySelector('[data-filter="all"]').classList.add('selected'); renderEvents(); });
document.querySelector('#sort-button').addEventListener('click', (e) => { sorted = !sorted; activePage = 1; e.currentTarget.classList.toggle('sort-active', sorted); renderEvents(); });
document.querySelector('.dialog-close').addEventListener('click', closeDialog);
dialog.addEventListener('click', (e) => { if (e.target === dialog) closeDialog(); });
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

const hostModal = document.querySelector('#host-modal');
document.querySelectorAll('[data-host-info]').forEach((button) => button.addEventListener('click', () => openAccount(getProfile()?.role === 'host' ? 'profile' : 'host')));
document.querySelectorAll('.host-modal-close, .host-modal-action').forEach((button) => button.addEventListener('click', () => { hostModal.hidden = true; document.body.classList.remove('dialog-open'); }));
hostModal.addEventListener('click', (e) => { if (e.target === hostModal) { hostModal.hidden = true; document.body.classList.remove('dialog-open'); } });

const accountModal = document.querySelector('#account-modal');
const accountContent = document.querySelector('#account-content');
const accountLink = document.querySelector('#account-link');
const profileKey = 'gathernear-demo-profile';
const getProfile = () => { try { return JSON.parse(localStorage.getItem(profileKey) || 'null'); } catch { return null; } };
const setProfile = (profile) => { localStorage.setItem(profileKey, JSON.stringify(profile)); updateAccountButton(); };
function updateAccountButton() {
  const profile = getProfile();
  accountLink.textContent = profile ? (profile.role === 'host' ? 'Your community' : 'Account') : (sessionStorage.getItem('gathernear-signed-out') === 'yes' ? 'Sign in' : 'Sign up');
}
function openAccount(mode = 'choose') {
  accountModal.hidden = false;
  document.body.classList.add('dialog-open');
  renderAccount(mode);
}
function renderAccount(mode) {
  const profile = getProfile();
  if (mode === 'choose') {
    accountContent.innerHTML = `<div class="account-eyebrow">A warmer season starts here</div><h2 id="account-title">Welcome to GatherNear</h2><p class="account-lead">Would you like to join as a guest or volunteer, or register a community?</p><div class="account-choice"><button type="button" data-account-mode="guest">Guest or volunteer</button><button type="button" data-account-mode="host">Register a community</button></div><button class="account-text-button" type="button" data-account-mode="signin">Already have an account? Sign in</button>`;
  } else if (mode === 'signin') {
    accountContent.innerHTML = `<div class="account-eyebrow">Welcome back</div><h2 id="account-title">Log in to your account</h2><p class="account-lead">Welcome back! Enter your details to continue.</p><div class="signin-divider"><span>Continue with email</span></div><form class="account-form signin-form" id="signin-form"><label>Email or phone<input name="contact" type="text" autocomplete="username" placeholder="Email or phone" required /></label><label>Password<input name="password" type="password" autocomplete="current-password" placeholder="Password" required /></label><div class="signin-options"><label class="remember-check"><input type="checkbox" name="remember" /> Remember me</label><button class="account-text-button forgot-password" type="button">Forgot password?</button></div><p class="account-demo-note">This preview checks only whether a profile exists in this browser. It does not verify your password.</p><button class="button button-primary signin-submit" type="submit">Log in</button></form><p class="signin-create">Don’t have an account? <button class="account-text-button" type="button" data-account-mode="choose">Create an account</button></p>`;
  } else if (mode === 'guest') {
    accountContent.innerHTML = `<div class="account-eyebrow">Stage 1 · Guest profile</div><h2 id="account-title">Create your account</h2><p class="account-lead">A few details help make a gathering request easier.</p><form class="account-form" id="guest-form"><div class="account-two"><label>First name <b>*</b><input name="first" autocomplete="given-name" required /></label><label>Last name <b>*</b><input name="last" autocomplete="family-name" required /></label></div><label>Contact method <b>*</b><input name="contact" placeholder="Email or phone" required /></label><label>I’m joining as <b>*</b><select name="role"><option value="guest">Guest</option><option value="volunteer">Volunteer</option></select></label><label>Street address <b>*</b><input name="street" autocomplete="street-address" required /></label><div class="account-two"><label>Area <b>*</b><input name="area" required /></label><label>City <b>*</b><input name="city" required /></label></div><label>PIN code <b>*</b><input name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required /></label><div class="account-two"><label>Password <b>*</b><input name="password" type="password" minlength="8" autocomplete="new-password" required /></label><label>Repeat password <b>*</b><input name="repeat" type="password" minlength="8" autocomplete="new-password" required /></label></div><label class="account-consent"><input name="adult" type="checkbox" required /> I’m 18 or older, and I agree to the privacy terms.</label><p class="account-demo-note">Use fictional information only. This preview keeps profile details in this browser and does not securely store passwords or verify identity.</p><p class="account-error" aria-live="polite"></p><button class="button button-primary" type="submit">Create account</button></form>`;
  } else if (mode === 'host') {
    accountContent.innerHTML = `<div class="account-eyebrow">Host profile · Preview</div><h2 id="account-title">Register your community</h2><p class="account-lead">Preview profile only. Nothing is published and no account is created.</p><form class="account-form" id="host-form"><label>Group name <b>*</b><input name="group" required /></label><label>Group type <b>*</b><select name="type" required><option value="" selected disabled>Select group type</option><option>NGO</option><option>Club</option><option>Religious or community centre</option><option>Other</option></select></label><div class="account-two"><label>City <b>*</b><input name="city" required /></label><label>Area <b>*</b><input name="area" required /></label></div><label>Short description <b>*</b><textarea name="description" rows="3" required placeholder="Who you are and why you host"></textarea></label><fieldset class="account-fieldset"><legend>Are you a registered NGO?</legend><label><input type="radio" name="ngo" value="yes" /> Yes</label><label><input type="radio" name="ngo" value="no" checked /> No</label></fieldset><label id="ngo-id-row" hidden>NGO registration ID <b>*</b><input name="ngoId" /></label><label>Contact email <b>*</b><input name="email" type="email" required /></label><label>Phone <b>*</b><input name="phone" type="tel" pattern="[0-9+() -]{7,20}" required /></label><p class="account-demo-note">Preview only: no password, email code, phone code, account sign-in, or event publishing is used here.</p><p class="account-error" aria-live="polite"></p><button class="button button-primary" type="submit">Save profile</button></form>`;
    const ngoRadios = accountContent.querySelectorAll('[name="ngo"]');
    const ngoId = accountContent.querySelector('#ngo-id-row');
    ngoRadios.forEach((radio) => radio.addEventListener('change', () => { const show = radio.value === 'yes' && radio.checked; ngoId.hidden = !show; ngoId.querySelector('input').required = show; }));
  } else if (mode === 'verify') {
    accountContent.innerHTML = `<div class="account-eyebrow">Host sign-up · Verify</div><h2 id="account-title">Verify contact details</h2><p class="account-lead">Enter one code to continue.</p><form class="account-form" id="verify-form"><label>One-time code<input inputmode="numeric" maxlength="6" placeholder="6-digit code" required /></label><p class="account-demo-note">This preview does not send a code to your email or phone, and does not check codes. Completing this step does not verify the group or permit event publishing. Use fictional details only.</p><button class="button button-primary" type="submit">Finish sign-up</button></form>`;
  } else if (mode === 'profile') {
    const name = profile?.role === 'host' ? profile.group : profile?.name || 'Your profile';
    accountContent.innerHTML = `<div class="account-eyebrow">${profile?.role === 'host' ? 'Community profile · Preview' : 'Guest profile · Preview'}</div><h2 id="account-title">${escapeHtml(name)}${profile?.role === 'host' && profile.registrationProvided ? ` <span class="verified-tag profile-verified">${icon('shield-check')} Verified*</span>` : ''}</h2><p class="account-lead">Preview only · not signed in · nothing is published.</p>${profile?.role === 'host' ? `<p class="verification-status">${profile.registrationProvided ? 'NGO ID provided · preview status only; not independently verified.' : 'New host · not verified.'}</p><button class="button button-primary" id="create-sample-event" type="button">Create a gathering</button><form class="account-form" id="profile-edit"><label>Group name (locked in preview)<input value="${escapeHtml(profile.group || '')}" disabled /></label><label>Group type (locked in preview)<input value="${escapeHtml(profile.type || '')}" disabled /></label><label>Short description<textarea name="description" rows="3">${escapeHtml(profile.description || '')}</textarea></label><label>Community page link<input name="social" type="url" value="${escapeHtml(profile.social || '')}" placeholder="https://…" /></label><div class="account-two"><label>Area<input name="area" value="${escapeHtml(profile.area || '')}" /></label><label>City<input name="city" value="${escapeHtml(profile.city || '')}" /></label></div><label>NGO registration ID<input name="ngoId" value="${escapeHtml(profile.ngoId || '')}" placeholder="Add an ID for preview status" /></label><p class="account-demo-note">Changing location or NGO ID updates preview limits/status only. Real verification and contact OTP checks are not connected.</p><button class="button button-primary" type="submit">Save profile</button></form><button class="account-text-button signout-button" type="button">Clear preview profile</button>` : `<p>${escapeHtml(profile?.kind || 'Guest')} · ${escapeHtml(profile?.contact || '')}</p><button class="account-text-button signout-button" type="button">Clear preview profile</button>`}`;
  }
  createIcons({ icons: iconSet });
  accountContent.querySelectorAll('[data-account-mode]').forEach((button) => button.addEventListener('click', () => renderAccount(button.dataset.accountMode)));
  accountContent.querySelector('.forgot-password')?.addEventListener('click', () => showToast('Password reset is unavailable in this preview.'));
  accountContent.querySelector('#signin-form')?.addEventListener('submit', (e) => { e.preventDefault(); if (!getProfile()) { accountContent.querySelector('.account-demo-note').textContent = 'No profile is saved in this browser yet. Create an account first.'; return; } sessionStorage.removeItem('gathernear-signed-out'); updateAccountButton(); renderAccount('profile'); });
  accountContent.querySelector('#guest-form')?.addEventListener('submit', (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); setProfile({ role: 'guest', name: `${f.get('first')} ${f.get('last')}`, contact: f.get('contact'), kind: f.get('role'), area: f.get('area'), city: f.get('city') }); renderAccount('profile'); });
  accountContent.querySelector('#host-form')?.addEventListener('submit', (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); const yes = f.get('ngo') === 'yes'; setProfile({ role: 'host', group: f.get('group'), type: f.get('type'), city: f.get('city'), area: f.get('area'), description: f.get('description'), registrationProvided: yes && Boolean(f.get('ngoId')) }); renderAccount('profile'); });
  accountContent.querySelector('#create-sample-event')?.addEventListener('click', () => renderAccount('event'));
  if (mode === 'event') {
    const verified = Boolean(profile?.registrationProvided);
    const existing = JSON.parse(localStorage.getItem('gathernear-sample-events') || '[]');
    const canCreate = verified || existing.filter((item) => item.host === profile?.group).length < 1;
    if (!canCreate) { accountContent.innerHTML = '<div class="account-eyebrow">Sample host</div><h2 id="account-title">Gathering limit reached</h2><p class="account-lead">New host previews can save one sample gathering. Nothing is published.</p>'; return; }
    accountContent.innerHTML = `<div class="account-eyebrow">Event form · Preview only</div><h2 id="account-title">Create a gathering</h2><p class="account-lead">${verified ? 'Verified-status preview · up to 30 people; multiple events allowed.' : 'You’re a new host. Add your NGO ID in your profile to unlock larger events. Public places only · up to 10 people per event · one event.'}</p><form class="account-form" id="sample-event-form"><label>Event title *<input name="title" required /></label><label>Event type *<select name="type" required><option value="Shared meal">Shared meal</option><option value="Lend a hand">Lend a hand</option><option value="Cosy & quiet">Cosy & quiet</option></select></label><div class="account-two"><label>Date *<input name="date" type="date" required /></label><label>Start time *<input name="start" type="time" required /></label></div><label>End time (optional)<input name="end" type="time" /></label><label>Area *<input name="area" required /></label><label>Venue type *<select name="venue" required>${verified ? '<option>Public place</option><option>Approved private venue</option>' : '<option>Community hall</option><option>Café</option><option>Park</option>'}</select></label><label>People available *<input name="places" type="number" min="1" max="${verified ? 30 : 10}" required /></label><label>Short description *<textarea name="description" required rows="3"></textarea></label><label>Accessibility or participation notes (optional)<textarea name="access" rows="2"></textarea></label><label>Things guests can bring (optional)<input name="bring" /></label><label>Photo (optional)<input name="photo" type="file" accept="image/*" /></label>${verified ? '<label>Extra event options<select name="sensitive"><option value="">None</option><option>Food distribution</option><option>Overnight stays</option><option>Events with children or vulnerable people</option></select></label><label id="safety-row" hidden>How will you keep guests safe? *<textarea name="safety" rows="2"></textarea></label>' : ''}<label class="account-consent"><input name="rules" type="checkbox" required /> I’ll follow the host rules.</label><p class="account-demo-note">Preview only: saved in this browser; it is not published or shown in public listings.</p><p class="account-error" aria-live="polite"></p><button class="button button-primary" type="submit">Save gathering</button></form>`;
    accountContent.querySelector('[name="sensitive"]')?.addEventListener('change', (e) => { const row = accountContent.querySelector('#safety-row'); row.hidden = !e.target.value; row.querySelector('textarea').required = Boolean(e.target.value); });
    accountContent.querySelector('#sample-event-form').addEventListener('submit', (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); if (!verified && existing.filter((item) => item.host === profile?.group).length >= 1) { accountContent.querySelector('.account-error').textContent = 'New host preview limit: one sample event.'; return; } existing.push({ host: profile?.group || 'Sample host', verified, title: f.get('title'), type: f.get('type'), date: f.get('date'), start: f.get('start'), end: f.get('end'), area: f.get('area'), venue: f.get('venue'), places: Number(f.get('places')), description: f.get('description'), access: f.get('access'), bring: f.get('bring'), createdAt: new Date().toISOString() }); localStorage.setItem('gathernear-sample-events', JSON.stringify(existing)); accountContent.innerHTML = '<div class="account-eyebrow">Sample event saved</div><h2 id="account-title">Gathering preview saved</h2><p class="account-lead">Saved in this browser only. It is not published and is not in the public gatherings list.</p>'; });
  }
  accountContent.querySelector('#verify-form')?.addEventListener('submit', (e) => { e.preventDefault(); renderAccount('profile'); });
  accountContent.querySelector('#profile-edit')?.addEventListener('submit', (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); const old = getProfile(); const updated = old?.role === 'host' ? { ...old, city: f.get('city'), area: f.get('area'), description: f.get('description'), social: f.get('social'), ngoId: f.get('ngoId'), registrationProvided: Boolean(String(f.get('ngoId') || '').trim()) } : { ...old, name: f.get('name'), contact: f.get('contact'), area: f.get('area'), city: f.get('city') }; setProfile(updated); showToast('Profile saved in this browser'); renderAccount('profile'); });
  accountContent.querySelector('.signout-button')?.addEventListener('click', () => { localStorage.removeItem(profileKey); sessionStorage.setItem('gathernear-signed-out', 'yes'); updateAccountButton(); closeAccount(); });
}
function closeAccount() { accountModal.hidden = true; document.body.classList.remove('dialog-open'); }
accountLink.addEventListener('click', () => openAccount(getProfile() ? 'profile' : (sessionStorage.getItem('gathernear-signed-out') === 'yes' ? 'signin' : 'choose')));
document.querySelectorAll('.account-modal-close').forEach((button) => button.addEventListener('click', closeAccount));
accountModal.addEventListener('click', (e) => { if (e.target === accountModal) closeAccount(); });
updateAccountButton();

const menuButton = document.querySelector('.menu-button');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  document.querySelector('.main-nav').classList.toggle('nav-open', !open);
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => { document.querySelector('.main-nav').classList.remove('nav-open'); menuButton.setAttribute('aria-expanded', 'false'); }));

renderEvents();
createIcons({ icons: iconSet });

const snowfall = document.querySelector('.snowfall');
if (snowfall && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const flakes = document.createDocumentFragment();
  for (let index = 0; index < 78; index += 1) {
    const flake = document.createElement('span');
    const duration = 12 + Math.random() * 16;
    flake.className = 'snowflake';
    flake.textContent = index % 3 === 0 ? '❄' : '·';
    flake.style.setProperty('--left', `${Math.random() * 100}%`);
    flake.style.setProperty('--size', `${7 + Math.random() * 12}px`);
    flake.style.setProperty('--duration', `${duration * .82}s`);
    flake.style.setProperty('--delay', `${-Math.random() * duration}s`);
    flake.style.setProperty('--drift', `${Math.random() * 110 - 55}px`);
    flakes.append(flake);
  }
  snowfall.append(flakes);
}
