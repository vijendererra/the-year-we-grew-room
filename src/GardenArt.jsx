import React from 'react';

const ink = '#34473b';
const leaf = '#788958';
const pale = '#b5c28a';
const clay = '#bd7959';
const gold = '#e5b960';

function Sprig({ x = 0, y = 0, scale = 1, flip = false, color = leaf }) {
  return <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} stroke={ink} strokeWidth="1.5" strokeLinejoin="round">
    <path d="M0 0 Q-7 -35 3 -76" fill="none" />
    {[-14, -29, -44, -58].map((v, i) => <g key={v} transform={`translate(${i < 2 ? -3 : 0} ${v})`} fill={i % 2 ? pale : color}>
      <path d="M0 0 Q-23 -2 -25 -20 Q-7 -19 0 0Z" />
      <path d="M0 -4 Q18 -7 22 -24 Q5 -22 0 -4Z" />
    </g>)}
    <path d="M3 -70 Q-6 -81 5 -91 Q13 -82 3 -70Z" fill={color} />
  </g>;
}

function Flower({ x, y, scale = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeWidth="1.4">
    <path d="M0 0 Q-5 25 -2 52" fill="none" />
    <path d="M-3 34 Q-20 18 -24 28 Q-18 41 -3 39 M-3 42 Q13 25 21 33 Q15 46 -3 46" fill={leaf} />
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx="0" cy="-10" rx="5" ry="10" fill="#f7ead0" transform={`rotate(${i * 360 / 7})`} />)}
    <circle r="5.5" fill={gold} />
  </g>;
}

