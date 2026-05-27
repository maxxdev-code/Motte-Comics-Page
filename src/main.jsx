import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

function MothLogo({ large = false }) {
  return (
    <svg className={large ? 'moth-study' : 'logo'} viewBox={large ? '0 0 360 300' : '0 0 128 128'} role="img" aria-label="Stilisiertes Motten-Logo">
      {large ? <>
        <path d="M178 134 C126 50 47 50 37 126 C29 190 82 226 171 174 Z" fill="#e8d9c5" stroke="#20251f" strokeWidth="3"/>
        <path d="M182 134 C234 50 313 50 323 126 C331 190 278 226 189 174 Z" fill="#d7e1c9" stroke="#20251f" strokeWidth="3"/>
        <path d="M78 126 C105 139 135 143 176 135" fill="none" stroke="#20251f" strokeWidth="1.4" opacity=".45"/>
        <path d="M282 126 C255 139 225 143 184 135" fill="none" stroke="#20251f" strokeWidth="1.4" opacity=".45"/>
        <path d="M95 175 C119 171 142 164 169 149" fill="none" stroke="#20251f" strokeWidth="1.3" opacity=".35"/>
        <path d="M265 175 C241 171 218 164 191 149" fill="none" stroke="#20251f" strokeWidth="1.3" opacity=".35"/>
        <ellipse cx="180" cy="164" rx="20" ry="76" fill="#c59a4a" stroke="#20251f" strokeWidth="3"/>
        <circle cx="180" cy="84" r="20" fill="#b46a55" stroke="#20251f" strokeWidth="3"/>
        <path d="M170 67 C143 28 114 30 101 53" fill="none" stroke="#20251f" strokeWidth="3" strokeLinecap="round"/>
        <path d="M190 67 C217 28 246 30 259 53" fill="none" stroke="#20251f" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="174" cy="83" r="3" fill="#20251f"/><circle cx="186" cy="83" r="3" fill="#20251f"/>
        <path d="M174 97 Q180 103 186 97" fill="none" stroke="#20251f" strokeWidth="2.4" strokeLinecap="round"/>
      </> : <>
        <path d="M62 51 C44 18 16 20 18 51 C20 78 42 91 62 69 Z" fill="#e8d9c5" stroke="#20251f" strokeWidth="3.5"/>
        <path d="M66 51 C84 18 112 20 110 51 C108 78 86 91 66 69 Z" fill="#d7e1c9" stroke="#20251f" strokeWidth="3.5"/>
        <path d="M31 47 C39 51 49 52 61 51" fill="none" stroke="#20251f" strokeWidth="1.5" opacity=".45"/>
        <path d="M97 47 C89 51 79 52 67 51" fill="none" stroke="#20251f" strokeWidth="1.5" opacity=".45"/>
        <ellipse cx="64" cy="66" rx="9" ry="27" fill="#c59a4a" stroke="#20251f" strokeWidth="3.5"/>
        <circle cx="64" cy="38" r="10" fill="#b46a55" stroke="#20251f" strokeWidth="3.5"/>
        <path d="M59 31 C48 16 36 16 31 27" fill="none" stroke="#20251f" strokeWidth="3" strokeLinecap="round"/>
        <path d="M69 31 C80 16 92 16 97 27" fill="none" stroke="#20251f" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="61" cy="37" r="1.9" fill="#20251f"/><circle cx="67" cy="37" r="1.9" fill="#20251f"/>
      </>}
    </svg>
  )
}

