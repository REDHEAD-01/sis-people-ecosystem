import {
  MessagesSquare, Settings, FileCheck2, Star, Laptop, ShieldCheck, LibraryBig, Lightbulb,
  Presentation, UserCog, Layers, Building2, MonitorPlay, BriefcaseBusiness,
} from 'lucide-react'

export const shelves = ['All', 'Capability', 'Compliance & Process', 'Knowledge'] as const

export const areas = [
  { name: 'Soft Skills', shelf: 'Capability', icon: MessagesSquare, detail: 'Communication, collaboration, customer centricity and workplace effectiveness.', topics: ['Communication', 'Collaboration', 'Customer centricity', 'Workplace effectiveness'] },
  { name: 'Functional Skills', shelf: 'Capability', icon: Settings, detail: 'Role-specific and domain-based capability development.', topics: ['Role-specific skills', 'Domain knowledge', 'Applied practice'] },
  { name: 'Knowledge-Assisted SOP', shelf: 'Compliance & Process', icon: FileCheck2, detail: 'Refresh key Standard Operating Procedures, with a knowledge reference, for consistency and quality.', topics: ['SOP refreshers', 'Process walkthroughs', 'Quality consistency'] },
  { name: 'Leadership Development', shelf: 'Capability', icon: Star, detail: 'Programmes for managers, future leaders and high-potential employees to build leadership and people capabilities.', topics: ['Managers', 'Future leaders', 'High-potential employees'] },
  { name: 'Software Trainings', shelf: 'Capability', icon: Laptop, detail: 'Relevant software and digital tools for role effectiveness.', topics: ['CRM', 'Project management', 'Productivity tools'] },
  { name: 'POSH', shelf: 'Compliance & Process', icon: ShieldCheck, detail: 'Prevention of Sexual Harassment at Workplace: awareness, guidelines and a safe work culture.', topics: ['Awareness', 'Guidelines', 'Safe work culture'] },
  { name: 'Knowledge Management', shelf: 'Knowledge', icon: LibraryBig, detail: 'Building systems to capture, organise, share and leverage organisational knowledge.', topics: ['Capture', 'Organise', 'Share', 'Leverage'] },
  { name: 'Collective Intelligence', shelf: 'Knowledge', icon: Lightbulb, detail: 'Encouraging collaboration, idea-sharing and problem-solving to drive better organisational decisions.', topics: ['Idea sharing', 'Joint problem-solving', 'Better decisions'] },
] as const

export const formats = [
  { name: 'Instructor-led Workshops', icon: Presentation, text: 'Facilitated sessions with discussion, practice and immediate feedback.', best: 'Behavioural skills and new concepts' },
  { name: 'Role-based Programmes', icon: UserCog, text: 'Learning paths shaped around what a particular role needs to do well.', best: 'Functional depth and role transitions' },
  { name: 'Micro Learning', icon: Layers, text: 'Short, focused modules that fit into the working day.', best: 'Refreshers and continuous habits' },
  { name: 'Study Tours & Exposure', icon: Building2, text: 'Visits and exposure to best practice and industry benchmarks.', best: 'Perspective and fresh ideas' },
  { name: 'Blended Learning', icon: MonitorPlay, text: 'A planned mix of classroom and digital learning.', best: 'Longer programmes across teams' },
  { name: 'On-the-job Learning', icon: BriefcaseBusiness, text: 'Practice on real tasks with guidance from managers and peers.', best: 'Turning knowledge into performance' },
]
