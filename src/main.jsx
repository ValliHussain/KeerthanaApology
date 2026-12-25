import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Heart, Music2, MailOpen, Sparkles, Gift, Volume2, VolumeX } from 'lucide-react';
import './style.css';

function App() {
  const [opened, setOpened] = useState(false);
  const [hugged, setHugged] = useState(false);
  const [answer, setAnswer] = useState('');
  const [music, setMusic] = useState(false);
  const [name, setName] = useState('Keerthana');
  const [showNote, setShowNote] = useState(false);
  const [bursts, setBursts] = useState(0);
  const [collected, setCollected] = useState([]);
  const [teddyLine, setTeddyLine] = useState('Psst… tap me! I have a tiny message for you.');
  const [wishIndex, setWishIndex] = useState(0);
  const wishes = ['You deserve patience, kindness, and all the good things. 💗', 'Your smile makes ordinary days feel special. 🌷', 'You never have to rush your feelings. I’m listening. 🤍', 'A little reminder: you are appreciated more than you know. ✨'];

  const celebrate = () => {
    setBursts(v => v + 1);
    setTimeout(() => setBursts(v => Math.max(0, v - 1)), 1800);
  };

  const toggleMusic = () => {
    // A tiny, browser-generated chime; no external audio or autoplay.
    if (!music) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = new Ctx();
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.frequency.value = freq; osc.type = 'sine';
          gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * .18);
          gain.gain.exponentialRampToValueAtTime(.07, ctx.currentTime + i * .18 + .04);
          gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + i * .18 + .35);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * .18); osc.stop(ctx.currentTime + i * .18 + .38);
        });
      } catch(e) {}
    }
    setMusic(!music);
  };

  return <main className="page">
    <div className="glow g1"/><div className="glow g2"/>
    <header><div className="brand"><span className="brand-heart">♥</span> a little something</div>
      <button className="sound" onClick={toggleMusic} aria-label="Play a little chime">{music ? <Volume2 size={17}/> : <VolumeX size={17}/>} <span>{music ? 'Chime played' : 'A tiny chime'}</span></button>
    </header>

    <section className="hero">
      <div className="eyebrow"><Sparkles size={14}/> MADE WITH A LOT OF LOVE</div>
      <div className="bear-stage">
        <div className="float-heart h1">♥</div><div className="float-heart h2">♡</div>
        <button className="teddy teddy-button" onClick={() => setTeddyLine(v => v === 'Psst… tap me! I have a tiny message for you.' ? 'This little bear is on your team. Always. 🧸' : 'Psst… tap me! I have a tiny message for you.')} aria-label="Tap the teddy bear">🧸</button><div className="mini-bear">🐻</div>
        <div className="heart-orbit">♡</div>
      </div>
      <p className="teddy-line">{teddyLine}</p>
      <h1>Hey, {name || 'beautiful'}…<br/><em>I'm really sorry.</em></h1>
      <p className="intro">I know I may have hurt you, and I don't want to brush that aside. You matter to me, and so do your feelings.</p>
      <button className="primary" onClick={() => {setOpened(true); celebrate();}}><MailOpen size={18}/> {opened ? 'Read my note again' : 'Open a little letter'} <span>♥</span></button>
      {opened && <div className="letter card">
        <div className="letter-top"><span>♡ A NOTE FOR YOU</span><span>just us</span></div>
        <p className="script">My favourite person,</p>
        <p>I'm sorry for what happened. I won't make excuses or ask you to forget how you felt. I should have listened better and been more thoughtful.</p>
        <p>I can't promise to be perfect, but I can promise to try harder, communicate honestly, and show you through my actions that your feelings matter.</p>
        <p>Whenever you're ready, I'd really like to listen. No pressure, no rush. Just me, wanting to make things right. 💗</p>
        <div className="sign">With love, always <span>♥</span></div>
      </div>}
    </section>

    <section className="little-things">
      <div className="section-kicker">A FEW IMPORTANT REMINDERS</div>
      <h2>Because you deserve to know…</h2>
      <div className="reasons">
        <article className="reason"><span>🌷</span><h3>Your feelings matter</h3><p>I want to understand, not dismiss, what you feel.</p></article>
        <article className="reason"><span>🧸</span><h3>I'm here to listen</h3><p>Whenever you're ready, I'll give you my full attention.</p></article>
        <article className="reason"><span>✨</span><h3>I'll do better</h3><p>I'm choosing actions, not just pretty words.</p></article>
      </div>
    </section>

    <section className="hug-card card">
      <div className="hug-emoji">{hugged ? '🥹💗' : '🤗'}</div>
      <div><div className="section-kicker">A VERY IMPORTANT BUTTON</div><h2>{hugged ? 'Sending you the biggest virtual hug!' : 'Can I send you a hug?'}</h2>
      <p>{hugged ? 'Imagine the warmest, safest teddy-bear hug. No words needed.' : 'It comes with zero pressure and unlimited softness.'}</p>
      <button className="secondary" onClick={() => {setHugged(true); celebrate();}}>{hugged ? 'One more hug 🧸' : 'Tap for a teddy hug'}</button></div>
    </section>

    <section className="question">
      <div className="section-kicker">WHENEVER YOU FEEL READY</div>
      <h2>Can we talk and work this out?</h2>
      <p>There's no wrong answer. I just wanted you to know I'm here.</p>
      <div className="answers">
        <button className={answer === 'talk' ? 'answer chosen' : 'answer'} onClick={() => {setAnswer('talk'); celebrate();}}>💗 Okay, let's talk</button>
        <button className={answer === 'time' ? 'answer chosen' : 'answer'} onClick={() => setAnswer('time')}>🌙 I need a little time</button>
      </div>
      {answer && <p className="response">{answer === 'talk' ? 'Thank you. I’ll listen with an open heart. ❤️' : 'Of course. Take all the time you need. I’ll respect that. 🤍'}</p>}
    </section>

    <section className="heart-hunt card">
      <div className="section-kicker">A TINY LITTLE GAME</div>
      <h2>Help the teddy find its 5 hearts</h2>
      <p>Tap each heart to collect it. There’s a little note waiting at the end. 💌</p>
      <div className="hunt-hearts" aria-label={`${collected.length} of 5 hearts collected`}>
        {['💗','💕','💖','💘','❤️'].map((heart, i) => <button key={i} className={collected.includes(i) ? 'hunt-heart found' : 'hunt-heart'} disabled={collected.includes(i)} onClick={() => {setCollected(v => [...v, i]); celebrate();}} aria-label={`Collect heart ${i + 1}`}>{collected.includes(i) ? '✨' : heart}</button>)}
      </div>
      <div className="hunt-progress"><span style={{width: `${collected.length * 20}%`}} /></div>
      <small>{collected.length}/5 hearts collected</small>
      {collected.length === 5 && <div className="unlocked-note"><span>💌</span><strong>You found them all!</strong><p>My favourite place is wherever we can be honest, kind, and happy together. I hope we can find our way there, one small step at a time. ❤️</p></div>}
    </section>

    <section className="wish-card">
      <div className="section-kicker">A RANDOM LITTLE REMINDER</div>
      <p className="wish-text">{wishes[wishIndex]}</p>
      <button className="secondary" onClick={() => setWishIndex(v => (v + 1) % wishes.length)}>Give me another reminder ✨</button>
    </section>

    <section className="secret-wrap">
      <button className="secret" onClick={() => setShowNote(!showNote)}><Gift size={17}/> {showNote ? 'Close your tiny surprise' : 'One tiny surprise for you'}</button>
      {showNote && <div className="surprise card"><div className="big-heart">💌</div><h2>You're worth the effort.</h2><p>Not just today, not just when things are easy. I want to keep choosing kindness, patience, and us.</p></div>}
    </section>

    <footer><div className="footer-heart">♥</div><p>Made with love, and a little courage.</p><small>Whenever you're ready. No pressure. 💗</small></footer>
    {bursts > 0 && <div className="confetti" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={`${bursts}-${i}`} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%8)*.08}s`}}>{['♥','♡','✦','💕'][i%4]}</i>)}</div>}
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
