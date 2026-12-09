const gh = (repo) => `https://github.com/panidhargudupa/${repo}`

export const projects = [
  {
    title: 'Windreamway',
    kind: 'Chit fund management ERP',
    when: 'Jun – Aug 2026',
    org: "BK'S Solutions",
    text: 'Business software to manage chit groups, members, auctions and collections for a chit fund company, plus its public website.',
    stack: ['Full stack', 'ERP', 'TypeScript'],
    links: [{ label: 'Code', url: gh('windreamway-1') }, { label: 'Website sample', url: gh('windreamway-website-sample') }],
  },
  {
    title: 'StayNest',
    kind: 'Accommodation booking platform',
    when: 'Feb 2026',
    text: 'A full-stack MERN app for listing, discovering and booking stays, with authentication and booking management.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: [{ label: 'Code', url: gh('staynest-booking') }],
  },
  {
    title: 'Gushwork Web Assignment',
    kind: 'Responsive web development',
    when: 'Apr 2026',
    text: 'A pixel-careful responsive landing page built from a design brief, tuned across desktop, tablet and mobile.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Code', url: gh('gushwork-web-assignment') }],
  },
  {
    title: 'Restaurant Management System',
    kind: 'Internship project',
    when: 'Dec 2024 – Jan 2025',
    org: 'Loginware Softtec',
    text: 'Orders, menus and billing for a restaurant, built during my full-stack internship.',
    stack: ['Angular', '.NET', 'SQL Server'],
    links: [{ label: 'Code', url: gh('restaurant-management-system') }],
  },
  {
    title: 'Lung Cancer Detection',
    kind: 'Machine learning · MCA project',
    when: '2025',
    org: 'BIT Bangalore',
    text: 'Detects and classifies lung cancer from CT scans using a convolutional neural network.',
    stack: ['Python', 'CNN', 'Deep learning'],
    links: [{ label: 'Code', url: gh('Lung-Cancer-Detection-and-Classification') }],
  },
]
