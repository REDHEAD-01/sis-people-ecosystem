import {
  Sparkles, CalendarDays, PartyPopper, Mountain, Trophy, Palette, HandHeart, Dumbbell, Mic, HeartPulse,
  Lightbulb, CalendarCheck, Award, Share2, Music,
} from 'lucide-react'

export const themes = ['All', 'Celebrate', 'Collaborate', 'Community', 'Wellbeing'] as const
export type Theme = (typeof themes)[number]

export const initiatives = [
  { name: 'S.I.S. Connect', theme: 'Celebrate', icon: Sparkles, short: 'Bonding, rewards and recognition.', detail: 'Fun bonding, rewards and recognition initiatives to celebrate wins, milestones and great work.', includes: ['Reward moments', 'Milestone recognition', 'Team bonding'] },
  { name: 'S.I.S. Synergy', theme: 'Collaborate', icon: CalendarDays, short: 'Quick on-the-floor activations.', detail: 'On-the-floor, quick team activations to build energy and collaboration.', includes: ['Short team huddles', 'Energisers', 'Quick challenges'] },
  { name: 'Festive Moments', theme: 'Celebrate', icon: PartyPopper, short: 'Days and occasions that matter.', detail: 'Celebrating national and international days and occasions to foster inclusivity and culture.', includes: ['National days', 'International observances', 'Festivals'] },
  { name: 'Team Retreat', theme: 'Collaborate', icon: Mountain, short: 'A focused offsite.', detail: 'A focused offsite to strengthen bonds and enable team alignment.', includes: ['Alignment sessions', 'Team activities', 'Shared planning'] },
  { name: 'Annual Business Meet & Awards', theme: 'Celebrate', icon: Trophy, short: 'Year in review and recognition.', detail: 'A year-in-review, business alignment and celebration of our people and achievements.', includes: ['Year in review', 'Business alignment', 'Awards'] },
  { name: 'Clubs & Interest Groups', theme: 'Community', icon: Palette, short: 'Employee-led communities.', detail: 'Ongoing, employee-led clubs to build community and shared interests.', includes: ['Books', 'Fitness', 'Arts', 'Tech'] },
  { name: 'Give Back', theme: 'Community', icon: HandHeart, short: 'Volunteering with purpose.', detail: 'Volunteering opportunities to contribute to social causes and create broader impact.', includes: ['Volunteering', 'Social causes', 'Community impact'] },
  { name: 'Sports & Wellness', theme: 'Wellbeing', icon: Dumbbell, short: 'Active, team-based events.', detail: 'Team-based sports and wellness events to encourage an active and healthy workplace.', includes: ['Team sports', 'Wellness events', 'Active challenges'] },
  { name: 'Leadership Connect', theme: 'Collaborate', icon: Mic, short: 'An open forum with leaders.', detail: 'An open forum with the leadership team to discuss updates, ideas and organisational priorities.', includes: ['Updates', 'Open questions', 'Idea sharing'] },
  { name: 'Wellness Initiatives', theme: 'Wellbeing', icon: HeartPulse, short: 'Health check-ups and camps.', detail: 'Periodic health check-ups and wellness camps.', includes: ['General health', 'Eye screening', 'Dental screening', 'Lifestyle screening'] },
] as const

export const activities = [
  { name: 'Themed Engagement Weeks', icon: Lightbulb, text: 'A week built around one idea, such as Wellness, Learning or Innovation.' },
  { name: 'Team Challenges', icon: CalendarCheck, text: 'Friendly goals pursued together, such as a Step Challenge or Reading Challenge.' },
  { name: 'Peer Appreciation', icon: Award, text: 'Gratitude walls and shout-outs that let colleagues recognise one another.' },
  { name: 'Cross-functional Collaborations', icon: Share2, text: 'Mini projects and innovation hours that mix people from different functions.' },
  { name: 'Fun & Creative Activities', icon: Music, text: 'Quizzes, talent shows, hackathons and other creative activations.' },
]

export const rhythm = [
  { name: 'Weekly', text: 'Short floor activations and peer appreciation keep energy up.', items: ['S.I.S. Synergy', 'Peer Appreciation'] },
  { name: 'Monthly', text: 'Recognition, leadership dialogue and interest groups build momentum.', items: ['S.I.S. Connect', 'Leadership Connect', 'Clubs & Interest Groups'] },
  { name: 'Quarterly', text: 'Larger shared experiences bring teams together.', items: ['Sports & Wellness', 'Give Back', 'Themed Engagement Weeks', 'Wellness Initiatives'] },
  { name: 'Annual', text: 'Moments that mark the year and reset direction.', items: ['Team Retreat', 'Annual Business Meet & Awards'] },
]
