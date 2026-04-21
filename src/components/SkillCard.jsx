import './SkillCard.css'

export default function SkillCard({ skill, onClick }) {
  return (
    <div className="card" onClick={onClick} title={skill.title}>
      <div className="card-icon">{skill.icon}</div>
      <div className="card-title">{skill.title}</div>
      {skill.yt_links?.length > 0 && (
        <span className="card-badge">▶</span>
      )}
    </div>
  )
}
