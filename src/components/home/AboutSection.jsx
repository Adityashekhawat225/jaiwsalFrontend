import Icon from '../Icon.jsx'

export default function AboutSection({ onEnquiry }) {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-art">
          <div className="water-rings">
            <Icon name="drop" size={92} />
          </div>
          <span className="about-art-caption">
            IT’S MORE THAN WATER.
            <br />
            <b>It’s your everyday.</b>
          </span>
          <span className="art-bottom">THE DHANLAXMI RO PROMISE</span>
        </div>
        <div className="about-copy">
          <span className="eyebrow">LOCAL GUIDANCE. PROFESSIONAL CARE.</span>
          <h2>
            Your RO requirements.
            <br />
            Our focused approach.
          </h2>
          <p>
            New Jaiswal Technology focuses on water purifier sales, service and repair
            enquiries in Jaipur. From choosing a new unit to maintaining an
            existing system, the conversation starts with your requirements and
            a clearly agreed scope.
          </p>
          <div className="about-points">
            {[
              [
                'Guidance that starts with you',
                'Your water source, your space, your needs. That’s where our conversation begins.',
              ],
              [
                'Support through the whole journey',
                'From finding a purifier to installation and ongoing maintenance.',
              ],
              [
                'Clarity at every step',
                'Discuss the available options, service scope and cost before you decide.',
              ],
            ].map(([title, text]) => (
              <div key={title}>
                <span>
                  <Icon name="check" size={17} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            className="button button-dark"
            onClick={() => onEnquiry('Help choosing a water purifier')}
          >
            Find your water solution
          </button>
        </div>
      </div>
    </section>
  )
}
