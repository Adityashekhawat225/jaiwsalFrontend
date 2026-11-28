export default function Purifier({ variant = 'classic' }) {
  return (
    <div className={`purifier purifier-${variant}`} aria-hidden="true">
      <div className="purifier-top" />
      <div className="purifier-face">
        <span className="mini-brand">
          DHANLAXMI <b>RO</b>
        </span>
        <span className="device-display">
          PURE<span>WATER, REIMAGINED</span>
          <i />
        </span>
        <div className="device-tap" />
      </div>
      <div className="purifier-base" />
      <div className="water-glass" />
    </div>
  )
}
