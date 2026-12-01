export default function Icon({ name, size = 22, ...props }) {
  const paths = {
    drop: <path d="M12 3C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-12Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    tools: (
      <>
        <path d="M15 3a6 6 0 0 0-6 8L3 17a3 3 0 0 0 4 4l6-6a6 6 0 0 0 8-6l-4 2-4-4 2-4Z" />
      </>
    ),
    home: (
      <>
        <path d="m3 10 9-7 9 7v11H3V10Z" />
        <path d="M9 21v-8h6v8" />
      </>
    ),
    refresh: (
      <>
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 3C8 2 3 8 5 15s16 7 15-12Z" />
        <path d="M3 21 15 9" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    chat: (
      <>
        <path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.8L3 21l1.3-4.7a9 9 0 1 1 16.7-4.8Z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </>
    ),
    filter: <path d="M4 4h16l-6 8v7l-4 2v-9L4 4Z" />,
    phone: (
      <path d="m6 3 4 4-2 3a15 15 0 0 0 6 6l3-2 4 4-2 3C10 22 2 14 3 5l3-2Z" />
    ),
    'phone-ringing': (
      <>
        <path fill="currentColor" stroke="none" d="M5.2 3.5a1.6 1.6 0 0 1 2.3.1l3 3.4a1.6 1.6 0 0 1 0 2.1L9 10.8a12.3 12.3 0 0 0 4.2 4.2l1.7-1.5a1.6 1.6 0 0 1 2.1 0l3.4 3a1.6 1.6 0 0 1 .1 2.3l-1.3 1.4c-.7.7-1.7 1-2.7.8A18.1 18.1 0 0 1 3 7.5c-.2-1 .1-2 .8-2.7Z" />
        <path d="M14 3a8 8 0 0 1 7 7m-7-3a4 4 0 0 1 3 3" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20.2l1.3-4.7a8.5 8.5 0 1 1 16.2-4Z" />
        <path fill="currentColor" strokeWidth=".5" d="m8 7.5 1.7 2-1 1.5a9 9 0 0 0 3.8 3.8l1.5-1 2 1.7c-.4 1.2-1.2 1.8-2.4 1.5-3.5-.8-6.3-3.6-7.1-7.1-.3-1.2.3-2 1.5-2.4Z" />
      </>
    ),
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] || paths.drop}
    </svg>
  )
}
