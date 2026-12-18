import { useEffect, useRef, useState } from 'react';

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
        <GardenStudy />
      </section>
      <section>
        <div className="moments-head">
          <h2>The parts I want to remember</h2>
          <span className="step">A collection / 01–0{moments.length}</span>
        </div>
        <p className="interaction-cue">Pick the moment you’d relive.</p>
        <div className="moment-grid">
          {moments.map((moment, index) => (
            <article className="moment-card" key={`${moment.title}-${index}`}>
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
            </article>
          ))}
        </div>
        <p className="interaction-status" id="momentStatus" role="status" aria-live="polite">
          {selectedMoment < 0 ? 'Choose one to mark your moment.' : `You’d relive “${moments[selectedMoment]?.title}.”`}
        </p>
      </section>
      {(story.lesson || story.next) && (
        <section className="closing-grid">
          {story.lesson && <article className="closing-card"><div className="eyebrow">Something I learned</div><p>{story.lesson}</p></article>}
          {story.next && <article className="closing-card"><div className="eyebrow">What I’m carrying forward</div><p>{story.next}</p></article>}
        </section>
      )}
      <section className="final-note">
        <div className="mark" aria-hidden="true">✳</div>
        <p>Here’s to making room for what comes next.</p>
        <small>End of 2026 · Save a few seeds for spring</small>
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
  const styles = `
    :root{--paper:#f2eee5;--ink:#26372c;--muted:#73776b;--accent:#cfda9b;--line:#d4d6c7;--card:#fcfaf3;--display:Georgia,'Times New Roman',serif;--body:Arial,Helvetica,sans-serif}
    *{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--body)}body[data-theme="night"]{--paper:#1c211f;--ink:#f0ede3;--muted:#a7ada4;--accent:#c6d47b;--line:#444b44;--card:#252c29}body[data-theme="blue"]{--paper:#e6edf1;--ink:#17242d;--muted:#667580;--accent:#a9d5ea;--line:#c6d2d8;--card:#f5f8f8}
    .wrap{width:min(1120px,calc(100% - 44px));margin:auto}.mast,.footer{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1px solid var(--line);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}.footer{border-top:1px solid var(--line);border-bottom:0;margin-top:40px}.brand{color:var(--ink)}.brand-mark{display:inline-block;width:12px;height:12px;border-radius:50%;background:var(--accent);border:1px solid var(--ink);vertical-align:middle;margin-right:8px}#review{display:block!important;padding-bottom:60px}.review-hero{padding:86px 0 70px;position:relative;border-bottom:1px solid var(--line);overflow:hidden}.review-hero:after{content:'26';position:absolute;right:3%;top:0;font:clamp(180px,33vw,410px)/.9 Georgia,serif;letter-spacing:-.1em;color:var(--accent);opacity:.65}.review-hero>*{position:relative;z-index:1}.eyebrow,.step{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}.review-title{font:clamp(55px,9vw,115px)/.9 Georgia,serif;letter-spacing:-.07em;font-weight:400;margin:20px 0 30px;max-width:800px}.review-subtitle{font:22px/1.4 Georgia,serif;max-width:520px;margin:0}.review-byline{margin-top:30px;text-transform:uppercase;letter-spacing:.14em;font-size:10px;color:var(--muted)}.moments-head{display:flex;align-items:baseline;justify-content:space-between;padding:30px 0 16px}.moments-head h2{font:32px Georgia,serif;font-weight:400;margin:0}.moment-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.moment-card{background:var(--card);border:1px solid var(--line);border-radius:5px;padding:22px;min-height:220px;position:relative;overflow:hidden}.moment-card:nth-child(3n+1){background:var(--accent);color:#20251d;border-color:transparent}.moment-meta{display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}.moment-num{font:italic 17px Georgia,serif}.moment-card h3{font:clamp(25px,3vw,38px)/1.03 Georgia,serif;font-weight:400;letter-spacing:-.035em;margin:40px 0 12px}.moment-card p{font:14px/1.65 Arial,sans-serif;max-width:460px;margin:0;opacity:.8}.closing-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}.closing-card{border:1px solid var(--line);padding:24px;background:var(--card);border-radius:5px;min-height:140px}.closing-card p{font:25px/1.28 Georgia,serif;margin:17px 0 0}.final-note{padding:58px 0 16px;text-align:center}.mark{margin:auto;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--ink);font-size:20px}.final-note p{font:italic 23px Georgia,serif;margin:18px 0 8px}.final-note small{font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted)}
    .interaction-cue{font:italic 15px Georgia,serif;color:var(--muted);margin:0 0 15px}.moment-pick{margin-top:20px;border:1px solid currentColor;border-radius:99px;background:transparent;color:inherit;padding:8px 12px;font-size:10px;letter-spacing:.04em;cursor:pointer}.moment-pick:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.pick-selected{display:none}.moment-pick[aria-pressed="true"]{background:var(--ink);color:var(--paper)}.moment-pick[aria-pressed="true"] .pick-default{display:none}.moment-pick[aria-pressed="true"] .pick-selected{display:inline}.interaction-status{font-size:12px;color:var(--muted);min-height:18px;margin:14px 0 0}
    @media(max-width:700px){.wrap{width:calc(100% - 28px)}.review-hero{padding:65px 0 52px}.review-title{font-size:clamp(54px,17vw,88px)}.review-subtitle{font-size:19px}.moment-grid,.closing-grid{grid-template-columns:1fr}.moment-card{min-height:180px}.moment-card h3{margin-top:28px}.mast-note{display:none}}@media print{.mast,.footer,.review-toolbar,.moment-pick,.interaction-cue,.interaction-status{display:none!important}.wrap{width:100%}.review-hero{padding:35px 0 30px;break-inside:avoid}.review-title{font-size:70px}.moment-card,.closing-card{break-inside:avoid}.moment-card{padding:16px;min-height:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    .review-hero:after{display:none}.review-hero .botanical{position:absolute;right:2%;top:50%;width:clamp(150px,21vw,265px);transform:translateY(-50%) rotate(3deg);z-index:0;color:var(--ink);opacity:.72;text-align:center;pointer-events:none}.botanical svg{display:block;width:100%;height:auto}.botanical span{display:block;font-size:9px;letter-spacing:.18em;text-transform:uppercase;margin-top:5px}
    .moment-reveal{margin-top:16px}.moment-reveal summary{display:inline-flex;align-items:center;gap:9px;list-style:none;cursor:pointer;border:1px solid currentColor;border-radius:4px;padding:9px 12px;font-size:13px;font-weight:700}.moment-reveal summary::-webkit-details-marker{display:none}.moment-reveal summary:after{content:'＋';font-weight:400}.moment-reveal[open] summary:after{content:'−'}.moment-reveal summary:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.moment-reveal p{margin:10px 0 0;font:italic 17px/1.45 Georgia,serif;opacity:1}
    @media(min-width:701px){.review-hero{padding-right:clamp(190px,26%,300px)}}@media(max-width:700px){.review-hero .botanical{position:relative;top:auto;right:auto;transform:none;width:105px;margin:22px 0 0 auto}}@media print{.review-hero .botanical{width:140px}}
  `;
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
