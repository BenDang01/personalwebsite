import { profile } from '../content'

export default function Footer() {
  return <footer>© {new Date().getFullYear()} {profile.name}</footer>
}
