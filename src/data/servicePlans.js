export const servicePlans = [
  {
    id: 'service', path: '/ro-service-jaipur/', title: 'RO Service', icon: 'filter',
    price: '₹199', unit: 'one-time', tag: 'PREVENTIVE CARE',
    description: 'Routine care for your water purifier, right at your doorstep in Jaipur.',
    summary: 'Complete routine RO maintenance',
    includes: ['Full RO inspection', 'Filter cleaning', 'TDS and water-flow check', 'Leakage inspection', 'Membrane performance check', 'Basic purifier cleaning'],
  },
  {
    id: 'repair', path: '/ro-repair-jaipur/', title: 'RO Repair', icon: 'tools',
    price: '₹199', unit: 'visit', tag: 'EXPERT DIAGNOSIS',
    description: 'Get help with leaks, low flow, unusual noise, pump faults and other purifier problems.',
    summary: 'Expert diagnosis and repair visit',
    includes: ['Technician visit and fault diagnosis', 'Clear repair estimate before work', 'Discussion of applicable support terms'],
  },
  {
    id: 'installation', path: '/ro-installation-jaipur/', title: 'RO Installation', icon: 'home',
    price: '₹349', unit: 'visit', tag: 'READY FROM DAY ONE',
    description: 'Set up your purifier with secure mounting, connection checks and a basic operation handover.',
    summary: 'Neat setup at your water point',
    includes: ['Wall mounting at an existing point', 'Inlet and outlet connection check', 'Basic operation handover'],
  },
  {
    id: 'uninstallation', path: '/ro-uninstallation-jaipur/', title: 'RO Uninstallation', icon: 'tools',
    price: '₹199', unit: 'visit', tag: 'CAREFUL REMOVAL',
    description: 'Moving home or replacing your purifier? Arrange careful disconnection and removal.',
    summary: 'Safe, careful purifier removal',
    includes: ['Safe water and power disconnection', 'Careful purifier removal', 'Area left tidy after the visit'],
  },
  {
    id: 'amc-plan', path: '/ro-amc-jaipur/', title: 'RO AMC Plan', icon: 'refresh',
    price: '₹2,499–₹4,999', unit: 'year', tag: 'ANNUAL CARE',
    description: 'Plan ahead with scheduled maintenance, filter care and priority doorstep support.',
    summary: 'Annual maintenance pricing varies by RO model',
    includes: ['3–4 service visits per year', 'Filter cleaning and replacement as per selected plan', 'Priority doorstep support'],
  },
]

export function serviceEnquirySubject(plan) {
  return `${plan.title} — ${plan.price} / ${plan.unit}`
}
