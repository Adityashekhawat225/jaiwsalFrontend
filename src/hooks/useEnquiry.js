import { useEffect, useRef, useState } from 'react'
import useAnimatedDialog from '../motion/useAnimatedDialog.js'
import { enquiryUrl } from '../api.js'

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

  useEffect(() => {
    if (!saved || !enquiry) return

    const redirectTimer = window.setTimeout(() => {
      dialogRef.current?.close()
      window.location.assign('/')
    }, 3000)

    return () => window.clearTimeout(redirectTimer)
  }, [saved, enquiry])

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
    setSending(true)
    setError('')
    try {
      const record = {
        ...values,
        subject: enquiry,
        createdAt: new Date().toISOString(),
      }
      const response = await fetch(enquiryUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(60000),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok)
        throw new Error(
          result?.error ||
            'We could not send your enquiry. Please try again or call us.',
        )
      setDraft(record)
      setSaved(true)
      setError('')
    } catch (failure) {
      setError(
        failure instanceof TypeError || failure.name === 'TimeoutError'
          ? 'Unable to confirm delivery. Please check your connection or call us before retrying.'
          : failure.message,
      )
    } finally {
      setSending(false)
    }
  }
  function downloadEnquiry() {
    const record = draft
    if (!record) return
    const file = new Blob(
      [
        `Dhanlaxmi RO — Enquiry\n\nService: ${record.subject}\nName: ${record.name}\nPhone: ${record.phone}\nComplete address: ${record.area}\nDetails: ${record.message || 'Not provided'}\n`,
      ],
      { type: 'text/plain;charset=utf-8' },
    )
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'dhanlaxmi-ro-enquiry.txt'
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
