import React, { useState, useEffect, useRef } from 'react';
import announcementImg from '../assets/HSSC result announce 2026.jpeg';

/* ─── sleek SVG icons ───────────────────────────────────── */
const IconCheck = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="7 12.5 10.5 16 17 9"/>
  </svg>
);
const IconAward = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
  </svg>
);
const IconLayers = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/>
    <polyline points="2 17 12 22 22 17"/>
    <polyline points="2 12 12 17 22 12"/>
  </svg>
);

/* ─── data ──────────────────────────────────────────────── */
const RESULTS = [
  {
    Icon: IconCheck,
    title: 'FBISE HSSC-I Results 2025',
    tag: 'Declared',
    tagColor: '#16a34a',
    tagBg: 'rgba(22,163,74,0.12)',
    iconColor: '#16a34a',
    desc: 'Annual exam results are now live on the FBISE official portal.',
  },
  {
    Icon: IconAward,
    title: 'Calligraphy Competition 2025',
    tag: 'Announced',
    tagColor: '#b45309',
    tagBg: 'rgba(180,83,9,0.12)',
    iconColor: '#b45309',
    desc: 'Winners announced. Certificates will be distributed at a ceremony.',
  },
  {
    Icon: IconLayers,
    title: 'Fine Arts Course — Batch 3',
    tag: 'Completed',
    tagColor: '#1d4ed8',
    tagBg: 'rgba(29,78,216,0.12)',
    iconColor: '#1d4ed8',
    desc: 'New batch registrations opening soon. Stay tuned.',
  },
];

const UPCOMING = [
  { title: 'FBISE HSSC-I Annual Exams', date: 'Oct 2026', tag: 'Upcoming',           dot: '#D4A017' },
  { title: 'Calligraphy Competition',   date: 'Nov 2026', tag: 'Registration Open',   dot: '#16a34a' },
  { title: 'Fine Arts Exhibition',      date: 'Dec 2026', tag: 'Coming Soon',         dot: '#3b82f6' },
];

const TABS = [
  { id: 'notice',   label: 'Notice'   },
  { id: 'results',  label: 'Results'  },
  { id: 'upcoming', label: 'Upcoming' },
];

/* ─── countdown helper ──────────────────────────────────── */
const RESULT_DATE = new Date('2026-09-09T11:30:00+05:00');

