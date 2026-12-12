import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SUITS = [
  { glyph: "♠", red: false },
  { glyph: "♥", red: true },
  { glyph: "♦", red: true },
  { glyph: "♣", red: false },
];
const RANKS = ["A", "K", "Q", "J", "10", "9", "7"];

function buildHand() {
  const fraudAt = Math.floor(Math.random() * 5);
  return Array.from({ length: 5 }, (_, index) => {
    const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
    const rank = RANKS[Math.floor(Math.random() * RANKS.length)];
    return {
      id: `${Date.now()}-${index}-${rank}`,
      rank,
      glyph: suit.glyph,
      red: suit.red,
      fraud: index === fraudAt,
      flipped: false,
    };
  });
}

export default function MarkedDeck() {
  const [hand, setHand] = useState(() => buildHand());
  const [bank, setBank] = useState(1000);
  const [note, setNote] = useState("One card in this hand is a counterfeit. Flip it before the house does.");
  const [locked, setLocked] = useState(false);

  const found = useMemo(() => hand.some((card) => card.flipped && card.fraud), [hand]);

  const flip = (index) => {
    if (locked) return;
    const card = hand[index];
    if (card.flipped) return;
    const next = hand.map((item, i) => (i === index ? { ...item, flipped: true } : item));
    setHand(next);
    if (card.fraud) {
      setBank((value) => value + 500);
      setNote("Counterfeit pulled. The pit pays 500.");
      setLocked(true);
    } else {
      setBank((value) => Math.max(0, value - 100));
      setNote("Clean card. The house keeps 100.");
    }
  };

  const redeal = () => {
    setHand(buildHand());
    setLocked(false);
    setNote("Fresh shoe. One marked card is back in the hand.");
  };

  return (
    <section className="studio-card felt-table p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div>
          <span className="house-kicker">Pit game · marked shoe</span>
          <h3 className="house-title text-xl mt-1">Find the counterfeit</h3>
          <p className="text-sm text-[#e7d7b4]/80 mt-1 max-w-xl">{note}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="bankroll">
            <span>Bank</span>
            <strong>${bank.toLocaleString()}</strong>
          </div>
          <button type="button" onClick={redeal} className="redeal-btn">
            New shoe
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
        {hand.map((card, index) => (
          <button
            key={card.id}
            type="button"
            onClick={() => flip(index)}
            className="card-3d"
            aria-label={card.flipped ? `${card.rank}${card.glyph}` : "Face-down card"}
          >
            <motion.div
              className={`card-inner ${card.flipped ? "flipped" : ""}`}
              whileHover={card.flipped || locked ? undefined : { y: -8 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
            >
              <div className="card-face card-back">
                <span>RQ</span>
              </div>
              <div className={`card-face card-front ${card.red ? "is-red" : ""} ${card.fraud ? "is-fraud" : ""}`}>
                <span className="card-corner">{card.rank}{card.glyph}</span>
                <span className="card-suit">{card.glyph}</span>
                <span className="card-corner card-corner-br">{card.rank}{card.glyph}</span>
                {card.fraud && <em>MARKED</em>}
              </div>
            </motion.div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {found && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-xs tracking-[0.18em] uppercase text-[#f0d78c]"
          >
            Hand closed · dealer shows the mark
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
