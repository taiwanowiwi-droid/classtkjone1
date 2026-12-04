function ChatAnonim({ messages, onSendMessage, isCreator, onDeleteMessage }) {
  const [text, setText] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    onSendMessage({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: clean.slice(0, 300),
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    });
    setText('');
  };

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-neutral-950/90 p-4">
      <div>
        <h3 className="text-base font-bold rainbow-text">Pesan Anonim Kelas</h3>
        <p className="text-xs text-neutral-400">Kirim catatan, apresiasi, atau aspirasi secara anonim.</p>
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={300}
          placeholder="Tulis pesan anonim..."
          className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
        />
        <button
          type="submit"
          className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 whitespace-nowrap"
        >
          Kirim
        </button>
      </form>

      <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
        {messages.length === 0 ? (
          <p className="py-6 text-center text-xs text-neutral-500">Belum ada pesan anonim.</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-black/70 px-3.5 py-2.5"
            >
              <div>
                <p className="text-xs text-neutral-100">{msg.text}</p>
                <span className="text-[10px] text-neutral-500">Anonim • {msg.time}</span>
              </div>
              {isCreator && (
                <button
                  type="button"
                  onClick={() => onDeleteMessage(msg.id)}
                  className="text-[11px] text-rose-400 hover:underline"
                >
                  Hapus
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
