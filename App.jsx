import { useState, useEffect, useRef } from 'react'
import imgFounder from './founder.jpg'

/* ─────────────────────────────────────────────
   BRAND TOKENS
───────────────────────────────────────────── */
const A = '#ED6F19'   // amber — use sparingly
const K = '#0A0A0A'   // near-black
const W = '#FFFFFF'

/* ─────────────────────────────────────────────
   LOGO — one component, two color modes.
   Navbar: h=34. Hero: h=72. Footer: h=22.
   Never any other sizes.
───────────────────────────────────────────── */
function Logo({ h = 34, dark = false }) {
  const ink = dark ? W : K
  return (
    <svg height={h} viewBox="0 0 800 200" fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display:'block', flexShrink:0 }}
      role="img" aria-label="Provara">
      <path fill={ink} d="M133.55,75.93a17.35,17.35,0,0,1,7.78,6.47,19.75,19.75,0,0,1,0,20,17.22,17.22,0,0,1-7.78,6.5,29.07,29.07,0,0,1-11.92,2.26H109.74v15.19H100V73.68h21.66A29.24,29.24,0,0,1,133.55,75.93Zm-2.67,24.22a9.45,9.45,0,0,0,3.31-7.75,9.45,9.45,0,0,0-3.31-7.74q-3.32-2.72-9.7-2.71H109.74v20.91h11.44Q127.57,102.86,130.88,100.15Z"/>
      <path fill={ink} d="M224.36,126.32,213.6,110.9a17.14,17.14,0,0,1-2,.08H199.69v15.34h-9.78V73.68h21.66a29.17,29.17,0,0,1,11.92,2.25,17.37,17.37,0,0,1,7.79,6.47,18.13,18.13,0,0,1,2.7,10,17.83,17.83,0,0,1-2.89,10.23,17.18,17.18,0,0,1-8.31,6.39l12.11,17.3Zm-3.54-41.66q-3.3-2.72-9.7-2.71H199.69v21h11.43q6.39,0,9.7-2.74a9.55,9.55,0,0,0,3.31-7.79A9.42,9.42,0,0,0,220.82,84.66Z"/>
      <path fill={ink} d="M291.06,123.58a26,26,0,0,1-10.15-9.7,28,28,0,0,1,0-27.76,26,26,0,0,1,10.15-9.7,31.93,31.93,0,0,1,29,0,26,26,0,0,1,10.16,9.67,28.13,28.13,0,0,1,0,27.82,26,26,0,0,1-10.16,9.67,31.93,31.93,0,0,1-29,0Zm24-7.45a17.1,17.1,0,0,0,6.61-6.62,20,20,0,0,0,0-19,17.1,17.1,0,0,0-6.61-6.62,20.15,20.15,0,0,0-19,0,17.1,17.1,0,0,0-6.61,6.62,20,20,0,0,0,0,19,17.1,17.1,0,0,0,6.61,6.62,20.15,20.15,0,0,0,19,0Z"/>
      <path fill={A} d="M426.89,73.68,404,126.32h-9.63l-23-52.64h10.6l17.53,40.61,17.67-40.61Z"/>
      <polygon fill={A} points="506.37 126.32 516.53 126.32 492.77 73.68 483.14 73.68 459.45 126.32 469.53 126.32 487.88 83.45 506.37 126.32"/>
      <path fill={ink} d="M593.77,126.32,583,110.9a17.24,17.24,0,0,1-2,.08H569.1v15.34h-9.78V73.68H581a29.21,29.21,0,0,1,11.92,2.25,17.37,17.37,0,0,1,7.79,6.47,18.13,18.13,0,0,1,2.7,10,17.83,17.83,0,0,1-2.89,10.23,17.18,17.18,0,0,1-8.31,6.39l12.11,17.3Zm-3.54-41.66q-3.3-2.72-9.7-2.71H569.1v21h11.43q6.39,0,9.7-2.74a9.55,9.55,0,0,0,3.31-7.79A9.42,9.42,0,0,0,590.23,84.66Z"/>
      <polygon fill={ink} points="689.87 126.32 700.03 126.32 676.27 73.68 666.64 73.68 642.95 126.32 653.03 126.32 671.38 83.45 689.87 126.32"/>
    </svg>
  )
}

/* ─────────────────────────────────────────────
   VA MONOGRAM — extracted from full logo.
   Used as:
   • A subtle watermark (hero bg, contact bg)
   • A section separator icon  
   • Credential badge marker
   Always in amber. Never resized arbitrarily.
   Small use: size=20. Medium: size=36. Watermark: size=240.
───────────────────────────────────────────── */
function VA({ size = 36, opacity = 1 }) {
  // VA portion viewBox isolated from the full 800×200 logo
  return (
    <svg
      width={size * 1.32}
      height={size}
      viewBox="390 65 220 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display:'block', opacity }}
      aria-hidden="true"
    >
      <path fill={A} d="M426.89,73.68,404,126.32h-9.63l-23-52.64h10.6l17.53,40.61,17.67-40.61Z"/>
      <polygon fill={A} points="506.37 126.32 516.53 126.32 492.77 73.68 483.14 73.68 459.45 126.32 469.53 126.32 487.88 83.45 506.37 126.32"/>
    </svg>
  )
}

