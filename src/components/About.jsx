import { useState } from 'react'
import { profile } from '../content'

export default function About() {
  // The text on the button. It changes after someone clicks it.
  const [buttonText, setButtonText] = useState('⧉ email')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setButtonText('copied!')
    } catch {
      // Some browsers block copying, so show the address instead.
      setButtonText(profile.email)
    }
  }

  return (
    <section className="about">
      {/* Shows your photo if there is one, otherwise your initials */}
      {profile.photo
        ? <img className="photo" src={profile.photo} alt={profile.name} />
        : <div className="photo" aria-hidden>BD</div>}
      <div>
        {profile.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <button className="copy" onClick={copyEmail}>{buttonText}</button>
      </div>
    </section>
  )
}
