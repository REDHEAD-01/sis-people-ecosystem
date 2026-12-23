import { ShieldCheck, MessagesSquare, Landmark, Megaphone, FlaskConical } from 'lucide-react'

export const stages = [
  {
    number: '01',
    title: 'Leadership Standards',
    line: 'Define what good leadership looks like.',
    icon: ShieldCheck,
    items: [
      { name: 'Focused learning on key leadership competencies', detail: 'Targeted learning on the competencies that matter most for leaders here.' },
      { name: 'Experiential learning through real-life scenarios', detail: 'Practise decisions in situations drawn from actual work.' },
      { name: 'Mentorship and coaching', detail: 'One-to-one guidance to reflect, stretch and grow.' },
      { name: 'Individual development plans', detail: 'A personal plan with strengths, gaps, actions and review points.' },
      { name: 'Leadership standards and behavioural expectations', detail: 'A shared statement of how leaders are expected to act.' },
    ],
  },
  {
    number: '02',
    title: 'Leadership Conversation',
    line: 'Learn through dialogue on real challenges.',
    icon: MessagesSquare,
    items: [
      { name: 'Real leadership challenges', detail: 'Bring current dilemmas into a structured discussion.' },
      { name: 'Best leadership practices', detail: 'Examine what works and why.' },
      { name: 'Peer learning and collaboration', detail: 'Leaders learn from one another’s experience.' },
      { name: 'Guest expert sessions', detail: 'Outside perspectives from experienced practitioners.' },
      { name: 'Internal and external case studies', detail: 'Analyse decisions from within S.I.S. and beyond.' },
      { name: 'Panel discussions', detail: 'Several viewpoints on one leadership question.' },
    ],
  },
  {
    number: '03',
    title: 'Leadership Legacy',
    line: 'Pass knowledge from those who lead.',
    icon: Landmark,
    items: [
      { name: 'Ask Me Anything Series', detail: 'Open question sessions with senior leaders.' },
      { name: 'Coffee with MD', detail: 'Informal small-group conversations with the Managing Director.' },
      { name: 'MD Circle', detail: 'A recurring forum for deeper dialogue with the Managing Director.' },
      { name: 'Behind the Decision', detail: 'Leaders walk through how an important decision was made.' },
      { name: 'Knowledge sharing with management', detail: 'A two-way exchange of insight with the management team.' },
    ],
  },
  {
    number: '04',
    title: 'Leadership Visibility',
    line: 'Build a voice and a professional presence.',
    icon: Megaphone,
    items: [
      { name: 'Podcasts', detail: 'Leaders share experiences in conversation format.' },
      { name: 'Personal branding', detail: 'Clarify what you stand for and how you show it.' },
      { name: 'Thought leadership content', detail: 'Articles and posts that contribute a point of view.' },
      { name: 'Storytelling and communication', detail: 'Make ideas clear, memorable and persuasive.' },
      { name: 'Sharing insights and learning', detail: 'Make what you learn useful to others.' },
      { name: 'Building a professional presence', detail: 'Show up consistently, inside and outside the organisation.' },
    ],
  },
  {
    number: '05',
    title: 'Action Lab',
    line: 'Turn learning into measurable action.',
    icon: FlaskConical,
    items: [
      { name: 'Apply learning in real situations', detail: 'Choose a live challenge and put new approaches to work.' },
      { name: 'Reflect, review and refine', detail: 'Look at what happened and adjust the approach.' },
      { name: 'Share learnings and inspire others', detail: 'Present outcomes so others can build on them.' },
      { name: 'Measure impact and improve continuously', detail: 'Track agreed indicators and set the next action.' },
    ],
  },
]

export const understanding = [
  { name: 'Stakeholder discussions', text: 'Conversations with management and stakeholders on where leadership matters most.' },
  { name: 'Needs identification', text: 'Name the capability and behaviour gaps, by role and level.' },
  { name: 'Priority setting', text: 'Agree the focus areas that shape the four stages that follow.' },
]
