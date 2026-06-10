import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const avatars = [
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=80', className: 'avatar-1' },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=180&q=80', className: 'avatar-2' },
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=180&q=80', className: 'avatar-3' },
  { src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=180&q=80', className: 'avatar-4' },
  { src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=180&q=80', className: 'avatar-5' },
  { src: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=180&q=80', className: 'avatar-6' }
];

const offers = [
  { label: 'Strategy thinking', meta: 'Future fit & impact' },
  { label: 'Collaborative partnership', meta: 'Together from idea to launch', active: true },
  { label: 'We talk about our weight', meta: 'Open metrics, honest moves' },
  { label: 'Piloting digital confidence', meta: 'Tools that teams can trust' }
];

const footerLinks = [
  ['Activity', 'Lab', 'Ideas', 'Pulse', 'Team'],
  ['Newsletter', 'Thinking', 'Stories', 'Events', 'Careers'],
  ['About us', 'Work', 'Offer', 'Values', 'Contact'],
  ['Let us make magic', 'hello@doers.studio', '12 Maker Street', 'New York, NY']
];

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top">thinkers</a>
      <nav aria-label="Primary navigation">
        <a href="#stories">story</a>
        <a href="#offer">work</a>
        <a href="#voices">voices</a>
        <a href="#subscribe">talk</a>
      </nav>
      <button className="menu-button" aria-label="Open menu">
        <span />
        <span />
      </button>
    </header>
  );
}

function Portrait({ src, className }) {
  return (
    <div className={`portrait ${className}`}>
      <img src={src} alt="" />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="scribble scribble-left" aria-hidden="true" />
      <div className="leaf leaf-top" aria-hidden="true" />
      <h1>The thinkers and doers were changing the status Quo with</h1>
      <p>
        A collective for people who are ready to move brave ideas from quiet notes
        into useful, visible work.
      </p>
      <div className="hero-portraits" aria-hidden="true">
        {avatars.map((avatar) => (
          <Portrait key={avatar.className} {...avatar} />
        ))}
      </div>
    </section>
  );
}

function StoryBlock({ eyebrow, title, body, image, reverse }) {
  return (
    <article className={`story-block ${reverse ? 'story-reverse' : ''}`}>
      <div className="story-copy">
        <span>{eyebrow}</span>
        <h2>{title}</h2>
        <p>{body}</p>
        <a href="#subscribe">read it</a>
      </div>
      <div className="story-image">
        <img src={image} alt="" />
      </div>
      <div className="triangle" aria-hidden="true" />
    </article>
  );
}

function Stories() {
  return (
    <section className="stories" id="stories">
      <div className="glow" aria-hidden="true" />
      <StoryBlock
        eyebrow="New ways of working"
        title="Tomorrow should be better then today"
        body="We help teams shape sharper questions, build momentum, and turn uncertainty into progress people can feel."
        image="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=720&q=80"
      />
      <StoryBlock
        reverse
        eyebrow="Better together"
        title="See how we can help you progress"
        body="From early discovery to public launch, our work stays practical, collaborative, and designed around the people using it."
        image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=720&q=80"
      />
      <div className="path-line" aria-hidden="true" />
    </section>
  );
}

function Offer() {
  return (
    <section className="offer" id="offer">
      <div className="section-heading">
        <h2>What we can offer you!</h2>
      </div>
      <div className="offer-list">
        {offers.map((item) => (
          <button className={`offer-row ${item.active ? 'active' : ''}`} key={item.label}>
            <span>{item.meta}</span>
            <strong>{item.label}</strong>
            <i aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="spark" aria-hidden="true" />
    </section>
  );
}

function Voices() {
  return (
    <section className="voices" id="voices">
      <Portrait src={avatars[1].src} className="voice-a" />
      <Portrait src={avatars[4].src} className="voice-b" />
      <Portrait src={avatars[0].src} className="voice-c" />
      <Portrait src={avatars[5].src} className="voice-d" />
      <div className="quote-card">
        <h2>What our customer says About Us</h2>
        <blockquote>
          “People always want to work with the team we become around. They listen,
          make the complex simple, and keep everyone moving with a calm kind of
          confidence.”
        </blockquote>
      </div>
    </section>
  );
}

function Subscribe() {
  return (
    <section className="subscribe" id="subscribe">
      <div className="leaf leaf-footer" aria-hidden="true" />
      <h2>Subscribe to our newsletter</h2>
      <p>Ideas, signals and field notes for teams building what comes next.</p>
      <form>
        <input type="email" placeholder="Email address" aria-label="Email address" />
        <button type="submit">Subscribe</button>
      </form>
      <footer>
        {footerLinks.map((group, index) => (
          <div key={group[0]}>
            <h3>{group[0]}</h3>
            {group.slice(1).map((link) => (
              <a href="#top" key={link}>{link}</a>
            ))}
          </div>
        ))}
      </footer>
      <small>Made by thinkers and doers</small>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stories />
        <Offer />
        <Voices />
        <Subscribe />
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
