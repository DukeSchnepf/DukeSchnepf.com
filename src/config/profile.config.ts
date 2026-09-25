export const profile = {
  name: 'Duke Schnepf',
  title: 'Machine Learning & Software Developer · Founder of Northwest Motor Club',
  shortTitle: 'ML & Software Developer',
  location: 'Seattle, Washington',
  phone: '(425) 647-7993',
  email: 'Dukeschnepf@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dukeschnepf/',
  headshot: '/images/profile.png',
  resumeUrl: '/resume.pdf',
  available: true,

  tagline: 'Building at the intersection of code, community, and craft.',

  philosophy: 'If opportunity doesn’t knock, build a door.',

  overview:
    'I’m a machine learning student and software developer at Bellevue College, passionate about applying AI to solve real-world problems — from reinforcement-learning traffic signals to real-time speech transcription. I’m also a Fellow in the Code/Day C2C AI Fellowship and the Mentors in Tech program. Outside the classroom I founded the Northwest Motor Club, uniting thousands of car enthusiasts, and run game and tech ventures — I thrive where creativity meets execution.',

  pillars: [
    'Applied machine learning & AI',
    'Hands-on full-stack engineering',
    'Founder mindset — ship, learn, iterate',
    'Operations, events, and marketing at scale',
  ],

  stats: [
    { value: '7+', label: 'Years building ventures' },
    { value: '50+', label: 'Events organized' },
    { value: '3,500+', label: 'Community members' },
    { value: '5★', label: 'Avg client rating' },
  ],
}

export type Profile = typeof profile
