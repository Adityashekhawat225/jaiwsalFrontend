import Icon from '../Icon.jsx'

export default function BenefitsStrip() {
  return (
    <div className="benefits-strip">
      <div className="container grid grid-cols-2 lg:grid-cols-4">
        {[
          ['drop', 'Purity comes first', 'Water solutions for your needs'],
          ['tools', 'Care beyond the sale', 'Installation, service & support'],
          ['shield', 'A considered choice', 'Guidance that puts you first'],
          ['leaf', 'Made for your everyday', 'Home & workplace solutions'],
        ].map(([icon, title, text]) => (
          <div className="benefit" key={title}>
            <Icon name={icon} size={29} />
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