function BotanicalPlants() {
  return <>
    <svg className="plant-left" viewBox="0 0 220 360" aria-hidden="true"><path d="M104 350 C98 278 101 214 117 146 C126 108 134 72 133 20" fill="none" stroke="#4e6042" strokeWidth="2.4"/><path d="M112 226 C68 210 39 180 22 145" fill="none" stroke="#71815e" strokeWidth="2"/><path d="M116 205 C165 185 188 153 200 111" fill="none" stroke="#71815e" strokeWidth="2"/><path d="M111 275 C74 265 49 241 35 211" fill="none" stroke="#71815e" strokeWidth="2"/><path d="M112 248 C153 238 181 212 197 181" fill="none" stroke="#71815e" strokeWidth="2"/><ellipse cx="48" cy="168" rx="13" ry="39" transform="rotate(-48 48 168)" fill="none" stroke="#87966d" strokeWidth="1.8"/><ellipse cx="176" cy="141" rx="13" ry="43" transform="rotate(39 176 141)" fill="none" stroke="#87966d" strokeWidth="1.8"/><ellipse cx="58" cy="240" rx="11" ry="35" transform="rotate(-55 58 240)" fill="none" stroke="#87966d" strokeWidth="1.8"/><ellipse cx="171" cy="220" rx="11" ry="36" transform="rotate(52 171 220)" fill="none" stroke="#87966d" strokeWidth="1.8"/></svg>
    <svg className="plant-right" viewBox="0 0 220 360" aria-hidden="true"><path d="M103 342 C118 287 121 235 109 176 C101 136 96 91 109 24" fill="none" stroke="#4e6042" strokeWidth="2.2"/><path d="M108 141 C69 116 47 81 43 46" fill="none" stroke="#71815e" strokeWidth="1.8"/><path d="M112 173 C157 150 180 116 184 76" fill="none" stroke="#71815e" strokeWidth="1.8"/><path d="M114 229 C77 210 55 178 49 142" fill="none" stroke="#71815e" strokeWidth="1.8"/><path d="M113 260 C152 246 180 218 195 184" fill="none" stroke="#71815e" strokeWidth="1.8"/><ellipse cx="55" cy="74" rx="10" ry="32" transform="rotate(-34 55 74)" fill="none" stroke="#87966d" strokeWidth="1.5"/><ellipse cx="169" cy="105" rx="10" ry="34" transform="rotate(38 169 105)" fill="none" stroke="#87966d" strokeWidth="1.5"/><ellipse cx="63" cy="172" rx="10" ry="30" transform="rotate(-36 63 172)" fill="none" stroke="#87966d" strokeWidth="1.5"/><ellipse cx="177" cy="215" rx="10" ry="32" transform="rotate(44 177 215)" fill="none" stroke="#87966d" strokeWidth="1.5"/></svg>
  </>
}

const works = [
  ['01','large','Blätter, Pausen, Randnotizen','Leise Comicmomente über Rückzug, Beobachtung und kleine Gesten, die größer wirken, wenn man sie zeichnet.'],
  ['02','medium','Panelstudien','Rhythmus, Blickführung und Zwischentöne in kleinen Sequenzen.'],
  ['03','small','Naturstudien','Pflanzenformen als Ausgangspunkt für Figuren und Stimmungen.'],
  ['04','small','Gesichter','Charaktere mit sparsamer Mimik und viel Innenleben.'],
  ['05','medium','Igel Business','Eine satirische Serie über Büroenergie, Statussymbole und das Bedürfnis nach Haselnüssen.'],
  ['06','large','Motte im Herbarium','Eine visuelle Richtung zwischen Naturkunde-Tafel, Comicfigur und poetischer Beobachtung.']
]

