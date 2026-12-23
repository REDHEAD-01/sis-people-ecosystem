import { UsersRound, Target, BarChart3 } from 'lucide-react'

export const phases = [
  {
    title: 'Onboard & Integrate',
    tagline: 'Get familiar. Feel at home.',
    icon: UsersRound,
    components: [
      { name: 'Organisation Overview', detail: 'How S.I.S. is structured, what it does and where each team fits.' },
      { name: 'Our Purpose, Vision & Values', detail: 'What the organisation stands for and where it is heading.' },
      { name: 'Policies & Processes', detail: 'The policies and everyday processes every employee needs to know.' },
      { name: 'Roles & Responsibilities', detail: 'A clear view of the role and the people it works with.' },
      { name: 'Code of Conduct', detail: 'The standards of behaviour expected of everyone.' },
      { name: 'Ways of Working', detail: 'Communication, meeting and collaboration norms.' },
      { name: 'Key Tools & Systems (Internal)', detail: 'Guided introduction to the internal tools used day to day.' },
    ],
    skills: ['Workplace Communication', 'Professional Etiquette'],
  },
  {
    title: 'Align & Enable',
    tagline: 'Understand. Collaborate. Contribute.',
    icon: Target,
    components: [
      { name: 'Understanding Role vs Expectations', detail: 'Compare the role as described with what success looks like in practice.' },
      { name: 'Key Deliverables Review (Internal)', detail: 'Agree priorities, deliverables and timelines.' },
      { name: 'Knowledge-Assisted SOP and Process Alignment', detail: 'Learn standard operating procedures with a knowledge reference at hand, then connect them to daily processes.' },
      { name: 'Cross-functional Collaboration', detail: 'Meet partner functions and understand the handovers between them.' },
      { name: 'Q&A and Role Clarifications', detail: 'Dedicated time to raise questions and remove ambiguity.' },
    ],
    skills: ['Team Collaboration', 'Cross-functional Excellence'],
  },
  {
    title: 'Role Readiness',
    tagline: 'Perform. Grow. Thrive.',
    icon: BarChart3,
    components: [
      { name: 'Role Readiness Assessment', detail: 'A structured check of preparedness for the role.' },
      { name: 'Performance Review and Goal Setting (Initial)', detail: 'First review and agreement of early goals.' },
      { name: 'Capability & Development Needs', detail: 'Identify strengths and the areas to build next.' },
      { name: 'Manager Check-in & Feedback', detail: 'Two-way feedback on the onboarding experience and progress.' },
      { name: 'Growth Opportunities & Next Steps', detail: 'Map the path ahead, linking into Elevate.' },
    ],
    skills: ['Ownership & Accountability', 'Growth Mindset'],
  },
]

export const approach = [
  { name: 'Guided sessions', text: 'Facilitated introductions to the organisation, its values and policies.' },
  { name: 'Knowledge reference', text: 'SOPs and process guidance available while people learn the work.' },
  { name: 'Manager conversations', text: 'Regular check-ins to clarify expectations and give feedback.' },
  { name: 'Readiness review', text: 'An assessment and goal-setting discussion to close the journey.' },
]
