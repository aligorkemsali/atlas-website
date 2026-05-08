import { useMemo } from 'react'

/**
 * ATLAS atmosferik arkaplan.
 * - Rastgele konumlu, parıldayan yıldızlar
 * - Alt kısımda gezegen silueti
 * - Arkada gökyüzünü taşıyan titan ATLAS silueti (barely visible)
 */
export default function StarryBackground() {
  // Yıldızları render başında bir kez üret, sonradan değişmesin
  const stars = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 70, // Üst %70'te yıldızlar
        size: Math.random() * 1.5 + 0.3,
        delay: Math.random() * 3,
        duration: Math.random() * 2 + 2,
      })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* Üstten alta gradient atmosfer */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(61, 36, 102, 0.4) 0%, rgba(26, 15, 51, 0.2) 40%, transparent 100%)',
        }}
      />

      {/* Yıldızlar */}
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-atlas-mist animate-twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {/* Alt kısımda gezegen silueti */}
      <svg
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        width="120%"
        height="60%"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMax slice"
        style={{ opacity: 0.6 }}
      >
        <defs>
          <radialGradient id="planetGlow" cx="50%" cy="100%" r="60%">
            <stop offset="0%" stopColor="#4a2d7a" stopOpacity="0.3" />
            <stop offset="60%" stopColor="#2a1a4a" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0a0614" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="600" cy="700" rx="700" ry="200" fill="url(#planetGlow)" />
        <ellipse cx="600" cy="650" rx="500" ry="80" fill="#1a0f33" opacity="0.5" />
        <ellipse cx="600" cy="640" rx="500" ry="80" fill="none" stroke="#3d2466" strokeWidth="1" opacity="0.3" />
      </svg>

      {/* Arkada ATLAS Titan silueti — gökyüzünü taşıyor */}
      <svg
        className="absolute left-1/2 -translate-x-1/2"
        style={{ bottom: '8%', opacity: 0.08 }}
        width="400"
        height="500"
        viewBox="-200 -500 400 500"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* Gökyüzü küresi (taşıdığı) */}
        <ellipse cx="0" cy="-380" rx="160" ry="40" fill="#3d2466" />
        <ellipse cx="0" cy="-380" rx="160" ry="40" fill="none" stroke="#a78bfa" strokeWidth="1" opacity="0.5" />
        <path d="M -160,-380 Q 0,-440 160,-380" fill="none" stroke="#a78bfa" strokeWidth="0.8" opacity="0.4" />

        {/* Titan başı */}
        <ellipse cx="0" cy="-310" rx="22" ry="26" fill="#3d2466" />

        {/* Omuzlar ve gövde */}
        <path
          d="M -50,-280 Q -55,-240 -45,-200 L -45,-100 Q -40,-80 -25,-70 L 25,-70 Q 40,-80 45,-100 L 45,-200 Q 55,-240 50,-280 Q 35,-295 0,-295 Q -35,-295 -50,-280 Z"
          fill="#3d2466"
        />

        {/* Sol kol — yukarı kaldırılmış */}
        <path
          d="M -52,-270 Q -90,-300 -120,-340 Q -130,-360 -125,-380"
          stroke="#3d2466"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />

        {/* Sağ kol — yukarı kaldırılmış */}
        <path
          d="M 52,-270 Q 90,-300 120,-340 Q 130,-360 125,-380"
          stroke="#3d2466"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />

        {/* Bacaklar */}
        <path d="M -20,-70 Q -25,-30 -30,10 L -25,30" stroke="#3d2466" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M 20,-70 Q 25,-30 30,10 L 25,30" stroke="#3d2466" strokeWidth="14" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  )
}