function WorkVisual({ index }) {
  return <div className="work-visual"><svg viewBox="0 0 360 190" aria-hidden="true">
    {index % 3 === 0 && <><path d="M45 162 C87 118 120 74 123 24" fill="none" stroke="#4e6042" strokeWidth="3"/><path d="M123 84 C160 62 204 65 240 90 C271 111 294 135 326 143" fill="none" stroke="#87966d" strokeWidth="2"/><ellipse cx="92" cy="100" rx="17" ry="52" transform="rotate(38 92 100)" fill="none" stroke="#71815e" strokeWidth="2"/><ellipse cx="172" cy="73" rx="15" ry="48" transform="rotate(79 172 73)" fill="none" stroke="#71815e" strokeWidth="2"/><path d="M214 127 q28 -38 60 0 q-31 30 -60 0" fill="#e8d9c5" stroke="#20251f" strokeWidth="2"/><circle cx="244" cy="119" r="8" fill="#b46a55" stroke="#20251f" strokeWidth="2"/></>}
    {index % 3 === 1 && <><rect x="70" y="38" width="86" height="112" rx="16" fill="#fffdf7" stroke="#20251f" strokeWidth="2"/><rect x="174" y="38" width="86" height="112" rx="16" fill="#fffdf7" stroke="#20251f" strokeWidth="2"/><path d="M86 119 C100 92 115 72 141 61" fill="none" stroke="#87966d" strokeWidth="2"/><path d="M191 65 C210 90 228 113 244 139" fill="none" stroke="#b46a55" strokeWidth="2"/><circle cx="112" cy="96" r="15" fill="none" stroke="#20251f" strokeWidth="2"/><circle cx="220" cy="98" r="15" fill="none" stroke="#20251f" strokeWidth="2"/></>}
    {index % 3 === 2 && <><path d="M180 166 C179 125 185 82 201 28" fill="none" stroke="#4e6042" strokeWidth="2.4"/><ellipse cx="158" cy="96" rx="14" ry="46" transform="rotate(-42 158 96)" fill="none" stroke="#87966d" strokeWidth="2"/><ellipse cx="215" cy="78" rx="14" ry="44" transform="rotate(38 215 78)" fill="none" stroke="#87966d" strokeWidth="2"/><path d="M123 143 C136 124 167 119 183 143 C163 160 140 160 123 143Z" fill="#d7e1c9" stroke="#20251f" strokeWidth="2"/></>}
  </svg></div>
}

function IgelIcon({ type }) {
  return <svg viewBox="0 0 120 120" aria-hidden="true">
    {type === 1 && <><path d="M18 76 C31 42 76 32 102 76" fill="#e8d9c5" stroke="#20251f" strokeWidth="3"/><path d="M25 67 L12 50 M39 52 L32 31 M58 45 L58 20 M77 51 L88 30 M93 66 L110 49" stroke="#20251f" strokeWidth="2.5" strokeLinecap="round"/><circle cx="49" cy="75" r="4" fill="#20251f"/><circle cx="74" cy="75" r="4" fill="#20251f"/><path d="M54 91 Q62 96 70 91" fill="none" stroke="#b46a55" strokeWidth="2.2"/><path d="M52 95 L62 111 L72 95" fill="#c59a4a" stroke="#20251f" strokeWidth="2"/></>}
    {type === 2 && <><rect x="25" y="25" width="70" height="82" rx="10" fill="#fffdf7" stroke="#20251f" strokeWidth="3"/><path d="M38 47 H82 M38 64 H76 M38 81 H69" stroke="#87966d" strokeWidth="3" strokeLinecap="round"/><path d="M18 76 C31 46 80 42 104 78" fill="none" stroke="#20251f" strokeWidth="2.4"/><path d="M34 64 L26 50 M51 54 L48 36 M70 56 L77 39 M88 68 L104 55" stroke="#20251f" strokeWidth="2" strokeLinecap="round"/></>}
    {type === 3 && <><circle cx="62" cy="62" r="34" fill="#f4efe2" stroke="#20251f" strokeWidth="3"/><path d="M35 49 L22 36 M48 34 L42 17 M64 30 L66 12 M82 36 L95 19 M94 51 L111 39" stroke="#20251f" strokeWidth="2.3" strokeLinecap="round"/><path d="M43 72 C54 58 75 58 86 72" fill="none" stroke="#87966d" strokeWidth="2.4"/><circle cx="53" cy="63" r="3.5" fill="#20251f"/><circle cx="75" cy="63" r="3.5" fill="#20251f"/></>}
  </svg>
}

