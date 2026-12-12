import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleHelp, Dices, Sparkles } from "lucide-react";

export default function CasinoMiniGame({ rows = [] }) {
  const [hand, setHand] = useState(null);
  const [score, setScore] = useState(0);
  const deal = () => {
    if (!rows.length) return;
    const row = rows[Math.floor(Math.random() * rows.length)];
    setHand({ fraud: row.y_true === 1, id: row.transaction_idx, faceUp: false });
  };
  const guess = (fraud) => {
    if (!hand || hand.faceUp) return;
    const correct = fraud === hand.fraud;
    setScore((value) => Math.max(0, value + (correct ? 1 : -1)));
    setHand((value) => ({ ...value, faceUp: true, correct }));
  };

  return (
    <section className="studio-card mini-game p-5" aria-label="Fraud or fair mini game">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><span className="house-kicker">Pit break · training shoe</span><h3 className="text-lg text-white mt-1">Fraud or Fair?</h3><p className="text-xs text-slate-400 mt-1">Read a sampled review case, place your call, and reveal the true label.</p></div>
        <div className="bankroll"><span>Right calls</span><strong>{score}</strong></div>
      </div>
      <div className="mini-game-table mt-4">
        <AnimatePresence mode="wait">
          {!hand ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mini-game-prompt"><Dices className="w-5 h-5"/><span>Deal a transaction from the review queue</span></motion.div>
          ) : (
            <motion.div key={hand.id} initial={{ opacity: 0, y: 14, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} className="mini-game-hand">
              <motion.div className={`mini-game-card ${hand.faceUp ? "face-up" : ""}`} animate={{ rotateY: hand.faceUp ? 180 : 0 }} transition={{ duration: 0.55 }}>
                {hand.faceUp ? <span>{hand.fraud ? "FRAUD" : "LEGIT"}</span> : <><CircleHelp className="w-7 h-7"/><small>CASE #{hand.id}</small></>}
              </motion.div>
              {hand.faceUp && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className={hand.correct ? "text-emerald-300" : "text-rose-300"}>{hand.correct ? "Good read · +1" : "Wrong call · −1"}</motion.span>}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mini-game-actions">
          <button type="button" onClick={() => guess(true)} disabled={!hand || hand.faceUp}>♠ Call fraud</button>
          <button type="button" onClick={() => guess(false)} disabled={!hand || hand.faceUp}>♦ Call fair</button>
          <button type="button" onClick={deal} disabled={!rows.length}><Sparkles className="w-3.5 h-3.5"/> {hand?.faceUp ? "Deal next" : "Deal case"}</button>
        </div>
      </div>
      {!rows.length && <p className="text-[11px] text-amber-200 mt-2">The shoe is waiting for review rows to load.</p>}
    </section>
  );
}