function useCountdown(targetDate) {
  const calc = () => {
    const diff = targetDate - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
    const s = Math.floor(diff / 1000);
    return {
      days:    Math.floor(s / 86400),
      hours:   Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600)  / 60),
      seconds: s % 60,
      done: false,
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ─── component ─────────────────────────────────────────── */
export default function AnnouncementPopup() {
  const [open,    setOpen]    = useState(false);
  const [closing, setClosing] = useState(false);
  const [tab,     setTab]     = useState('notice');
  const timerRef = useRef(null);
  const countdown = useCountdown(RESULT_DATE);

  useEffect(() => {
    timerRef.current = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(timerRef.current);
  }, []);

  const close = () => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 420);
  };

  if (!open) return null;

  /* ── shared card style for results / upcoming ── */
  const cardStyle = {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    padding: '14px 16px',
    borderRadius: '14px',
    background: '#F8F9FB',
    border: '1px solid #E8EBF0',
    marginBottom: '10px',
    transition: 'box-shadow .2s, transform .2s',
    cursor: 'default',
  };

  return (
    <>
      {/* ── STYLES ── */}
      <style>{`
        @keyframes _bdIn  { from{opacity:0}         to{opacity:1} }
        @keyframes _bdOut { from{opacity:1}         to{opacity:0} }
        @keyframes _popIn {
          0%   { opacity:0; transform:scale(.86) translateY(22px); }
          60%  { opacity:1; transform:scale(1.02) translateY(-4px); }
          100% {            transform:scale(1)   translateY(0); }
        }
        @keyframes _popOut {
          from { opacity:1; transform:scale(1) translateY(0); }
          to   { opacity:0; transform:scale(.9) translateY(14px); }
        }
        @keyframes _tabSlide {
          from { opacity:0; transform:translateY(8px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes _dot {
          0%,100% { transform:scale(1);   opacity:1; }
          50%     { transform:scale(.55); opacity:.4; }
        }
        @keyframes _blobFloat {
          0%,100% { transform:translate(0,0) scale(1); }
          50%     { transform:translate(6px,-10px) scale(1.04); }
        }
        @keyframes _imgFloat {
          0%,100% { transform:translateY(0px) scale(1); }
          50%     { transform:translateY(-8px) scale(1.015); }
        }
        @keyframes _imgGlow {
          0%,100% { box-shadow:0 8px 32px rgba(0,0,0,.35), 0 0 0 0 rgba(212,160,23,0); }
          50%     { box-shadow:0 16px 48px rgba(0,0,0,.45), 0 0 28px 6px rgba(212,160,23,.18); }
        }
        @keyframes _shimmer {
          0%   { background-position:-400px 0; }
          100% { background-position:400px 0; }
        }

        ._bd  { animation: _bdIn  .35s ease both; }
        ._bdX { animation: _bdOut .38s ease both; }
        ._pop { animation: _popIn  .52s cubic-bezier(.34,1.4,.64,1) both; }
        ._popX{ animation: _popOut .38s cubic-bezier(.4,0,.2,1) both; }

        ._tabContent { animation: _tabSlide .3s ease both; }

        ._dot { animation: _dot 1.6s infinite; }

        ._blob1 { animation: _blobFloat 6s ease-in-out infinite; }
        ._blob2 { animation: _blobFloat 8s ease-in-out infinite reverse; }
        ._imgAnimate { animation: _imgFloat 4s ease-in-out infinite, _imgGlow 4s ease-in-out infinite; }

        ._closeBtn:hover { background:rgba(255,255,255,.18)!important; transform:rotate(90deg); }
        ._tabBtn:hover   { background:rgba(255,255,255,.07)!important; }
        ._ctaBtn:hover   { filter:brightness(1.08); transform:translateY(-1px);
                           box-shadow:0 6px 20px rgba(212,160,23,.45)!important; }
        ._skipBtn:hover  { color:#0A1F44!important; }
        ._card:hover     { box-shadow:0 4px 16px rgba(10,31,68,.10)!important;
                           transform:translateY(-1px); }

        /* scrollbar */
        ._scroll::-webkit-scrollbar        { width:4px; }
        ._scroll::-webkit-scrollbar-track  { background:transparent; }
        ._scroll::-webkit-scrollbar-thumb  { background:#D4A01755; border-radius:4px; }

        /* mobile-only image inside right panel */
        ._mobileImg { display:none; }

        /* mobile */
        @media(max-width:640px){
          ._splitWrap   { max-height:92vh!important; max-width:95vw!important; }
          ._leftPanel   { display:none!important; }
          ._rightPanel  { border-radius:20px!important; }
          ._mobileImg   { display:block; }
        }
      `}</style>

      {/* ── BACKDROP ── */}
      <div
        className={closing ? '_bdX' : '_bd'}
        onClick={close}
        style={{
          position:'fixed', inset:0, zIndex:9998,
          background:'rgba(5,16,36,.78)',
          backdropFilter:'blur(6px)',
          WebkitBackdropFilter:'blur(6px)',
        }}
      />

      {/* ── POPUP SHELL ── */}
      <div style={{
        position:'fixed', inset:0, zIndex:9999,
        display:'flex', alignItems:'center', justifyContent:'center',
        padding:'16px', pointerEvents:'none',
      }}>
        <div
          className={`_splitWrap ${closing ? '_popX' : '_pop'}`}
          style={{
            pointerEvents:'all',
            width:'100%', maxWidth:'820px',
            minHeight:'580px', maxHeight:'90vh',
            borderRadius:'20px',
            overflow:'hidden',
            display:'flex',
            boxShadow:'0 24px 80px rgba(5,16,36,.55), 0 0 0 1px rgba(212,160,23,.22)',
          }}
        >

          {/* ════════════════ LEFT PANEL ════════════════ */}
          <div
            className="_leftPanel"
            style={{
              flex:'0 0 340px',
              background:'linear-gradient(160deg,#0A1F44 0%,#1A3464 55%,#0D2850 100%)',
              position:'relative',
              overflowY:'auto',
              overflowX:'hidden',
              display:'flex',
              flexDirection:'column',
              alignItems:'center',
              justifyContent:'center',
              padding:'36px 28px',
              borderRadius:'20px 0 0 20px',
            }}
          >
            {/* decorative blobs — like dribbble ref */}
            <div className="_blob1" style={{
              position:'absolute', top:'-50px', left:'-50px',
              width:'220px', height:'220px', borderRadius:'50%',
              background:'radial-gradient(circle,rgba(212,160,23,.18) 0%,transparent 70%)',
            }}/>
            <div className="_blob2" style={{
              position:'absolute', bottom:'-60px', right:'-40px',
              width:'200px', height:'200px', borderRadius:'50%',
              background:'radial-gradient(circle,rgba(26,52,100,.9) 0%,rgba(212,160,23,.08) 70%)',
            }}/>

            {/* top tag badge */}
            <div className="_tagBadge" style={{
              position:'absolute', top:'22px', left:'22px',
              display:'flex', alignItems:'center', gap:'6px',
              background:'rgba(212,160,23,.15)',
              border:'1px solid rgba(212,160,23,.35)',
              borderRadius:'20px', padding:'4px 12px',
            }}>
              <span className="_dot" style={{
                width:'7px', height:'7px', borderRadius:'50%', background:'#D4A017', flexShrink:0,
              }}/>
              <span style={{ color:'#EBB630', fontSize:'11px', fontWeight:'600', letterSpacing:'1px', fontFamily:'Inter,sans-serif' }}>
                LIVE UPDATES
              </span>
            </div>

            {/* close button (top-right) */}
            <button
              onClick={close}
              className="_closeBtn"
              aria-label="Close"
              style={{
                position:'absolute', top:'16px', right:'16px',
                width:'32px', height:'32px', borderRadius:'50%',
                border:'1px solid rgba(255,255,255,.18)',
                background:'rgba(255,255,255,.08)',
                color:'rgba(255,255,255,.7)', cursor:'pointer',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'15px', transition:'all .25s',
              }}
            >✕</button>

            {/* announcement image */}
            <div
              className="_imgAnimate"
              style={{
                width:'100%', borderRadius:'16px',
                overflow:'hidden',
                border:'1px solid rgba(212,160,23,.3)',
                position:'relative', zIndex:1,
                flexShrink:0,
              }}
            >
              <img
                src={announcementImg}
                alt="FBISE HSSC-I Official Announcement"
                style={{
                  width:'100%', height:'auto',
                  objectFit:'contain', display:'block',
                  background:'#fff',
                }}
              />
              {/* ribbon */}
              <div style={{
                position:'absolute', bottom:'0', left:'0', right:'0',
                background:'linear-gradient(to top,rgba(5,16,36,.9),transparent)',
                padding:'26px 14px 10px',
              }}>
                <span style={{
                  fontSize:'10px', fontWeight:'700', letterSpacing:'1.2px',
                  color:'#EBB630', fontFamily:'Inter,sans-serif', textTransform:'uppercase',
                }}>Result Announcement</span>
              </div>
            </div>

            {/* ── Countdown Timer ── */}
            <div style={{
              position:'relative', zIndex:1,
              width:'100%', marginTop:'16px',
              background:'rgba(255,255,255,.06)',
              border:'1px solid rgba(212,160,23,.25)',
              borderRadius:'14px',
              padding:'12px 10px 10px',
              flexShrink:0,
            }}>
              <p style={{
                margin:'0 0 8px', textAlign:'center',
                fontSize:'9px', fontWeight:'700', letterSpacing:'1.4px',
                color:'#EBB630', fontFamily:'Inter,sans-serif', textTransform:'uppercase',
              }}>
                {countdown.done ? '🎉 Result Announced!' : '⏳ Time Until Result'}
              </p>
              {countdown.done ? (
                <p style={{ textAlign:'center', color:'#fff', fontFamily:'Poppins,sans-serif', fontSize:'13px', fontWeight:'700', margin:0 }}>
                  Result is Live!
                </p>
              ) : (
                <div style={{ display:'flex', gap:'6px', justifyContent:'center' }}>
                  {[{v: countdown.days, l:'Days'}, {v: countdown.hours, l:'Hrs'}, {v: countdown.minutes, l:'Min'}, {v: countdown.seconds, l:'Sec'}].map(({v, l}) => (
                    <div key={l} style={{
                      flex:1, background:'rgba(10,31,68,.55)',
                      border:'1px solid rgba(212,160,23,.2)',
                      borderRadius:'8px', padding:'6px 2px',
                      textAlign:'center',
                    }}>
                      <div style={{
                        fontSize:'18px', fontWeight:'800',
                        color:'#EBB630', fontFamily:'Poppins,sans-serif',
                        lineHeight:'1',
                      }}>{String(v).padStart(2,'0')}</div>
                      <div style={{
                        fontSize:'8px', fontWeight:'600', letterSpacing:'.8px',
                        color:'rgba(235,182,48,.55)', fontFamily:'Inter,sans-serif',
                        textTransform:'uppercase', marginTop:'3px',
                      }}>{l}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* tagline below timer */}
            <p style={{
              color:'rgba(235,182,48,.65)', fontSize:'10px',
              textAlign:'center', margin:'10px 0 0',
              fontFamily:'Inter,sans-serif', lineHeight:'1.5',
              position:'relative', zIndex:1,
            }}>
              Intelligence Educational Academy — Official Portal
            </p>
          </div>

          {/* ════════════════ RIGHT PANEL ════════════════ */}
          <div
            className="_rightPanel _scroll"
            style={{
              flex:1,
              background:'#fff',
              display:'flex',
              flexDirection:'column',
              borderRadius:'0 20px 20px 0',
              overflowY:'auto',
            }}
          >
            {/* ── right header ── */}
            <div style={{ padding:'28px 28px 0', flexShrink:0 }}>
              {/* eyebrow */}
              <p style={{
                margin:'0 0 6px', fontSize:'12px', fontWeight:'600',
                color:'#D4A017', letterSpacing:'1.2px',
                fontFamily:'Inter,sans-serif', textTransform:'uppercase',
              }}>
                IEA Notice Board
              </p>
              {/* heading */}
              <h2 style={{
                margin:'0 0 6px', fontFamily:'Poppins,sans-serif',
                fontSize:'clamp(20px,3.2vw,28px)', fontWeight:'700',
                color:'#0A1F44', lineHeight:'1.2', letterSpacing:'-0.4px',
              }}>
                We've Got Important<br/>
                <span style={{
                  background:'linear-gradient(90deg,#D4A017,#A67C12)',
                  WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
                }}>News For You 📢</span>
              </h2>
              <p style={{
                margin:'0 0 22px', fontSize:'13px', color:'#64748B',
                fontFamily:'Inter,sans-serif', lineHeight:'1.6',
              }}>
                Stay up-to-date with the latest announcements, results &amp; upcoming events from IEA.
              </p>

              {/* ── TABS ── */}
              <div style={{
                display:'flex', gap:'0',
                borderBottom:'2px solid #E8EBF0',
                marginBottom:'0',
              }}>
                {TABS.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    style={{
                      flex:1,
                      padding:'9px 8px 10px',
                      border:'none',
                      borderBottom: tab === t.id ? '2px solid #0A1F44' : '2px solid transparent',
                      marginBottom:'-2px',
                      cursor:'pointer',
                      fontSize:'12px',
                      fontWeight: tab === t.id ? '700' : '500',
                      fontFamily:'Inter,sans-serif',
                      transition:'all .2s',
                      background:'transparent',
                      color: tab === t.id ? '#0A1F44' : '#94A3B8',
                      letterSpacing:'0.2px',
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* ── TAB CONTENT ── */}
            <div className="_scroll" style={{ flex:1, padding:'20px 28px', overflowY:'auto' }}>

              {/* ── Notice tab ── */}
              {tab === 'notice' && (
                <div key="notice" className="_tabContent">

                  {/* mobile-only announcement image */}
                  <div className="_mobileImg" style={{ marginBottom:'14px' }}>
                    <div style={{
                      borderRadius:'14px', overflow:'hidden',
                      border:'1px solid rgba(212,160,23,.3)',
                      position:'relative',
                    }}>
                      <img
                        src={announcementImg}
                        alt="FBISE HSSC-I Announcement"
                        style={{ width:'100%', height:'auto', objectFit:'contain', display:'block', background:'#fff' }}
                      />
                      <div style={{
                        position:'absolute', bottom:0, left:0, right:0,
                        background:'linear-gradient(to top,rgba(5,16,36,.85),transparent)',
                        padding:'22px 12px 8px',
                      }}>
                        <span style={{ fontSize:'10px', fontWeight:'700', letterSpacing:'1px', color:'#EBB630', fontFamily:'Inter,sans-serif', textTransform:'uppercase' }}>Official Notice</span>
                      </div>
                    </div>
                  </div>

                  {/* highlight box */}
                  <div style={{
                    background:'linear-gradient(135deg,#FEF9EC,#FDF3D0)',
                    border:'1px solid rgba(212,160,23,.35)',
                    borderRadius:'14px', padding:'16px 18px', marginBottom:'14px',
                  }}>
                    <div style={{ marginBottom:'8px' }}>
                      <span style={{
                        fontSize:'11px', fontWeight:'700', color:'#92600A',
                        letterSpacing:'1px', fontFamily:'Inter,sans-serif',
                        textTransform:'uppercase',
                      }}>FBISE HSSC-I Official Announcement</span>
                    </div>
                    <p style={{ margin:0, fontSize:'13px', color:'#78350F', fontFamily:'Inter,sans-serif', lineHeight:'1.6' }}>
                      The official FBISE announcement regarding HSSC-I examination schedule,
                      results &amp; enrolment deadlines has been issued. Please review the notice
                      carefully and complete your registration before the deadline.
                    </p>
                  </div>
                  {/* exam date pill — single */}
                  <div style={{
                    display:'flex', alignItems:'center', gap:'12px',
                    padding:'12px 16px', borderRadius:'12px',
                    background:'linear-gradient(135deg,#FEF9EC,#FDF3D0)',
                    border:'1px solid rgba(212,160,23,.3)',
                  }}>
                    <span style={{ fontSize:'12px', color:'#92600A', fontFamily:'Inter,sans-serif', fontWeight:'500' }}>Result Announcement Date</span>
                    <span style={{ marginLeft:'auto', fontSize:'13px', fontWeight:'800', color:'#78350F', fontFamily:'Poppins,sans-serif' }}>9 Sep 2026</span>
                  </div>
                </div>
              )}

              {/* ── Results tab ── */}
              {tab === 'results' && (
                <div key="results" className="_tabContent">
                  {RESULTS.map((r, i) => (
                    <div key={i} className="_card" style={cardStyle}>
                      <div style={{
                        width:'40px', height:'40px', borderRadius:'10px', flexShrink:0,
                        background:r.tagBg, display:'flex', alignItems:'center',
                        justifyContent:'center',
                      }}>
                        <r.Icon color={r.iconColor} />
                      </div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'8px', flexWrap:'wrap' }}>
                          <p style={{ margin:'0 0 3px', fontSize:'13px', fontWeight:'700', color:'#0A1F44', fontFamily:'Poppins,sans-serif' }}>{r.title}</p>
                          <span style={{
                            fontSize:'10px', fontWeight:'700', color:r.tagColor,
                            background:r.tagBg, borderRadius:'6px',
                            padding:'2px 8px', whiteSpace:'nowrap', fontFamily:'Inter,sans-serif',
                          }}>{r.tag}</span>
                        </div>
                        <p style={{ margin:0, fontSize:'12px', color:'#64748B', fontFamily:'Inter,sans-serif', lineHeight:'1.5' }}>{r.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* ── Upcoming tab ── */}
              {tab === 'upcoming' && (
                <div key="upcoming" className="_tabContent">
                  <div style={{
                    display:'flex', alignItems:'center', gap:'12px',
                    padding:'12px 16px', borderRadius:'12px',
                    background:'linear-gradient(135deg,#FEF9EC,#FDF3D0)',
                    border:'1px solid rgba(212,160,23,.3)',
                  }}>
                    <span style={{ fontSize:'18px' }}>📅</span>
                    <span style={{ fontSize:'12px', color:'#92600A', fontFamily:'Inter,sans-serif', fontWeight:'500' }}>Result Announcement Date</span>
                    <span style={{ marginLeft:'auto', fontSize:'13px', fontWeight:'800', color:'#78350F', fontFamily:'Poppins,sans-serif' }}>9 Sep 2026</span>
                  </div>
                </div>
              )}
            </div>

            {/* ── right footer ── */}
            <div style={{
              padding:'16px 28px 22px', flexShrink:0,
              borderTop:'1px solid #F1F4F8',
              display:'flex', flexDirection:'column', gap:'10px',
            }}>
              <button
                onClick={close}
                className="_ctaBtn"
                style={{
                  width:'100%', padding:'13px',
                  borderRadius:'12px', border:'none',
                  background:'linear-gradient(135deg,#0A1F44 0%,#1A3464 100%)',
                  color:'#EBB630', fontWeight:'700', fontSize:'14px',
                  fontFamily:'Poppins,sans-serif', cursor:'pointer',
                  transition:'all .22s',
                  boxShadow:'0 4px 18px rgba(10,31,68,.3)',
                  letterSpacing:'.3px',
                }}
              >
                Got It
              </button>
              <button
                onClick={close}
                className="_skipBtn"
                style={{
                  background:'none', border:'none', cursor:'pointer',
                  fontSize:'12px', color:'#94A3B8', fontFamily:'Inter,sans-serif',
                  transition:'color .2s', padding:'2px',
                }}
              >
                Skip for now
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
