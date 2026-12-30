import { experience } from '../content'

export default function Experience() {
  return (
    <>
      <hr />
      <h2 className="sec">experience</h2>
      <ul className="timeline">
        {experience.map((role) => (
          <li key={role.company}>
            {/* Company logo, or its first letter if there is no logo */}
            {role.logo
              ? <img className="logo" src={role.logo} alt="" />
              : <span className="logo">{role.company[0]}</span>}
            <div>
              <div className="row">
                <h3>{role.company}</h3>
                <span>{role.dates}</span>
              </div>
              <p><i>{role.title}</i></p>
              <p>{role.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
