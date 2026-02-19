export function CosmicBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />

      {/* Animated orbs */}
      <div
        className="cosmic-orb-1 absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.45 0.2 270 / 0.15) 0%, transparent 70%)',
        }}
      />
      <div
        className="cosmic-orb-2 absolute -top-1/4 -right-1/4 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.4 0.18 250 / 0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="cosmic-orb-3 absolute -bottom-1/4 left-1/3 w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.4 0.15 280 / 0.1) 0%, transparent 70%)',
        }}
      />
      <div
        className="cosmic-orb-4 absolute top-1/2 -right-1/4 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.35 0.15 200 / 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  )
}
