import { useEffect, useRef, useState } from 'react';
import { GardenScene, MomentArt } from './GardenArt.jsx';
import reviewStyles from './styles.css?raw';

const STORAGE_KEY = 'keepsake2026';
const THEMES = [
  { id: 'paper', label: '☀ Paper & olive' },
  { id: 'night', label: '✳ After hours' },
  { id: 'blue', label: '↗ Clear skies' },
];

const emptyMoment = () => ({ when: '', title: '', copy: '', revealLabel: '', reveal: '' });

export const FEATURED_STORY = {
  schemaVersion: 2,
  person: 'Mara',
  headline: 'The year we grew room',
  opening: 'Mara thought the empty lot beside her building was something to fix. By December, it had become a place where everyone could bring a little something and belong.',
  lesson: 'A place becomes a home when people can leave a little of themselves there.',
  next: 'Save a few seeds. Leave room for someone new.',
  theme: 'paper',
  moments: [
    {
      when: 'January',
      title: 'The seed tin',
      copy: 'Mara found a dented tin of seeds in the shed and began imagining what the bare lot could become.',
      revealLabel: 'Open the seed tin',
      reveal: 'Inside the lid, a faded note read, “Plant some for the people who come after you.”',
    },
    { when: 'March', title: 'One shovel, two neighbors', copy: 'She asked two neighbors to help clear the ground, and the project stopped feeling like hers alone.' },
    { when: 'May', title: 'The first green', copy: 'The first peas pushed through the soil, proof that a small shared effort could take root.' },
    { when: 'July', title: 'The watering rota', copy: 'When the heat dried the beds, handwritten turns brought everyone back to care for them together.' },
    { when: 'August', title: 'Tomatoes by the gate', copy: 'Mara left a crate of tomatoes with a simple note: take what you’ll eat, leave what you can.' },
    { when: 'October', title: 'One long table', copy: 'Neighbors carried dinner outside, and the garden felt less like a project than a place to meet.' },
    { when: 'December', title: 'Seeds for next year', copy: 'Mara filled small envelopes for spring and realized the garden had given her something to look forward to with everyone.' },
  ],
};

function featuredStory() {
  return { ...FEATURED_STORY, moments: FEATURED_STORY.moments.map((moment) => ({ ...moment })) };
}

function initialStory() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.moments) && saved.moments.some((moment) => moment.title?.trim())) {
      const moments = saved.moments.slice(0, 7).map((moment) => {
        const isOriginalSeedTin = !saved.schemaVersion && saved.headline === FEATURED_STORY.headline
          && saved.person === FEATURED_STORY.person && moment.title === 'The seed tin' && moment.when === 'January';
        return isOriginalSeedTin && !moment.reveal
          ? { ...moment, revealLabel: FEATURED_STORY.moments[0].revealLabel, reveal: FEATURED_STORY.moments[0].reveal }
          : moment;
      });
      return {
        ...FEATURED_STORY,
        ...saved,
        schemaVersion: FEATURED_STORY.schemaVersion,
        theme: THEMES.some((theme) => theme.id === saved.theme) ? saved.theme : 'paper',
        moments: [...moments, ...Array.from({ length: Math.max(0, 5 - moments.length) }, emptyMoment)],
      };
    }
  } catch {
    // An unavailable or invalid local draft should not prevent a fresh review.
  }
  return featuredStory();
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function GardenStudy() {
  return (
    <div className="botanical" aria-hidden="true">
      <svg viewBox="0 0 220 250" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M91 235C103 190 118 125 150 35" />
          <path d="M106 185C82 170 59 145 43 109" />
          <g fill="currentColor" fillOpacity=".13">
            <path d="M102 196C80 193 66 179 62 159C85 163 100 176 102 196Z" />
            <path d="M105 184C126 180 144 169 155 150C134 151 115 163 105 184Z" />
            <path d="M113 158C93 153 79 138 76 119C97 124 110 138 113 158Z" />
            <path d="M118 145C140 143 159 130 169 111C146 114 128 126 118 145Z" />
            <path d="M125 124C106 117 94 102 92 83C111 90 123 105 125 124Z" />
            <path d="M131 108C152 105 169 93 178 75C158 78 141 90 131 108Z" />
            <path d="M139 86C123 77 115 63 116 46C132 55 141 69 139 86Z" />
            <path d="M144 71C161 67 173 56 179 40C162 44 150 55 144 71Z" />
            <path d="M149 40C146 27 151 16 162 8C163 22 158 33 149 40Z" />
            <path d="M70 151C55 148 45 138 41 124C56 128 66 137 70 151Z" />
            <path d="M59 135C64 122 62 109 53 97C49 111 51 124 59 135Z" />
            <path d="M47 116C36 108 31 96 33 83C44 91 49 103 47 116Z" />
          </g>
        </g>
      </svg>
      <span>Garden study / 01</span>
    </div>
  );
}

