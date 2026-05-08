export default function AtlasLogo() {
  return (
    <div className="flex items-center gap-3">
      <img src="/atlas.png" alt="Atlas" className="h-16 w-16 rounded-full object-cover" />
      <div>
        <div className="font-display text-2xl font-medium tracking-[0.25em] text-atlas-star leading-none">
          ATLAS
        </div>
        <div className="mt-0.5 text-[9px] tracking-[0.2em] text-atlas-lavender/70">
          CARRY THE SKY
        </div>
      </div>
    </div>
  )
}
