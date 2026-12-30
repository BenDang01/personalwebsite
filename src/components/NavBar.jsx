import { profile } from '../content'
import emailIcon from '../icons/email.png'
import githubIcon from '../icons/github.png'
import linkedinIcon from '../icons/linkedin.png'

const links = [
  { label: 'GitHub', url: profile.github, icon: githubIcon },
  { label: 'LinkedIn', url: profile.linkedin, icon: linkedinIcon },
  { label: 'Email', url: `mailto:${profile.email}`, icon: emailIcon },
]

export default function NavBar() {
  return (
    <nav>
      <b>{profile.name}</b>
      {links.map((link) => (
        <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
          <img src={link.icon} alt="" />
        </a>
      ))}
    </nav>
  )
}
