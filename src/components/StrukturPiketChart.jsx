function OrgBox({ node, nodeKey, isCreator, onEditNode, compact = false }) {
  return (
    <button
      type="button"
      onClick={() => isCreator && onEditNode(nodeKey)}
      title={isCreator ? 'Klik untuk mengedit kotak ini' : node.role}
      className={`group flex w-full flex-col overflow-hidden rounded-xl border border-white/25 bg-neutral-950 text-center shadow-lg transition ${
        isCreator
          ? 'cursor-pointer hover:border-sky-400 hover:shadow-sky-500/10'
          : 'cursor-default'
      }`}
    >
      <div className="bg-black px-2 py-1.5 border-b border-white/20">
        <p className="truncate text-[10px] font-extrabold tracking-wider rainbow-text uppercase">
          {node.role}
        </p>
      </div>
      <div className={`flex flex-1 flex-col items-center justify-center bg-neutral-950 ${compact ? 'px-2 py-2.5 min-h-[62px]' : 'px-3 py-3 min-h-[72px]'}`}>
        <p className="w-full truncate text-xs font-bold text-white">
          {node.name}
        </p>
        <p className="mt-0.5 w-full truncate text-[10px] text-neutral-400">
          {node.note}
        </p>
        {isCreator && (
          <span className="mt-1 rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-medium text-sky-300 opacity-80 group-hover:opacity-100">
            Edit
          </span>
        )}
      </div>
    </button>
  );
}

function StrukturPiketChart({ chart, isCreator, onEditNode }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
      <div className="w-48 sm:w-56">
        <OrgBox node={chart.pembina} nodeKey="pembina" isCreator={isCreator} onEditNode={onEditNode} />
      </div>

      <div className="h-6 w-[2px] bg-white/40" aria-hidden="true" />

      <div className="w-48 sm:w-56">
        <OrgBox node={chart.ketua} nodeKey="ketua" isCreator={isCreator} onEditNode={onEditNode} />
      </div>

      <div className="h-5 w-[2px] bg-white/40" aria-hidden="true" />

      <div className="w-48 sm:w-56">
        <OrgBox node={chart.wakil} nodeKey="wakil" isCreator={isCreator} onEditNode={onEditNode} />
      </div>

      <div className="h-5 w-[2px] bg-white/40" aria-hidden="true" />

      <div className="w-full max-w-xl">
        <div className="mx-auto h-[2px] w-1/2 bg-white/40" aria-hidden="true" />
        <div className="grid grid-cols-2 gap-4 sm:gap-8">
          <div className="flex flex-col items-center">
            <div className="h-4 w-[2px] bg-white/40" aria-hidden="true" />
            <OrgBox
              node={chart.sekretaris1}
              nodeKey="sekretaris1"
              isCreator={isCreator}
              onEditNode={onEditNode}
            />
          </div>
          <div className="flex flex-col items-center">
            <div className="h-4 w-[2px] bg-white/40" aria-hidden="true" />
            <OrgBox
              node={chart.sekretaris2}
              nodeKey="sekretaris2"
              isCreator={isCreator}
              onEditNode={onEditNode}
            />
          </div>
        </div>
      </div>

      <div className="h-5 w-[2px] bg-white/40" aria-hidden="true" />

      <div className="w-full max-w-xl">
        <div className="mx-auto h-[2px] w-1/2 bg-white/40" aria-hidden="true" />
        <div className="grid grid-cols-2 gap-4 sm:gap-8">
          <div className="flex flex-col items-center">
            <div className="h-4 w-[2px] bg-white/40" aria-hidden="true" />
            <OrgBox
              node={chart.bendahara1}
              nodeKey="bendahara1"
              isCreator={isCreator}
              onEditNode={onEditNode}
            />
          </div>
          <div className="flex flex-col items-center">
            <div className="h-4 w-[2px] bg-white/40" aria-hidden="true" />
            <OrgBox
              node={chart.bendahara2}
              nodeKey="bendahara2"
              isCreator={isCreator}
              onEditNode={onEditNode}
            />
          </div>
        </div>
      </div>

      <div className="h-5 w-[2px] bg-white/40" aria-hidden="true" />

      <div className="w-full">
        <div className="mx-auto hidden h-[2px] w-[75%] bg-white/40 sm:block" aria-hidden="true" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="flex flex-col items-center">
            <div className="hidden h-4 w-[2px] bg-white/40 sm:block" aria-hidden="true" />
            <OrgBox
              node={chart.seksiKesehatan}
              nodeKey="seksiKesehatan"
              isCreator={isCreator}
              onEditNode={onEditNode}
              compact
            />
          </div>
          <div className="flex flex-col items-center">
            <div className="hidden h-4 w-[2px] bg-white/40 sm:block" aria-hidden="true" />
            <OrgBox
              node={chart.seksiKerohanian}
              nodeKey="seksiKerohanian"
              isCreator={isCreator}
              onEditNode={onEditNode}
              compact
            />
          </div>
          <div className="flex flex-col items-center">
            <div className="hidden h-4 w-[2px] bg-white/40 sm:block" aria-hidden="true" />
            <OrgBox
              node={chart.seksiOlahraga}
              nodeKey="seksiOlahraga"
              isCreator={isCreator}
              onEditNode={onEditNode}
              compact
            />
          </div>
          <div className="flex flex-col items-center">
            <div className="hidden h-4 w-[2px] bg-white/40 sm:block" aria-hidden="true" />
            <OrgBox
              node={chart.seksiPendidikan}
              nodeKey="seksiPendidikan"
              isCreator={isCreator}
              onEditNode={onEditNode}
              compact
            />
          </div>
        </div>
      </div>
    </div>
  );
}