export function Review({ story, reviewRef, onEdit, onPrint, onDownload, publicView = false }) {
  const [selectedMoment, setSelectedMoment] = useState(-1);
  const moments = story.moments.filter((moment) => moment.title.trim());
  const name = story.person || 'Mara';
  const isGardenStory = story.headline === FEATURED_STORY.headline && name === FEATURED_STORY.person;
  return (
    <main id="review" ref={reviewRef}>
      {!publicView && (
        <div className="review-toolbar">
          <span className="step">A fictional 2026 · {name}’s story</span>
          <div className="toolbar-actions">
            <button type="button" onClick={onEdit}>← Edit story</button>
            <button type="button" onClick={onPrint}>Print / save PDF</button>
            <button type="button" onClick={onDownload}>Download this page</button>
          </div>
        </div>
      )}
      <section className="review-hero">
        <div className="eyebrow">An imagined year · 2026</div>
        <h1 className="review-title">{story.headline || 'A year in little moments'}</h1>
        <p className="review-subtitle">{story.opening || 'A few days I want to keep close.'}</p>
        <div className="review-byline">A fictional story &nbsp;·&nbsp; {moments.length} moments with {name}</div>
        {isGardenStory ? <GardenScene /> : <GardenStudy />}
      </section>
      <section>
        <div className="moments-head">
          <h2>Moments from the year</h2>
          <span className="step">A collection / 01–0{moments.length}</span>
        </div>
        <p className="interaction-cue">Explore the notes, then choose the moment you’d relive.</p>
        <div className="moment-grid">
          {moments.map((moment, index) => (
            <article className="moment-card" key={`${moment.title}-${index}`}>
              {isGardenStory && FEATURED_STORY.moments.some((item) => item.title === moment.title) && (
                <MomentArt index={FEATURED_STORY.moments.findIndex((item) => item.title === moment.title)} />
              )}
              <div className="moment-content">
              <div className="moment-meta">
                <span>{moment.when || 'Somewhere in 2026'}</span>
                <span className="moment-num">0{index + 1}</span>
              </div>
              <h3>{moment.title || 'A moment worth keeping'}</h3>
              {moment.copy && <p>{moment.copy}</p>}
              {moment.reveal && (
                <details className="moment-reveal">
                  <summary>{moment.revealLabel || 'Reveal the note'}</summary>
                  <p>{moment.reveal}</p>
                </details>
              )}
              <button
                className="moment-pick"
                type="button"
                aria-pressed={selectedMoment === index}
                data-moment-title={moment.title || 'A moment worth keeping'}
                onClick={() => setSelectedMoment((current) => current === index ? -1 : index)}
              >
                <span className="pick-default">I’d relive this ↗</span>
                <span className="pick-selected">Chosen moment ✓</span>
              </button>
              </div>
            </article>
          ))}
        </div>
        <p className="interaction-status" id="momentStatus" role="status" aria-live="polite">
          {selectedMoment < 0 ? 'Choose one to mark your moment.' : `You’d relive “${moments[selectedMoment]?.title}.”`}
        </p>
      </section>
      {(story.lesson || story.next) && (
        <section className="closing-grid">
          {story.lesson && <article className="closing-card"><div className="eyebrow">A lesson from the year</div><p>{story.lesson}</p></article>}
          {story.next && <article className="closing-card"><div className="eyebrow">Into the next year</div><p>{story.next}</p></article>}
        </section>
      )}
      <section className="final-note">
        <div className="mark" aria-hidden="true">✳</div>
        <p>{isGardenStory ? 'Here’s to making room for what comes next.' : 'Here’s to what comes next.'}</p>
        <small>{isGardenStory ? 'End of 2026 · Save a few seeds for spring' : 'End of 2026'}</small>
      </section>
    </main>
  );
}

