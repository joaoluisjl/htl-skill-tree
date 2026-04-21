import React, { useMemo, useCallback } from 'react'
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
} from 'reactflow'
import 'reactflow/dist/style.css'

import SkillNode from './SkillNode.jsx'
import { getLayoutedElements } from '../utils/layout.js'

const nodeTypes = { skillNode: SkillNode }

const edgeStyle = {
  stroke: '#f5c518',
  strokeWidth: 2.5,
  filter: 'drop-shadow(0 0 4px rgba(245,197,24,0.55))',
}

export default function SkillTree({ skills, direction, onNodeClick }) {
  const { nodes, edges } = useMemo(() => {
    const rawNodes = skills.map((skill) => ({
      id: skill.id,
      type: 'skillNode',
      data: { ...skill },
      position: { x: 0, y: 0 },
    }))

    const rawEdges = []
    skills.forEach((skill) => {
      skill.prerequisites?.forEach((prereqId) => {
        rawEdges.push({
          id: `${prereqId}->${skill.id}`,
          source: prereqId,
          target: skill.id,
          type: 'smoothstep',
          style: edgeStyle,
          markerEnd: { type: 'arrowclosed', color: '#f5c518' },
        })
      })
    })

    return getLayoutedElements(rawNodes, rawEdges, direction)
  }, [skills, direction])

  const handleNodeClick = useCallback(
    (_event, node) => onNodeClick(node.data),
    [onNodeClick]
  )

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodeClick={handleNodeClick}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      minZoom={0.25}
      maxZoom={2}
      proOptions={{ hideAttribution: true }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={26}
        size={1.5}
        color="#2a2a4a"
      />
      <Controls />
      <MiniMap
        nodeColor="#f5c518"
        maskColor="rgba(9,9,15,0.82)"
      />
    </ReactFlow>
  )
}
