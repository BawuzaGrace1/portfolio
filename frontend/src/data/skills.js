import { SiPython, SiJavascript, SiDjango, SiSqlite, SiReact, SiBootstrap, SiGit, SiGithub } from 'react-icons/si'
import { FaServer, FaPlug, FaMicrochip, FaWifi, FaHtml5, FaCss3Alt } from 'react-icons/fa'
// EDIT ME: add or remove skills. No percentages on purpose.
export const skillGroups = [
  { title: 'Programming & Web Technologies', items: [['Python', SiPython], ['JavaScript', SiJavascript], ['HTML5', FaHtml5], ['CSS3', FaCss3Alt]] },
  { title: 'Backend Development', items: [['Django', SiDjango], ['Backend Development', FaServer], ['API Integration', FaPlug]] },
  { title: 'Database', items: [['SQLite', SiSqlite]] },
  { title: 'Frontend Development', items: [['React', SiReact], ['Bootstrap', SiBootstrap]] },
  { title: 'Development Tools', items: [['Git', SiGit], ['GitHub', SiGithub]] },
  { title: 'Emerging Technologies', items: [['IoT', FaWifi], ['Embedded Systems', FaMicrochip]] },
]
