import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, Menu, Sparkles, Palette, GraduationCap, CalendarDays, Newspaper, Layers3, CheckCircle2, Instagram, Facebook, Linkedin, Mail, X } from 'lucide-react';
import './styles.css';

const projects = [
  {type:'BRAND IDENTITY', name:'InnoMart', desc:'A confident identity built for a modern retail experience.', tone:'project-blue', mark:'IM'},
  {type:'PROPERTY & REAL ESTATE', name:'BlueLake Properties', desc:'A clean visual system that communicates trust and clarity.', tone:'project-gold', mark:'BL'},
  {type:'CORPORATE DESIGN', name:'LAPCO Developments', desc:'Professional communication with a distinctive visual voice.', tone:'project-slate', mark:'L'}
];

const services = [
  ['01','Brand identity','Logos, visual systems and brand guidelines.'],
  ['02','Marketing design','Campaigns, flyers, posters and social content.'],
  ['03','Digital design','Presentations, digital assets and creative layouts.'],
  ['04','Creative direction','Ideas and design thinking that move brands forward.']
];

function App(){
  const [menuOpen,setMenuOpen] = React.useState(false);
  const [email,setEmail] = React.useState('');
  const [subscribed,setSubscribed] = React.useState(false);
  const nav = [['Work','#work'],['Services','#services'],['Academy','#academy'],['Insights','#insights'],['About','#about']];
  function subscribe(e){e.preventDefault(); if(email.trim()){setSubscribed(true);setEmail('');}}
  return <div className="app-shell">
    <div className="announcement"><span className="pulse"></span> A new standard in creative thinking <span className="announcement-line">—</span> <a href="#contact">Let's build something meaningful <ArrowUpRight size={13}/></a></div>
    <header className="site-header">
      <a className="brand" href="#" aria-label="AUREN home"><span className="brand-mark">A</span><span className="brand-word">AUREN<span className="brand-sub">CREATIVE & BRAND STUDIO</span></span></a>
      <nav className={menuOpen?'nav-links open':'nav-links'}>{nav.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="header-cta" href="#booking">Start a project <ArrowUpRight size={16}/></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero">
        <div className="hero-grid"></div>
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> INDEPENDENT CREATIVE STUDIO <span className="eyebrow-dot">✳</span></div>
          <h1>Make your brand<br/> <span className="headline-accent">impossible</span> to ignore.</h1>
          <p className="hero-lead">We turn ideas into clear, compelling visual experiences. Thoughtful design for brands with something to say.</p>
          <div className="hero-actions"><a className="button button-primary" href="#booking">Start a project <ArrowUpRight size={17}/></a><a className="text-link" href="#work">Explore our work <ArrowRight size={16}/></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>A</span><span>✳</span><span>+</span></div><p><strong>Strategy meets creativity.</strong><br/>Built for ambitious ideas and growing brands.</p></div>
        </div>
        <div className="hero-art" aria-label="Abstract AUREN brand artwork">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
          <div className="art-card card-back"><span>FORM / FUNCTION</span><b>01</b></div>
          <div className="art-card card-front"><div className="art-sun"></div><div className="art-letter">A</div><div className="art-card-foot"><span>DESIGN WITH INTENT</span><span>2026 — STUDIO</span></div></div>
          <div className="art-caption"><span className="caption-star">✳</span><span>IDEAS, MADE<br/>VISIBLE.</span></div>
        </div>
        <div className="hero-bottom"><span>INDEPENDENT BY DESIGN</span><span>CREATIVITY WITH PURPOSE</span><span>BASED IN MALAWI · WORKING EVERYWHERE</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker">01 / THE STUDIO</div>
        <div className="intro-content"><h2>Good design looks good.<br/><em>Great design means something.</em></h2><div><p className="body-large">AUREN is a creative home for brands, businesses and people ready to make a stronger impression.</p><p>From the first spark of an idea to the final detail, we bring clarity, character and purpose to every creative project.</p><a className="underlined-link" href="#services">Discover what we do <ArrowUpRight size={15}/></a></div></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading"><div><div className="section-kicker">02 / SELECTED WORK</div><h2>Made to make<br/><em>an impression.</em></h2></div><a className="underlined-link" href="#booking">Discuss your project <ArrowUpRight size={15}/></a></div>
        <div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.name}><div className={'project-art '+p.tone}><div className="project-top"><span>{p.type}</span><span>0{i+1} / 03</span></div><div className="project-monogram">{p.mark}</div><div className="project-stamp">AUREN<br/>SELECTED</div><div className="project-bottom"><span>VISUAL<br/>IDENTITY</span><span className="round-arrow"><ArrowUpRight/></span></div></div><div className="project-meta"><div><h3>{p.name}</h3><p>{p.desc}</p></div><span className="project-index">0{i+1}</span></div></article>)}</div>
        <p className="note">Portfolio preview — replace these sample project cards with approved client work before launch.</p>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="section-kicker">03 / WHAT WE DO</div><div className="services-layout"><h2>Creative solutions.<br/><em>Real-world impact.</em></h2><div className="service-list">{services.map(([n,t,d])=><div className="service-row" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight className="service-arrow"/></div>)}</div></div>
      </section>

      <section className="academy-section section-pad" id="academy"><div className="academy-orb"></div><div className="section-kicker">04 / AUREN ACADEMY</div><div className="academy-layout"><div><span className="pill"><GraduationCap size={14}/> LEARN. PRACTISE. CREATE.</span><h2>Creativity is a skill.<br/><em>Let's grow it.</em></h2><p className="body-large">Practical design education for curious minds, emerging creatives and entrepreneurs who want to communicate better.</p><a className="button button-light" href="#contact">Explore the academy <ArrowUpRight size={17}/></a></div><div className="academy-feature"><div className="academy-feature-icon"><Palette size={25}/></div><span>LEARNING PATH 001</span><h3>Design foundations</h3><p>Build your eye, understand layout, colour, typography and visual storytelling.</p><div className="feature-progress"><span></span></div><small>COMING SOON</small></div></div></section>

      <section className="recommend-section section-pad"><div className="section-kicker">05 / CREATIVE INTELLIGENCE</div><div className="recommend-layout"><div><h2>Not sure where<br/>to start? <em>We can help.</em></h2><p className="body-large">Get thoughtful creative direction for your business, brand or next big idea.</p><a className="underlined-link" href="#contact">Get a recommendation <ArrowUpRight size={15}/></a></div><div className="recommend-card"><Sparkles size={24}/><span>THE AUREN CREATIVE GUIDE</span><h3>Find the right direction for your brand.</h3><p>Tell us what you're building. We'll help you think through the visual direction, content and next steps.</p><div className="recommend-tags"><span>Branding</span><span>Colour</span><span>Typography</span><span>Content</span></div></div></div></section>

      <section className="insights-section section-pad" id="insights"><div className="section-heading"><div><div className="section-kicker">06 / THE JOURNAL</div><h2>Ideas worth<br/><em>sharing.</em></h2></div><a className="underlined-link" href="#newsletter">Get studio updates <ArrowUpRight size={15}/></a></div><div className="insight-grid"><article><div className="insight-art insight-one"><span>THINK<br/>BRAND.</span></div><small>BRANDING / 5 MIN READ</small><h3>Your brand is more than your logo. Here's why.</h3><a href="#newsletter">Read the story <ArrowUpRight size={14}/></a></article><article><div className="insight-art insight-two"><span>TYPE<br/>MATTERS.</span></div><small>DESIGN / 4 MIN READ</small><h3>Typography: the quiet force behind strong design.</h3><a href="#newsletter">Read the story <ArrowUpRight size={14}/></a></article><article><div className="insight-art insight-three"><span>CREATE<br/>BETTER.</span></div><small>CREATIVITY / 6 MIN READ</small><h3>Using AI as a creative partner, not a shortcut.</h3><a href="#newsletter">Read the story <ArrowUpRight size={14}/></a></article></div><p className="note">Editorial cards are sample content and should be replaced with original published articles.</p></section>

      <section className="booking-section section-pad" id="booking"><div><div className="section-kicker">07 / LET'S WORK TOGETHER</div><h2>Have an idea?<br/><em>Let's give it form.</em></h2><p className="body-large">Tell us what you need. We'll take it from there.</p></div><div className="booking-panel"><div className="booking-icon"><CalendarDays/></div><h3>Start your project enquiry</h3><p>Share a few details about your project and we'll get back to you with the next steps.</p><a className="button button-primary" href="mailto:hello@aurenstudio.com?subject=Project%20Enquiry">Enquire about a project <ArrowUpRight size={17}/></a><small>Booking portal and live availability coming in the next build.</small></div></section>

      <section className="newsletter-section section-pad" id="newsletter"><div><div className="section-kicker">08 / THE AUREN LETTER</div><h2>A little inspiration.<br/><em>Delivered.</em></h2><p>Design thinking, useful resources and studio updates. No noise, just good ideas.</p></div><form className="newsletter-form" onSubmit={subscribe}><label htmlFor="email">YOUR EMAIL ADDRESS</label><div className="email-input"><input id="email" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required/><button aria-label="Subscribe"><ArrowUpRight/></button></div>{subscribed?<p className="success"><CheckCircle2 size={15}/> Thanks — the newsletter signup interface is working. Connect an email service before launch.</p>:<small>By subscribing, you agree to receive occasional studio updates.</small>}</form></section>

      <section className="final-cta section-pad" id="contact"><span className="final-star">✳</span><div className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</div><h2>Let's make<br/><em>something matter.</em></h2><a className="button button-light" href="mailto:hello@aurenstudio.com?subject=Let's%20work%20together">Talk to the studio <ArrowUpRight size={17}/></a></section>
    </main>
    <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#"><span className="brand-mark">A</span><span className="brand-word">AUREN<span className="brand-sub">CREATIVE & BRAND STUDIO</span></span></a><p>Thoughtful design.<br/>Powerful identities.</p><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="Facebook"><Facebook/></a><a href="#contact" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:hello@aurenstudio.com" aria-label="Email"><Mail/></a></div></div><div className="footer-bottom"><span>© 2026 AUREN CREATIVE & BRAND STUDIO</span><span>MADE WITH INTENTION · MALAWI</span><a href="#">BACK TO TOP ↑</a></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
