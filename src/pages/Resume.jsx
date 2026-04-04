import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import data from '../data/cv.json'
import { Download, Globe, Mail, MapPin, Phone, ArrowLeft } from 'lucide-react'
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
            <div className="resume-contact-item">
              <MapPin size={13} />
              <span>{data.personal.location}</span>
            </div>
            {data.personal.socials.map((social, i) => (
              <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="resume-contact-item">
                <Globe size={13} />
                <span>{social.url.replace('https://', '').replace('www.', '')}</span>
              </a>
            ))}
          </div>
        </header>

        {/* ── SUMMARY ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Summary</h2>
          <p className="resume-summary">{data.personal.bio}</p>
        </section>

        {/* ── EXPERIENCE ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Professional Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="resume-exp-item">
              <div className="resume-exp-header">
                <div className="resume-exp-left">
                  <h3>{exp.position}</h3>
                  <span className="resume-exp-company">{exp.company}</span>
                </div>
                <div className="resume-exp-right">
                  <span className="resume-exp-duration">{exp.duration}</span>
                  <span className="resume-exp-location">{exp.location}</span>
                </div>
              </div>
              <p className="resume-exp-desc">{exp.description}</p>
              {exp.highlights && (
                <ul className="resume-exp-bullets">
                  {exp.highlights.map((hl, j) => (
                    <li key={j}>{hl}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        {/* ── TECHNICAL EXPERTISE ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Technical Expertise</h2>
          <div className="resume-skills-grid">
            {data.skills.map((skill, i) => (
              <div key={i} className="resume-skill-item">
                <span className="resume-skill-name">{skill.name}</span>
                <span className="resume-skill-category">{skill.category}</span>
              </div>
            ))}
          </div>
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
                    {proj.featured && <span className="featured-badge">Featured</span>}
                  </h3>
                  <span className="resume-exp-company">
                    {proj.tech.join(' · ')}
                    {proj.link && proj.link !== '#' && (
                        <> &bull; <a href={proj.link} target="_blank" rel="noopener noreferrer" className="no-print project-link">{proj.link.replace('https://', '')}</a></>
                    )}
                  </span>
                </div>
              </div>
              <p className="resume-exp-desc">{proj.description}</p>
            </div>
          ))}
        </section>

        {/* ── EDUCATION ── */}
        <section className="resume-section-block">
          <h2 className="resume-section-title">Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="resume-exp-item">
              <div className="resume-edu-header">
                <h3>{edu.school}</h3>
                <span className="resume-edu-year">{edu.year}</span>
              </div>
              <div className="resume-edu-degree">
                <span>{edu.degree}</span>
                {edu.note && <span className="resume-edu-note">({edu.note})</span>}
              </div>
            </div>
          ))}
        </section>

        {/* ── ACHIEVEMENTS ── */}
        {data.achievements && (
          <section className="resume-section-block">
            <h2 className="resume-section-title">Achievements & Awards</h2>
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
