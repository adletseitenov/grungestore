// Gradient photo placeholder — the design's imagery language:
// store accent fading into near-black, always sharp-cornered.
export default function Placeholder({ accent, angle = 160, to = '#17140F', className = '', style }) {
  return (
    <div
      className={className}
      style={{ background: `linear-gradient(${angle}deg, ${accent} 0%, ${to} 130%)`, ...style }}
    />
  )
}
