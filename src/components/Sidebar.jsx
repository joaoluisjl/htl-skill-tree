import React, { useEffect, useState, useMemo } from 'react'
import { marked } from 'marked'
import './Sidebar.css'

function toEmbedUrl(url) {
  const match = url.match(/[?&]v=([^&]+)/)
  if (match) return `https://www.youtube.com/embed/${match[1]}`
  const short = url.match(/youtu\.be\/([^?]+)/)
  if (short) return `https://www.youtube.com/embed/${short[1]}`
  return null
}

export default function Sidebar({ skill, onClose }) {
  const [visible, setVisible] = useState(false)
  const [displayed, setDisplayed] = useState(null)

  useEffect(() => {
    if (skill) {
      setDisplayed(skill)
      requestAnimationFrame(() => setVisible(true))
    } else {
      setVisible(false)
      const t = setTimeout(() => setDisplayed(null), 350)
      return () => clearTimeout(t)
    }
  }, [skill])

  const descHtml = useMemo(() => {
    if (!displayed?.description) return ''
    return marked.parse(displayed.description.replace(/\\n/g, '\n'))
  }, [displayed?.description])

  if (!displayed) return null

  return (
    <>
      <div
        className={`sb-overlay ${visible ? 'sb-overlay--on' : ''}`}
        onClick={onClose}
      />

      <aside className={`sb ${visible ? 'sb--open' : ''}`}>

        <div className="sb-header">
          <span className="sb-header-icon">{displayed.icon}</span>
          <h2 className="sb-header-title">{displayed.title}</h2>
          <button className="sb-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="sb-body">

          {displayed.prerequisites?.length > 0 && (
            <section className="sb-section">
              <div className="sb-label">Prerequisites</div>
              <div className="sb-tags">
                {displayed.prerequisites.map((p) => (
                  <span key={p} className="sb-tag">{p}</span>
                ))}
              </div>
            </section>
          )}

          {displayed.description && (
            <section className="sb-section">
              <div className="sb-label">Description</div>
              <div
                className="sb-markdown"
                dangerouslySetInnerHTML={{ __html: descHtml }}
              />
            </section>
          )}

          {displayed.yt_links?.length > 0 && (
            <section className="sb-section">
              <div className="sb-label">Videos</div>
              {displayed.yt_links.map((url, i) => {
                const embed = toEmbedUrl(url)
                if (!embed) return null
                return (
                  <div key={i} className="sb-video">
                    <iframe
                      src={embed}
                      title={`Vídeo ${i + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )
              })}
            </section>
          )}

        </div>
      </aside>
    </>
  )
}
