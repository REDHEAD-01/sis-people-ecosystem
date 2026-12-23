import { Compass, Users, TrendingUp, Flag, type LucideIcon } from 'lucide-react'

export type PillarId = 'align' | 'connect' | 'elevate' | 'empower'

export interface Pillar {
  id: PillarId
  number: string
  name: string
  programme: string
  focus: string
  summary: string
  intro: string
  icon: LucideIcon
  accent: string
  tint: string
  objectives: { title: string; text: string }[]
  outcomes: { title: string; text: string }[]
}

export const pillars: Pillar[] = [
  {
    id: 'align',
    number: '01',
    name: 'Align',
    programme: 'Aligning Perspectives',
    focus: 'Orientation & Vision Alignment',
    summary: 'A structured three-phase journey that brings every employee into S.I.S.’s vision, values, culture and role expectations.',
    intro: 'A structured programme to onboard, align and enable employees with S.I.S.’s vision, values, culture and role expectations. It moves each person from first day familiarity to confident role readiness.',
    icon: Compass,
    accent: '#1c6b7c',
    tint: '#dcebed',
    objectives: [
      { title: 'Create a consistent welcome', text: 'Give every new joiner the same clear, well-paced introduction to the organisation and how it works.' },
      { title: 'Connect people to purpose', text: 'Build a shared understanding of S.I.S.’s purpose, vision, values and code of conduct.' },
      { title: 'Clarify roles early', text: 'Make expectations, deliverables and processes visible before habits form.' },
      { title: 'Confirm readiness', text: 'Assess capability, set initial goals and agree next development steps with the manager.' },
    ],
    outcomes: [
      { title: 'A consistent and seamless onboarding experience', text: 'A smooth start for every joiner, in every team.' },
      { title: 'Greater role clarity and early alignment', text: 'People understand what is expected and how their work contributes.' },
      { title: 'Higher readiness and engagement', text: 'Confident employees who take ownership sooner.' },
    ],
  },
  {
    id: 'connect',
    number: '02',
    name: 'Connect',
    programme: 'Inspiring Collaboration',
    focus: 'Employee Engagement',
    summary: 'A calendar of initiatives that builds relationships, celebrates people and creates a vibrant, collaborative workplace.',
    intro: 'A holistic engagement framework to build connections, foster collaboration, celebrate people and create a vibrant workplace at S.I.S.',
    icon: Users,
    accent: '#3d7354',
    tint: '#e6efe7',
    objectives: [
      { title: 'Build connections', text: 'Help people know one another beyond their immediate team.' },
      { title: 'Foster collaboration', text: 'Create regular, low-barrier occasions to work and solve problems together.' },
      { title: 'Celebrate people', text: 'Recognise wins, milestones and great work visibly and often.' },
      { title: 'Support wellbeing', text: 'Encourage an active, healthy and inclusive workplace.' },
    ],
    outcomes: [
      { title: 'Enhanced interpersonal skills', text: 'Confidence in communicating and relating across the organisation.' },
      { title: 'Stronger team connect', text: 'Trust and familiarity that carry into everyday work.' },
      { title: 'A positive and engaged workplace', text: 'A culture people want to take part in and contribute to.' },
    ],
  },
  {
    id: 'elevate',
    number: '03',
    name: 'Elevate',
    programme: 'Nurturing Growth',
    focus: 'Learning & Development',
    summary: 'Continuous learning across eight areas and six formats, extended digitally through the Learners Hub.',
    intro: 'A structured and continuous learning platform to build relevant skills, strengthen capabilities and drive organisational effectiveness.',
    icon: TrendingUp,
    accent: '#86642f',
    tint: '#efe5d9',
    objectives: [
      { title: 'Build relevant skills', text: 'Match learning to the role, the function and the work in front of people.' },
      { title: 'Strengthen consistency', text: 'Reinforce standard operating procedures and responsible workplace conduct.' },
      { title: 'Retain and share knowledge', text: 'Capture what the organisation knows and make it easy to reuse.' },
      { title: 'Make learning continuous', text: 'Blend workshops, short modules, exposure and on-the-job practice.' },
    ],
    outcomes: [
      { title: 'Upgraded capability excellence', text: 'Stronger skills where they matter for performance.' },
      { title: 'Improved work effectiveness', text: 'Better quality, consistency and confident use of tools.' },
      { title: 'A future-ready and compliant workforce', text: 'People prepared for change and clear on their obligations.' },
    ],
  },
  {
    id: 'empower',
    number: '04',
    name: 'Empower',
    programme: 'Empowering Leadership',
    focus: 'Leadership Development',
    summary: 'A leadership framework of standards, conversation, legacy and visibility, brought to life in an Action Lab.',
    intro: 'A leadership development framework that begins by understanding what leaders need, develops them through four connected stages and turns learning into action.',
    icon: Flag,
    accent: '#a04450',
    tint: '#f3e4e5',
    objectives: [
      { title: 'Set clear standards', text: 'Define the competencies and behaviours expected of leaders at S.I.S.' },
      { title: 'Learn from real challenges', text: 'Use live scenarios, peers and experts to sharpen judgement.' },
      { title: 'Pass knowledge on', text: 'Open direct channels between senior management and emerging leaders.' },
      { title: 'Grow leadership presence', text: 'Help leaders communicate their thinking with clarity and confidence.' },
    ],
    outcomes: [
      { title: 'Consistent leadership behaviour', text: 'A common language for what good leadership looks like.' },
      { title: 'A stronger leadership pipeline', text: 'Managers and future leaders prepared for wider responsibility.' },
      { title: 'Visible, measurable impact', text: 'Learning applied, reviewed and improved in real work.' },
    ],
  },
]

export const pillarById = (id: PillarId) => pillars.find((p) => p.id === id)!
