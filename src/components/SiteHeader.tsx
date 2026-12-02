import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

type Props = {
  activeCheckpoint: number;
  onNavigate: (id: string) => void;
};

export default function SiteHeader({ activeCheckpoint, onNavigate }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (id: string) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={(event) => {
        event.preventDefault();
        navigate('top');
      }} aria-label="Shikhar — back to top">
        SHIKHAR<span className="wordmark-dot">.</span>
      </a>
      <nav id="primary-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        {portfolioConfig.checkpoints.map((checkpoint, index) => (
          <a
            key={checkpoint.id}
            href={`#${checkpoint.id}`}
            aria-current={activeCheckpoint === index ? 'location' : undefined}
            onClick={(event) => {
              event.preventDefault();
              navigate(checkpoint.id);
            }}
          >
            <span>{checkpoint.number}</span>
            {checkpoint.label}
          </a>
        ))}
        <a
          href="#ending"
          className="nav-contact"
          onClick={(event) => {
            event.preventDefault();
            navigate('ending');
          }}
        >
          LET&apos;S TALK <ArrowUpRight size={14} aria-hidden />
        </a>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}
