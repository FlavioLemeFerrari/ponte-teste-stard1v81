import { useState } from 'react'

export default function Index() {
  const [clicked, setClicked] = useState(false)

  return (
    <div className="flex flex-col items-center justify-center text-center gap-4 md:gap-6 max-w-3xl mx-auto">
      <h1 className="text-[clamp(2rem,5vw,4rem)] font-bold tracking-[0.02em] text-[#0f172a] animate-fade-in-up leading-tight">
        PONTE TESTE
      </h1>

      <span className="text-[clamp(3.5rem,10vw,7rem)] font-black tracking-[0.04em] text-[#0f172a] animate-fade-in-up [animation-delay:120ms] leading-none select-none">
        VERSAO C
      </span>

      <button
        type="button"
        onClick={() => setClicked(true)}
        className="mt-2 text-[1.125rem] font-semibold text-white bg-[#0f172a] hover:bg-[#1e293b] active:scale-[0.97] transition-all duration-200 ease-out px-12 py-4 rounded-full shadow-[0_4px_14px_rgba(15,23,42,0.15)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.25)] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#475569] focus:ring-offset-2 animate-fade-in-up [animation-delay:240ms] cursor-pointer min-h-[44px]"
      >
        Clique aqui
      </button>

      {clicked && (
        <p className="text-[1.5rem] font-bold text-[#0f172a] animate-fade-in-up mt-2">funcionou</p>
      )}
    </div>
  )
}
