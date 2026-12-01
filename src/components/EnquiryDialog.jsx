import Icon from './Icon.jsx'
import { phoneHref, phoneLabel, whatsappHref } from '../business.js'
import { m, useReducedMotion } from 'framer-motion'

export default function EnquiryDialog({ enquiry }) {
  const reducedMotion = useReducedMotion()
  const { subject, saved, sending, error, draft, dialogRef, close, submit, download } =
    enquiry

  return (
    <dialog
      ref={dialogRef}
      className="enquiry-dialog"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      aria-labelledby="enquiry-title"
    >
      <div className="dialog-inner">
        <button
          className="dialog-close"
          onClick={close}
          disabled={sending}
          aria-label="Close enquiry"
        >
          <Icon name="close" />
        </button>
        {saved ? (
          <m.div
            className="saved-state"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="saved-icon">
              <Icon name="check" size={30} />
            </span>
            <span className="eyebrow">THANK YOU FOR YOUR ENQUIRY</span>
            <h2 id="enquiry-title">Continue in WhatsApp</h2>
            <p role="status">Your enquiry details are ready in a WhatsApp message.</p>
            <p>
              WhatsApp has opened with your details addressed to New Jaiswal Technology.
              Tap Send in WhatsApp to deliver it. A service visit is confirmed only
              after we agree availability and charges.
            </p>
            <div className="enquiry-actions">
              <a className="button button-dark" href={`${whatsappHref}?text=${encodeURIComponent(`Hello New Jaiswal Technology,\n\nEnquiry: ${draft?.subject || ''}\nName: ${draft?.name || ''}\nMobile: ${draft?.phone || ''}\nComplete address: ${draft?.area || ''}\nDetails: ${draft?.message || 'Not provided'}`)}`} target="_blank" rel="noreferrer">
                Open WhatsApp
              </a>
              <a className="button button-outline" href={phoneHref}>
                Call {phoneLabel}
              </a>
            </div>
            <button className="text-button" onClick={download}>
              Download enquiry copy
            </button>
            <button className="text-button" onClick={close}>
              Back to exploring
            </button>
          </m.div>
        ) : (
          <>
            <span className="eyebrow">LET’S FIND YOUR WATER SOLUTION</span>
            <h2 id="enquiry-title">How can we help?</h2>
            <p className="dialog-subtitle">{subject}</p>
            <form onSubmit={submit} aria-busy={sending}>
              <div className="form-row">
                <label>
                  Your name
                  <input
                    autoFocus
                    name="name"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Full name"
                  />
                </label>
                <label>
                  Mobile number
                  <input
                    name="phone"
                    required
                    type="tel"
                    autoComplete="tel"
                    inputMode="numeric"
                    minLength={10}
                    maxLength={10}
                    pattern="[6-9][0-9]{9}"
                    title="Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9"
                    onInput={(event) => {
                      event.currentTarget.value = event.currentTarget.value.replace(/\D/g, '').slice(0, 10)
                    }}
                    placeholder="10-digit mobile number"
                  />
                </label>
              </div>
              <label>
                Complete address
                <textarea
                  name="area"
                  required
                  maxLength={500}
                  rows={3}
                  autoComplete="street-address"
                  placeholder="House / flat number, street, locality, city and PIN code"
                />
              </label>
              <label>
                A little more detail <span>(optional)</span>
                <textarea
                  name="message"
                  maxLength={1000}
                  rows={3}
                  placeholder="Purifier model, service issue, or what you’re looking for…"
                />
              </label>
              <p className="form-notice">
                Send your request directly to New Jaiswal Technology on WhatsApp.
                Your details will be pre-filled for you to review and send. A service
                visit is confirmed after availability and charges are agreed.
              </p>
              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
              <button
                className="button button-dark w-full"
                type="submit"
                disabled={sending}
              >
                {sending ? 'Sending enquiry...' : 'Send enquiry'}
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  )
}
