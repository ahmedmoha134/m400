import { useState } from "react";
import { cn } from "./utils/cn";
import { GAMES } from "./games";
import { GAME_IDS, STAGES_PER_GAME, useProgress } from "./lib/store";
import { BigButton, IconLock, IconPlay, IconSound, IconStar, IconTrophy, ProgressBar, WordLabel } from "./components/ui";
import { isMuted, setMuted, sClick, sTransition } from "./lib/sound";

/* ============================ الشاشة الرئيسية ============================ */
export function Home({ onPlay, onProgress, onCert }: { onPlay: (id: string) => void; onProgress: () => void; onCert: () => void }) {
  const prog = useProgress();
  const [muted, setM] = useState(isMuted());
  const totalStages = GAME_IDS.length * STAGES_PER_GAME;
  const doneStages = Object.keys(prog.stars).filter((k) => prog.stars[k] > 0).length;

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-500 via-sky-700 to-teal-950">
      {/* خلفية حية */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <span className="absolute anim-floaty" style={{ right: "6%", top: "8%", fontSize: "3.4rem" }}>☁️</span>
        <span className="absolute anim-floaty" style={{ right: "78%", top: "5%", fontSize: "4rem", animationDelay: "1.2s" }}>☁️</span>
        <span className="absolute anim-floaty" style={{ right: "40%", top: "14%", fontSize: "2.6rem", animationDelay: "0.6s" }}>☁️</span>
        <span className="absolute anim-bob" style={{ right: "88%", top: "30%", fontSize: "3.4rem" }}>☀️</span>
        <span className="absolute anim-floaty opacity-40" style={{ right: "15%", top: "85%", fontSize: "3rem", animationDelay: "0.9s" }}>🌊</span>
        <span className="absolute anim-floaty opacity-40" style={{ right: "70%", top: "90%", fontSize: "3rem", animationDelay: "1.6s" }}>🌊</span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-16">
        {/* الشريط العلوي */}
        <div className="flex items-center gap-2 py-4">
          <div className="flex-1" />
          <button
            type="button"
            onClick={() => { sClick(); onProgress(); }}
            className="btn-3d bg-white/90 text-sky-700 rounded-full px-4 h-12 flex items-center gap-2 font-display font-bold shadow-[0_4px_0_rgba(0,0,0,0.25)]"
          >
            📊 تقدمي
          </button>
          <button
            type="button"
            onClick={() => { sClick(); onCert(); }}
            className="btn-3d bg-amber-400 text-amber-950 rounded-full px-4 h-12 flex items-center gap-2 font-display font-bold shadow-[0_4px_0_#b45309]"
          >
            <IconTrophy className="w-5 h-5" />
            الشهادة
          </button>
          <button
            type="button"
            onClick={() => { const m = !muted; setMuted(m); setM(m); }}
            className={cn("btn-3d rounded-full w-12 h-12 flex items-center justify-center shadow-[0_4px_0_rgba(0,0,0,0.25)]", muted ? "bg-white/30 text-white" : "bg-emerald-400 text-emerald-950")}
            aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
          >
            <IconSound on={!muted} className="w-6 h-6" />
          </button>
        </div>

        {/* الترويسة */}
        <header className="text-center mt-2">
          <div className="relative inline-block">
            <div className="absolute inset-0 rounded-full bg-amber-300/50 anim-ring" />
            <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-b from-amber-300 to-amber-500 border-8 border-amber-100 shadow-2xl flex items-center justify-center anim-bob">
              <span className="font-display font-extrabold text-6xl md:text-7xl text-amber-900">ز</span>
            </div>
            <span className="absolute -left-4 -top-2 text-3xl anim-sparkle">✨</span>
            <span className="absolute -right-5 bottom-2 text-2xl anim-sparkle" style={{ animationDelay: "0.8s" }}>✨</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl text-white drop-shadow-lg mt-4">
            مملكة حرف الزاي
          </h1>
          <p className="text-sky-100 font-bold text-lg md:text-2xl mt-2">
            عشر مغامرات مختلفة × خمس مراحل = <span className="text-amber-300 font-display">50</span> مرحلة من المرح والتعلّم!
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 flex-wrap">
            <label htmlFor="kidname" className="bg-white/15 text-white font-bold rounded-full px-4 py-2">✏️ اسمي للشهادة:</label>
            <input
              id="kidname"
              value={prog.name}
              onChange={(e) => prog.setName(e.target.value)}
              placeholder="اكتب اسمك هنا"
              className="bg-white/95 rounded-full px-5 py-2 font-display font-bold text-slate-800 text-lg outline-none border-4 border-amber-300 w-56 text-center placeholder:text-slate-400"
            />
          </div>
        </header>

        {/* شريط الحالة */}
        <div className="mt-6 bg-black/25 rounded-3xl p-4 md:p-5 border-2 border-white/20">
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6">
            <div className="flex items-center gap-2 text-amber-300 font-display font-extrabold text-xl md:text-2xl">
              <IconStar className="w-7 h-7" /> {prog.totalStars}
              <span className="text-white/70 text-sm font-bold">/ {totalStages * 3}</span>
            </div>
            <div className="flex items-center gap-2 text-white font-display font-extrabold text-xl md:text-2xl">🪙 {prog.points}</div>
            <div className="flex items-center gap-2 text-white font-display font-extrabold text-xl md:text-2xl">🎖️ {prog.gamesDone}<span className="text-white/70 text-sm font-bold">/ 10 شارات</span></div>
            <div className="flex items-center gap-2 text-white font-display font-extrabold text-xl md:text-2xl">🗺️ {doneStages}<span className="text-white/70 text-sm font-bold">/ {totalStages} مرحلة</span></div>
          </div>
          <ProgressBar value={doneStages} max={totalStages} className="mt-3 max-w-2xl mx-auto" accent="amber" />
        </div>

        {/* خريطة المغامرات */}
        <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white drop-shadow mt-10 mb-1 text-center">🗺️ خريطة المغامرات العشر</h2>
        <p className="text-center text-sky-100 font-bold mb-6">اضغط على أي مغامرة وابدأ اللعب فوراً!</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {GAMES.map((g, i) => {
            const stars = prog.gameStars(g.id);
            const done = prog.isGameDone(g.id);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => { sTransition(); onPlay(g.id); }}
                className={cn(
                  "group relative text-right rounded-3xl bg-gradient-to-br p-5 text-white shadow-xl border-b-8 border-black/25 transition-all duration-300 hover:scale-[1.04] hover:rotate-0 hover:z-10",
                  g.tile,
                  i % 3 === 0 ? "md:-rotate-1" : i % 3 === 1 ? "md:translate-y-4 rotate-1" : "md:-translate-y-1 -rotate-1"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center font-display font-extrabold text-xl border-2 border-white/50">
                    {g.order}
                  </span>
                  <span className="bg-black/25 rounded-full px-3 py-1 flex items-center gap-1 font-display font-bold text-sm">
                    <IconStar className="w-4 h-4 text-amber-300" /> {stars}/15
                  </span>
                </div>
                <div className="text-6xl md:text-7xl mt-3 anim-bob w-fit drop-shadow-lg" style={{ animationDelay: `${i * 0.25}s` }}>
                  {g.emoji}
                </div>
                <h3 className="font-display font-extrabold text-2xl md:text-[1.6rem] mt-2 drop-shadow leading-snug">{g.title}</h3>
                <p className="text-white/90 font-bold text-sm md:text-base mt-1">{g.subtitle}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl drop-shadow" title={done ? g.badge.title : "أكمل المغامرة لفتح الشارة"}>
                    {done ? g.badge.emoji : "🔒"}
                  </span>
                  <span className="bg-white text-slate-800 rounded-full px-5 py-2 font-display font-extrabold text-lg flex items-center gap-1 shadow group-hover:scale-110 transition-transform">
                    <IconPlay className="w-4 h-4" /> العب
                  </span>
                </div>
                <div className="mt-3 flex gap-1" dir="ltr">
                  {Array.from({ length: STAGES_PER_GAME }, (_, s) => (
                    <span key={s} className={cn("h-2 flex-1 rounded-full", prog.stageStars(g.id, s) > 0 ? "bg-white" : "bg-black/25")} />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <footer className="mt-12 text-center text-sky-100/90 font-bold text-sm md:text-base bg-black/20 rounded-2xl p-4 max-w-3xl mx-auto">
          👨‍👩‍👧 للأهل: لعبة تعليمية لتعرّف حرف الزاي وتمييزه في بداية الكلمة ووسطها ونهايتها — بدون أي نطق صوتي، بمؤثرات موسيقية لطيفة يمكن كتمها.
          <WordLabel word="زرافة" className="mx-1 text-amber-300" /> · <WordLabel word="ميزان" className="mx-1 text-amber-300" /> · <WordLabel word="كنز" className="mx-1 text-amber-300" />
        </footer>
      </div>
    </div>
  );
}

/* ============================ شاشة التقدم ============================ */
export function ProgressScreen({ onBack }: { onBack: () => void }) {
  const prog = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const totalStages = GAME_IDS.length * STAGES_PER_GAME;
  const doneStages = Object.keys(prog.stars).filter((k) => prog.stars[k] > 0).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-700 via-teal-900 to-slate-950">
      <div className="max-w-4xl mx-auto px-4 py-6 pb-16">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => { sClick(); onBack(); }} className="btn-3d bg-white/90 text-teal-700 rounded-full px-5 h-12 font-display font-bold shadow-[0_4px_0_rgba(0,0,0,0.25)]">
            🗺️ الخريطة
          </button>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white drop-shadow">📊 تقدمي في المغامرات</h1>
        </div>

        <div className="mt-5 bg-black/25 rounded-3xl p-5 border-2 border-white/20">
          <div className="flex flex-wrap gap-4 justify-center font-display font-extrabold text-xl text-white">
            <span className="flex items-center gap-1 text-amber-300"><IconStar className="w-6 h-6" /> {prog.totalStars} / {totalStages * 3}</span>
            <span>🪙 {prog.points} نقطة</span>
            <span>🎖️ {prog.gamesDone} / 10 شارات</span>
            <span>🗺️ {doneStages} / {totalStages} مرحلة</span>
          </div>
          <ProgressBar value={doneStages} max={totalStages} className="mt-3" accent="amber" />
        </div>

        <div className="mt-6 space-y-3">
          {GAMES.map((g) => (
            <div key={g.id} className="bg-white/95 rounded-3xl p-4 shadow-lg border-b-4 border-black/10 flex flex-wrap items-center gap-3">
              <span className={cn("w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl shadow", g.tile)}>{g.emoji}</span>
              <div className="flex-1 min-w-40">
                <div className="font-display font-extrabold text-lg text-slate-800">{g.title}</div>
                <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                  <IconStar className="w-4 h-4" /> {prog.gameStars(g.id)} / 15
                  {prog.isGameDone(g.id) && <span className="ms-2 text-emerald-600">✅ مكتملة — {g.badge.emoji} {g.badge.title}</span>}
                </div>
              </div>
              <div className="flex gap-2" dir="ltr">
                {Array.from({ length: STAGES_PER_GAME }, (_, s) => {
                  const st = prog.stageStars(g.id, s);
                  return (
                    <div key={s} className={cn("w-11 h-11 rounded-xl flex flex-col items-center justify-center border-2", st > 0 ? "bg-amber-100 border-amber-300" : "bg-slate-100 border-slate-200")} title={`المرحلة ${s + 1}`}>
                      {st > 0 ? (
                        <div className="flex" dir="ltr">
                          {[0, 1, 2].map((i) => (
                            <IconStar key={i} className={cn("w-3 h-3", i < st ? "text-amber-500" : "text-slate-300")} />
                          ))}
                        </div>
                      ) : (
                        <span className="text-slate-400 font-bold text-xs">{s + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <h2 className="font-display font-extrabold text-2xl text-white drop-shadow mt-8 mb-3">🎖️ شارات الإنجاز</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {GAMES.map((g) => {
            const done = prog.isGameDone(g.id);
            return (
              <div key={g.id} className={cn("rounded-2xl p-3 text-center border-4", done ? "bg-amber-50 border-amber-300" : "bg-white/10 border-white/15")}>
                <div className={cn("text-4xl", done ? "anim-bob" : "grayscale opacity-50")}>{done ? g.badge.emoji : "🔒"}</div>
                <div className={cn("font-display font-bold text-sm mt-1", done ? "text-amber-700" : "text-white/60")}>{g.badge.title}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          {prog.allDone ? (
            <BigButton accent="amber" onClick={onBack}>🏆 استلم شهادتك من الشاشة الرئيسية</BigButton>
          ) : (
            <div className="bg-black/25 text-white font-bold rounded-full px-6 py-3 flex items-center gap-2">
              <IconLock className="w-5 h-5 text-amber-300" />
              أكمل المغامرات العشر لتحصل على شهادة الإنجاز الذهبية!
            </div>
          )}
          <button
            type="button"
            onClick={() => { sClick(); if (confirmReset) { prog.resetAll(); setConfirmReset(false); } else setConfirmReset(true); }}
            className={cn("btn-3d rounded-full px-5 h-12 font-display font-bold shadow-[0_4px_0_rgba(0,0,0,0.25)]", confirmReset ? "bg-red-500 text-white" : "bg-white/20 text-white/80")}
          >
            {confirmReset ? "⚠️ متأكد؟ اضغط مرة أخرى للمسح" : "🧹 بدء التقدم من جديد"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================ شهادة الإنجاز ============================ */
export function Certificate({ onBack }: { onBack: () => void }) {
  const prog = useProgress();
  const today = new Date().toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });

  if (!prog.allDone) {
    const totalStages = GAME_IDS.length * STAGES_PER_GAME;
    const doneStages = Object.keys(prog.stars).filter((k) => prog.stars[k] > 0).length;
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-800 to-slate-950 flex items-center justify-center p-4">
        <div className="bg-white/95 rounded-3xl shadow-2xl max-w-md w-full p-8 text-center border-8 border-slate-300">
          <div className="text-6xl anim-wobble">🔒</div>
          <h1 className="font-display font-extrabold text-3xl text-slate-800 mt-3">الشهادة ما زالت مقفلة!</h1>
          <p className="text-slate-600 font-bold text-lg mt-2">أكمل المغامرات العشر كلها لتفتح شهادة الإنجاز الذهبية.</p>
          <div className="mt-4">
            <ProgressBar value={prog.gamesDone} max={GAME_IDS.length} accent="amber" />
            <div className="font-display font-bold text-slate-500 mt-2">{prog.gamesDone} / 10 مغامرات — {doneStages} / {totalStages} مرحلة</div>
          </div>
          <div className="mt-6"><BigButton accent="sky" onClick={onBack}>🗺️ العودة للمغامرات</BigButton></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-600 via-amber-800 to-slate-950 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="relative bg-gradient-to-b from-amber-50 to-orange-50 rounded-3xl border-[10px] border-amber-400 shadow-2xl p-6 md:p-10 text-center overflow-hidden">
          <div className="absolute inset-3 border-4 border-dashed border-amber-300 rounded-2xl pointer-events-none" />
          <span className="absolute top-4 right-6 text-3xl anim-sparkle">✨</span>
          <span className="absolute top-4 left-6 text-3xl anim-sparkle" style={{ animationDelay: "0.7s" }}>✨</span>

          <div className="relative w-24 h-24 mx-auto rounded-full bg-gradient-to-b from-amber-300 to-amber-500 border-8 border-amber-200 shadow-xl flex items-center justify-center anim-bob">
            <span className="font-display font-extrabold text-5xl text-amber-900">ز</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-amber-700 mt-3">شهادة إنجاز</h1>
          <div className="font-display font-bold text-xl text-amber-600">مملكة حرف الزاي</div>

          <p className="mt-5 text-slate-600 font-bold text-lg">تُمنح هذه الشهادة بكل فخر إلى البطل الصغير</p>
          <div className="font-display font-extrabold text-3xl md:text-4xl text-slate-800 mt-1 border-b-4 border-amber-300 inline-block px-8 pb-1">
            {prog.name.trim() || "بطل مملكة الزاي"}
          </div>
          <p className="mt-4 text-slate-600 font-bold text-lg leading-relaxed">
            لإتمامه جميع المغامرات العشر — خمسين مرحلة تفاعلية — وتعلّمه حرف الزاي
            <WordLabel word=" (ز) " className="text-amber-600 text-xl" />
            في بداية الكلمة ووسطها ونهايتها.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3 font-display font-extrabold text-lg">
            <span className="bg-amber-100 text-amber-700 rounded-full px-4 py-2 flex items-center gap-1"><IconStar className="w-5 h-5" /> {prog.totalStars} / 150 نجمة</span>
            <span className="bg-amber-100 text-amber-700 rounded-full px-4 py-2">🪙 {prog.points} نقطة</span>
            <span className="bg-amber-100 text-amber-700 rounded-full px-4 py-2">🎖️ 10 شارات</span>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {GAMES.map((g) => (
              <span key={g.id} className="w-12 h-12 rounded-full bg-white border-4 border-amber-200 flex items-center justify-center text-2xl shadow anim-pop" style={{ animationDelay: `${g.order * 0.08}s` }}>
                {g.badge.emoji}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-end justify-between text-slate-500 font-bold">
            <div className="text-right">
              <div className="font-display font-extrabold text-2xl text-amber-600">🏆</div>
              <div className="text-sm">ختم مملكة الزاي</div>
            </div>
            <div className="text-sm">{today}</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <BigButton accent="amber" onClick={() => window.print()}>🖨️ اطبع الشهادة</BigButton>
          <BigButton accent="emerald" onClick={onBack}>🗺️ العودة للمغامرات</BigButton>
        </div>
      </div>
    </div>
  );
}
