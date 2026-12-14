import { SiPython, SiJavascript, SiDjango, SiSqlite, SiBootstrap, SiGit, SiGithub, SiArduino } from 'react-icons/si'
import { FaServer, FaPlug, FaMicrochip, FaWifi, FaHtml5, FaCss3Alt, FaRobot } from 'react-icons/fa'
// EDIT ME: move a skill between groups as you grow. No percentages on purpose.
export const skillGroups = [
  { title: 'Strong', items: [['Python', SiPython], ['Django', SiDjango], ['Backend Development', FaServer], ['API Integration', FaPlug]] },
  { title: 'Working knowledge', items: [['SQLite', SiSqlite], ['JavaScript', SiJavascript], ['HTML5', FaHtml5], ['CSS3', FaCss3Alt], ['Bootstrap', SiBootstrap], ['Git', SiGit], ['GitHub', SiGithub]] },
  { title: 'AI & LLM tools', items: [['Gemini API', FaRobot]] },
  { title: 'Growing', items: [['IoT', FaWifi], ['Embedded Systems', FaMicrochip], ['Arduino', SiArduino]] },
]
