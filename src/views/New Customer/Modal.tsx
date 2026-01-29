export function Modal({ title, children, onClose, className }: any) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className={className}>
        <div className="flex justify-between mb-8">
          <h2 className="text-[#105399] text-2xl font-normal font-Poppins">{title}</h2>
          <button onClick={onClose} className="w-8 h-8 font-extrabold">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
