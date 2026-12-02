import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Printer,
  X,
} from 'lucide-react';
import { portfolioConfig, type ProjectDetails } from '../config/portfolioConfig';

type Props = {
  onNavigate: (id: string) => void;
};

export default function PortfolioSections({ onNavigate }: Props) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [finaleVisible, setFinaleVisible] = useState(false);
  const [finaleFaded, setFinaleFaded] = useState(false);
  const finaleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const finale = finaleRef.current;
    if (!finale || !('IntersectionObserver' in window)) {
      setFinaleVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFinaleVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(finale);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main>
        <section id="top" className="hero-section scroll-section">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
          >
            <p className="eyebrow"><i /> ELECTRIC MOBILITY / ENGINEERING PORTFOLIO</p>
            <p className="hero-overline">ENGINEERED FOR THE ROAD AHEAD</p>
            <h1>
              {portfolioConfig.name}
              <span className="hero-heading-mark">.</span>
            </h1>
            <div className="hero-rule"><span /></div>
            <p className="hero-role">{portfolioConfig.role}</p>
            <p className="hero-subtitle">
              Automotive systems<span> · </span>EV technology<span> · </span>intelligent mobility
            </p>
            <div className="hero-actions">
              <button className="button button-red" type="button" onClick={() => onNavigate('about')}>
                EXPLORE THE JOURNEY <ArrowDown size={16} />
              </button>
              <span className="hero-location"><MapPin size={14} /> {portfolioConfig.location}</span>
            </div>
          </motion.div>
          <div className="hero-corner-label" aria-hidden="true">
            <span>DESIGNED TO MOVE</span>
            <span>01 — 06</span>
          </div>
          <span className="scroll-cue" aria-hidden="true"><i /> SCROLL TO DRIVE</span>
        </section>

        <section id="about" className="content-section scroll-section">
          <SectionHeading number="01" label="ABOUT ME" title="Driven by the" highlight="details." />
          <div className="about-layout">
            <p className="about-lead">{portfolioConfig.intro}</p>
            <div className="about-copy">
              <p>{portfolioConfig.objective}</p>
              <div className="objective-line"><span>CAREER OBJECTIVE</span><i /></div>
            </div>
          </div>
          <div className="interest-strip">
            <span className="strip-label">AREAS OF INTEREST</span>
            <div className="interest-list">
              {portfolioConfig.interests.map((interest, index) => (
                <span key={interest}><b>{String(index + 1).padStart(2, '0')}</b>{interest}</span>
              ))}
            </div>
          </div>
          <CheckpointFooter next="projects" onNavigate={onNavigate} />
        </section>

        <section id="projects" className="content-section projects-section scroll-section">
          <SectionHeading number="02" label="ENGINEERING PROJECTS" title="Built around" highlight="systems." />
          <p className="section-intro">
            Engineering work, simulation, and research — with project status and evidence stated plainly.
          </p>
          <div className="project-list">
            {portfolioConfig.projects.map((project, index) => (
              <ProjectPanel key={project.id} project={project} index={index} />
            ))}
          </div>
          <CheckpointFooter next="skills" onNavigate={onNavigate} />
        </section>

        <section id="skills" className="content-section scroll-section">
          <SectionHeading number="03" label="TECHNICAL SKILLS" title="Systems in" highlight="focus." />
          <p className="section-intro">
            A working toolkit across battery systems, simulation, software, and engineering analysis.
          </p>
          <div className="skills-console">
            <div className="skills-console-head">
              <span><i /> SYSTEMS TELEMETRY</span>
              <span>SKILL GROUPS / 03</span>
            </div>
            {portfolioConfig.skillGroups.map((group, groupIndex) => (
              <div className="skill-group" key={group.category}>
                <div className="skill-group-name">
                  <span>{String(groupIndex + 1).padStart(2, '0')}</span>
                  <h3>{group.category}</h3>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-chip" key={skill}>
                      <i />{skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <CheckpointFooter next="timeline" onNavigate={onNavigate} />
        </section>

        <section id="timeline" className="content-section scroll-section">
          <SectionHeading number="04" label="EDUCATION & EXPERIENCE" title="The road" highlight="so far." />
          <p className="section-intro">
            A factual timeline of education, training, achievements, and certifications.
          </p>
          <div className="timeline">
            {portfolioConfig.timeline.map((item, index) => (
              <article className="timeline-item" key={`${item.title}-${item.place}`}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
                <div className="timeline-body">
                  <div className="timeline-meta"><span>{item.type}</span>{item.date && <time>{item.date}</time>}</div>
                  <h3>{item.title}</h3>
                  <p className="timeline-place">{item.place}</p>
                  {item.detail && <p className="timeline-detail">{item.detail}</p>}
                </div>
              </article>
            ))}
          </div>
          <div className="credentials">
            <div>
              <span className="eyebrow"><i /> ACHIEVEMENTS</span>
              {portfolioConfig.achievements.map((achievement) => (
                <div className="credential-line" key={achievement.title}>
                  <strong>{achievement.title}</strong>
                  <span>{achievement.place} · {achievement.date}</span>
                </div>
              ))}
            </div>
            <div>
              <span className="eyebrow"><i /> CERTIFICATIONS</span>
              {portfolioConfig.certifications.map((certification) => (
                <div className="credential-line" key={certification}>
                  <strong>{certification}</strong>
                </div>
              ))}
            </div>
          </div>
          <div className="timeline-note">
            Hackathons, workshops, and additional milestones will be added when verified details are available.
          </div>
          <CheckpointFooter next="resume" onNavigate={onNavigate} />
        </section>

        <section id="resume" className="content-section resume-section scroll-section">
          <SectionHeading number="05" label="RESUME" title="The engineer," highlight="on paper." />
          <div className="resume-layout">
            <div className="resume-sheet">
              <div className="resume-sheet-top"><span>SH / CURRICULUM VITAE</span><FileText size={18} /></div>
              {portfolioConfig.resumePdfPath ? (
                <iframe
                  className="resume-pdf-preview"
                  src={`${portfolioConfig.resumePdfPath}#toolbar=0&navpanes=0`}
                  title="Resume PDF preview"
                  loading="lazy"
                />
              ) : (
                <>
                  <h3>{portfolioConfig.name}</h3>
                  <p>{portfolioConfig.discipline.toUpperCase()}</p>
                  <div className="resume-rule" />
                  <div className="resume-sheet-grid">
                    <div><small>FOCUS</small><span>Automotive & EV Systems</span></div>
                    <div><small>EDUCATION</small><span>Electrical & Electronics Engineering</span></div>
                    <div><small>LOCATION</small><span>{portfolioConfig.location}</span></div>
                  </div>
                  <div className="resume-watermark">SH</div>
                </>
              )}
            </div>
            <div className="resume-copy">
              <span className="eyebrow"><i /> PROFILE DOCUMENT</span>
              <h3>A concise view of my engineering journey.</h3>
              <p>Preview the resume here or open the full document to read and download it.</p>
              <div className="resume-actions">
                <button className="button button-red" type="button" onClick={() => setResumeOpen(true)}>
                  VIEW RESUME <ArrowUpRight size={16} />
                </button>
                {portfolioConfig.resumePdfPath ? (
                  <a className="button button-outline" href={portfolioConfig.resumePdfPath} download>
                    DOWNLOAD PDF <Download size={15} />
                  </a>
                ) : (
                  <button className="button button-outline" type="button" disabled title="Set resumePdfPath in src/config/portfolioConfig.ts">
                    PDF PATH NOT SET <Download size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>
          <CheckpointFooter next="contact" onNavigate={onNavigate} />
        </section>

        <section id="contact" className="content-section contact-section scroll-section">
          <SectionHeading number="06" label="CONTACT" title="Ready for the" highlight="next mile." />
          <p className="section-intro">
            Interested in engineering, electric mobility, or a thoughtful collaboration? Get in touch.
          </p>
          <div className="contact-layout">
            <div className="contact-links">
              <a href={`mailto:${portfolioConfig.contact.email}`} className="contact-link">
                <span className="contact-icon"><Mail size={18} /></span>
                <span><small>EMAIL</small><strong>{portfolioConfig.contact.email}</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <a href={portfolioConfig.contact.linkedin} className="contact-link" target="_blank" rel="noreferrer">
                <span className="contact-icon"><Linkedin size={18} /></span>
                <span><small>LINKEDIN</small><strong>Connect professionally</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <a href={portfolioConfig.contact.github} className="contact-link" target="_blank" rel="noreferrer">
                <span className="contact-icon"><Github size={18} /></span>
                <span><small>GITHUB</small><strong>Explore engineering work</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <div className="contact-link contact-location">
                <span className="contact-icon"><MapPin size={18} /></span>
                <span><small>LOCATION</small><strong>{portfolioConfig.location}</strong></span>
              </div>
            </div>
            <div className="contact-statement">
              <BatteryCharging size={28} strokeWidth={1.2} />
              <p>Good engineering moves people forward.</p>
              <span>OPEN TO EV & MOBILITY OPPORTUNITIES</span>
            </div>
          </div>
          <button className="ending-link" type="button" onClick={() => onNavigate('ending')}>
            CONTINUE TO THE VIEWPOINT <ArrowDown size={15} />
          </button>
        </section>

        <section
          id="ending"
          ref={finaleRef}
          className={`ending-section scroll-section${finaleVisible ? ' finale-visible' : ''}${finaleFaded ? ' finale-faded' : ''}`}
        >
          <div className="ending-film-frame" aria-hidden="true" />
          <div className="ending-film-meta" aria-hidden="true">
            <span>ACT III / FINAL SEQUENCE</span>
            <span>THE ROAD AHEAD</span>
          </div>
          <div className="ending-content">
            <span className="eyebrow"><i /> THE ROAD AHEAD</span>
            <h2>{portfolioConfig.name}</h2>
            <p className="ending-role">{portfolioConfig.discipline.toUpperCase()}</p>
            <p className="ending-focus">{portfolioConfig.finalFocus.toUpperCase()}</p>
            <p className="ending-tagline">ENGINEERING THE FUTURE OF MOBILITY.</p>
            <p className="ending-climax">THIS IS ONLY THE BEGINNING.</p>
            <div className="ending-links">
              <a href={`mailto:${portfolioConfig.contact.email}`} aria-label="Email Shikhar"><Mail size={18} /></a>
              <a href={portfolioConfig.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
              <a href={portfolioConfig.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
            </div>
            {portfolioConfig.resumePdfPath ? (
              <a className="button button-red" href={portfolioConfig.resumePdfPath} download>
                DOWNLOAD RESUME <Download size={15} />
              </a>
            ) : (
              <div className="ending-actions">
                <button className="button button-red" type="button" disabled title="Set resumePdfPath in src/config/portfolioConfig.ts">
                  DOWNLOAD RESUME <Download size={15} />
                </button>
                <button className="button button-outline" type="button" onClick={() => setResumeOpen(true)}>
                  VIEW PROFILE <FileText size={15} />
                </button>
              </div>
            )}
            <button
              className="ending-fade-button"
              type="button"
              aria-pressed={finaleFaded}
              onClick={() => setFinaleFaded((faded) => !faded)}
            >
              {finaleFaded ? 'RESTORE FINAL FRAME' : 'FADE TO BLACK'}
            </button>
          </div>
          <div className="ending-footer"><span>SHIKHAR / ENGINEERING PORTFOLIO</span><span>{portfolioConfig.location}</span></div>
        </section>
      </main>
      {resumeOpen && <ResumeDialog onClose={() => setResumeOpen(false)} />}
    </>
  );
}

function SectionHeading({
  number,
  label,
  title,
  highlight,
}: {
  number: string;
  label: string;
  title: string;
  highlight: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-index">{number}<span> / 06</span></div>
      <div>
        <span className="eyebrow"><i /> {label}</span>
        <h2>{title} <em>{highlight}</em></h2>
      </div>
    </div>
  );
}

function ProjectPanel({ project, index }: { project: ProjectDetails; index: number }) {
  return (
    <article className={`project-panel project-${project.id}`}>
      <div className="project-panel-top">
        <span>{project.category}</span>
        <span>PROJECT / {String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-main">
        <div className="project-title-column">
          <span className="project-status"><i /> {project.status}</span>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
        </div>
        <div className="project-detail-column">
          <ProjectDetail label="OBJECTIVE" text={project.objective} />
          <ProjectDetail label="PROBLEM STATEMENT" text={project.problem} />
        </div>
      </div>
      <div className="project-lower">
        <div className="project-tech">
          <span className="micro-label">TECHNOLOGIES USED</span>
          <div className="tech-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        </div>
        <WorkflowBlock nodes={project.architecture} />
      </div>
      <div className="project-outcomes">
        <ProjectDetail label="IMPLEMENTATION" text={project.implementation} />
        <ProjectDetail label="RESULTS & OUTCOMES" text={project.outcomes} />
      </div>
      {project.id === 'bms' && <BmsSimulator />}
    </article>
  );
}

function ProjectDetail({ label, text }: { label: string; text: string }) {
  return (
    <div className="project-detail">
      <span className="micro-label">{label}</span>
      <p>{text}</p>
    </div>
  );
}

function WorkflowBlock({ nodes }: { nodes: string[] }) {
  return (
    <div className="workflow">
      <span className="micro-label">ARCHITECTURE & WORKFLOW</span>
      <div className="workflow-track">
        {nodes.map((node, index) => (
          <div className="workflow-node-wrap" key={`${node}-${index}`}>
            <div className="workflow-node"><span>{String(index + 1).padStart(2, '0')}</span>{node}</div>
            {index < nodes.length - 1 && <ArrowRight className="workflow-arrow" size={14} aria-hidden />}
          </div>
        ))}
      </div>
    </div>
  );
}

function BmsSimulator() {
  const [driveMode, setDriveMode] = useState<'Eco' | 'Normal' | 'Sport'>('Normal');
  const [imbalance, setImbalance] = useState(24);
  const [thermalLoad, setThermalLoad] = useState(38);
  const driveFactor = driveMode === 'Eco' ? 0.62 : driveMode === 'Sport' ? 1 : 0.8;
  const cellLevels = [0, 1, 2, 3].map((cell) =>
    Math.max(12, Math.min(100, 84 - (cell / 3) * imbalance * 0.62 - thermalLoad * 0.12)),
  );

  return (
    <div className="simulator">
      <div className="simulator-heading">
        <div><span className="eyebrow"><i /> INTERACTIVE LAB</span><h4>4S2P BMS telemetry simulator</h4></div>
        <span className="simulator-badge">ILLUSTRATIVE MODEL</span>
      </div>
      <p className="simulator-disclaimer">
        Adjust the inputs to explore a conceptual control response. This is a visual simulation, not measured battery data or a performance claim.
      </p>
      <div className="simulator-grid">
        <div className="sim-controls">
          <fieldset>
            <legend>DRIVE MODE</legend>
            <div className="mode-options">
              {(['Eco', 'Normal', 'Sport'] as const).map((mode) => (
                <button
                  type="button"
                  key={mode}
                  className={driveMode === mode ? 'is-selected' : ''}
                  onClick={() => setDriveMode(mode)}
                  aria-pressed={driveMode === mode}
                >
                  {mode}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="sim-slider">
            <span><b>CELL IMBALANCE</b><output>{imbalance} / 100</output></span>
            <input
              type="range"
              min="0"
              max="100"
              value={imbalance}
              onChange={(event) => setImbalance(Number(event.target.value))}
              aria-label="Illustrative cell imbalance input"
            />
          </label>
          <label className="sim-slider">
            <span><b>THERMAL LOAD</b><output>{thermalLoad} / 100</output></span>
            <input
              type="range"
              min="0"
              max="100"
              value={thermalLoad}
              onChange={(event) => setThermalLoad(Number(event.target.value))}
              aria-label="Illustrative thermal load input"
            />
          </label>
        </div>
        <div className="sim-telemetry" aria-live="polite">
          <div className="telemetry-topline"><span>PACK / 4S2P</span><span>SIMULATED SIGNALS</span></div>
          <div className="cell-bars">
            {cellLevels.map((level, index) => (
              <div className="cell-column" key={index}>
                <div className="cell-bar"><i style={{ height: `${level}%` }} /></div>
                  <span>GROUP 0{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="telemetry-status">
            <span><i /> DRIVE RESPONSE</span>
            <strong>{driveFactor > 0.9 ? 'HIGH DEMAND' : driveFactor < 0.7 ? 'LOW DEMAND' : 'MID DEMAND'}</strong>
          </div>
          <div className="telemetry-status">
            <span><i /> THERMAL MONITOR</span>
            <strong>{thermalLoad > 70 ? 'ELEVATED INPUT' : thermalLoad > 38 ? 'MODERATE INPUT' : 'LOW INPUT'}</strong>
          </div>
        </div>
      </div>
      <p className="simulator-footnote">All ranges and visual values on this panel are normalized demo inputs.</p>
    </div>
  );
}

function CheckpointFooter({ next, onNavigate }: { next: string; onNavigate: (id: string) => void }) {
  const nextCheckpoint = portfolioConfig.checkpoints.find((checkpoint) => checkpoint.id === next);
  if (!nextCheckpoint) return null;
  return (
    <button className="checkpoint-footer" type="button" onClick={() => onNavigate(next)}>
      <span>CHECKPOINT {nextCheckpoint.number}</span>
      <strong>{nextCheckpoint.label}</strong>
      <ArrowDown size={15} />
    </button>
  );
}

function ResumeDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="resume-dialog"
      aria-labelledby="resume-dialog-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-top">
        <span className="eyebrow"><i /> RESUME DOCUMENT</span>
        <button type="button" aria-label="Close resume preview" autoFocus onClick={onClose}><X size={20} /></button>
      </div>
      <h2 id="resume-dialog-title">{portfolioConfig.name}</h2>
      <p className="dialog-role">{portfolioConfig.discipline}</p>
      {portfolioConfig.resumePdfPath ? (
        <iframe
          className="resume-document"
          src={portfolioConfig.resumePdfPath}
          title="Shikhar resume PDF"
        />
      ) : (
        <>
          <p>{portfolioConfig.intro}</p>
          <h3>EDUCATION</h3>
          <p>{portfolioConfig.timeline[0].title} · {portfolioConfig.timeline[0].place} · {portfolioConfig.timeline[0].date}</p>
          <h3>TECHNICAL FOCUS</h3>
          <div className="dialog-skills">{portfolioConfig.skillGroups.flatMap((group) => group.skills).map((skill) => <span key={skill}>{skill}</span>)}</div>
          <h3>CONTACT</h3>
          <p>{portfolioConfig.contact.email} · {portfolioConfig.location}</p>
        </>
      )}
      <div className="dialog-actions">
        {portfolioConfig.resumePdfPath ? (
          <a className="button button-outline" href={portfolioConfig.resumePdfPath} download>
            DOWNLOAD PDF <Download size={15} />
          </a>
        ) : (
          <button className="button button-outline" type="button" onClick={() => window.print()}><Printer size={15} /> PRINT PROFILE</button>
        )}
        <button className="button button-red" type="button" onClick={onClose}>CLOSE <X size={15} /></button>
      </div>
    </dialog>
  );
}
