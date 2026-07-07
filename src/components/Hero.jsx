import { Link } from 'react-router-dom';
import { CALENDLY_URL, heroRoles, heroStats, profile } from '../data/content';
import profilePhoto from '../assets/profile.jpg';
import Typewriter from './Typewriter';
import CountUp from './CountUp';

const chips = [
  { label: 'Generative AI', color: '#8b5cf6', className: 'hero__chip--1', delay: '0s' },
  { label: '.NET / Azure', color: '#06b6d4', className: 'hero__chip--2', delay: '1.2s' },
  { label: 'RAG & Agents', color: '#ec4899', className: 'hero__chip--3', delay: '0.6s' },
];

export default function Hero() {
  return (
    <section id="home" className="section hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Hey, I&apos;m</p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__title">
          <Typewriter words={heroRoles} />
        </p>
        <p className="hero__bio">{profile.bio}</p>
        <div className="hero__actions">
          <Link to="/portfolio" className="btn btn--primary">
            View Portfolio
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline"
          >
            Book a Call
          </a>
          <Link to="/contact" className="btn btn--ghost">
            Contact Me
          </Link>
        </div>
        <div className="hero__stats">
          {heroStats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-num">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__avatar-wrap">
          <div className="avatar-ring">
            <div className="avatar">
              <img
                src={profilePhoto}
                alt={profile.name}
                className="avatar__photo"
                width={278}
                height={278}
              />
            </div>
          </div>
          {chips.map((chip) => (
            <span
              key={chip.label}
              className={`hero__chip ${chip.className}`}
              style={{ '--chip-color': chip.color, '--chip-delay': chip.delay }}
            >
              <span className="hero__chip-dot" />
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      <a href="#about" className="hero__scroll-cue" aria-label="Scroll down">
        <span className="hero__scroll-mouse">
          <span />
        </span>
        Scroll
      </a>
    </section>
  );
}
