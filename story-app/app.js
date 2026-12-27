// Short way to get an element by its id
const $ = (id) => document.getElementById(id);
const speech = window.speechSynthesis; // the browser's own "read aloud" feature

/* ---------- 1. Saving in this browser ---------- */

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false; // storage is full or blocked
  }
}

let ownStories = load('story-app-stories', []);
const settings = load('story-app-settings', { speed: '0.9', voices: {} });

/* ---------- 2. Showing stories ---------- */

let story;          // the story that is open now
let sentences = []; // its sentences, one <span> each
let position = 0;   // which sentence we are on

const allStories = () => [...DEFAULT_STORIES, ...ownStories];

function showList() {
  $('list').replaceChildren(...allStories().map((s) => {
    const button = document.createElement('button');
    button.innerHTML = s.picture || OWN_PICTURE;
    const name = document.createElement('span');
    name.textContent = s.title;
    button.append(name);
    if (s === story) {
      button.className = 'on';
      button.setAttribute('aria-current', 'true');
    }
    button.onclick = () => openStory(s);
    return button;
  }));
}

// Cut a paragraph into sentences. "।" is the Hindi full stop.
// Very long sentences are cut again, because some voices stop after about 15 seconds.
function splitSentences(paragraph) {
  const parts = paragraph.match(/.+?[.!?।]+["'”’)]*(?=\s|$)|.+$/g) || [];
  return parts.flatMap((part) => part.trim().match(/.{1,200}(?=\s|$)|.{1,200}/g) || []).map((s) => s.trim()).filter(Boolean);
}

function openStory(s) {
  stop();
  setMessage('');
  story = s;
  position = 0;
  $('title').textContent = s.title;
  $('picture').innerHTML = s.picture || OWN_PICTURE;
  $('own-actions').hidden = !ownStories.includes(s);

  sentences = [];
  $('text').replaceChildren(...s.text.split(/\n+/).filter((p) => p.trim()).map((paragraph) => {
    const p = document.createElement('p');
    for (const sentence of splitSentences(paragraph)) {
      const span = document.createElement('span');
      const number = sentences.length;
      span.textContent = sentence;
      span.onclick = () => readFrom(number); // tap a sentence to hear from there
      sentences.push(span);
      p.append(span, ' ');
    }
    return p;
  }));

  document.querySelector('article').scrollTop = 0;
  showList();
  document.querySelector('#list .on').scrollIntoView({ block: 'nearest', inline: 'nearest' });
  showVoices();
  showPosition();
}

function showPosition() {
  sentences.forEach((span, i) => span.classList.toggle('now', i === position && (playing || position > 0)));
  $('play').textContent = playing ? 'Pause' : position > 0 ? 'Continue' : 'Listen';
  $('back').disabled = position === 0;
  $('next').disabled = position >= sentences.length - 1;
}

function setMessage(text) {
  $('message').textContent = text;
}

/* ---------- 3. Reading aloud through the speaker ---------- */

let playing = false;
let current = null; // the sentence being spoken now

// Find the language from the letters used, so that Hindi, Tamil and others get the right voice.
const SCRIPTS = [
  [/[\u0900-\u097F]/, 'hi-IN'], [/[\u0980-\u09FF]/, 'bn-IN'], [/[\u0A00-\u0A7F]/, 'pa-IN'],
  [/[\u0A80-\u0AFF]/, 'gu-IN'], [/[\u0B00-\u0B7F]/, 'or-IN'], [/[\u0B80-\u0BFF]/, 'ta-IN'],
  [/[\u0C00-\u0C7F]/, 'te-IN'], [/[\u0C80-\u0CFF]/, 'kn-IN'], [/[\u0D00-\u0D7F]/, 'ml-IN'],
  [/[\u0600-\u06FF]/, 'ur-IN']
];
function languageOf(text) {
  const found = SCRIPTS.find(([letters]) => letters.test(text));
  return found ? found[1] : 'en-IN';
}

// Voices for this language, Indian ones first. Android writes "en_IN" instead of "en-IN".
function voicesFor(language) {
  const code = (v) => v.lang.replace('_', '-');
  return (speech ? speech.getVoices() : [])
    .filter((v) => code(v).split('-')[0] === language.split('-')[0])
    .sort((a, b) => (code(b) === language) - (code(a) === language));
}

function showVoices() {
  const language = languageOf(story.text);
  const voices = voicesFor(language);
  $('voice').replaceChildren(...(voices.length ? voices : [null]).map((v) =>
    v ? new Option(v.name, v.voiceURI) : new Option('Device voice', '')));
  if (voices.some((v) => v.voiceURI === settings.voices[language])) $('voice').value = settings.voices[language];
}

function speak(text, whenDone) {
  const language = languageOf(text);
  const voices = voicesFor(language);
  const u = new SpeechSynthesisUtterance(text);
  const voice = voices.find((v) => v.voiceURI === $('voice').value) || voices[0];
  if (voice) u.voice = voice;
  u.lang = voice ? voice.lang.replace('_', '-') : language;
  u.rate = Number($('speed').value);

  // Tell the user if no sound starts within 6 seconds
  const timer = setTimeout(() => u === current && failed(), 6000);
  u.onstart = () => clearTimeout(timer);
  u.onend = () => {
    clearTimeout(timer);
    if (u === current) whenDone();
  };
  u.onerror = () => {
    clearTimeout(timer);
    if (u === current) failed();
  };

  current = u;
  speech.speak(u);
}

function failed() {
  stop();
  showPosition();
  setMessage('No voice could start. Check the sound on your device, or try another voice or browser.');
}

// Stop the sound but remember the position. We do not use speech.pause(),
// because it does not work properly on Android phones.
function stop() {
  playing = false;
  current = null;
  if (speech) speech.cancel();
}

function readFrom(number) {
  stop();
  if (!speech) return setMessage('This browser cannot read aloud. Please try Chrome, Edge or Safari.');
  setMessage('');
  position = number;
  playing = true;
  showPosition();
  sentences[position].scrollIntoView({ block: 'nearest' });
  speak(sentences[position].textContent, () => {
    if (position < sentences.length - 1) return readFrom(position + 1);
    stop();
    position = 0;
    showPosition();
    setMessage('The end.');
  });
}

function moveTo(number) {
  if (playing) return readFrom(number);
  position = number;
  showPosition();
  sentences[position].scrollIntoView({ block: 'nearest' });
}

$('play').onclick = () => {
  if (!playing) return readFrom(position);
  stop();
  showPosition();
};
$('back').onclick = () => moveTo(position - 1);
$('next').onclick = () => moveTo(position + 1);
$('restart').onclick = () => readFrom(0);

$('test').onclick = () => {
  stop();
  showPosition();
  if (!speech) return setMessage('This browser cannot read aloud. Please try Chrome, Edge or Safari.');
  setMessage('You should hear a voice now. If not, check the volume and the speaker connection.');
  speak('Hello! Your speaker is working.', () => { current = null; });
};

$('speed').value = settings.speed;
if (!$('speed').value) $('speed').value = '0.9';
$('speed').onchange = () => {
  settings.speed = $('speed').value;
  save('story-app-settings', settings);
  if (playing) readFrom(position);
};
$('voice').onchange = () => {
  settings.voices[languageOf(story.text)] = $('voice').value;
  save('story-app-settings', settings);
  if (playing) readFrom(position);
};

/* ---------- 4. Adding, changing and deleting your own stories ---------- */

let editing = null; // the story being changed, or null for a new one

function openEditor(s) {
  stop();
  showPosition();
  editing = s;
  $('editor-title').textContent = s ? 'Edit story' : 'Add a story';
  $('new-title').value = s ? s.title : '';
  $('new-text').value = s ? s.text : '';
  $('form-error').textContent = '';
  $('editor').showModal();
}

$('add').onclick = () => openEditor(null);
$('edit').onclick = () => openEditor(story);
$('cancel').onclick = () => $('editor').close();

$('form').onsubmit = (event) => {
  event.preventDefault();
  const title = $('new-title').value.trim();
  const text = $('new-text').value.trim();
  if (!title || !text) {
    $('form-error').textContent = 'Please write both the name and the story.';
    return;
  }
  const changed = { id: editing ? editing.id : 'own-' + Date.now(), title, text };
  const newList = editing ? ownStories.map((s) => (s === editing ? changed : s)) : [...ownStories, changed];
  if (!save('story-app-stories', newList)) {
    $('form-error').textContent = 'This browser could not save the story. Copy your text so that you do not lose it.';
    return;
  }
  ownStories = newList;
  $('editor').close();
  openStory(changed);
  setMessage('Story saved in this browser.');
};

$('delete').onclick = () => {
  const deleted = story;
  const before = ownStories;
  const newList = ownStories.filter((s) => s !== deleted);
  if (!save('story-app-stories', newList)) return setMessage('The story could not be deleted.');
  ownStories = newList;
  openStory(DEFAULT_STORIES[0]);

  setMessage(`"${deleted.title}" is deleted.`);
  const undo = document.createElement('button');
  undo.textContent = 'Undo';
  undo.onclick = () => {
    ownStories = before;
    save('story-app-stories', ownStories);
    openStory(deleted);
  };
  $('message').append(undo);
};

/* ---------- 5. Start ---------- */

window.addEventListener('pagehide', stop); // no voice after the page is closed
if (speech) speech.addEventListener?.('voiceschanged', showVoices); // voices load a little late
openStory(DEFAULT_STORIES[0]);
