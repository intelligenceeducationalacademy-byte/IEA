import React, { useState, useEffect, useRef } from 'react';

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

const TABS = [
  { id: 'notice',   label: 'Notice'   },
  { id: 'results',  label: 'Recent Events' },
  { id: 'upcoming', label: 'Upcoming' },
];

/* ─── component ─────────────────────────────────────────── */
export default function AnnouncementPopup() {
  const [open,    setOpen]    = useState(false);
  const [closing, setClosing] = useState(false);
  const [tab,     setTab]     = useState('notice');
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(timerRef.current);
  }, []);

  const close = () => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 420);
  };

  if (!open) return null;

  /* ── shared card style for recent events ── */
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

        ._bd  { animation: _bdIn  .35s ease both; }
        ._bdX { animation: _bdOut .38s ease both; }
        ._pop { animation: _popIn  .52s cubic-bezier(.34,1.4,.64,1) both; }
        ._popX{ animation: _popOut .38s cubic-bezier(.4,0,.2,1) both; }

        ._tabContent { animation: _tabSlide .3s ease both; }

        ._closeBtn:hover { background:#E8EBF0!important; color:#0A1F44!important; }
        ._ctaBtn:hover   { filter:brightness(1.08); transform:translateY(-1px);
                           box-shadow:0 6px 20px rgba(212,160,23,.45)!important; }
        ._skipBtn:hover  { color:#0A1F44!important; }
        ._card:hover     { box-shadow:0 4px 16px rgba(10,31,68,.10)!important;
                           transform:translateY(-1px); }

        /* scrollbar */
        ._scroll::-webkit-scrollbar        { width:4px; }
        ._scroll::-webkit-scrollbar-track  { background:transparent; }
        ._scroll::-webkit-scrollbar-thumb  { background:#D4A01755; border-radius:4px; }

        /* mobile */
        @media(max-width:640px){
          ._splitWrap   { max-height:92vh!important; max-height:92dvh!important; }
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
            width:'100%', maxWidth:'480px',
            maxHeight:'90vh',
            borderRadius:'20px',
            overflow:'hidden',
            display:'flex',
            boxShadow:'0 24px 80px rgba(5,16,36,.55), 0 0 0 1px rgba(212,160,23,.22)',
          }}
        >

          <div
            className="_scroll"
            style={{
              flex:1,
              background:'#fff',
              display:'flex',
              flexDirection:'column',
              borderRadius:'20px',
              overflowY:'auto',
            }}
          >
            {/* ── header ── */}
            <div style={{ padding:'28px 28px 0', flexShrink:0, position:'relative' }}>
              <button
                onClick={close}
                className="_closeBtn"
                aria-label="Close"
                style={{
                  position:'absolute', top:'18px', right:'18px',
                  width:'32px', height:'32px', borderRadius:'50%',
                  border:'none', background:'#F1F4F8', color:'#475569',
                  cursor:'pointer', fontSize:'14px', transition:'all .2s',
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}
              >✕</button>
              {/* eyebrow */}
              <p style={{
                margin:'0 0 6px', fontSize:'12px', fontWeight:'600',
                color:'#86620E', letterSpacing:'1.2px',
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
                Stay up-to-date with the latest announcements, recent events &amp; upcoming activities at IEA.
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
                      padding:'9px 4px 10px',
                      whiteSpace:'nowrap',
                      border:'none',
                      borderBottom: tab === t.id ? '2px solid #0A1F44' : '2px solid transparent',
                      marginBottom:'-2px',
                      cursor:'pointer',
                      fontSize:'12px',
                      fontWeight: tab === t.id ? '700' : '500',
                      fontFamily:'Inter,sans-serif',
                      transition:'all .2s',
                      background:'transparent',
                      color: tab === t.id ? '#0A1F44' : '#64748B',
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
                  <div style={{
                    textAlign:'center', padding:'28px 16px', borderRadius:'14px',
                    background:'#F8F9FB', border:'1px dashed #D5DBE5',
                  }}>
                    <div style={{ fontSize:'26px', marginBottom:'8px' }}>📌</div>
                    <p style={{ margin:'0 0 4px', fontSize:'14px', fontWeight:'700', color:'#0A1F44', fontFamily:'Poppins,sans-serif' }}>
                      No new notices right now
                    </p>
                    <p style={{ margin:0, fontSize:'12px', color:'#64748B', fontFamily:'Inter,sans-serif', lineHeight:'1.5' }}>
                      Important announcements from IEA will appear here. Check back soon!
                    </p>
                  </div>
                </div>
              )}

              {/* ── Recent Events tab ── */}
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
                    textAlign:'center', padding:'28px 16px', borderRadius:'14px',
                    background:'#F8F9FB', border:'1px dashed #D5DBE5',
                  }}>
                    <div style={{ fontSize:'26px', marginBottom:'8px' }}>📅</div>
                    <p style={{ margin:'0 0 4px', fontSize:'14px', fontWeight:'700', color:'#0A1F44', fontFamily:'Poppins,sans-serif' }}>
                      New events coming soon
                    </p>
                    <p style={{ margin:0, fontSize:'12px', color:'#64748B', fontFamily:'Inter,sans-serif', lineHeight:'1.5' }}>
                      Upcoming workshops and activities will be announced here. Stay tuned!
                    </p>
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
                  fontSize:'12px', color:'#64748B', fontFamily:'Inter,sans-serif',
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
