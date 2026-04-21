import { useState } from 'react'
import SkillTree from './components/SkillTree.jsx'
import Sidebar from './components/Sidebar.jsx'
import skillsData from './data/skills.json'
import './App.css'

export default function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="app">
      <header className="app-header">
        <span className="app-logo">⬡</span>
        <h1 className="app-title">{skillsData.settings.treeTitle}</h1>
      </header>

      <main className="app-main">
        <SkillTree
          skills={skillsData.skills}
          direction={skillsData.settings.layoutDirection}
          onNodeClick={(skill) => setSelected(skill)}
        />
        <Sidebar skill={selected} onClose={() => setSelected(null)} />
      </main>
    </div>
  )
}
