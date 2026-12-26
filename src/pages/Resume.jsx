import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import data from '../data/cv.json'
import { Download, Globe, Mail, Phone, ArrowLeft } from 'lucide-react'
import './Resume.css'

export default function Resume() {
  useEffect(() => {
    document.title = `${data.personal.name} - Resume`
  }, [])

  return (
    <div className="resume-page">
      <div className="resume-container">
        
        {/* Navigation for web view */}
        <div className="resume-nav no-print">
          <Link to="/" className="back-link">
            <ArrowLeft size={18} />
            Back to Portfolio
          </Link>
        </div>

        {/* ── HEADER ── */}
        <header className="resume-header">
          <div className="resume-header-top">
            <h1>{data.personal.name}</h1>
            <a href="./resume.pdf" download="OmShankarReactNative.pdf" className="resume-download-btn no-print">
              <Download size={16} />
              Download PDF
            </a>
          </div>
          <p className="resume-role-title">{data.personal.role}</p>
          <div className="resume-contact-row">
            <div className="resume-contact-item">
              <Phone size={13} />
              <span>{data.personal.phone}</span>
            </div>
            <div className="resume-contact-item">
              <Mail size={13} />
              <span>{data.personal.email}</span>
            </div>
            {data.personal.socials.map((social, i) => (
              <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="resume-contact-item">
                <Globe size={13} />
                <span>{social.url.replace('https://', '').replace('www.', '')}</span>
              </a>
            ))}
          </div>
          <p className="resume-open">Open to work in {data.personal.openTo.join(', ')}</p>
        </header>

        {/* ── SUMMARY ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Profile Summary</h2>
          <p className="resume-summary">{data.personal.bio}</p>
        </section>

        {/* ── TECHNICAL EXPERTISE ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Skills</h2>
          {Object.entries(
            data.skills.reduce((acc, s) => {
              (acc[s.category] ||= []).push(s.name)
              return acc
            }, {})
          ).map(([category, names]) => (
            <div key={category} className="resume-skill-group">
              <strong>{category}:</strong> {names.join(', ')}
            </div>
          ))}
        </section>

        {/* ── EXPERIENCE ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="resume-exp-item">
              <div className="resume-exp-header">
                <div className="resume-exp-left">
                  <h3>{exp.position}</h3>
                  <span className="resume-exp-company">{exp.company}{exp.location ? ` – ${exp.location}` : ''}</span>
                </div>
                <div className="resume-exp-right">
                  <span className="resume-exp-duration">{exp.duration}</span>
                  <span className="resume-exp-location">{exp.location}</span>
                </div>
              </div>
              <ul className="resume-exp-bullets">
                {exp.description && <li>{exp.description}</li>}
                {(exp.highlights || []).map((hl, j) => (
                  <li key={j}>{hl}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* ── PROJECTS ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Projects</h2>
          {data.projects.map((proj, i) => (
            <div key={i} className="resume-exp-item">
              <div className="resume-exp-header">
                <div className="resume-exp-left">
                  <h3 className="project-title">
                    {proj.title}
                  </h3>
                  <span className="resume-exp-company">
                    {proj.tech.join(', ')}
                  </span>
                </div>
                {proj.link && proj.link !== '#' && (
                  <div className="resume-exp-right">
                    <a href={proj.link} target="_blank" rel="noopener noreferrer" className="project-link">{proj.link.replace('https://', '').replace('www.', '')}</a>
                  </div>
                )}
              </div>
              <ul className="resume-exp-bullets"><li>{proj.description}</li></ul>
            </div>
          ))}
        </section>

        {/* ── EDUCATION ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="resume-exp-item">
              <div className="resume-edu-header">
                <span><strong>{edu.school}</strong>, {edu.degree}{edu.note ? ` (${edu.note})` : ''}</span>
                <span className="resume-edu-year">{edu.year}</span>
              </div>
            </div>
          ))}
        </section>

        {/* ── ACHIEVEMENTS ── */}
        {data.achievements && (
          <section className="resume-section-block">
            <h2 className="resume-section-title">Achievements</h2>
            <ul className="resume-exp-bullets">
              {data.achievements.map((ach, i) => (
                <li key={i}>{ach}</li>
              ))}
            </ul>
          </section>
        )}

        {/* ── LANGUAGES ── */}
        {data.languages && (
          <section className="resume-section-block">
            <h2 className="resume-section-title">Languages</h2>
            <p className="resume-summary">{data.languages.join(', ')}</p>
          </section>
        )}

      </div>
    </div>
  )
}
