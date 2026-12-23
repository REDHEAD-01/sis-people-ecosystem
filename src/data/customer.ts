import {
  Brain, MessagesSquare, HeartHandshake, ShieldAlert, LifeBuoy, Target, Database, ChartColumnBig,
  Presentation, UserCog, Drama, BookOpenCheck, BriefcaseBusiness, ClipboardCheck,
  Headset, Handshake, Zap, UserCheck,
} from 'lucide-react'

export const customerPath = '/elevate/customer-experience'

export const customerTitle = 'Customer Experience & Relationship Excellence'

export const customerIntro = 'A structured capability development programme designed to strengthen customer-facing professionals, enhance service delivery and build meaningful, long-term customer relationships.'

export const customerClosing = 'Building confident customer-facing professionals who deliver consistent, responsive and relationship-driven service experiences.'

export const clusters = ['Understand & connect', 'Resolve & recover', 'Own & improve'] as const

export const developmentAreas = [
  { name: 'Customer Understanding & Psychology', short: 'Psychology', cluster: clusters[0], icon: Brain, text: 'Understanding customer behaviour, expectations, decision-making patterns and service requirements.' },
  { name: 'Communication Excellence', short: 'Communication', cluster: clusters[0], icon: MessagesSquare, text: 'Developing active listening, professional communication, empathy and effective customer interaction skills.' },
  { name: 'Customer Relationship Management', short: 'Relationships', cluster: clusters[0], icon: HeartHandshake, text: 'Strengthening relationship-building, proactive follow-ups, customer engagement and retention practices.' },
  { name: 'Complaint & Grievance Management', short: 'Complaints', cluster: clusters[1], icon: ShieldAlert, text: 'Building capabilities in handling complaints, managing difficult conversations, resolving conflicts and restoring customer confidence.' },
  { name: 'Service Excellence & Recovery', short: 'Recovery', cluster: clusters[1], icon: LifeBuoy, text: 'Establishing consistent service standards, managing service gaps and delivering effective service recovery.' },
  { name: 'Customer Experience Ownership', short: 'Ownership', cluster: clusters[2], icon: Target, text: 'Encouraging accountability, timely resolution, cross-functional coordination and ownership across the customer journey.' },
  { name: 'CRM Tools & Process Management', short: 'CRM tools', cluster: clusters[2], icon: Database, text: 'Improving CRM system utilisation, customer data management, documentation, follow-up tracking and process adherence.' },
  { name: 'Customer Feedback & Insights', short: 'Feedback', cluster: clusters[2], icon: ChartColumnBig, text: 'Understanding customer feedback, identifying recurring concerns and translating insights into service improvements.' },
]

export const customerFormats = [
  { name: 'Instructor-led Workshops', icon: Presentation, text: 'Facilitated sessions with discussion, practice and feedback.' },
  { name: 'Role-based Development Programmes', icon: UserCog, text: 'Learning shaped around each customer-facing role.' },
  { name: 'Customer Interaction Simulations', icon: Headset, text: 'Practise realistic customer conversations in a safe setting.' },
  { name: 'Case Studies & Role Plays', icon: Drama, text: 'Work through real situations and try different responses.' },
  { name: 'On-the-job Learning', icon: BriefcaseBusiness, text: 'Apply skills with live customers, supported by managers and peers.' },
  { name: 'Service Quality Assessments', icon: ClipboardCheck, text: 'Review interactions against service standards to guide improvement.' },
]

export const customerOutcomes = [
  { name: 'Enhanced customer interaction skills', icon: BookOpenCheck },
  { name: 'Stronger customer relationships', icon: Handshake },
  { name: 'Improved service delivery & resolution', icon: Zap },
  { name: 'Greater customer experience ownership', icon: UserCheck },
]