function makeDownload(story, reviewElement) {
  const markup = reviewElement.cloneNode(true);
  markup.querySelector('.review-toolbar')?.remove();
  markup.querySelectorAll('details[open]').forEach((details) => details.removeAttribute('open'));
  markup.querySelectorAll('.moment-pick').forEach((button) => button.setAttribute('aria-pressed', 'false'));
  const status = markup.querySelector('#momentStatus');
  if (status) status.textContent = 'Choose one to mark your moment.';
  const styles = reviewStyles;
  const interaction = `<script>(()=>{const buttons=[...document.querySelectorAll('.moment-pick')];const status=document.getElementById('momentStatus');buttons.forEach(button=>button.addEventListener('click',()=>{const wasPicked=button.getAttribute('aria-pressed')==='true';buttons.forEach(item=>item.setAttribute('aria-pressed','false'));if(!wasPicked){button.setAttribute('aria-pressed','true');status.textContent='You’d relive “'+button.dataset.momentTitle+'.”'}else{status.textContent='Choose one to mark your moment.'}}))})();</script>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(story.headline || 'The year we grew room')}</title><style>${styles}</style></head><body data-theme="${escapeHtml(story.theme)}"><div class="wrap"><header class="mast"><span class="brand"><span class="brand-mark"></span>Keepsake / Annual edition</span><span class="mast-note">A small garden story</span><span>2026 · No. 01</span></header>${markup.outerHTML}<footer class="footer"><span>Keepsake · 2026</span><span>An imagined year with ${escapeHtml(story.person || 'Mara')}</span></footer></div>${interaction}</body></html>`;
}

