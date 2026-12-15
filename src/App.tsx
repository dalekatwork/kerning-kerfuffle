import { useEffect, useMemo, useState } from "react";
import { ARTICLES } from "./articles";
import { breakLines, stretch } from "./layout";

const FONT = "17px Georgia, serif";
const LEADING = 24;
const BOX_LINES = 18;

const canvas = document.createElement("canvas").getContext("2d")!;
canvas.font = FONT;
const measure = (s: string) => canvas.measureText(s).width;

export default function App() {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * ARTICLES.length));
  const [column, setColumn] = useState(320);
  const [justify, setJustify] = useState(true);
  const [, setFontsReady] = useState(false);
  useEffect(() => void document.fonts.ready.then(() => setFontsReady(true)), []);

  const article = ARTICLES[index];
  const lines = useMemo(() => breakLines(article.body, measure, column), [article, column]);
  const loose = justify ? lines.filter((l) => stretch(l, measure, column) > 2).length : 0;
  const fits = lines.length <= BOX_LINES;

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-bold">Kerning Kerfuffle</h1>
      <p className="mb-4 text-stone-600">It's ten to press time. Fit the story into its box, and keep the type looking decent.</p>
      <div className="mb-4 flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2">
          Column {column}px
          <input type="range" min={200} max={460} value={column} onChange={(e) => setColumn(Number(e.target.value))} />
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={justify} onChange={(e) => setJustify(e.target.checked)} /> Justify
        </label>
        <button onClick={() => setIndex(Math.floor(Math.random() * ARTICLES.length))} className="rounded border border-stone-500 px-3 py-1">
          New story
        </button>
      </div>
      <div className="flex flex-wrap gap-8">
        <article className="relative bg-white p-4 shadow" style={{ width: column + 32 }}>
          <h2 className="mb-2 font-serif text-xl leading-tight font-bold">{article.head}</h2>
          <div className="relative" style={{ font: FONT, lineHeight: `${LEADING}px` }}>
            <div className="pointer-events-none absolute inset-x-0 top-0 border-2 border-dashed border-sky-400" style={{ height: BOX_LINES * LEADING }} />
            {lines.map((l, i) => {
              const s = justify ? stretch(l, measure, column) : 1;
              return (
                <div
                  key={i}
                  className={`whitespace-pre ${s > 2 ? "bg-rose-100" : ""} ${i >= BOX_LINES ? "text-rose-600" : ""}`}
                  style={{ width: column, wordSpacing: justify && !l.last ? `${(s - 1) * measure(" ")}px` : undefined }}
                >
                  {l.words.join(" ")}
                </div>
              );
            })}
          </div>
        </article>
        <aside className="space-y-1 font-mono text-sm">
          <p>Lines: {lines.length} of {BOX_LINES}</p>
          <p>Loose lines: {loose}</p>
          <p className={fits ? "text-emerald-700" : "text-rose-700"}>{fits ? "Fits the box." : `Overset by ${lines.length - BOX_LINES} lines.`}</p>
        </aside>
      </div>
    </main>
  );
}
