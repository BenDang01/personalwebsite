import { profile } from '../content'

export default function Header() {
  return (
    <header>
      <h1>{profile.name}</h1>
      <p className="role">{profile.title}</p>
    </header>
  )
}