function App() {
  const [story, setStory] = useState(initialStory);
  const [showReview, setShowReview] = useState(true);
  const [error, setError] = useState('');
  const reviewRef = useRef(null);

  useEffect(() => {
    document.body.dataset.theme = story.theme;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(story)); } catch { /* Draft still works without storage. */ }
  }, [story]);

  function updateField(field, value) {
    setStory((current) => ({ ...current, [field]: value }));
  }

  function updateMoment(index, field, value) {
    setStory((current) => ({
      ...current,
      moments: current.moments.map((moment, i) => i === index ? { ...moment, [field]: value } : moment),
    }));
  }

  function addMoment() {
    if (story.moments.length < 7) updateField('moments', [...story.moments, emptyMoment()]);
  }

  function removeMoment(index) {
    setStory((current) => ({ ...current, moments: current.moments.filter((_, i) => i !== index) }));
  }

  function resetStory() {
    if (!window.confirm('Restore Mara’s original fictional 2026 story?')) return;
    setStory(featuredStory());
    setShowReview(true);
    setError('');
  }

  function createReview(event) {
    event.preventDefault();
    const moments = story.moments.filter((moment) => moment.title.trim());
    if (moments.length < 5) {
      setError('Add a title to at least five moments to make your review.');
      return;
    }
    setError('');
    setShowReview(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function downloadReview() {
    if (!reviewRef.current) return;
    const markup = makeDownload(story, reviewRef.current);
    const url = URL.createObjectURL(new Blob([markup], { type: 'text/html' }));
    const link = document.createElement('a');
    link.href = url;
    const slug = (story.headline || '2026-year-in-review').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    link.download = `${slug || '2026-year-in-review'}.html`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if (showReview) {
    return (
      <div className="wrap" data-theme={story.theme}>
        <header className="mast"><div className="brand"><span className="brand-mark" /> Keepsake / Annual edition</div><div className="mast-note">A small garden story</div><div>2026 · No. 01</div></header>
        <Review story={story} reviewRef={reviewRef} onEdit={() => setShowReview(false)} onPrint={() => window.print()} onDownload={downloadReview} />
        <footer className="footer"><span>Keepsake · 2026</span><span>An imagined year with {story.person}</span></footer>
      </div>
    );
  }

  return (
    <div className="wrap" data-theme={story.theme}>
      <header className="mast"><div className="brand"><span className="brand-mark" /> Keepsake / Annual edition</div><div className="mast-note">A small archive of a very real year</div><div>2026 · No. 01</div></header>
      <main id="editor">
        <section className="intro">
          <div><div className="eyebrow">A fictional year-in-review · 2026</div><h1>Keep the parts<br />that make a <em>place.</em></h1></div>
          <div className="intro-copy"><div><p className="lead">A small garden. A few open hands. A place that slowly became everyone’s.</p><p>Meet Mara’s imagined year, then edit the story or export a keepsake you can share.</p></div><div className="orb" aria-hidden="true">’26</div></div>
        </section>
        <section className="editor-shell" aria-labelledby="formTitle">
          <div className="section-head"><h2 id="formTitle">Gather your year</h2><span className="step">01 / Your story</span></div>
          <form className="form-body" onSubmit={createReview}>
            <div className="grid2">
              <div className="field"><label htmlFor="person">Character’s name</label><input id="person" maxLength="50" placeholder="Mara" value={story.person} onChange={(event) => updateField('person', event.target.value)} /></div>
              <div className="field"><label htmlFor="headline">Give the year a title</label><input id="headline" maxLength="70" placeholder="e.g. The year I said yes" value={story.headline} onChange={(event) => updateField('headline', event.target.value)} /></div>
            </div>
            <div className="field"><label htmlFor="opening">A sentence to set the scene</label><textarea id="opening" maxLength="180" placeholder="What did this year feel like, looking back?" value={story.opening} onChange={(event) => updateField('opening', event.target.value)} /></div>
            <div className="field"><label>Choose a mood</label><div className="theme-row" role="group" aria-label="Choose a color mood">{THEMES.map((theme) => <button key={theme.id} type="button" className="theme-btn" aria-pressed={story.theme === theme.id} onClick={() => updateField('theme', theme.id)}>{theme.label}</button>)}</div></div>
            <div className="memories-top"><h3>Your moments</h3><span className="hint">Keep 5–7 little chapters</span></div>
            <div className="memory-list">
              {story.moments.map((moment, index) => (
                <fieldset className="memory" key={index}>
                  <div className="memory-topline"><span className="memory-index">Moment 0{index + 1}</span>{story.moments.length > 5 && <button type="button" className="remove-memory" aria-label={`Remove moment ${index + 1}`} onClick={() => removeMoment(index)}>×</button>}</div>
                  <label className="memory-label" htmlFor={`when-${index}`}>When was it? <span>(optional)</span></label>
                  <input id={`when-${index}`} maxLength="36" placeholder="A month, a season, a place" value={moment.when} onChange={(event) => updateMoment(index, 'when', event.target.value)} />
                  <label className="memory-label" htmlFor={`title-${index}`}>Give this moment a name</label>
                  <input id={`title-${index}`} maxLength="65" placeholder="A small victory, a new place…" value={moment.title} onChange={(event) => updateMoment(index, 'title', event.target.value)} />
                  <label className="memory-label" htmlFor={`copy-${index}`}>What made it matter?</label>
                  <textarea id={`copy-${index}`} maxLength="250" placeholder="One or two lines is plenty" value={moment.copy} onChange={(event) => updateMoment(index, 'copy', event.target.value)} />
                  <details className="reveal-editor">
                    <summary>{moment.reveal ? 'Edit tap-to-reveal' : 'Add a tap-to-reveal (optional)'}</summary>
                    <label className="memory-label" htmlFor={`reveal-label-${index}`}>Button text</label>
                    <input id={`reveal-label-${index}`} maxLength="48" placeholder="e.g. Open the seed tin" value={moment.revealLabel || ''} onChange={(event) => updateMoment(index, 'revealLabel', event.target.value)} />
                    <label className="memory-label" htmlFor={`reveal-${index}`}>What should it reveal?</label>
                    <textarea id={`reveal-${index}`} maxLength="250" placeholder="A note, a detail, or a surprise" value={moment.reveal || ''} onChange={(event) => updateMoment(index, 'reveal', event.target.value)} />
                  </details>
                </fieldset>
              ))}
            </div>
            <button type="button" className="add-btn" hidden={story.moments.length >= 7} onClick={addMoment}>＋ Add another moment</button>
            <div className="closing-fields grid2">
              <div className="field"><label htmlFor="lesson">Something this year taught you</label><textarea id="lesson" maxLength="180" placeholder="A lesson, a surprise, or a new truth" value={story.lesson} onChange={(event) => updateField('lesson', event.target.value)} /></div>
              <div className="field"><label htmlFor="next">One thing you’re taking into 2027</label><textarea id="next" maxLength="180" placeholder="A hope, a habit, a person, a feeling" value={story.next} onChange={(event) => updateField('next', event.target.value)} /></div>
            </div>
            <div className="actions"><button type="submit" className="primary">Preview my story&nbsp; ↗</button><button type="button" className="secondary" onClick={resetStory}>Restore original story</button><p className="privacy">Your edits stay in this browser. Export a page or print a keepsake when you’re ready.</p></div>
            <div className="empty-error" role="status" aria-live="polite">{error}</div>
          </form>
        </section>
      </main>
      <footer className="footer"><span>Keepsake · 2026</span><span>An imagined year with Mara</span></footer>
    </div>
  );
}

export default App;