function Tin({ x, y, scale = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeWidth="1.8" strokeLinejoin="round">
    <path d="M0 9 L5 40 Q24 48 48 39 L53 9Z" fill="#a5a891" />
    <ellipse cx="26.5" cy="9" rx="26.5" ry="8" fill="#d8d8bd" />
    <path d="M6 15 Q26 23 48 15 M8 34 Q28 41 45 34" fill="none" />
    <path d="M16 23 L37 23 L35 33 L17 33Z" fill="#f4e7ca" />
    <path d="M22 27 L31 27" />
  </g>;
}

function Bed({ x, y, scale = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeWidth="1.8" strokeLinejoin="round">
    <path d="M0 20 L69 0 L118 18 L47 40Z" fill="#92745a" />
    <path d="M0 20 L47 40 L47 55 L0 35Z" fill={clay} />
    <path d="M47 40 L118 18 L118 33 L47 55Z" fill="#a66549" />
    <path d="M6 29 L42 44 M53 46 L112 27" fill="none" opacity=".55" />
    <Sprig x={25} y={22} scale={0.37} /><Sprig x={47} y={17} scale={0.4} flip />
    <Sprig x={68} y={13} scale={0.38} /><Sprig x={87} y={16} scale={0.32} flip />
  </g>;
}

export function GardenScene() {
  return <figure className="garden-scene" aria-label="Illustration of a neighborhood garden with raised beds and flowers">
    <svg viewBox="0 0 500 390" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="scene-grain" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r=".7" fill="#64745a" opacity=".28" /><circle cx="10" cy="10" r=".5" fill="#64745a" opacity=".22" /></pattern></defs>
      <path d="M25 205 Q80 148 153 181 Q229 108 300 164 Q390 109 475 174 L475 344 L25 344Z" fill="#c4cd9e" />
      <circle cx="373" cy="75" r="35" fill={gold} stroke={ink} strokeWidth="1.6" />
      <g stroke={ink} strokeWidth="1.2" opacity=".55" fill="none"><path d="M324 75 H315 M429 75 H420 M373 26 V17 M373 133 V124 M339 41 L332 34 M407 41 L414 34 M339 109 L332 116 M407 109 L414 116" /><path d="M66 102 Q77 95 87 102 Q97 95 109 102 M152 66 Q164 58 175 66 Q185 58 196 66" /></g>
      <g stroke={ink} strokeWidth="1.6" strokeLinejoin="round">
        <path d="M26 221 L472 193 L472 242 L26 266Z" fill="#c5b595" />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${32 + i * 20} ${222 - i * 1.3} v42 l8 -1 v-42Z`} fill={i % 2 ? '#d4c4a4' : '#cbb998'} />)}
        <path d="M25 261 Q186 227 475 238 L475 345 Q242 375 25 342Z" fill="#d8c49e" />
        <path d="M25 261 Q186 227 475 238 L475 345 Q242 375 25 342Z" fill="url(#scene-grain)" stroke="none" />
      </g>
      <Bed x={77} y={220} scale={1.08} /><Bed x={239} y={205} scale={1.05} />
      <Bed x={157} y={263} scale={1.55} />
      <g stroke={ink} strokeWidth="2" fill="none"><path d="M58 264 V132 Q83 91 111 132 V255" /><path d="M65 262 V135 Q83 103 104 135 V257" /><path d="M58 160 L111 158 M58 183 L111 180 M58 206 L111 203 M58 229 L111 226" /></g>
      <Sprig x={60} y={256} scale={0.83} /><Sprig x={105} y={236} scale={0.83} flip />
      <Sprig x={43} y={335} scale={1.05} /><Sprig x={457} y={336} scale={1.1} flip />
      <Flower x={420} y={291} scale={0.9} /><Flower x={444} y={280} scale={0.7} /><Flower x={61} y={300} scale={0.67} />
      <g stroke={ink} strokeWidth="1.4" opacity=".65"><path d="M94 336 l10 -5 m4 7 l8 -4 m260 7 l10 -6 m-53 19 l8 -4 M131 312 l8 -4" /></g>
      <path d="M25 347 Q249 380 475 349" fill="none" stroke={ink} strokeWidth="1.5" />
    </svg>
    <figcaption><span>Garden study</span><span>Plate 01 / 2026</span></figcaption>
  </figure>;
}

const captions = ['A tin of seeds', 'Neighbors at work', 'Peas emerging', 'A watering can', 'Tomatoes at the gate', 'A shared table', 'Seed envelopes'];

export function MomentArt({ index }) {
  const art = [
    <><Tin x={140} y={76} scale={1.45} /><Sprig x={111} y={130} scale={0.8} flip /><path d="M226 119 q15 -9 25 -2 q-10 9 -25 2Z" fill={gold} stroke={ink} /></>,
    <><g stroke={ink} strokeWidth="2" strokeLinejoin="round"><path d="M135 26 L143 25 L165 105 L157 108Z" fill={clay} /><path d="M153 101 Q147 123 170 135 Q181 118 164 102Z" fill="#a1a38b" /><path d="M130 27 Q135 15 148 20 L150 29 L134 34Z" fill="none" /><path d="M204 30 L210 32 L185 110 L178 108Z" fill={gold} /><path d="M176 104 Q168 122 181 137 Q197 130 194 110Z" fill="#9b9f83" /></g><Sprig x={98} y={132} scale={0.63} /><Sprig x={246} y={132} scale={0.7} flip /></>,
    <><path d="M91 119 Q175 98 264 120 L264 136 L91 136Z" fill="#ae8966" stroke={ink} strokeWidth="1.7" /><Sprig x={135} y={119} scale={0.73} /><Sprig x={183} y={115} scale={0.95} flip /><Sprig x={232} y={120} scale={0.65} /></>,
    <><g stroke={ink} strokeWidth="2" strokeLinejoin="round"><path d="M139 75 L147 126 Q180 137 208 121 L215 74Z" fill="#9da98b" /><ellipse cx="177" cy="74" rx="38" ry="9" fill="#c0c8a5" /><path d="M210 82 Q245 65 245 92 Q244 114 209 111" fill="none" strokeWidth="6" /><path d="M145 101 L105 76 L97 86 L146 119Z" fill={leaf} /><path d="M94 70 L106 77 L98 90 L85 81Z" fill={clay} /></g><Sprig x={67} y={132} scale={0.52} /></>,
    <><g stroke={ink} strokeWidth="1.8"><path d="M100 77 H258 L248 134 H111Z" fill="#c39a6b" /><path d="M105 92 H255 M108 110 H251 M125 78 L131 134 M228 78 L222 134" fill="none" />{[[131,74],[158,68],[185,74],[214,66],[237,75]].map(([x,y],i)=><g key={x}><circle cx={x} cy={y} r="15" fill={i%2 ? '#c46d4e' : '#d58257'} /><path d={`M${x-8} ${y-11} l8 3 7 -5 -4 8 -8 -1Z`} fill={leaf} /></g>)}</g></>,
    <><g stroke={ink} strokeWidth="1.8" strokeLinejoin="round"><path d="M86 91 L236 77 L274 99 L116 115Z" fill="#c79667" /><path d="M116 115 L120 140 L128 139 L130 112 M249 101 L253 132 L261 131 L261 98" fill={clay} /><path d="M95 97 L99 132 L107 132 L109 103" fill={clay} /><ellipse cx="153" cy="95" rx="15" ry="5" fill="#f5e6c7" /><ellipse cx="220" cy="91" rx="15" ry="5" fill="#f5e6c7" /></g><Flower x={181} y={48} scale={0.55} /></>,
    <><g stroke={ink} strokeWidth="1.8" strokeLinejoin="round"><path d="M101 62 L170 52 L183 117 L113 127Z" fill="#e5cda1" /><path d="M102 63 L147 93 L170 52" fill="none" /><path d="M159 76 L229 62 L244 126 L174 139Z" fill="#f0d9ad" /><path d="M160 77 L200 104 L229 62" fill="none" /><path d="M193 112 l24 -5" /></g><Sprig x={259} y={133} scale={0.57} flip /></>,
  ];
  return <figure className={`moment-art art-${index}`}>
    <svg viewBox="0 0 360 150" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 119 Q95 109 182 123 T360 116 V150 H0Z" fill="#8e9c70" opacity=".22" />
      <circle cx="180" cy="73" r="57" fill="#fff4d8" opacity=".45" />
      <path d="M27 135 H333" stroke={ink} strokeWidth="1.2" opacity=".55" />
      {art[index]}
      <g stroke={ink} strokeWidth="1" opacity=".4"><path d="M37 109 l8 -3 m-3 12 l9 -3 M300 39 l7 -3 m-3 10 l9 -3 M65 48 l6 -3" /></g>
    </svg>
    <figcaption className="visually-hidden">{captions[index]}</figcaption>
  </figure>;
}