function App() {
  return <>
    <header><div className="container nav"><a className="brand" href="#top"><MothLogo/><span>Motte<small>Comic & Illustration</small></span></a><nav className="nav-links"><a href="#galerie">Galerie</a><a href="#ueber-mich">Über mich</a><a href="#igel-business">Igel Business</a><a href="#news">News</a></nav></div></header>
    <main id="top">
      <section className="hero"><div className="container hero-grid"><div><div className="kicker">Comiczeichnung · Naturbeobachtung · leise Komik</div><h1 className="serif">Motte zeichnet kleine Welten mit <span>feinem Blick</span>.</h1><p className="hero-copy">Illustrationen und Comics zwischen botanischer Studie, erzählerischer Skizze und warmherziger Alltagsbeobachtung. Für Leserinnen und Leser, die Zwischentöne, Charaktere und leise Pointen mögen.</p><div className="hero-actions"><a className="button" href="#galerie">Arbeiten ansehen</a><a className="button secondary" href="#ueber-mich">Mehr über Motte</a></div><div className="hero-meta"><div><strong>Bildsprache</strong><span>organisch, detailverliebt, ruhig und erzählerisch</span></div><div><strong>Themen</strong><span>Natur, Alltag, Innenleben und feiner Humor</span></div><div><strong>Serien</strong><span>Galerie, Igel Business und laufende Comicnotizen</span></div></div></div><aside className="plate"><div className="botanical-sheet"><div className="caption"><b>Specimen No. 07</b><br/>Motte, beobachtet zwischen Farn, Papier und Randnotizen.</div><BotanicalPlants/><MothLogo large/><div className="specimen-label">Lepidoptera · graphite, ink, digital colour</div></div></aside></div></section>
      <section id="galerie"><div className="container"><div className="section-head"><div><div className="eyebrow">Galerie</div><h2 className="serif">Ausgewählte Arbeiten und Serien.</h2></div><p className="section-note">Eine kuratierte Auswahl aus Comic-Panels, Naturstudien und erzählerischen Miniaturen. Reduziert, farbig, beobachtend.</p></div><div className="gallery-grid">{works.map(([number,size,title,text], index)=><article className={`work-card ${size}`} key={number}><span className="number">{number}</span><WorkVisual index={index}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
      <section className="about" id="ueber-mich"><div className="container about-grid"><div className="portrait-panel"><svg viewBox="0 0 420 520" aria-hidden="true"><rect x="28" y="28" width="364" height="464" rx="28" fill="#fffdf7" stroke="#20251f" strokeWidth="1.4" opacity=".65"/><path d="M91 451 C104 361 111 280 97 191 C90 143 88 98 111 58" fill="none" stroke="#4e6042" strokeWidth="2.4"/><path d="M102 238 C151 201 191 156 220 94" fill="none" stroke="#87966d" strokeWidth="1.8"/><path d="M105 302 C160 284 215 247 259 198" fill="none" stroke="#87966d" strokeWidth="1.8"/><ellipse cx="180" cy="151" rx="18" ry="64" transform="rotate(38 180 151)" fill="none" stroke="#71815e" strokeWidth="1.7"/><ellipse cx="205" cy="257" rx="18" ry="72" transform="rotate(56 205 257)" fill="none" stroke="#71815e" strokeWidth="1.7"/><circle cx="266" cy="230" r="70" fill="#f4efe2" stroke="#20251f" strokeWidth="1.6"/><path d="M216 301 C230 266 259 251 294 257 C320 262 339 281 348 307" fill="none" stroke="#20251f" strokeWidth="2.2"/><circle cx="255" cy="290" r="5" fill="#20251f"/><circle cx="306" cy="290" r="5" fill="#20251f"/><path d="M262 319 Q282 331 302 319" fill="none" stroke="#b46a55" strokeWidth="2.3"/><path d="M213 248 C233 191 310 187 343 247" fill="none" stroke="#20251f" strokeWidth="2.2"/><text x="56" y="474" fill="#686b60" fontSize="11" letterSpacing="2">ARTIST STUDY · MOTTE</text></svg></div><div className="about-card"><div className="eyebrow">Über mich</div><h2 className="serif">Zeichnen als Form der genauen Beobachtung.</h2><p>Motte entwickelt Comics und Illustrationen, die das Kleine ernst nehmen: Gesten, Blicke, Pausen, Pflanzen am Wegesrand und Figuren, die mehr fühlen, als sie sagen. Die Arbeiten verbinden erzählerische Leichtigkeit mit einer ruhigen, naturkundlich inspirierten Bildsprache.</p><p>Statt lauter Effekte stehen Linien, Rhythmus und Atmosphäre im Vordergrund. Daraus entstehen Bildwelten, die zugänglich bleiben, aber nicht beliebig wirken.</p><div className="tags"><span className="tag">Comiczeichnung</span><span className="tag">Botanische Motive</span><span className="tag">Leiser Humor</span><span className="tag">Charakterstudien</span></div></div></div></section>
      <section id="igel-business"><div className="container"><div className="section-head"><div><div className="eyebrow">Igel Business</div><h2 className="serif">Eine Comicserie über Arbeit, Würde und Stacheln.</h2></div><p className="section-note">Igel Business beobachtet Büro- und Leistungsrituale durch die Augen kleiner, ernsthafter Tiere. Trocken, warm und mit sanfter Satire.</p></div><div className="igel-grid">{['Der höfliche Ehrgeiz','Protokolle des Absurden','Sanfte Satire'].map((t,i)=><article className="igel-card" key={t}><IgelIcon type={i+1}/><h3>{t}</h3><p>{i===0?'Figuren, die funktionieren wollen – und dabei merken, dass Pausen manchmal produktiver sind als Pläne.':i===1?'Meetings, Memos und Mini-Dramen werden zu kurzen, pointierten Beobachtungen.':'Nicht zynisch, sondern aufmerksam: Igel Business nimmt Arbeitswelten ernst, ohne sie zu überhöhen.'}</p></article>)}</div></div></section>
      <section className="news" id="news"><div className="container"><div className="section-head"><div><div className="eyebrow">News</div><h2 className="serif">Aktuelles aus dem Atelier.</h2></div><p className="section-note">Neue Arbeiten, Seriennotizen und kleine Einblicke in den Prozess hinter den Zeichnungen.</p></div><div className="news-grid"><article className="news-card"><div><div className="date">Ateliernotiz</div><h3>Botanische Motive als neues visuelles System</h3><p>Die Seite arbeitet nun stärker mit feinen Linien, Herbarium-Anmutung und ruhigen Naturfarben.</p></div><a href="#galerie">Zur Galerie</a></article><article className="news-card"><div><div className="date">Serie</div><h3>Igel Business bekommt eine klarere Stimme</h3><p>Die Serie wird erwachsener positioniert: weniger niedlich, mehr beobachtende Satire.</p></div><a href="#igel-business">Zur Serie</a></article><article className="news-card"><div><div className="date">Ausblick</div><h3>Mehr Skizzen, mehr Studien, mehr Zwischentöne</h3><p>Geplant sind weitere Bildtafeln, Figurenstudien und kurze Comicsequenzen.</p></div><a href="#top">Nach oben</a></article></div></div></section>
      <section className="cta"><div className="container"><div className="cta-box"><div><div className="eyebrow">Weiterlesen</div><h2 className="serif">Mottes Welt wächst Blatt für Blatt.</h2><p>Entdecke neue Arbeiten, verfolge die Entwicklung von Igel Business und begleite Motte beim Sammeln, Zeichnen und Erzählen.</p></div><a className="button" href="#news">Neuigkeiten ansehen</a></div></div></section>
    </main>
    <footer><div className="container footer-inner"><span>© Motte – Comic & Illustration</span><span>Botanisch inspiriert · erzählerisch · warmherzig</span></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
