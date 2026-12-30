import { projects } from '../content'

export default function Projects() {
  return (
    <>
      <hr />
      <h2 className="sec">selected projects</h2>
      {projects.map((group) => (
        <section className="proj" key={group.group}>
          <h3>{group.group}</h3>
          <ul>
            {group.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      ))}
    </>
  )
}
