// EDIT TRANSLATIONS HERE — [language tag, sentence, optional text direction]
const translations = {
  Hindi: ['hi','मुझे लिखना है।'],
  Marvadi: ['mwr','म्हाने लिखणो है।'],
  Marathi: ['mr','मला लिहायचं आहे.'],
  French: ['fr','Je dois écrire.'],
  Dutch: ['nl','Ik moet schrijven.'],
  Assamese: ['as','মই লিখিব লাগিব।'],
  Bengali: ['bn','আমাকে লিখতে হবে।'],
  Gujarati: ['gu','મારે લખવાનું છે.'],
  Kannada: ['kn','ನಾನು ಬರೆಯಬೇಕು.'],
  Kashmiri: ['ks-Arab','مےٚ چھُ لیٖکھُن۔','rtl'],
  Konkani: ['gom','म्हाका बरोवपाचें आसा.'],
  Malayalam: ['ml','എനിക്ക് എഴുതണം.'],
  Nepali: ['ne','मैले लेख्नुपर्छ।'],
  Odia: ['or','ମୋତେ ଲେଖିବାକୁ ପଡ଼ିବ।'],
  Punjabi: ['pa','ਮੈਨੂੰ ਲਿਖਣਾ ਪਵੇਗਾ।'],
  Sanskrit: ['sa','मया लेखितव्यम्।'],
  Tamil: ['ta','நான் எழுத வேண்டும்.'],
  Telugu: ['te','నేను రాయాలి.'],
  Urdu: ['ur','مجھے لکھنا ہے۔','rtl'],
  English: ['en','I have to write.'],
  German: ['de','Ich muss schreiben.'],
  Japanese: ['ja','書かなければなりません。'],
  Russian: ['ru','Мне нужно писать.'],
  Awadhi: ['awa','मोका लिखै का अहै।'],
  Bhojpuri: ['bho','हमरा लिखे के बा।'],
  Marwari: ['mwr','म्हाने लिखणो है।']
};

const rows = [
  ['Hindi','Marvadi','Marathi','French','Dutch'],
  ['Assamese','Bengali','Gujarati','Kannada','Kashmiri'],
  ['Konkani','Malayalam','Marathi','Nepali','Odia'],
  ['Punjabi','Sanskrit','Tamil','Telugu','Urdu'],
  ['English','French','German','Japanese','Russian']
];
const byId = id => document.getElementById(id);
const note = byId('note');
note.onclick = () => {
  const open = note.getAttribute('aria-expanded') !== 'true';
  note.setAttribute('aria-expanded', open);
  note.querySelectorAll('span').forEach((el,i) => el.hidden = open !== Boolean(i));
};

function showText(button, name, open) {
  const [lang, sentence, dir = 'ltr'] = translations[name];
  button.lang = open ? lang : 'en';
  button.dir = open ? dir : 'ltr';
  button.textContent = open ? sentence : name;
  button.classList.toggle('translated',open);
  button.title = open ? name : '';
}
function makeButton(name, parent) {
  const button = document.createElement('button');
  button.textContent = name;
  parent.append(button);
  return button;
}
const grid = byId('grid');
const cards = rows.flat().map(name => {
  const button = makeButton(name, grid);
  button.setAttribute('aria-pressed',false);
  button.onclick = () => {
    const open = !button.classList.contains('translated');
    showText(button,name,open);
    button.setAttribute('aria-pressed',open);
  };
  return button;
});
// Slide the four-row window by one row. Keep both repeated entries independent.
const more = byId('more');
function displayRows(last) {
  cards.forEach((button,i) => button.hidden = last ? i < 5 : i >= 20);
  more.textContent = last ? '← First languages' : 'More languages →';
  more.setAttribute('aria-pressed',last);
}
displayRows(false);
more.onclick = () => displayRows(cards[20].hidden);

const other = byId('other');
const choices = byId('choices');
function toggleList(open) {
  choices.hidden = !open;
  other.setAttribute('aria-expanded',open);
  if (open) choices.firstElementChild.focus();
}
other.onclick = () => {
  if (other.classList.contains('translated')) {
    showText(other,'Hindi',false);
    other.textContent = 'Other Languages';
  } else toggleList(choices.hidden);
};
for (const name of ['Hindi','Awadhi','Bhojpuri','Marwari']) {
  makeButton(name,choices).onclick = () => {
    toggleList(false);
    showText(other,name,true);
    other.focus();
  };
}
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && !choices.hidden) {
    toggleList(false);
    other.focus();
  }
});
for (const event of ['click','focusin']) {
  document.addEventListener(event,e => {
    if (!e.target.closest('.picker')) toggleList(false);
  });
}
