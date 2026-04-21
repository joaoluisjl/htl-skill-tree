import React, { useState } from 'react'
import { Handle, Position } from 'reactflow'
import './SkillNode.css'

export default function SkillNode({ data }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`skill-node ${hovered ? 'skill-node--hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Handle type="target" position={Position.Top} className="skill-handle" />

      <div className="skill-node-inner">
        <div className="skill-node-icon">{data.icon}</div>

        <div className="skill-node-info">
          <div className="skill-node-title">{data.title}</div>
          {data.prerequisites?.length > 0 && (
            <div className="skill-node-meta">
              {data.prerequisites.length} prerequisite{data.prerequisites.length > 1 ? 's' : ''}
            </div>
          )}
        </div>

        {data.yt_links?.length > 0 && (
          <div className="skill-node-badge" title="Has video">▶</div>
        )}
      </div>

      {hovered && (
        <div className="skill-node-tooltip">{data.title}</div>
      )}

      <Handle type="source" position={Position.Bottom} className="skill-handle" />
    </div>
  )
}