/* ─────────────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('in'); obs.disconnect() } },
      { threshold: 0.08 }
    )
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return ref
}

const PAD = 'clamp(22px,5.5vw,88px)'
const MW  = '1240px'

/* ─────────────────────────────────────────────
   NAVBAR
   Logo: h=34, one consistent size.
   Dark bg over hero, paper bg once scrolled.
───────────────────────────────────────────── */
function Navbar() {
  const [sc, setSc] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setSc(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const dark = !sc
  const links = [
    ['Services',     '#services'],
    ['P6 Scheduling','#scheduling'],
    ['Sectors',      '#sectors'],
    ['Leadership',   '#leadership'],
    ['Contact',      '#contact'],
  ]

  return (
    <header style={{
      position:'fixed', top:0, left:0, right:0, zIndex:200,
      height:'68px', padding:`0 ${PAD}`,
      display:'flex', alignItems:'center', justifyContent:'space-between',
      background: dark ? 'rgba(10,10,10,.96)' : 'rgba(245,242,238,.97)',
      borderBottom: dark ? '1px solid rgba(255,255,255,.09)' : '1px solid var(--rule)',
      backdropFilter: 'blur(20px)',
      transition: 'background .5s, border-color .5s',
    }}>
      <a href="#" style={{ textDecoration:'none' }}>
        <Logo h={34} dark={dark} />
      </a>
      <nav className="hm" style={{ display:'flex', gap:'36px' }}>
        {links.map(([l,h]) => (
          <a key={l} href={h} className="nl"
            style={{ color: dark ? 'rgba(255,255,255,.55)' : undefined }}>
            {l}
          </a>
        ))}
      </nav>
      <a href="#contact" className="btn-a hm"
        style={{ padding:'10px 22px', fontSize:'10px' }}>
        Let's Talk
      </a>
      {/* Mobile burger */}
      <button className="sm" onClick={() => setOpen(!open)}
        style={{ background:'none', border:'none', cursor:'pointer',
          padding:'8px', flexDirection:'column', gap:'5px' }}
        aria-label="Menu">
        {[0,1,2].map(i => (
          <span key={i} style={{
            display:'block', width:'22px', height:'1.5px',
            background: dark ? 'rgba(255,255,255,.8)' : 'var(--ink)',
            transition:'all .3s',
            transform: open && i===0 ? 'rotate(45deg) translate(4px,4px)'
                     : open && i===2 ? 'rotate(-45deg) translate(4px,-4px)' : 'none',
            opacity: open && i===1 ? 0 : 1,
          }} />
        ))}
      </button>
      {open && (
        <div style={{
          position:'fixed', inset:0, top:'68px',
          background:'rgba(245,242,238,.99)',
          display:'flex', flexDirection:'column',
          alignItems:'center', justifyContent:'center', gap:'28px', zIndex:199,
        }}>
          {links.map(([l,h]) => (
            <a key={l} href={h} className="nl"
              style={{ fontSize:'15px', letterSpacing:'.16em' }}
              onClick={() => setOpen(false)}>{l}</a>
          ))}
          <a href="#contact" className="btn-a" onClick={() => setOpen(false)}>Let's Talk</a>
        </div>
      )}
    </header>
  )
}

/* ─────────────────────────────────────────────
   HERO
   The LOGO at h=72 IS the hero visual.
   VA monogram as a large faint background shape.
   Clean, centered, restrained.
───────────────────────────────────────────── */
function Hero() {
  return (
    <section style={{
      position:'relative',
      minHeight:'100vh',
      background: K,
      display:'flex', flexDirection:'column',
      justifyContent:'center', alignItems:'flex-start',
      overflow:'hidden',
      padding:`0 ${PAD}`,
    }}>
      {/* Fine grid — blueprint reference */}
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none',
        backgroundImage:`
          linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)`,
        backgroundSize:'72px 72px',
      }} />

      {/* VA monogram — large, right side, very faint geometric presence */}
      <div className="bg-vap" style={{
        position:'absolute', right:'-6%', top:'50%',
        transform:'translateY(-52%)',
        pointerEvents:'none',
      }}>
        <VA size={300} opacity={1} />
      </div>

      {/* Amber accent — left edge */}
      <div style={{
        position:'absolute', left:0, top:'20%', bottom:'20%',
        width:'2px',
        background:`linear-gradient(to bottom, transparent, ${A} 30%, ${A} 70%, transparent)`,
        opacity:.4,
      }} />

      {/* Content */}
      <div style={{ position:'relative', zIndex:2, maxWidth:'760px', paddingTop:'68px' }}>

        {/* Eyebrow */}
        <div className="h1" style={{
          display:'flex', alignItems:'center', gap:'12px', marginBottom:'44px',
        }}>
          <span className="ar" />
          <span style={{
            fontFamily:'var(--mono)', fontSize:'9px',
            letterSpacing:'.26em', textTransform:'uppercase',
            color:'rgba(255,255,255,.4)',
          }}>
            Vision Aligned&nbsp;&nbsp;·&nbsp;&nbsp;Value Assured
          </span>
        </div>

        {/* LOGO — restrained, authoritative at h=56 */}
        <div className="h2" style={{ marginBottom:'32px' }}>
          <Logo h={56} dark={true} />
        </div>

        {/* Amber rule */}
        <div className="hL ar" style={{ marginBottom:'24px' }} />

        {/* Tagline — refined, not bold */}
        <p className="h3" style={{
          fontFamily:'var(--display)',
          fontWeight:300,
          fontSize:'clamp(18px,2vw,26px)',
          lineHeight:1.5,
          letterSpacing:'-.01em',
          color:'rgba(255,255,255,.6)',
          maxWidth:'520px',
          marginBottom:'36px',
        }}>
          Strategic construction management, P6 scheduling,
          and owner's representation — San Antonio, TX.
        </p>

        {/* CTAs */}
        <div className="h4" style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
          <a href="#contact" className="btn-a">Schedule a Consultation →</a>
          <a href="#services" className="btn-ow">View Services</a>
        </div>

        {/* VA taglines */}
        <div className="h5" style={{
          display:'flex', alignItems:'center', gap:'28px',
          marginTop:'48px',
          paddingTop:'28px',
          borderTop:'1px solid rgba(255,255,255,.08)',
        }}>
          {[['Vision Aligned',''],['Value Assured','']].map(([label]) => (
            <div key={label} style={{ display:'flex', alignItems:'center', gap:'10px' }}>
              <VA size={18} opacity={.9} />
              <span style={{
                fontFamily:'var(--mono)', fontSize:'9px',
                letterSpacing:'.18em', textTransform:'uppercase',
                color:'rgba(255,255,255,.35)',
              }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="sb-anim" style={{
        position:'absolute', bottom:'32px', right:`${PAD}`,
        display:'flex', flexDirection:'column', alignItems:'center', gap:'6px',
      }}>
        <div style={{
          width:'1px', height:'44px',
          background:`linear-gradient(to bottom, ${A}, transparent)`,
        }} />
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SERVICES
───────────────────────────────────────────── */
const SVCS = [
  ["Owner's Representation",     "Independent owner-side advocacy through design, procurement, and construction. Your interests protected at every decision point — not your contractor's."],
  ["Construction Management",    "Full program oversight from groundbreaking through closeout: contractor coordination, schedule control, quality assurance, and cost management."],
  ["Capital Project Advisory",   "Strategic guidance on delivery methods, budget structuring, procurement strategy, and risk allocation for major capital investments."],
  ["Development Consulting",     "Pre-development advisory covering feasibility, entitlement strategy, design management, and delivery planning for ground-up development."],
  ["Facilities & Asset Strategy","Long-range planning, operational readiness, and asset management frameworks that protect the value of built environments over time."],
  ["Due Diligence & Risk",       "Independent technical review, project audits, and risk assessments for investors, lenders, and acquirers evaluating construction exposure."],
  ["Program Management",         "Multi-site, multi-phase program oversight with standardized reporting, governance, and controls from a single accountable point of contact."],
  ["Contractor Coordination",    "Structured RFI and submittal management, interface coordination across trades, and documentation frameworks that prevent disputes."],
]

function Services() {
  const rH = useReveal()
  return (
    <section id="services" style={{
      background:'var(--paper)',
      padding:`clamp(72px,9vw,120px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MW, margin:'0 auto' }}>

        {/* Header */}
        <div ref={rH} className="rv" style={{
          display:'flex', justifyContent:'space-between',
          alignItems:'flex-end', marginBottom:'56px',
          flexWrap:'wrap', gap:'20px',
        }}>
          <div>
            <span className="slbl">What We Do</span>
            <h2 className="dh" style={{
              fontSize:'clamp(34px,3.8vw,52px)',
              color:'var(--ink)', margin:0,
            }}>
              Services built for<br />
              <em style={{ color:A }}>owners who demand more.</em>
            </h2>
          </div>
          {/* VA used as section accent — consistent medium size */}
          <VA size={36} opacity={.6} />
        </div>

        {/* Service rows */}
        {SVCS.map(([title, body], i) => {
          const r = useReveal()
          return (
            <div key={title} ref={r} className={`rv d${Math.min((i%4)+1,4)}`}
              style={{
                display:'grid',
                gridTemplateColumns:'48px 1fr 1.1fr',
                gap:'0',
                padding:'26px 0',
                borderBottom:'1px solid var(--rule)',
                transition:'background .25s',
                cursor:'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background='rgba(237,111,25,.03)'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}
            >
              <span style={{
                fontFamily:'var(--mono)', fontSize:'10px',
                color:'var(--ghost)', paddingTop:'3px',
                letterSpacing:'.06em',
              }}>
                {String(i+1).padStart(2,'0')}
              </span>
              <h3 style={{
                fontFamily:'var(--ui)', fontWeight:500,
                fontSize:'clamp(14px,1.3vw,16px)',
                color:'var(--ink)', lineHeight:1.35,
                paddingRight:'32px',
              }}>
                {title}
              </h3>
              <p style={{
                fontFamily:'var(--ui)', fontWeight:300,
                fontSize:'14px', lineHeight:1.85,
                color:'var(--mid)', margin:0,
              }}>
                {body}
              </p>
            </div>
          )
        })}

        {/* CTA strip */}
        <div style={{
          marginTop:'48px',
          display:'flex', justifyContent:'space-between',
          alignItems:'center', flexWrap:'wrap', gap:'16px',
        }}>
          <p style={{
            fontFamily:'var(--ui)', fontWeight:300,
            fontSize:'14px', color:'var(--ghost)',
            fontStyle:'italic',
          }}>
            Every engagement includes rigorous CPM scheduling and documentation
            that protects the owner's position.
          </p>
          <a href="#contact" className="btn-a">Request Consultation →</a>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   P6 SCHEDULING — dark section, emphasis
───────────────────────────────────────────── */
const SCHED = [
  ['CPM', 'CPM Schedule Development',       "Baseline schedules built to Critical Path Method standards — activity-sequenced, resource-loaded, structured to withstand owner, lender, and contractor review."],
  ['P6',  'Primavera P6 & MS Project',       "Expert delivery in both platforms. Schedules your field team can execute and your PM can defend in any review meeting."],
  ['UPD', 'Schedule Updates & Maintenance',  "Periodic updates with variance analysis, look-ahead windows, and clear narrative reporting — written in plain English, not just Gantt charts."],
  ['DEL', 'Delay Analysis & Claims',         "Forensic schedule analysis, time impact assessments, and contemporaneous documentation that protects your position in disputes."],
  ['REC', 'Recovery Scheduling',             "When a project falls behind, we identify critical path bottlenecks, model recovery scenarios, and build executable acceleration plans."],
  ['OWN', "Owner's Schedule Review",         "Independent audit of contractor-submitted schedules — finding logic errors and unrealistic durations before they compound."],
]

function Scheduling() {
  const rH = useReveal()
  const [active, setActive] = useState(0)
  return (
    <section id="scheduling" style={{
      background: K,
      padding:`clamp(72px,9vw,120px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MW, margin:'0 auto' }}>

        {/* Header */}
        <div ref={rH} className="rv" style={{
          display:'grid', gridTemplateColumns:'1fr 1fr',
          gap:'clamp(32px,5vw,80px)', alignItems:'end',
          marginBottom:'64px',
          paddingBottom:'40px',
          borderBottom:'1px solid rgba(255,255,255,.08)',
        }} className="rv g2">
          <div>
            <span className="slbl" style={{ color:A }}>Scheduling Services</span>
            <h2 className="dh" style={{
              fontSize:'clamp(32px,3.8vw,50px)',
              color:W, margin:0,
            }}>
              Schedules that<br />
              <em style={{ color:A }}>survive scrutiny.</em>
            </h2>
          </div>
          <div>
            <p style={{
              fontFamily:'var(--ui)', fontWeight:300,
              fontSize:'15px', lineHeight:2,
              color:'rgba(255,255,255,.45)', marginBottom:'24px',
            }}>
              Most schedules satisfy a contract requirement, not manage a project.
              We build CPM and P6 schedules that are field-executable, legally
              defensible, and genuinely useful — from bid phase through closeout.
            </p>
            {/* VA used as content accent here, same medium size */}
            <div style={{
              display:'flex', alignItems:'center', gap:'14px',
              paddingTop:'20px', borderTop:'1px solid rgba(255,255,255,.08)',
            }}>
              <VA size={22} opacity={.8} />
              <span style={{
                fontFamily:'var(--mono)', fontSize:'9px',
                letterSpacing:'.18em', color:'rgba(255,255,255,.35)',
                textTransform:'uppercase',
              }}>
                Primavera P6 · CPM · MS Project · Forensic Analysis
              </span>
            </div>
          </div>
        </div>

        {/* Interactive schedule list */}
        {SCHED.map(([code, title, body], i) => {
          const r = useReveal()
          const on = active === i
          return (
            <div key={code} ref={r}
              className={`rv d${Math.min((i%3)+1,4)}`}
              onClick={() => setActive(i)}
              style={{
                display:'grid',
                gridTemplateColumns:`56px 1fr ${on ? '1fr' : '0'}`,
                gap:0, padding:'22px 0',
                borderBottom:'1px solid rgba(255,255,255,.07)',
                cursor:'pointer', overflow:'hidden',
                transition:'all .4s cubic-bezier(.16,1,.3,1)',
              }}
            >
              <div style={{ display:'flex', flexDirection:'column', gap:'3px' }}>
                <span style={{
                  fontFamily:'var(--mono)', fontSize:'8px',
                  letterSpacing:'.12em',
                  color: on ? A : 'rgba(255,255,255,.2)',
                  transition:'color .3s',
                }}>
                  {String(i+1).padStart(2,'0')}
                </span>
                <span style={{
                  fontFamily:'var(--mono)', fontSize:'8px',
                  letterSpacing:'.12em',
                  color: on ? A : 'rgba(255,255,255,.2)',
                  transition:'color .3s',
                }}>
                  {code}
                </span>
              </div>
              <h3 style={{
                fontFamily:'var(--ui)', fontWeight: on ? 500 : 400,
                fontSize:'clamp(14px,1.3vw,16px)',
                color: on ? W : 'rgba(255,255,255,.45)',
                lineHeight:1.35, paddingRight:'24px',
                transition:'color .3s, font-weight .3s',
              }}>
                {title}
              </h3>
              <div style={{
                overflow:'hidden',
                maxHeight: on ? '200px' : 0,
                opacity: on ? 1 : 0,
                transition:'max-height .5s cubic-bezier(.16,1,.3,1), opacity .4s',
              }}>
                <p style={{
                  fontFamily:'var(--ui)', fontWeight:300,
                  fontSize:'13px', lineHeight:1.85,
                  color:'rgba(255,255,255,.4)', margin:'0 0 14px',
                }}>
                  {body}
                </p>
                <a href="#contact" style={{
                  fontFamily:'var(--mono)', fontSize:'9px',
                  letterSpacing:'.14em', color:A,
                  textDecoration:'none', textTransform:'uppercase',
                }}>
                  Get a Quote →
                </a>
              </div>
            </div>
          )
        })}

        {/* Bottom note */}
        <div style={{
          marginTop:'2px',
          padding:'28px 32px',
          background:'rgba(237,111,25,.08)',
          borderTop:`2px solid ${A}`,
          display:'flex', alignItems:'center',
          justifyContent:'space-between', flexWrap:'wrap', gap:'16px',
        }}>
          <p style={{
            fontFamily:'var(--display)', fontWeight:300, fontStyle:'italic',
            fontSize:'clamp(15px,1.4vw,19px)',
            color:'rgba(255,255,255,.65)', margin:0, maxWidth:'520px',
          }}>
            Every schedule includes a written narrative, logic summary, and
            critical path explanation in plain English.
          </p>
          <a href="#contact" className="btn-a" style={{ flexShrink:0 }}>
            Get a Schedule Quote →
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTORS
───────────────────────────────────────────── */
const SECTORS = [
  ['Commercial Construction',   'Office, retail, mixed-use'],
  ['Self Storage Development',  'Ground-up and conversion'],
  ['Healthcare Facilities',     'Complex regulated environments'],
  ['Capital Projects',          'Institutional & government scale'],
  ['Industrial & Logistics',    'Warehouse, manufacturing'],
  ['Mixed-Use Development',     'Phased, multi-stakeholder'],
  ['Institutional & Education', 'Campus and civic programs'],
  ['Investment Due Diligence',  'Lender and acquirer review'],
]

function Sectors() {
  const rH = useReveal()
  return (
    <section id="sectors" style={{
      background:'var(--paper2)',
      padding:`clamp(72px,9vw,120px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MW, margin:'0 auto' }}>
        <div ref={rH} className="rv" style={{
          display:'flex', justifyContent:'space-between',
          alignItems:'flex-end', marginBottom:'48px',
          flexWrap:'wrap', gap:'20px',
        }}>
          <div>
            <span className="slbl">Sectors</span>
            <h2 className="dh" style={{ fontSize:'clamp(30px,3.4vw,46px)', color:'var(--ink)', margin:0 }}>
              Who we serve.
            </h2>
          </div>
          <p style={{
            fontFamily:'var(--ui)', fontWeight:300, fontSize:'14px',
            lineHeight:1.85, color:'var(--mid)', maxWidth:'320px', margin:0,
          }}>
            Owners, developers, GCs, subcontractors, and institutional investors
            across complex project types.
          </p>
        </div>

        <div style={{
          display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))',
          gap:'1px', background:'var(--rule)',
        }}>
          {SECTORS.map(([name, sub], i) => {
            const r = useReveal()
            return (
              <div key={name} ref={r} className={`rv d${(i%4)+1}`}
                style={{
                  background:'var(--paper2)',
                  padding:'32px 28px',
                  borderTop:'2px solid transparent',
                  transition:'border-color .3s, background .3s',
                  cursor:'default',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderTopColor=A; e.currentTarget.style.background='var(--paper)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderTopColor='transparent'; e.currentTarget.style.background='var(--paper2)'; }}
              >
                {/* VA used as a micro icon before sector number */}
                <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'14px' }}>
                  <VA size={14} opacity={.45} />
                  <span style={{
                    fontFamily:'var(--mono)', fontSize:'8px',
                    letterSpacing:'.12em', color:'var(--ghost)',
                  }}>
                    {String(i+1).padStart(2,'0')}
                  </span>
                </div>
                <h3 style={{
                  fontFamily:'var(--ui)', fontWeight:500,
                  fontSize:'15px', color:'var(--ink)',
                  lineHeight:1.3, marginBottom:'6px',
                }}>
                  {name}
                </h3>
                <p style={{
                  fontFamily:'var(--mono)', fontSize:'9px',
                  letterSpacing:'.1em', color:'var(--ghost)', margin:0,
                }}>
                  {sub}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   LEADERSHIP
───────────────────────────────────────────── */
function Leadership() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="leadership" style={{ background:'var(--paper)', overflow:'hidden' }}>
      <div style={{
        display:'grid', gridTemplateColumns:'1fr 1fr',
        minHeight:'88vh',
      }} className="g2">

        {/* Photo */}
        <div ref={r1} className="rv" style={{ position:'relative', minHeight:'560px' }}>
          {/* Amber corner brackets */}
          <div style={{ position:'absolute', top:0, left:0, width:'48px', height:'48px',
            borderTop:`2px solid ${A}`, borderLeft:`2px solid ${A}`, zIndex:2 }} />
          <div style={{ position:'absolute', bottom:0, right:0, width:'48px', height:'48px',
            borderBottom:`2px solid ${A}`, borderRight:`2px solid ${A}`, zIndex:2 }} />
          <img src={imgFounder} alt="Mithul Yeldandi"
            style={{
              position:'absolute', inset:0,
              width:'100%', height:'100%',
              objectFit:'cover', objectPosition:'center 10%',
              filter:'grayscale(10%) contrast(1.04)',
            }} />
          {/* Name overlay */}
          <div style={{
            position:'absolute', bottom:0, left:0, right:0, zIndex:3,
            background:'linear-gradient(to top, rgba(10,10,10,.88) 0%, transparent 100%)',
            padding:'60px 32px 28px',
          }}>
            <div style={{
              fontFamily:'var(--display)', fontWeight:500,
              fontSize:'clamp(24px,3vw,36px)', color:W,
              letterSpacing:'-.01em', lineHeight:1.05,
              marginBottom:'6px',
            }}>
              Mithul Yeldandi
            </div>
            <div style={{
              fontFamily:'var(--mono)', fontSize:'9px',
              letterSpacing:'.18em', textTransform:'uppercase',
              color:A,
            }}>
              Founder &amp; Principal · PMP · CCM
            </div>
          </div>
        </div>

        {/* Bio */}
        <div ref={r2} className="rv d2" style={{
          padding:'clamp(56px,7vw,96px) clamp(22px,5vw,72px)',
          background:'var(--paper)',
          display:'flex', flexDirection:'column',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'28px' }}>
            <span className="ar" />
            <span className="slbl" style={{ marginBottom:0 }}>Leadership</span>
          </div>

          <p style={{
            fontFamily:'var(--ui)', fontWeight:300,
            fontSize:'15px', lineHeight:2, color:'var(--mid)', marginBottom:'18px',
          }}>
            Mithul Yeldandi founded Provara with a clear conviction: owners deserve the
            same caliber of strategic construction leadership that major institutions take
            for granted. His career sits at the intersection of owner representation,
            capital project delivery, and construction management.
          </p>
          <p style={{
            fontFamily:'var(--ui)', fontWeight:300,
            fontSize:'15px', lineHeight:2, color:'var(--mid)', marginBottom:'18px',
          }}>
            He has led construction and facilities operations at the director level,
            managed projects for one of the nation's top-ranked ENR general contractors,
            and holds a Master's in Construction Management from UT Arlington.
          </p>
          <p style={{
            fontFamily:'var(--ui)', fontWeight:300,
            fontSize:'15px', lineHeight:2, color:'var(--mid)', marginBottom:'36px',
          }}>
            Mithul serves as Program Chair for the CMAA South Central Texas Chapter
            and as a Program Evaluator for ABET.
          </p>

          {/* Credential tiles — VA used as the bullet mark */}
          <div style={{
            display:'grid', gridTemplateColumns:'1fr 1fr',
            gap:'1px', background:'var(--rule)',
            border:'1px solid var(--rule)',
            marginBottom:'36px',
          }}>
            {[
              ['PMP',  'Project Management Professional'],
              ['CCM',  'Certified Construction Manager'],
              ['MCM',  'Master of Construction Mgmt'],
              ['CMAA', 'Program Chair, South Central TX'],
              ['ABET', 'Program Evaluator'],
              ['P6',   'Primavera P6 Expert'],
            ].map(([code, label]) => (
              <div key={code} style={{
                background:'var(--paper)',
                padding:'18px 20px',
                display:'flex', alignItems:'center', gap:'12px',
              }}>
                {/* VA micro icon as bullet */}
                <VA size={16} opacity={.5} />
                <div>
                  <div style={{
                    fontFamily:'var(--mono)', fontSize:'10px',
                    letterSpacing:'.1em', color:A, fontWeight:700,
                    marginBottom:'2px',
                  }}>{code}</div>
                  <div style={{
                    fontFamily:'var(--ui)', fontWeight:300,
                    fontSize:'11px', color:'var(--mid)',
                    lineHeight:1.4,
                  }}>{label}</div>
                </div>
              </div>
            ))}
          </div>

          <blockquote style={{
            borderLeft:`2px solid ${A}`,
            paddingLeft:'20px',
            marginTop:'auto',
          }}>
            <p style={{
              fontFamily:'var(--display)', fontStyle:'italic',
              fontWeight:400, fontSize:'clamp(15px,1.4vw,18px)',
              lineHeight:1.75, color:'var(--ink)', margin:'0 0 10px',
            }}>
              "Projects fail in the gaps between responsibility and accountability.
              We close those gaps."
            </p>
            <cite style={{
              fontFamily:'var(--mono)', fontSize:'9px',
              letterSpacing:'.14em', color:'var(--ghost)', fontStyle:'normal',
            }}>
              — MITHUL YELDANDI, FOUNDER
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   APPROACH
───────────────────────────────────────────── */
const STEPS = [
  ['01', 'Align Before You Build',      'Every engagement begins with a deep diagnostic — scope, risk, team capability, owner objectives. Misalignment at the start compounds exponentially through construction.'],
  ['02', 'Build Defensible Systems',    'We install the reporting structures, documentation standards, and decision protocols that give owners real-time visibility and legal defensibility throughout.'],
  ['03', 'Close the Gaps',              'Most projects fail in the white space between contracts. We identify those gaps early and assign ownership before they become disputes or claims.'],
  ['04', 'Deliver With Accountability', 'We measure success against your objectives — not industry averages. On-budget, on-schedule, and operationally ready is the standard we hold ourselves to.'],
]

function Approach() {
  const rH = useReveal()
  return (
    <section id="approach" style={{
      background: K,
      padding:`clamp(72px,9vw,120px) ${PAD}`,
    }}>
      <div style={{ maxWidth:MW, margin:'0 auto' }}>
        <div ref={rH} className="rv" style={{ marginBottom:'56px' }}>
          <span className="slbl" style={{ color:A }}>Our Approach</span>
          <h2 className="dh" style={{ fontSize:'clamp(32px,3.8vw,50px)', color:W, margin:0 }}>
            Execution without<br />
            <em style={{ color:A }}>blind spots.</em>
          </h2>
        </div>

        <div style={{
          display:'grid', gridTemplateColumns:'1fr 1fr',
          gap:'1px', background:'rgba(255,255,255,.05)',
        }} className="g2">
          {STEPS.map(([n, title, body], i) => {
            const r = useReveal()
            return (
              <div key={n} ref={r} className={`rv d${i+1}`}
                style={{
                  padding:'44px 40px',
                  background: K,
                  borderTop:'2px solid transparent',
                  transition:'border-color .3s, background .3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderTopColor=A; e.currentTarget.style.background='rgba(237,111,25,.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderTopColor='transparent'; e.currentTarget.style.background=K; }}
              >
                <div style={{
                  display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px',
                }}>
                  {/* VA as a tiny section marker */}
                  <VA size={18} opacity={.5} />
                  <span style={{
                    fontFamily:'var(--mono)', fontSize:'9px',
                    letterSpacing:'.14em', color:'rgba(237,111,25,.5)',
                  }}>{n}</span>
                </div>
                <h3 style={{
                  fontFamily:'var(--ui)', fontWeight:500,
                  fontSize:'clamp(15px,1.4vw,17px)',
                  color:W, marginBottom:'12px', lineHeight:1.3,
                }}>{title}</h3>
                <p style={{
                  fontFamily:'var(--ui)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.85,
                  color:'rgba(255,255,255,.42)', margin:0,
                }}>{body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   CONTACT
───────────────────────────────────────────── */
function Contact() {
  const r1 = useReveal(), r2 = useReveal()
  const [form, setForm] = useState({ name:'', company:'', service:'', message:'' })
  const [sent, setSent] = useState(false)

  const submit = e => {
    e.preventDefault()
    const sub  = encodeURIComponent(`Provara — ${form.name}${form.company ? ' · '+form.company : ''}`)
    const body = encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nService: ${form.service}\n\n${form.message}`)
    window.open(`mailto:info@provarausa.com?subject=${sub}&body=${body}`)
    setSent(true)
  }

  const fi = {
    width:'100%', background:'transparent',
    border:'none', borderBottom:'1px solid rgba(255,255,255,.14)',
    padding:'11px 0', fontFamily:'var(--ui)', fontWeight:300,
    fontSize:'14px', color:W, outline:'none',
    transition:'border-color .25s',
  }
  const lb = {
    fontFamily:'var(--mono)', fontSize:'9px',
    letterSpacing:'.18em', textTransform:'uppercase',
    color:'rgba(255,255,255,.3)', display:'block', marginBottom:'7px',
  }

  return (
    <section id="contact" style={{ background: K }}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr' }} className="g2">

        {/* Left panel */}
        <div ref={r1} className="rv" style={{
          padding:`clamp(64px,8vw,112px) ${PAD}`,
          borderRight:'1px solid rgba(255,255,255,.06)',
          display:'flex', flexDirection:'column', justifyContent:'space-between',
        }}>
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'28px' }}>
              <span className="ar" />
              <span className="slbl" style={{ marginBottom:0, color:A }}>Contact</span>
            </div>
            <h2 className="dh" style={{
              fontSize:'clamp(40px,5vw,68px)',
              color:W, lineHeight:.92, marginBottom:'32px',
            }}>
              Bring control<br />back to the<br />
              <em style={{ color:A }}>project.</em>
            </h2>
            <p style={{
              fontFamily:'var(--ui)', fontWeight:300,
              fontSize:'15px', lineHeight:2,
              color:'rgba(255,255,255,.4)',
              maxWidth:'380px', marginBottom:'48px',
            }}>
              Tell us about your project. We respond within one business day
              with an honest assessment of where we can add value.
            </p>
            <div style={{ marginBottom:'16px' }}>
              <div style={{
                fontFamily:'var(--mono)', fontSize:'9px',
                letterSpacing:'.2em', color:A, marginBottom:'6px',
              }}>EMAIL</div>
              <a href="mailto:info@provarausa.com"
                style={{
                  fontFamily:'var(--display)', fontSize:'clamp(16px,2vw,24px)',
                  color:W, textDecoration:'none', letterSpacing:'-.01em',
                  transition:'color .25s', display:'block',
                }}
                onMouseEnter={e => e.currentTarget.style.color=A}
                onMouseLeave={e => e.currentTarget.style.color=W}>
                info@provarausa.com
              </a>
            </div>
          </div>

          {/* Footer brand block — Logo + VA taglines */}
          <div style={{
            paddingTop:'32px',
            borderTop:'1px solid rgba(255,255,255,.08)',
          }}>
            <Logo h={22} dark={true} />
            <div style={{
              display:'flex', gap:'20px', marginTop:'16px', flexWrap:'wrap',
            }}>
              {['Vision Aligned', 'Value Assured'].map(label => (
                <div key={label} style={{
                  display:'flex', alignItems:'center', gap:'8px',
                }}>
                  <VA size={14} opacity={.55} />
                  <span style={{
                    fontFamily:'var(--mono)', fontSize:'8px',
                    letterSpacing:'.16em', textTransform:'uppercase',
                    color:'rgba(255,255,255,.28)',
                  }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div ref={r2} className="rv d2" style={{
          padding:`clamp(64px,8vw,112px) ${PAD}`,
          background:'var(--ink2)',
        }}>
          {sent ? (
            <div style={{
              height:'100%', display:'flex', flexDirection:'column',
              alignItems:'center', justifyContent:'center',
              textAlign:'center', gap:'20px',
            }}>
              {/* VA as success mark */}
              <VA size={44} opacity={1} />
              <h3 className="dh" style={{ fontSize:'32px', color:W }}>
                Email draft ready.
              </h3>
              <p style={{
                fontFamily:'var(--ui)', fontWeight:300, fontSize:'14px',
                color:'rgba(255,255,255,.38)', maxWidth:'300px', lineHeight:1.8,
              }}>
                Your email client has opened. Send when ready — we respond
                within one business day.
              </p>
              <button onClick={() => setSent(false)} style={{
                fontFamily:'var(--mono)', fontSize:'9px',
                letterSpacing:'.14em', color:A,
                background:'none', border:'none', cursor:'pointer',
                textTransform:'uppercase',
              }}>
                ← Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display:'flex', flexDirection:'column' }}>
              <h3 className="dh" style={{
                fontSize:'clamp(22px,2.5vw,32px)',
                color:W, marginBottom:'40px', lineHeight:1,
              }}>
                Tell us about<br />your project.
              </h3>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'28px', marginBottom:'28px' }}>
                <div>
                  <label style={lb}>Name *</label>
                  <input required type="text" placeholder="Jane Smith"
                    value={form.name}
                    onChange={e => setForm({...form, name:e.target.value})}
                    style={fi}
                    onFocus={e => e.target.style.borderBottomColor=A}
                    onBlur={e => e.target.style.borderBottomColor='rgba(255,255,255,.14)'} />
                </div>
                <div>
                  <label style={lb}>Company</label>
                  <input type="text" placeholder="Organization"
                    value={form.company}
                    onChange={e => setForm({...form, company:e.target.value})}
                    style={fi}
                    onFocus={e => e.target.style.borderBottomColor=A}
                    onBlur={e => e.target.style.borderBottomColor='rgba(255,255,255,.14)'} />
                </div>
              </div>

              <div style={{ marginBottom:'28px' }}>
                <label style={lb}>Service Interest</label>
                <select value={form.service}
                  onChange={e => setForm({...form, service:e.target.value})}
                  style={{ ...fi, appearance:'none', cursor:'pointer',
                    color: form.service ? W : 'rgba(255,255,255,.3)' }}
                  onFocus={e => e.target.style.borderBottomColor=A}
                  onBlur={e => e.target.style.borderBottomColor='rgba(255,255,255,.14)'}>
                  <option value="" style={{background:'#1a1a1a'}}>Select a service...</option>
                  <option style={{background:'#1a1a1a'}}>CPM / P6 Scheduling</option>
                  <option style={{background:'#1a1a1a'}}>Owner's Representation</option>
                  <option style={{background:'#1a1a1a'}}>Construction Management</option>
                  <option style={{background:'#1a1a1a'}}>Capital Project Advisory</option>
                  <option style={{background:'#1a1a1a'}}>Development Consulting</option>
                  <option style={{background:'#1a1a1a'}}>Due Diligence & Risk Oversight</option>
                  <option style={{background:'#1a1a1a'}}>Program Management</option>
                  <option style={{background:'#1a1a1a'}}>Delay Analysis & Claims</option>
                  <option style={{background:'#1a1a1a'}}>Other / Multiple</option>
                </select>
              </div>

              <div style={{ marginBottom:'40px' }}>
                <label style={lb}>Project Description *</label>
                <textarea required rows={5}
                  placeholder="Project type, location, timeline, and where you need support..."
                  value={form.message}
                  onChange={e => setForm({...form, message:e.target.value})}
                  style={{ ...fi, resize:'none', lineHeight:1.8 }}
                  onFocus={e => e.target.style.borderBottomColor=A}
                  onBlur={e => e.target.style.borderBottomColor='rgba(255,255,255,.14)'} />
              </div>

              <div style={{ display:'flex', alignItems:'center', gap:'20px', flexWrap:'wrap' }}>
                <button type="submit" className="btn-a" style={{ fontSize:'11px' }}>
                  Send Inquiry →
                </button>
                <span style={{
                  fontFamily:'var(--mono)', fontSize:'8px',
                  letterSpacing:'.12em', color:'rgba(255,255,255,.18)',
                }}>
                  OPENS YOUR EMAIL CLIENT
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      background:'var(--ink2)',
      borderTop:'1px solid rgba(255,255,255,.06)',
      padding:`clamp(40px,5vw,60px) ${PAD} 32px`,
    }}>
      <div style={{ maxWidth:MW, margin:'0 auto' }}>
        <div style={{
          display:'grid',
          gridTemplateColumns:'1.6fr 1fr 1fr 1fr',
          gap:'40px', marginBottom:'44px',
        }} className="g2">

          {/* Brand */}
          <div>
            {/* Logo at footer size — h=22, consistent */}
            <Logo h={22} dark={true} />
            <p style={{
              fontFamily:'var(--ui)', fontWeight:300, fontSize:'13px',
              color:'rgba(255,255,255,.28)', marginTop:'14px',
              lineHeight:1.8, maxWidth:'240px',
            }}>
              Construction management, P6 scheduling, and owner's representation
              for projects that cannot afford failure.
            </p>
            <div style={{
              marginTop:'16px',
              fontFamily:'var(--mono)', fontSize:'9px',
              letterSpacing:'.14em', color:'rgba(255,255,255,.2)',
              lineHeight:1.8,
            }}>
              SAN ANTONIO, TX<br />INFO@PROVARAUSA.COM
            </div>
          </div>

          {/* Nav columns */}
          {[
            { h:'COMPANY',  items:[['About','#about'],['Leadership','#leadership'],['Approach','#approach']] },
            { h:'SERVICES', items:[['P6 Scheduling','#scheduling'],["Owner's Rep",'#services'],['Construction Mgmt','#services'],['Due Diligence','#services']] },
            { h:'CONNECT',  items:[['Email Us','mailto:info@provarausa.com'],['LinkedIn','https://www.linkedin.com/in/yeldandi/'],['Schedule a Call','#contact']] },
          ].map(col => (
            <div key={col.h}>
              <div style={{
                fontFamily:'var(--mono)', fontSize:'8px',
                letterSpacing:'.22em', color:A, marginBottom:'14px',
              }}>{col.h}</div>
              {col.items.map(([lbl, href]) => (
                <a key={lbl} href={href}
                  style={{
                    display:'block', fontFamily:'var(--ui)',
                    fontWeight:300, fontSize:'13px',
                    color:'rgba(255,255,255,.3)', textDecoration:'none',
                    marginBottom:'9px', transition:'color .25s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color='rgba(255,255,255,.8)'}
                  onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,.3)'}
                  {...(href.startsWith('http') ? { target:'_blank', rel:'noopener noreferrer' } : {})}>
                  {lbl}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop:'1px solid rgba(255,255,255,.06)',
          paddingTop:'20px',
          display:'flex', justifyContent:'space-between',
          alignItems:'center', flexWrap:'wrap', gap:'12px',
        }}>
          <p style={{
            fontFamily:'var(--mono)', fontSize:'8px',
            letterSpacing:'.14em', color:'rgba(255,255,255,.18)', margin:0,
          }}>
            © {new Date().getFullYear()} PROVARA. ALL RIGHTS RESERVED.
          </p>
          {/* VA taglines in footer — same small size as hero */}
          <div style={{ display:'flex', alignItems:'center', gap:'20px' }}>
            {['Vision Aligned','Value Assured'].map(label => (
              <div key={label} style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                <VA size={13} opacity={.4} />
                <span style={{
                  fontFamily:'var(--mono)', fontSize:'8px',
                  letterSpacing:'.14em', textTransform:'uppercase',
                  color:'rgba(255,255,255,.2)',
                }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────
   APP
───────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Scheduling />
      <Sectors />
      <Leadership />
      <Approach />
      <Contact />
      <Footer />
    </>
  )
}
