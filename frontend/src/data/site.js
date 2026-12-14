// EDIT ME: central place for personal details. Leave '' for anything not ready yet.
export const site = {
  name: 'BAWUZA GRACE',
  title: 'Software & AI Engineer',
  tagline: 'Python/Django backend engineer building API-driven and IoT products in Kampala.',
  headline: 'Software & AI Engineer | Backend Development | API Integration | IoT & Embedded Systems',
  intro:
    'I build practical software: Python and Django backends, JavaScript front ends, API integrations and connected IoT solutions. I learn fast, solve problems with a team and turn ideas into working products.',
  photo: '/profile.png',          // replace public/profile.png to change the photo
  photoAlt: 'Portrait of Bawuza Grace, Software & AI Engineer, smiling with arms crossed',
  cv: '/Bawuza-Grace-CV.pdf',                         // after adding public/cv.pdf, set this to '/cv.pdf'
  linkedin: 'https://www.linkedin.com/in/bawuza-grace-9826b0406/',                   // e.g. 'https://www.linkedin.com/in/your-handle'
  github: 'https://github.com/BawuzaGrace1',                     // e.g. 'https://github.com/your-handle'
  email: 'gracyb2025@gmail.com',                      // e.g. 'you@example.com'
  phone: '+256 756024111',
  location: 'Kampala, Central Region - Uganda',                   // city and country only
}
// Order here = navigation order, previous/next links and footer links.
export const pages = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Me' },
  { path: '/experience', label: 'Experience & Achievements' },
  { path: '/skills', label: 'Skills & Technologies' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact Me' },
]
