function Rating({ rating, onRate }) {
  const average =
    rating.count > 0 ? (rating.total / rating.count).toFixed(1) : '0.0';

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-neutral-950/90 p-4">
      <div>
        <h3 className="text-base font-bold rainbow-text">Rating Web Kelas</h3>
        <p className="text-xs text-neutral-400">Beri penilaian singkat untuk tampilan dan fitur situs.</p>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-extrabold rainbow-text">{average}</span>
        <span className="text-xs text-neutral-400">
          dari 5.0 ({rating.count} suara)
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((score) => (
          <button
            key={score}
            type="button"
            onClick={() => onRate(score)}
            className="rounded-xl border border-white/15 bg-black px-3.5 py-2 text-xs font-semibold text-white transition hover:border-amber-300 hover:text-amber-300"
          >
            {score} ★
          </button>
        ))}
      </div>
    </div>
  );
}
