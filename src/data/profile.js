// Everything personal lives here. Edit this file to update links and contact info.
export const profile = {
  name: 'Panidhar G Udupa',
  nickname: 'Paniii',
  roles: ['Video Editor', 'Creative Designer', 'Digital Marketer', 'AI Automation', 'Developer'],
  location: 'Mysuru, India',
  current: "Digital Solutions Associate @ BK'S Solutions",
  email: 'panidhargudupa1@gmail.com',
  // WhatsApp number in international format, no "+" or spaces.
  whatsapp: '916364062929',
  whatsappText: "Hi Paniii, I saw your portfolio and I'd like to talk about a project.",
  // Drop a PDF in /public (e.g. /public/resume.pdf) and set this to '/resume.pdf' to show a résumé button.
  resumeUrl: '',
  photo: 'https://avatars.githubusercontent.com/u/98961736?v=4',
  socials: {
    instagramEdits: { label: '@p_editsss', url: 'https://www.instagram.com/p_editsss/' },
    instagram: { label: '@panidhargudupa', url: 'https://www.instagram.com/panidhargudupa/' },
    linkedin: { label: 'in/panidhargudupa', url: 'https://www.linkedin.com/in/panidhargudupa/' },
    github: { label: 'panidhargudupa', url: 'https://github.com/panidhargudupa' },
  },
}

export const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappText)}`
