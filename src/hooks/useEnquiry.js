import { useRef, useState } from 'react'
import useAnimatedDialog from '../motion/useAnimatedDialog.js'
import { whatsappHref, business } from '../business.js'

export default function useEnquiry() {
  const [enquiry, setEnquiry] = useState(null)
  const [saved, setSaved] = useState(false)
  const [sending, setSending] = useState(false)
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState('')
  const dialogRef = useRef(null)
  useAnimatedDialog(dialogRef, Boolean(enquiry))

  function openEnquiry(subject = 'RO sales enquiry') {
    setSaved(false)
    setDraft(null)
    setError('')
    setEnquiry(subject)
  }

  function closeEnquiry() {
    if (sending) return
    setEnquiry(null)
  }
  async function submitEnquiry(event) {
    event.preventDefault()
    if (sending) return
    const values = Object.fromEntries(new FormData(event.currentTarget))
    if (!/^[6-9]\d{9}$/.test(values.phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }
    setError('')
    const record = { ...values, subject: enquiry, createdAt: new Date().toISOString() }
    const message = [
      `Hello ${business.name},`,
      '',
      `Enquiry: ${record.subject}`,
      `Name: ${record.name}`,
      `Mobile: ${record.phone}`,
      `Complete address: ${record.area}`,
      `Details: ${record.message || 'Not provided'}`,
    ].join('\n')
    const whatsappUrl = `${whatsappHref}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setDraft(record)
    setSaved(true)
  }
  function downloadEnquiry() {
    const record = draft
    if (!record) return
    const file = new Blob(
      [
        `New Jaiswal Technology — Enquiry\n\nService: ${record.subject}\nName: ${record.name}\nPhone: ${record.phone}\nComplete address: ${record.area}\nDetails: ${record.message || 'Not provided'}\n`,
      ],
      { type: 'text/plain;charset=utf-8' },
    )
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'new-jaiswal-technology-enquiry.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  return {
    subject: enquiry,
    saved,
    sending,
    error,
    dialogRef,
    open: openEnquiry,
    close: closeEnquiry,
    submit: submitEnquiry,
    download: downloadEnquiry,
  }
}
