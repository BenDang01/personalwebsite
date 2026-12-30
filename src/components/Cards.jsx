import { useRef } from 'react'
import { cards } from '../content'

function Card({ icon, label, heading, items }) {
  // A handle on the pop-up, so the buttons can open and close it.
  const popup = useRef(null)
  const open = () => popup.current?.showModal()
  const close = () => popup.current?.close()

  return (
    <>
      <button className="card" onClick={open}>
        <span className="em">{icon}</span>
        {label}
      </button>

      {/* Clicking outside the pop-up also closes it */}
      <dialog ref={popup} aria-label={heading} onClick={(event) => event.target === popup.current && close()}>
        <div className="panel">
          <button className="x" aria-label="Close" onClick={close}>×</button>
          <span className="em">{icon}</span>
          <h2>{heading}</h2>
          {items.map((item) => <p key={item}>{item}</p>)}
        </div>
      </dialog>
    </>
  )
}

export default function Cards() {
  return (
    <div className="cards">
      {cards.map((card) => <Card key={card.label} {...card} />)}
    </div>
  )
}
