function StrukturKelas({ chart, isCreator, onEditNode }) {
  return (
    <section className="space-y-4">
      <div className="text-center">
        <h2 className="text-xl font-bold rainbow-text">Struktur & Piket Kelas</h2>
        <p className="text-xs text-neutral-400">
          {isCreator
            ? 'Mode Creator aktif: klik kotak mana pun untuk mengubah jabatan, nama, atau keterangan piket.'
            : 'Susunan pengurus dan pembagian seksi piket kelas.'}
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-neutral-950/90 p-5 sm:p-7">
        <StrukturPiketChart
          chart={chart}
          isCreator={isCreator}
          onEditNode={onEditNode}
        />
      </div>
    </section>
  );
}
