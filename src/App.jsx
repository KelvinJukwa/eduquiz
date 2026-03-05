import { useState } from "react"
import questions from "./questions"

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const ADMIN_PIN = "1234"
const YEAR = new Date().getFullYear()

// Background images per context — all featuring African/Zimbabwean students
const BG = {
  default: [
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1800&q=85",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1800&q=85",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1800&q=85",
  ],
  primary: [
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1800&q=85",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1800&q=85",
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1800&q=85",
  ],
  high: [
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1800&q=85",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1800&q=85",
    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1800&q=85",
  ],
  olevel: [
    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1800&q=85",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1800&q=85",
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1800&q=85",
  ],
  alevel: [
    "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=1800&q=85",
    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1800&q=85",
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1800&q=85",
  ],
}

const PRIMARY_LEVELS = ["ECD A", "ECD B", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7"]
const HIGH_LEVELS    = ["O Level", "A Level"]

const SUBJECT_ICONS = {
  Mathematics: "📐", English: "📖", Science: "🔬",
  "Social Studies": "🌍", Shona: "🗣️", Ndebele: "🗣️",
  History: "📜", Geography: "🗺️", Accounting: "🧾",
  Commerce: "💼", Physics: "⚛️", Chemistry: "🧪",
  Biology: "🧬", Economics: "📊",
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const shuffle = arr => [...arr].sort(() => Math.random() - 0.5)

function gradeResult(score, total) {
  const p = (score / total) * 100
  if (p >= 80) return { letter:"A", label:"Excellent",          color:"#22c55e", bg:"rgba(34,197,94,0.12)"  }
  if (p >= 70) return { letter:"B", label:"Very Good",          color:"#3b82f6", bg:"rgba(59,130,246,0.12)" }
  if (p >= 60) return { letter:"C", label:"Good",               color:"#f59e0b", bg:"rgba(245,158,11,0.12)" }
  if (p >= 50) return { letter:"D", label:"Satisfactory",       color:"#f97316", bg:"rgba(249,115,22,0.12)" }
  return             { letter:"U", label:"Needs Improvement",   color:"#ef4444", bg:"rgba(239,68,68,0.12)"  }
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [allQ, setAllQ]   = useState(questions)
  const [screen, setScreen] = useState("landing")   // landing | selectLevel | selectSubject | quiz | result | admin

  // Selection state
  const [schoolType,  setSchoolType]  = useState(null)   // "primary" | "high"
  const [hsLevel,     setHsLevel]     = useState(null)   // "O Level" | "A Level"
  const [primLevel,   setPrimLevel]   = useState(null)   // "ECD A" … "Grade 7"
  const [subject,     setSubject]     = useState(null)
  const [qCount,      setQCount]      = useState(10)

  // Quiz state
  const [quizQs,      setQuizQs]      = useState([])
  const [idx,         setIdx]         = useState(0)
  const [answers,     setAnswers]     = useState({})
  const [missing,     setMissing]     = useState([])
  const [showWarning, setShowWarning] = useState(false)

  // Admin
  const [adminOk,     setAdminOk]     = useState(false)
  const [showPin,     setShowPin]     = useState(false)
  const [pin,         setPin]         = useState("")
  const [pinErr,      setPinErr]      = useState(false)

  // Derived
  const level       = schoolType === "primary" ? primLevel : hsLevel
  const bgKey       = !schoolType ? "default" : schoolType === "primary" ? "primary" : hsLevel === "O Level" ? "olevel" : "alevel"
  const bgImages    = BG[bgKey]

  const pool = allQ.filter(q =>
    q.schoolType === schoolType &&
    q.level      === level      &&
    (subject ? q.subject === subject : true)
  )

  const availableSubjects = schoolType && level
    ? [...new Set(allQ.filter(q => q.schoolType === schoolType && q.level === level).map(q => q.subject))]
    : []

  const available = subject ? allQ.filter(q => q.schoolType === schoolType && q.level === level && q.subject === subject).length : 0

  // ── Actions ──────────────────────────────────────────────────────────────────

  function pickSchoolType(type) {
    setSchoolType(type); setPrimLevel(null); setHsLevel(null); setSubject(null)
    setScreen("selectLevel")
  }

  function pickLevel(lv) {
    if (schoolType === "primary") setPrimLevel(lv)
    else setHsLevel(lv)
    setSubject(null)
    setScreen("selectSubject")
  }

  function startQuiz() {
    const pool = allQ.filter(q => q.schoolType === schoolType && q.level === level && q.subject === subject)
    const picked = shuffle(pool).slice(0, qCount).map(q => ({ ...q, shuffledOptions: shuffle(q.options) }))
    setQuizQs(picked); setIdx(0); setAnswers({}); setMissing([]); setShowWarning(false)
    setScreen("quiz")
  }

  function answer(opt) {
    setAnswers(p => ({ ...p, [idx]: opt }))
    if (missing.includes(idx)) setMissing(p => p.filter(i => i !== idx))
  }

  function trySubmit() {
    const gaps = quizQs.map((_, i) => i).filter(i => answers[i] === undefined)
    if (gaps.length) { setMissing(gaps); setShowWarning(true); setIdx(gaps[0]); return }
    setShowWarning(false); setScreen("result")
  }

  function goHome() {
    setScreen("landing"); setSchoolType(null); setPrimLevel(null); setHsLevel(null)
    setSubject(null); setAnswers({}); setIdx(0); setMissing([]); setShowWarning(false)
  }

  function unlockAdmin() {
    if (pin === ADMIN_PIN) { setAdminOk(true); setShowPin(false); setPin(""); setPinErr(false); setScreen("admin") }
    else setPinErr(true)
  }

  const score = quizQs.filter((q, i) => answers[i] === q.answer).length

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <div style={S.root}>
      <style>{CSS(bgImages)}</style>

      {/* Dynamic full-page background */}
      <div className="pageBg" key={bgKey} />
      <div style={S.bgOverlay} />

      {screen === "landing"       && <LandingScreen       onPick={pickSchoolType} onAdmin={() => adminOk ? setScreen("admin") : setShowPin(true)} allQ={allQ} />}
      {screen === "selectLevel"   && <SelectLevelScreen   schoolType={schoolType} onPick={pickLevel} onBack={() => setScreen("landing")} />}
      {screen === "selectSubject" && <SelectSubjectScreen schoolType={schoolType} level={level} subjects={availableSubjects} allQ={allQ} subject={subject} setSubject={setSubject} qCount={qCount} setQCount={setQCount} available={available} onStart={startQuiz} onBack={() => setScreen("selectLevel")} />}
      {screen === "quiz"          && <QuizScreen          quizQs={quizQs} idx={idx} setIdx={setIdx} answers={answers} missing={missing} showWarning={showWarning} setShowWarning={setShowWarning} onAnswer={answer} onSubmit={trySubmit} onHome={goHome} schoolType={schoolType} level={level} subject={subject} />}
      {screen === "result"        && <ResultScreen        quizQs={quizQs} answers={answers} score={score} schoolType={schoolType} level={level} subject={subject} onRetry={goHome} />}
      {screen === "admin"         && <AdminScreen         allQ={allQ} setAllQ={setAllQ} onBack={goHome} />}

      {showPin && <PinModal pin={pin} setPin={setPin} pinErr={pinErr} onSubmit={unlockAdmin} onClose={() => { setShowPin(false); setPin(""); setPinErr(false) }} />}
    </div>
  )
}

// ─── LANDING SCREEN ───────────────────────────────────────────────────────────

function LandingScreen({ onPick, onAdmin, allQ }) {
  return (
    <div style={S.page}>
      {/* Top bar */}
      <div style={S.topBar}>
        <div style={S.brandRow}>
          <div style={S.brandIcon}>🎓</div>
          <div>
            <p style={S.brandName}>EduQuiz Zimbabwe</p>
            <p style={S.brandSub}>National Assessment Platform</p>
          </div>
        </div>
        <div style={S.topBarRight}>
          <span style={S.credBadge}>20+ Years Experience</span>
          <span style={S.credDivider} />
          <span style={S.credText}>Zimbabwe National Curriculum Aligned</span>
          <button onClick={onAdmin} style={S.adminBtn}>⚙ Admin</button>
        </div>
      </div>

      {/* Hero */}
      <div style={S.hero}>
        <p style={S.eyebrow}>ZIMBABWE EDUCATIONAL TECHNOLOGY INSTITUTE</p>
        <h1 style={S.heroH1}>
          Welcome to<br />
          <span style={S.heroGold}>EduQuiz Zimbabwe</span>
        </h1>
        <p style={S.heroP}>
          Trusted by educators and learners across Zimbabwe for over 20 years.<br />
          Select your education level to begin your assessment.
        </p>
      </div>

      {/* School Type Cards */}
      <div style={S.levelCardsRow}>

        {/* PRIMARY */}
        <button className="levelCard" onClick={() => onPick("primary")} style={S.levelCard}>
          <div style={S.levelCardImgWrap}>
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80" alt="Primary" style={S.levelCardImg} />
            <div style={S.levelCardImgOverlay} />
          </div>
          <div style={S.levelCardBody}>
            <div style={S.levelCardIcon}>🏫</div>
            <h2 style={S.levelCardTitle}>Primary School</h2>
            <p style={S.levelCardSub}>ECD A · ECD B · Grades 1 – 7</p>
            <p style={S.levelCardDesc}>
              Foundation through upper primary. Covers Mathematics, English, Science, Social Studies, Shona and Ndebele.
            </p>
            <div style={S.levelCardStats}>
              <span style={S.levelCardStat}>
                <strong>{allQ.filter(q => q.schoolType === "primary").length}</strong> Questions
              </span>
              <span style={S.levelCardStatDiv} />
              <span style={S.levelCardStat}><strong>9</strong> Levels</span>
            </div>
            <div style={S.levelCardCta}>Select Primary School →</div>
          </div>
        </button>

        {/* HIGH SCHOOL */}
        <button className="levelCard" onClick={() => onPick("high")} style={S.levelCard}>
          <div style={S.levelCardImgWrap}>
            <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80" alt="High School" style={S.levelCardImg} />
            <div style={S.levelCardImgOverlay} />
          </div>
          <div style={S.levelCardBody}>
            <div style={S.levelCardIcon}>🎓</div>
            <h2 style={S.levelCardTitle}>High School</h2>
            <p style={S.levelCardSub}>O Level · A Level</p>
            <p style={S.levelCardDesc}>
              Secondary education assessments. Covers Mathematics, English, Sciences, History, Geography, Accounting and more.
            </p>
            <div style={S.levelCardStats}>
              <span style={S.levelCardStat}>
                <strong>{allQ.filter(q => q.schoolType === "high").length}</strong> Questions
              </span>
              <span style={S.levelCardStatDiv} />
              <span style={S.levelCardStat}><strong>2</strong> Levels</span>
            </div>
            <div style={S.levelCardCta}>Select High School →</div>
          </div>
        </button>

      </div>

      {/* Credentials strip */}
      <div style={S.credStrip}>
        {[
          { n: allQ.length, l: "Total Questions" },
          { n: "9",         l: "Primary Levels"  },
          { n: "2",         l: "High School Levels" },
          { n: "14+",       l: "Subjects"        },
          { n: "20+",       l: "Years Experience"},
        ].map((it, i, arr) => (
          <span key={it.l} style={{ display:"flex", alignItems:"center", gap:0 }}>
            <span style={S.credStripItem}>
              <strong style={S.credStripNum}>{it.n}</strong>
              <span style={S.credStripLbl}>{it.l}</span>
            </span>
            {i < arr.length - 1 && <span style={S.credStripSep} />}
          </span>
        ))}
      </div>

      <div style={S.footer}>
        <p style={S.footerText}>© {YEAR} EduQuiz Zimbabwe · Zimbabwe Educational Technology Institute · All Rights Reserved</p>
      </div>
    </div>
  )
}

// ─── SELECT LEVEL SCREEN ──────────────────────────────────────────────────────

function SelectLevelScreen({ schoolType, onPick, onBack }) {
  const isPrimary = schoolType === "primary"
  const levels    = isPrimary ? PRIMARY_LEVELS : HIGH_LEVELS

  const levelImages = {
    "ECD A":   { img:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80", desc:"Early childhood foundation" },
    "ECD B":   { img:"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&q=80", desc:"Pre-primary preparation" },
    "Grade 1": { img:"https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=500&q=80", desc:"First year of primary school" },
    "Grade 2": { img:"https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500&q=80", desc:"Building early literacy skills" },
    "Grade 3": { img:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80", desc:"Expanding core knowledge" },
    "Grade 4": { img:"https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&q=80", desc:"Intermediate primary studies" },
    "Grade 5": { img:"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&q=80", desc:"Upper primary — critical thinking" },
    "Grade 6": { img:"https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500&q=80", desc:"Advanced primary learning" },
    "Grade 7": { img:"https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80", desc:"Primary leaving exam preparation" },
    "O Level": { img:"https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&q=80", desc:"Ordinary level — Forms 1 to 4" },
    "A Level": { img:"https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80", desc:"Advanced level — Lower & Upper 6" },
  }

  return (
    <div style={S.page}>
      <div style={S.modalPage}>
        <div style={S.modalCard}>
          {/* Header */}
          <div style={S.modalCardHeader}>
            <button onClick={onBack} style={S.backBtn}>← Back</button>
            <div style={{ textAlign:"center", flex:1 }}>
              <p style={S.modalEyebrow}>{isPrimary ? "PRIMARY SCHOOL" : "HIGH SCHOOL"}</p>
              <h2 style={S.modalTitle}>Select Your {isPrimary ? "Grade" : "Level"}</h2>
              <p style={S.modalSub}>{isPrimary ? "Choose your current grade from ECD A to Grade 7" : "Choose between O Level and A Level"}</p>
            </div>
            <div style={{ width:60 }} />
          </div>

          {/* Level grid */}
          <div style={{ ...S.levelGrid, gridTemplateColumns: isPrimary ? "repeat(3, 1fr)" : "1fr 1fr" }}>
            {levels.map(lv => {
              const info = levelImages[lv] || {}
              return (
                <button key={lv} className="levelPickBtn" onClick={() => onPick(lv)} style={isPrimary ? S.levelPickCard : S.levelPickCardLarge}>
                  <div style={S.levelPickImgWrap}>
                    <img src={info.img} alt={lv} style={S.levelPickImg} />
                    <div style={S.levelPickImgOverlay} />
                    <div style={S.levelPickImgText}>
                      <p style={S.levelPickName}>{lv}</p>
                      <p style={S.levelPickDesc}>{info.desc}</p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── SELECT SUBJECT SCREEN ────────────────────────────────────────────────────

function SelectSubjectScreen({ schoolType, level, subjects, allQ, subject, setSubject, qCount, setQCount, available, onStart, onBack }) {
  const canStart = subject && available > 0
  const levelImg = {
    "ECD A":"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    "ECD B":"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    "Grade 1":"https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
    "Grade 2":"https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80",
    "Grade 3":"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    "Grade 4":"https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
    "Grade 5":"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    "Grade 6":"https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
    "Grade 7":"https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&q=80",
    "O Level":"https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
    "A Level":"https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&q=80",
  }

  return (
    <div style={S.page}>
      <div style={S.subjectPage}>

        {/* LEFT — level info */}
        <div style={S.subjectLeft}>
          <img src={levelImg[level]} alt={level} style={S.subjectLevelImg} />
          <div style={S.subjectLeftOverlay} />
          <div style={S.subjectLeftContent}>
            <button onClick={onBack} style={S.backBtnWhite}>← Back</button>
            <div style={{ marginTop:"auto" }}>
              <p style={S.subjectEyebrow}>{schoolType === "primary" ? "PRIMARY SCHOOL" : "HIGH SCHOOL"}</p>
              <h2 style={S.subjectLevelName}>{level}</h2>
              <p style={S.subjectLevelDesc}>
                {subjects.length} subject{subjects.length !== 1 ? "s" : ""} available for this level
              </p>
              <div style={S.subjectLevelStats}>
                {subjects.map(sub => (
                  <span key={sub} style={S.subjectLevelTag}>
                    {SUBJECT_ICONS[sub] || "📚"} {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — subject + count selection */}
        <div style={S.subjectRight}>
          <div style={S.subjectRightInner}>
            <p style={S.subjectFormEyebrow}>STEP 2 OF 2</p>
            <h2 style={S.subjectFormTitle}>Choose Subject & Questions</h2>
            <p style={S.subjectFormSub}>Select the subject you want to be assessed on.</p>

            {/* Subject grid */}
            <div style={S.subjectGrid}>
              {subjects.map(sub => {
                const cnt = allQ.filter(q => q.schoolType === schoolType && q.level === level && q.subject === sub).length
                const active = subject === sub
                return (
                  <button key={sub} className="subjectBtn" onClick={() => setSubject(sub)}
                    style={{ ...S.subjectBtn, ...(active ? S.subjectBtnOn : {}) }}>
                    <span style={S.subjectBtnIcon}>{SUBJECT_ICONS[sub] || "📚"}</span>
                    <div style={{ flex:1, textAlign:"left" }}>
                      <p style={S.subjectBtnName}>{sub}</p>
                      <p style={S.subjectBtnCount}>{cnt} questions</p>
                    </div>
                    {active && <span style={{ color:"#c8a84b", fontSize:18 }}>●</span>}
                  </button>
                )
              })}
            </div>

            {/* Count */}
            {subject && (
              <>
                <p style={S.countLabel}>Number of Questions</p>
                <div style={{ display:"flex", gap:10, marginBottom:20 }}>
                  {[5,10,15,20].map(n => {
                    const tooMany = available < n
                    return (
                      <button key={n} onClick={() => !tooMany && setQCount(n)}
                        style={{ ...S.countBtn, ...(qCount === n ? S.countBtnOn : {}), ...(tooMany ? { opacity:.25, cursor:"not-allowed" } : {}) }}>
                        {n}
                      </button>
                    )
                  })}
                </div>
              </>
            )}

            {/* Summary */}
            {canStart && (
              <div style={S.summaryBox}>
                {[
                  ["School",    schoolType === "primary" ? "Primary School" : "High School"],
                  ["Level",     level],
                  ["Subject",   subject],
                  ["Questions", Math.min(qCount, available)],
                  ["Est. Time", `~${Math.ceil(Math.min(qCount, available) * 1.5)} min`],
                ].map(([k,v]) => (
                  <div key={k} style={S.summaryRow}>
                    <span style={S.summaryK}>{k}</span>
                    <span style={S.summaryV}>{v}</span>
                  </div>
                ))}
              </div>
            )}

            <button onClick={onStart} disabled={!canStart} className={canStart?"startBtn":""}
              style={{ ...S.startBtn, ...(canStart ? {} : S.startBtnOff) }}>
              {canStart ? "Start Assessment →" : "Select a subject to continue"}
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

// ─── QUIZ SCREEN ──────────────────────────────────────────────────────────────

function QuizScreen({ quizQs, idx, setIdx, answers, missing, showWarning, setShowWarning, onAnswer, onSubmit, onHome, schoolType, level, subject }) {
  const q       = quizQs[idx]
  const total   = quizQs.length
  const sel     = answers[idx]
  const pct     = (Object.keys(answers).length / total) * 100
  const isLast  = idx === total - 1
  const isMiss  = missing.includes(idx)
  const ansCount = Object.keys(answers).length

  if (!q) return null

  return (
    <div style={{ ...S.quizLayout, background:"#f8f7f4" }}>

      {/* SIDEBAR */}
      <div style={S.sidebar}>
        <div style={S.sidebarHead}>
          <button onClick={onHome} style={S.exitBtn}>← Exit</button>
          <p style={S.sidebarLogo}>🎓 EduQuiz</p>
        </div>

        <div style={S.sidebarInfo}>
          {[["School", schoolType === "primary" ? "Primary" : "High School"], ["Level", level], ["Subject", subject]].map(([k,v]) => (
            <div key={k} style={S.sidebarInfoRow}>
              <span style={S.sidebarInfoK}>{k}</span>
              <span style={S.sidebarInfoV}>{v}</span>
            </div>
          ))}
        </div>

        {/* Circular progress */}
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
          <svg viewBox="0 0 80 80" width="80" height="80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8"/>
            <circle cx="40" cy="40" r="34" fill="none" stroke="#c8a84b" strokeWidth="8"
              strokeDasharray={`${2*Math.PI*34}`}
              strokeDashoffset={`${2*Math.PI*34*(1-pct/100)}`}
              strokeLinecap="round"
              style={{ transform:"rotate(-90deg)", transformOrigin:"center", transition:"stroke-dashoffset .4s" }}
            />
            <text x="40" y="45" textAnchor="middle" fill="#c8a84b" fontSize="15" fontWeight="800">{Math.round(pct)}%</text>
          </svg>
          <p style={{ color:"rgba(255,255,255,0.4)", fontSize:11, marginTop:6 }}>{ansCount} / {total} answered</p>
        </div>

        {/* Navigator */}
        <div>
          <p style={{ color:"rgba(255,255,255,0.5)", fontSize:11, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Navigator</p>
          <div style={S.navGrid}>
            {quizQs.map((_, i) => (
              <button key={i} onClick={() => { setIdx(i); setShowWarning(false) }}
                style={{
                  ...S.navDot,
                  ...(i === idx             ? S.navDotCur : {}),
                  ...(answers[i] !== undefined && i !== idx ? S.navDotDone : {}),
                  ...(missing.includes(i) && i !== idx ? S.navDotMiss : {}),
                }}>
                {i+1}
              </button>
            ))}
          </div>
        </div>

        <div style={S.navLegend}>
          {[["#c8a84b","Current"],["#22c55e","Answered"],["rgba(255,255,255,0.12)","Unanswered"],["#ef4444","Missing"]].map(([c,l]) => (
            <div key={l} style={{ display:"flex", alignItems:"center", gap:7, color:"rgba(255,255,255,0.4)", fontSize:11 }}>
              <span style={{ width:8, height:8, borderRadius:"50%", background:c, flexShrink:0 }} />{l}
            </div>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div style={S.quizMain}>

        {showWarning && (
          <div style={S.warningBanner}>
            <span style={{ fontSize:22, color:"#ea580c" }}>⚠</span>
            <div style={{ flex:1 }}>
              <p style={{ color:"#9a3412", fontWeight:800, fontSize:15, marginBottom:4 }}>
                {missing.length} unanswered question{missing.length > 1 ? "s" : ""}!
              </p>
              <p style={{ color:"#c2410c", fontSize:13, lineHeight:1.6 }}>
                You must answer all questions before submitting.
                Missing: <strong>{missing.map(i => `Q${i+1}`).join(", ")}</strong>. 
                They are highlighted red in the navigator.
              </p>
            </div>
            <button onClick={() => { setIdx(missing[0]); setShowWarning(false) }} style={S.warnJumpBtn}>
              Go to Q{missing[0]+1} →
            </button>
          </div>
        )}

        <div style={S.quizTopRow}>
          <div style={{ display:"flex", gap:10 }}>
            <span style={S.subjectPill}>{SUBJECT_ICONS[q.subject]} {q.subject}</span>
            <span style={S.levelPill}>{level}</span>
          </div>
          <span style={{ color:"#94a3b8", fontSize:14 }}>Q{idx+1} of {total}</span>
        </div>

        <div style={{ height:4, background:"#e2e8f0", borderRadius:99, marginBottom:32, overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${pct}%`, background:"linear-gradient(90deg,#0f2563,#c8a84b)", borderRadius:99, transition:"width .4s" }} />
        </div>

        <div style={{ ...S.questionCard, ...(isMiss ? S.questionCardMiss : {}) }}>
          {isMiss && <p style={S.missTag}>⚠ Answer required</p>}
          <p style={S.qNum}>Question {idx+1}</p>
          <p style={S.qText}>{q.question}</p>
        </div>

        {sel && <p style={S.changeHint}>💡 You can change your answer before submitting.</p>}

        <div style={{ display:"flex", flexDirection:"column", gap:12, marginTop:20 }}>
          {q.shuffledOptions.map((opt, i) => {
            const on = sel === opt
            return (
              <button key={i} onClick={() => onAnswer(opt)} className="optBtn"
                style={{ ...S.optBtn, ...(on ? S.optBtnOn : {}) }}>
                <span style={{ ...S.optLetter, ...(on ? S.optLetterOn : {}) }}>{String.fromCharCode(65+i)}</span>
                <span style={{ flex:1, textAlign:"left" }}>{opt}</span>
                {on && <span style={{ color:"#c8a84b", fontSize:18 }}>●</span>}
              </button>
            )
          })}
        </div>

        <div style={S.quizNavRow}>
          <button onClick={() => setIdx(i => i-1)} disabled={idx === 0}
            style={{ ...S.navBtn, ...(idx === 0 ? S.navBtnOff : {}) }}>← Prev</button>
          <div style={{ flex:1, textAlign:"center" }}>
            <p style={{ color:"#94a3b8", fontSize:12 }}>{ansCount} of {total} answered</p>
          </div>
          {isLast
            ? <button onClick={onSubmit} style={{ ...S.navBtn, ...S.submitBtn }}>Submit Quiz ✓</button>
            : <button onClick={() => setIdx(i => i+1)} style={{ ...S.navBtn, ...S.nextBtn }}>Next →</button>
          }
        </div>

        {!isLast && ansCount === total && (
          <div style={{ textAlign:"center", marginTop:16 }}>
            <button onClick={onSubmit} style={{ ...S.navBtn, ...S.submitBtn, padding:"12px 32px", width:"auto" }}>
              All Answered — Submit Quiz ✓
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── RESULT SCREEN ────────────────────────────────────────────────────────────

function ResultScreen({ quizQs, answers, score, schoolType, level, subject, onRetry }) {
  const total  = quizQs.length
  const res    = gradeResult(score, total)
  const pct    = Math.round((score / total) * 100)
  const passed = quizQs.filter((q,i) => answers[i] === q.answer)
  const failed = quizQs.filter((q,i) => answers[i] !== q.answer)
  const [tab,  setTab] = useState("all")

  return (
    <div style={{ ...S.resultLayout, background:"#f8f7f4", minHeight:"100vh" }}>

      {/* LEFT */}
      <div style={S.resultLeft}>
        <div style={S.resultLeftBg} />
        <div style={S.resultLeftContent}>
          <p style={S.resultEyebrow}>ASSESSMENT COMPLETE</p>
          <p style={{ color:"rgba(255,255,255,0.45)", fontSize:13, marginBottom:28 }}>
            {schoolType === "primary" ? "Primary School" : "High School"} · {level} · {subject}
          </p>

          <div style={{ ...S.gradeBadge, borderColor:res.color, background:res.bg }}>
            <span style={{ color:res.color, fontSize:58, fontWeight:900, fontFamily:"'Playfair Display',Georgia,serif" }}>{res.letter}</span>
          </div>
          <p style={{ color:res.color, fontSize:14, fontWeight:700, textTransform:"uppercase", letterSpacing:2, margin:"12px 0 24px" }}>{res.label}</p>

          <div style={{ display:"flex", alignItems:"baseline", gap:8, marginBottom:6 }}>
            <span style={{ fontFamily:"'Playfair Display',Georgia,serif", color:res.color, fontSize:80, fontWeight:900, lineHeight:1 }}>{score}</span>
            <span style={{ color:"rgba(255,255,255,0.2)", fontSize:44 }}>/</span>
            <span style={{ fontFamily:"'Playfair Display',Georgia,serif", color:"rgba(255,255,255,0.35)", fontSize:44, fontWeight:700 }}>{total}</span>
          </div>
          <p style={{ color:"rgba(255,255,255,0.4)", fontSize:16, marginBottom:28 }}>{pct}% Score</p>

          <div style={{ width:48, height:2, background:"rgba(200,168,75,0.4)", marginBottom:24 }} />

          <div style={{ display:"flex", width:"100%", background:"rgba(255,255,255,0.05)", borderRadius:12, padding:"18px 0", marginBottom:24 }}>
            {[["✓",`${passed.length}`,"#22c55e","Correct"],["✗",`${failed.length}`,"#ef4444","Incorrect"]].map(([icon,num,clr,lbl],i) => (
              <div key={lbl} style={{ flex:1, textAlign:"center", borderRight: i===0 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
                <p style={{ color:clr, fontSize:26, fontWeight:800 }}>{icon} {num}</p>
                <p style={{ color:"rgba(255,255,255,0.4)", fontSize:11, textTransform:"uppercase" }}>{lbl}</p>
              </div>
            ))}
          </div>

          <div style={{ width:"100%", marginBottom:28 }}>
            {[["School", schoolType === "primary" ? "Primary" : "High School"],["Level",level],["Subject",subject],["Date",new Date().toLocaleDateString("en-ZW",{day:"numeric",month:"long",year:"numeric"})]].map(([k,v]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color:"rgba(255,255,255,0.4)", fontSize:13 }}>{k}</span>
                <span style={{ color:"#fff", fontSize:13, fontWeight:700 }}>{v}</span>
              </div>
            ))}
          </div>

          <button onClick={onRetry} style={S.retryBtn}>↩ Start New Assessment</button>
        </div>
      </div>

      {/* RIGHT */}
      <div style={S.resultRight}>
        <div style={{ marginBottom:28 }}>
          <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:30, fontWeight:900, color:"#0f2563", marginBottom:6 }}>Detailed Review</h2>
          <p style={{ color:"#64748b", fontSize:15 }}>Review your answers and study the correct ones.</p>
        </div>

        <div style={{ display:"flex", gap:10, marginBottom:24, flexWrap:"wrap" }}>
          {[{k:"all",l:`All (${total})`},{k:"passed",l:`✓ Correct (${passed.length})`},{k:"failed",l:`✗ Incorrect (${failed.length})`}].map(t => (
            <button key={t.k} onClick={() => setTab(t.k)}
              style={{ ...S.tabBtn, ...(tab===t.k ? S.tabBtnOn : {}) }}>{t.l}</button>
          ))}
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {(tab==="all" ? quizQs : tab==="passed" ? passed : failed).map(q => {
            const gi = quizQs.indexOf(q)
            const ok = answers[gi] === q.answer
            return (
              <div key={q.id} style={{ ...S.reviewCard, borderLeftColor: ok ? "#22c55e" : "#ef4444" }}>
                <div style={{ display:"flex", gap:8, marginBottom:10, flexWrap:"wrap" }}>
                  {[`Q${gi+1}`, q.subject, ok ? "✓ Correct" : "✗ Incorrect"].map((t,i) => (
                    <span key={i} style={{ ...S.reviewBadge, ...(i===2 ? { background: ok?"#dcfce7":"#fee2e2", color: ok?"#16a34a":"#dc2626" } : {}) }}>{t}</span>
                  ))}
                </div>
                <p style={{ color:"#1e293b", fontSize:15, fontWeight:600, lineHeight:1.5, marginBottom:10 }}>{q.question}</p>
                <div style={{ background:"#f8f7f4", borderRadius:8, padding:"10px 14px" }}>
                  {!ok && (
                    <div style={{ display:"flex", gap:10, marginBottom:4 }}>
                      <span style={{ color:"#94a3b8", fontSize:13, minWidth:110 }}>Your Answer:</span>
                      <span style={{ color:"#ef4444", fontSize:13, fontWeight:700 }}>{answers[gi] || "Not answered"}</span>
                    </div>
                  )}
                  <div style={{ display:"flex", gap:10 }}>
                    <span style={{ color:"#94a3b8", fontSize:13, minWidth:110 }}>Correct Answer:</span>
                    <span style={{ color:"#16a34a", fontSize:13, fontWeight:700 }}>{q.answer}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ─── ADMIN SCREEN ─────────────────────────────────────────────────────────────

function AdminScreen({ allQ, setAllQ, onBack }) {
  const empty = { schoolType:"primary", level:"Grade 1", subject:"Mathematics", question:"", options:["","","",""], answer:"" }
  const [form,  setForm]  = useState(empty)
  const [fST,   setFST]   = useState("all")
  const [fLv,   setFLv]   = useState("all")
  const [fSub,  setFSub]  = useState("all")
  const [ok,    setOk]    = useState("")
  const [err,   setErr]   = useState("")

  const allLevels   = [...new Set(allQ.map(q => q.level))]
  const allSubjects = [...new Set(allQ.map(q => q.subject))]

  const formLevels = form.schoolType === "primary" ? PRIMARY_LEVELS : HIGH_LEVELS
  const formSubjects = form.schoolType === "primary"
    ? ["Mathematics","English","Science","Social Studies","Shona","Ndebele"]
    : ["Mathematics","English","Science","History","Geography","Accounting","Commerce","Physics","Chemistry","Biology","Economics"]

  function validate() {
    if (!form.question.trim()) return "Question text is required."
    if (form.options.some(o => !o.trim())) return "All 4 options are required."
    if (!form.answer) return "Select the correct answer."
    return ""
  }

  function add() {
    const e = validate(); if (e) { setErr(e); return }
    setAllQ(p => [...p, { ...form, id:Date.now(), options:form.options.map(o => o.trim()) }])
    setForm(empty); setErr(""); setOk("Question added successfully.")
    setTimeout(() => setOk(""), 3000)
  }

  function del(id) {
    if (window.confirm("Delete this question?")) setAllQ(p => p.filter(q => q.id !== id))
  }

  let vis = allQ
  if (fST  !== "all") vis = vis.filter(q => q.schoolType === fST)
  if (fLv  !== "all") vis = vis.filter(q => q.level === fLv)
  if (fSub !== "all") vis = vis.filter(q => q.subject === fSub)

  return (
    <div style={{ minHeight:"100vh", background:"#f8f7f4", display:"flex", flexDirection:"column" }}>

      <div style={S.adminHeader}>
        <div style={{ display:"flex", alignItems:"center", gap:20 }}>
          <button onClick={onBack} style={S.adminBackBtn}>← Back</button>
          <div>
            <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", color:"#fff", fontSize:24, fontWeight:900 }}>Administrator Portal</h1>
            <p style={{ color:"rgba(255,255,255,0.45)", fontSize:13, marginTop:4 }}>Manage the full question bank.</p>
          </div>
        </div>
        <div style={{ display:"flex", gap:36 }}>
          {[["Total Q's", allQ.length],["Schools","2"],["Levels","11"]].map(([l,n]) => (
            <div key={l} style={{ textAlign:"center" }}>
              <p style={{ fontFamily:"'Playfair Display',Georgia,serif", color:"#c8a84b", fontSize:28, fontWeight:900 }}>{n}</p>
              <p style={{ color:"rgba(255,255,255,0.4)", fontSize:11, textTransform:"uppercase" }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"420px 1fr", gap:28, padding:"32px 44px", alignItems:"start" }}>

        {/* Form */}
        <div style={S.adminForm}>
          <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", color:"#0f2563", fontSize:19, fontWeight:800, marginBottom:20 }}>Add New Question</h3>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
            <div>
              <label style={S.adminLbl}>School Type</label>
              <select style={S.adminSel} value={form.schoolType} onChange={e => setForm(f => ({ ...f, schoolType:e.target.value, level: e.target.value==="primary"?"Grade 1":"O Level" }))}>
                <option value="primary">Primary</option>
                <option value="high">High School</option>
              </select>
            </div>
            <div>
              <label style={S.adminLbl}>Level</label>
              <select style={S.adminSel} value={form.level} onChange={e => setForm(f => ({ ...f, level:e.target.value }))}>
                {formLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom:14 }}>
            <label style={S.adminLbl}>Subject</label>
            <select style={S.adminSel} value={form.subject} onChange={e => setForm(f => ({ ...f, subject:e.target.value }))}>
              {formSubjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div style={{ marginBottom:14 }}>
            <label style={S.adminLbl}>Question Text</label>
            <textarea style={S.adminTa} rows={3} placeholder="Enter question here..." value={form.question} onChange={e => setForm(f => ({ ...f, question:e.target.value }))} />
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
            {form.options.map((o,i) => (
              <div key={i}>
                <label style={S.adminLbl}>Option {String.fromCharCode(65+i)}</label>
                <input style={S.adminIn} value={o} placeholder={`Option ${String.fromCharCode(65+i)}`}
                  onChange={e => { const u=[...form.options]; u[i]=e.target.value; setForm(f=>({...f,options:u})) }} />
              </div>
            ))}
          </div>

          <div style={{ marginBottom:18 }}>
            <label style={S.adminLbl}>Correct Answer</label>
            <select style={S.adminSel} value={form.answer} onChange={e => setForm(f => ({ ...f, answer:e.target.value }))}>
              <option value="">— Select correct option —</option>
              {form.options.filter(o=>o.trim()).map((o,i) => <option key={i} value={o}>{o}</option>)}
            </select>
          </div>

          {err && <p style={{ color:"#ef4444", fontSize:13, marginBottom:10 }}>⚠ {err}</p>}
          {ok  && <p style={{ color:"#22c55e", fontSize:13, marginBottom:10 }}>✓ {ok}</p>}
          <button onClick={add} style={S.addBtn}>Add to Question Bank</button>
        </div>

        {/* Bank */}
        <div style={S.bankCard}>
          <div style={{ padding:"20px 24px", borderBottom:"1px solid #f1f5f9", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
            <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", color:"#0f2563", fontSize:19, fontWeight:800 }}>Question Bank</h3>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap", alignItems:"center" }}>
              <select style={{ ...S.adminSel, maxWidth:140 }} value={fST} onChange={e => setFST(e.target.value)}>
                <option value="all">All Schools</option>
                <option value="primary">Primary</option>
                <option value="high">High School</option>
              </select>
              <select style={{ ...S.adminSel, maxWidth:140 }} value={fLv} onChange={e => setFLv(e.target.value)}>
                <option value="all">All Levels</option>
                {allLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <select style={{ ...S.adminSel, maxWidth:160 }} value={fSub} onChange={e => setFSub(e.target.value)}>
                <option value="all">All Subjects</option>
                {allSubjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <span style={{ background:"#f1f5f9", color:"#64748b", fontSize:12, fontWeight:700, padding:"5px 12px", borderRadius:6 }}>{vis.length} shown</span>
            </div>
          </div>
          <div style={{ maxHeight:580, overflowY:"auto" }}>
            {vis.length === 0 && <p style={{ color:"#94a3b8", textAlign:"center", padding:40 }}>No questions match the filter.</p>}
            {vis.map((q,i) => (
              <div key={q.id} style={{ display:"flex", alignItems:"flex-start", gap:14, padding:"16px 24px", borderBottom:"1px solid #f8f7f4" }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:"#f1f5f9", color:"#94a3b8", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, flexShrink:0 }}>{i+1}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", gap:7, marginBottom:5, flexWrap:"wrap" }}>
                    {[q.schoolType==="primary"?"Primary":"High School", q.level, q.subject].map(t => (
                      <span key={t} style={{ background:"#eff6ff", color:"#3b82f6", fontSize:11, fontWeight:700, padding:"2px 7px", borderRadius:4 }}>{t}</span>
                    ))}
                  </div>
                  <p style={{ color:"#1e293b", fontSize:13, lineHeight:1.5 }}>{q.question}</p>
                  <p style={{ color:"#16a34a", fontSize:12, marginTop:3, fontWeight:600 }}>✓ {q.answer}</p>
                </div>
                <button onClick={() => del(q.id)} style={{ background:"#fff1f1", border:"1px solid #fecaca", color:"#ef4444", borderRadius:7, padding:"5px 12px", cursor:"pointer", fontSize:12, fontWeight:700, flexShrink:0 }}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── PIN MODAL ────────────────────────────────────────────────────────────────

function PinModal({ pin, setPin, pinErr, onSubmit, onClose }) {
  return (
    <div style={S.overlay}>
      <div style={S.modal}>
        <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", color:"#0f2563", fontSize:22, fontWeight:900, marginBottom:6 }}>Administrator Access</h3>
        <p style={{ color:"#64748b", fontSize:14, marginBottom:22 }}>Enter your PIN to continue.</p>
        <input type="password" maxLength={6} style={S.modalIn} placeholder="● ● ● ●"
          value={pin} onChange={e => setPin(e.target.value)} onKeyDown={e => e.key==="Enter" && onSubmit()} autoFocus />
        {pinErr && <p style={{ color:"#ef4444", fontSize:13, marginTop:8 }}>Incorrect PIN.</p>}
        <div style={{ display:"flex", gap:12, marginTop:18 }}>
          <button onClick={onSubmit} style={{ flex:1, padding:"12px 0", background:"#0f2563", border:"none", color:"#fff", fontWeight:700, borderRadius:10, cursor:"pointer" }}>Unlock</button>
          <button onClick={onClose}  style={{ flex:1, padding:"12px 0", background:"#f1f5f9", border:"none", color:"#64748b", fontWeight:700, borderRadius:10, cursor:"pointer" }}>Cancel</button>
        </div>
        <p style={{ color:"#cbd5e1", fontSize:11, marginTop:14 }}>Default PIN: 1234</p>
      </div>
    </div>
  )
}

// ─── DYNAMIC CSS ──────────────────────────────────────────────────────────────

const CSS = (bgImages) => `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:'Source Sans 3',system-ui,sans-serif; }

  .pageBg {
    position: fixed; inset: 0; z-index: 0;
    background-image: url('${bgImages[0]}');
    background-size: cover;
    background-position: center;
    transition: background-image 1s ease-in-out;
    animation: bgCycle 30s ease-in-out infinite;
  }
  @keyframes bgCycle {
    0%,30%  { background-image: url('${bgImages[0]}'); }
    33%,63% { background-image: url('${bgImages[1]}'); }
    66%,96% { background-image: url('${bgImages[2]}'); }
    100%    { background-image: url('${bgImages[0]}'); }
  }

  .levelCard        { transition:all .25s; cursor:pointer; text-align:left; border:none; }
  .levelCard:hover  { transform:translateY(-6px); box-shadow:0 24px 60px rgba(0,0,0,0.5) !important; }
  .levelPickBtn        { transition:all .2s; cursor:pointer; border:none; padding:0; background:none; }
  .levelPickBtn:hover  { transform:scale(1.03); }
  .subjectBtn          { transition:all .2s; cursor:pointer; }
  .subjectBtn:hover    { transform:translateY(-2px); box-shadow:0 8px 24px rgba(15,37,99,0.15) !important; }
  .startBtn            { transition:all .2s; }
  .startBtn:hover      { transform:translateY(-2px); box-shadow:0 14px 40px rgba(15,37,99,0.45) !important; }
  .optBtn              { transition:all .15s; }
  .optBtn:hover        { border-color:#c8a84b !important; background:rgba(200,168,75,0.07) !important; transform:translateX(4px); }
  .countBtn            { transition:all .2s; }
  .countBtn:hover      { transform:translateY(-2px); }

  ::-webkit-scrollbar       { width:6px; }
  ::-webkit-scrollbar-track { background:#f1f5f9; }
  ::-webkit-scrollbar-thumb { background:#cbd5e1; border-radius:99px; }
`

// ─── STYLES ───────────────────────────────────────────────────────────────────

const S = {
  root:      { minHeight:"100vh", fontFamily:"'Source Sans 3',system-ui,sans-serif", position:"relative" },
  bgOverlay: { position:"fixed", inset:0, zIndex:1, background:"linear-gradient(160deg,rgba(8,18,55,0.82) 0%,rgba(8,18,55,0.65) 60%,rgba(8,18,55,0.78) 100%)" },
  page:      { position:"relative", zIndex:10, minHeight:"100vh", display:"flex", flexDirection:"column" },

  // TOP BAR
  topBar:        { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 48px", background:"rgba(8,18,55,0.55)", backdropFilter:"blur(14px)", borderBottom:"1px solid rgba(200,168,75,0.18)" },
  brandRow:      { display:"flex", alignItems:"center", gap:14 },
  brandIcon:     { width:44, height:44, borderRadius:12, background:"rgba(200,168,75,0.2)", border:"1px solid rgba(200,168,75,0.35)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 },
  brandName:     { color:"#fff", fontFamily:"'Playfair Display',Georgia,serif", fontSize:18, fontWeight:900 },
  brandSub:      { color:"rgba(255,255,255,0.4)", fontSize:11 },
  topBarRight:   { display:"flex", alignItems:"center", gap:14 },
  credBadge:     { background:"#c8a84b", color:"#0a1230", fontSize:11, fontWeight:800, padding:"4px 10px", borderRadius:4, letterSpacing:.5 },
  credDivider:   { width:1, height:20, background:"rgba(255,255,255,0.15)" },
  credText:      { color:"rgba(255,255,255,0.45)", fontSize:12 },
  adminBtn:      { background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.18)", color:"rgba(255,255,255,0.7)", fontSize:13, padding:"7px 14px", borderRadius:8, cursor:"pointer" },

  // HERO
  hero:      { padding:"52px 48px 28px", maxWidth:760 },
  eyebrow:   { color:"#c8a84b", fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:14 },
  heroH1:    { fontFamily:"'Playfair Display',Georgia,serif", fontSize:58, fontWeight:900, color:"#fff", lineHeight:1.1, letterSpacing:-1, marginBottom:16 },
  heroGold:  { color:"#c8a84b" },
  heroP:     { color:"rgba(255,255,255,0.55)", fontSize:16, lineHeight:1.75 },

  // LANDING LEVEL CARDS
  levelCardsRow: { display:"flex", gap:28, padding:"12px 48px 32px", flex:1 },
  levelCard:     { flex:1, background:"rgba(8,18,55,0.6)", backdropFilter:"blur(20px)", border:"1px solid rgba(200,168,75,0.2)", borderRadius:24, overflow:"hidden", boxShadow:"0 16px 50px rgba(0,0,0,0.4)" },
  levelCardImgWrap:    { position:"relative", height:240, overflow:"hidden" },
  levelCardImg:        { width:"100%", height:"100%", objectFit:"cover", display:"block" },
  levelCardImgOverlay: { position:"absolute", inset:0, background:"linear-gradient(to bottom, transparent 40%, rgba(8,18,55,0.9) 100%)" },
  levelCardBody: { padding:"24px 28px 28px" },
  levelCardIcon: { fontSize:36, marginBottom:12 },
  levelCardTitle:{ fontFamily:"'Playfair Display',Georgia,serif", color:"#fff", fontSize:28, fontWeight:900, marginBottom:6 },
  levelCardSub:  { color:"#c8a84b", fontSize:13, fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:12 },
  levelCardDesc: { color:"rgba(255,255,255,0.55)", fontSize:14, lineHeight:1.7, marginBottom:18 },
  levelCardStats:{ display:"flex", alignItems:"center", gap:0, marginBottom:20 },
  levelCardStat: { color:"rgba(255,255,255,0.5)", fontSize:13 },
  levelCardStatDiv:{ width:1, height:14, background:"rgba(255,255,255,0.2)", margin:"0 12px" },
  levelCardCta:  { display:"inline-block", background:"#c8a84b", color:"#0a1230", fontWeight:800, fontSize:14, padding:"11px 22px", borderRadius:10 },

  // CRED STRIP
  credStrip:     { display:"flex", justifyContent:"center", alignItems:"center", padding:"16px 48px", background:"rgba(8,18,55,0.5)", backdropFilter:"blur(8px)", borderTop:"1px solid rgba(255,255,255,0.06)" },
  credStripItem: { display:"flex", flexDirection:"column", alignItems:"center", padding:"0 28px" },
  credStripNum:  { fontFamily:"'Playfair Display',Georgia,serif", color:"#c8a84b", fontSize:22, fontWeight:900, display:"block" },
  credStripLbl:  { color:"rgba(255,255,255,0.35)", fontSize:10, textTransform:"uppercase", letterSpacing:.5 },
  credStripSep:  { width:1, height:36, background:"rgba(255,255,255,0.1)" },
  footer:        { padding:"14px 48px", borderTop:"1px solid rgba(255,255,255,0.06)", background:"rgba(8,18,55,0.4)" },
  footerText:    { color:"rgba(255,255,255,0.2)", fontSize:11, textAlign:"center" },

  // MODAL PAGE (select level)
  modalPage:   { display:"flex", alignItems:"center", justifyContent:"center", flex:1, padding:"32px 48px" },
  modalCard:   { background:"rgba(8,18,55,0.75)", backdropFilter:"blur(24px)", border:"1px solid rgba(200,168,75,0.2)", borderRadius:24, padding:"36px 40px", width:"100%", maxWidth:900, boxShadow:"0 32px 80px rgba(0,0,0,0.5)" },
  modalCardHeader: { display:"flex", alignItems:"flex-start", marginBottom:32 },
  modalEyebrow:{ color:"#c8a84b", fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:8 },
  modalTitle:  { fontFamily:"'Playfair Display',Georgia,serif", color:"#fff", fontSize:30, fontWeight:900, marginBottom:6 },
  modalSub:    { color:"rgba(255,255,255,0.45)", fontSize:14 },
  backBtn:     { background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.15)", color:"rgba(255,255,255,0.7)", fontSize:13, padding:"8px 16px", borderRadius:8, cursor:"pointer", flexShrink:0 },

  levelGrid:  { display:"grid", gap:14 },
  levelPickCard:     { borderRadius:16, overflow:"hidden", boxShadow:"0 8px 24px rgba(0,0,0,0.4)" },
  levelPickCardLarge:{ borderRadius:16, overflow:"hidden", boxShadow:"0 8px 24px rgba(0,0,0,0.4)" },
  levelPickImgWrap:  { position:"relative", height:140, overflow:"hidden" },
  levelPickImg:      { width:"100%", height:"100%", objectFit:"cover", display:"block" },
  levelPickImgOverlay:{ position:"absolute", inset:0, background:"linear-gradient(to bottom,transparent 20%,rgba(8,18,55,0.88) 100%)" },
  levelPickImgText:  { position:"absolute", bottom:0, left:0, right:0, padding:"12px 16px" },
  levelPickName:     { color:"#fff", fontWeight:800, fontSize:15 },
  levelPickDesc:     { color:"rgba(255,255,255,0.5)", fontSize:11, marginTop:2 },

  // SELECT SUBJECT
  subjectPage:        { display:"grid", gridTemplateColumns:"360px 1fr", flex:1 },
  subjectLeft:        { position:"relative", overflow:"hidden" },
  subjectLevelImg:    { width:"100%", height:"100%", objectFit:"cover", position:"absolute", inset:0 },
  subjectLeftOverlay: { position:"absolute", inset:0, background:"linear-gradient(to bottom,rgba(8,18,55,0.3) 0%,rgba(8,18,55,0.85) 50%,rgba(8,18,55,0.95) 100%)" },
  subjectLeftContent: { position:"relative", zIndex:2, padding:"32px 36px", display:"flex", flexDirection:"column", height:"100%" },
  backBtnWhite:       { background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.18)", color:"rgba(255,255,255,0.7)", fontSize:13, padding:"8px 16px", borderRadius:8, cursor:"pointer", alignSelf:"flex-start" },
  subjectEyebrow:     { color:"#c8a84b", fontSize:10, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:8 },
  subjectLevelName:   { fontFamily:"'Playfair Display',Georgia,serif", color:"#fff", fontSize:36, fontWeight:900, marginBottom:8 },
  subjectLevelDesc:   { color:"rgba(255,255,255,0.5)", fontSize:14, marginBottom:16 },
  subjectLevelStats:  { display:"flex", flexWrap:"wrap", gap:8 },
  subjectLevelTag:    { background:"rgba(200,168,75,0.15)", border:"1px solid rgba(200,168,75,0.3)", color:"rgba(255,255,255,0.65)", fontSize:11, padding:"4px 10px", borderRadius:6 },

  subjectRight:      { background:"rgba(248,247,244,0.98)", overflowY:"auto" },
  subjectRightInner: { padding:"44px 52px" },
  subjectFormEyebrow:{ color:"#c8a84b", fontSize:10, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:8 },
  subjectFormTitle:  { fontFamily:"'Playfair Display',Georgia,serif", color:"#0f2563", fontSize:28, fontWeight:900, marginBottom:8 },
  subjectFormSub:    { color:"#64748b", fontSize:14, marginBottom:28 },

  subjectGrid: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:24 },
  subjectBtn:  { display:"flex", alignItems:"center", gap:12, padding:"14px 16px", background:"#fff", border:"2px solid #e2e8f0", borderRadius:12, cursor:"pointer" },
  subjectBtnOn:{ background:"#f0f4ff", border:"2px solid #0f2563", boxShadow:"0 4px 16px rgba(15,37,99,0.12)" },
  subjectBtnIcon:{ fontSize:24, flexShrink:0 },
  subjectBtnName:{ color:"#1e293b", fontSize:14, fontWeight:700 },
  subjectBtnCount:{ color:"#94a3b8", fontSize:12 },

  countLabel:  { color:"#1e293b", fontSize:12, fontWeight:700, textTransform:"uppercase", letterSpacing:1.5, marginBottom:10 },
  countBtn:    { flex:1, padding:"13px 0", background:"#fff", border:"2px solid #e2e8f0", borderRadius:10, cursor:"pointer", color:"#64748b", fontWeight:700, fontSize:17 },
  countBtnOn:  { background:"#0f2563", border:"2px solid #0f2563", color:"#fff", boxShadow:"0 6px 20px rgba(15,37,99,0.25)" },

  summaryBox:  { background:"#f8f7f4", border:"1px solid #e2e8f0", borderRadius:12, padding:"14px 20px", marginBottom:20 },
  summaryRow:  { display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:"1px solid #e2e8f0" },
  summaryK:    { color:"#94a3b8", fontSize:13 },
  summaryV:    { color:"#1e293b", fontSize:14, fontWeight:700 },
  startBtn:    { width:"100%", padding:"16px 0", background:"#0f2563", border:"none", color:"#fff", fontWeight:700, fontSize:16, borderRadius:12, cursor:"pointer", boxShadow:"0 8px 28px rgba(15,37,99,0.3)", marginBottom:0 },
  startBtnOff: { background:"#e2e8f0", color:"#94a3b8", cursor:"not-allowed", boxShadow:"none" },

  // QUIZ
  quizLayout: { display:"grid", gridTemplateColumns:"270px 1fr", minHeight:"100vh" },
  sidebar:    { background:"#0f2563", padding:"24px 20px", display:"flex", flexDirection:"column", gap:20, overflowY:"auto" },
  sidebarHead:{ display:"flex", justifyContent:"space-between", alignItems:"center" },
  exitBtn:    { background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.15)", color:"rgba(255,255,255,0.7)", fontSize:12, padding:"6px 12px", borderRadius:7, cursor:"pointer" },
  sidebarLogo:{ color:"#fff", fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:14 },
  sidebarInfo:{ background:"rgba(255,255,255,0.06)", borderRadius:10, padding:"12px 14px", display:"flex", flexDirection:"column", gap:7 },
  sidebarInfoRow:{ display:"flex", justifyContent:"space-between" },
  sidebarInfoK:  { color:"rgba(255,255,255,0.4)", fontSize:12 },
  sidebarInfoV:  { color:"#fff", fontSize:12, fontWeight:700 },
  navGrid:  { display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:5 },
  navDot:   { width:"100%", aspectRatio:"1", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:6, cursor:"pointer", color:"rgba(255,255,255,0.4)", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" },
  navDotCur: { background:"#c8a84b", border:"1px solid #c8a84b", color:"#0f2563" },
  navDotDone:{ background:"rgba(34,197,94,0.2)", border:"1px solid rgba(34,197,94,0.4)", color:"#22c55e" },
  navDotMiss:{ background:"rgba(239,68,68,0.25)", border:"1px solid rgba(239,68,68,0.6)", color:"#ef4444" },
  navLegend: { display:"flex", flexDirection:"column", gap:6, marginTop:"auto" },

  quizMain:  { padding:"36px 56px", display:"flex", flexDirection:"column" },
  warningBanner: { display:"flex", alignItems:"flex-start", gap:14, background:"#fff7ed", border:"1px solid #fed7aa", borderLeft:"4px solid #f97316", borderRadius:12, padding:"16px 20px", marginBottom:22 },
  warnJumpBtn:   { background:"#ea580c", border:"none", color:"#fff", fontWeight:700, fontSize:13, padding:"8px 14px", borderRadius:8, cursor:"pointer", flexShrink:0, alignSelf:"flex-start" },
  quizTopRow:    { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 },
  subjectPill:   { background:"#0f2563", color:"#fff", fontSize:12, fontWeight:700, padding:"5px 12px", borderRadius:6 },
  levelPill:     { background:"#fff", color:"#0f2563", fontSize:12, fontWeight:700, padding:"5px 12px", borderRadius:6, border:"1px solid #e2e8f0" },
  questionCard:  { background:"#fff", border:"1px solid #e2e8f0", borderRadius:16, padding:"28px 32px", boxShadow:"0 2px 16px rgba(0,0,0,0.04)" },
  questionCardMiss:{ border:"2px solid #f97316", boxShadow:"0 0 0 4px rgba(249,115,22,0.1)" },
  missTag:       { background:"#fff7ed", color:"#ea580c", fontSize:12, fontWeight:700, padding:"5px 10px", borderRadius:6, marginBottom:12, display:"inline-block" },
  qNum:          { color:"#c8a84b", fontSize:12, fontWeight:700, textTransform:"uppercase", letterSpacing:2, marginBottom:8 },
  qText:         { fontFamily:"'Playfair Display',Georgia,serif", fontSize:23, fontWeight:700, color:"#0f2563", lineHeight:1.5 },
  changeHint:    { color:"#92400e", fontSize:13, marginTop:12, padding:"9px 14px", background:"#fffbeb", border:"1px solid #fde68a", borderRadius:8 },
  optBtn:        { display:"flex", alignItems:"center", gap:14, padding:"16px 18px", background:"#fff", border:"2px solid #e2e8f0", borderRadius:12, cursor:"pointer", color:"#1e293b", width:"100%" },
  optBtnOn:      { background:"rgba(200,168,75,0.08)", border:"2px solid #c8a84b", boxShadow:"0 4px 14px rgba(200,168,75,0.15)" },
  optLetter:     { width:30, height:30, borderRadius:"50%", background:"#f1f5f9", border:"2px solid #e2e8f0", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, color:"#64748b", flexShrink:0 },
  optLetterOn:   { background:"#c8a84b", border:"2px solid #c8a84b", color:"#0f2563" },
  quizNavRow:    { display:"flex", alignItems:"center", gap:18, marginTop:32 },
  navBtn:        { padding:"13px 24px", borderRadius:10, border:"2px solid #e2e8f0", background:"#fff", color:"#1e293b", fontWeight:700, fontSize:14, cursor:"pointer", whiteSpace:"nowrap" },
  navBtnOff:     { opacity:.3, cursor:"not-allowed" },
  nextBtn:       { background:"#0f2563", border:"2px solid #0f2563", color:"#fff", boxShadow:"0 4px 14px rgba(15,37,99,0.25)" },
  submitBtn:     { background:"#16a34a", border:"2px solid #16a34a", color:"#fff", boxShadow:"0 4px 14px rgba(22,163,74,0.3)" },

  // RESULT
  resultLayout:      { display:"grid", gridTemplateColumns:"360px 1fr" },
  resultLeft:        { background:"#0f2563", position:"relative", overflow:"hidden" },
  resultLeftBg:      { position:"absolute", inset:0, background:"radial-gradient(ellipse at top,rgba(200,168,75,0.15) 0%,transparent 60%)", pointerEvents:"none" },
  resultLeftContent: { position:"relative", zIndex:2, padding:"48px 36px", display:"flex", flexDirection:"column", alignItems:"center", minHeight:"100vh" },
  resultEyebrow:     { color:"#c8a84b", fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", marginBottom:6, alignSelf:"flex-start" },
  gradeBadge:        { width:110, height:110, borderRadius:"50%", border:"4px solid", display:"flex", alignItems:"center", justifyContent:"center" },
  retryBtn:          { marginTop:"auto", width:"100%", padding:"15px 0", background:"#c8a84b", border:"none", color:"#0f2563", fontWeight:800, fontSize:15, borderRadius:12, cursor:"pointer" },
  resultRight:       { padding:"44px 56px", background:"#f8f7f4", overflowY:"auto" },
  reviewCard:        { background:"#fff", borderRadius:12, padding:"18px 20px", borderLeft:"4px solid", boxShadow:"0 2px 8px rgba(0,0,0,0.04)" },
  reviewBadge:       { background:"#f1f5f9", color:"#64748b", fontSize:11, fontWeight:700, padding:"2px 8px", borderRadius:4 },
  tabBtn:            { padding:"9px 16px", borderRadius:8, border:"2px solid #e2e8f0", background:"#fff", color:"#64748b", fontSize:13, fontWeight:700, cursor:"pointer" },
  tabBtnOn:          { background:"#0f2563", border:"2px solid #0f2563", color:"#fff" },

  // ADMIN
  adminHeader:  { background:"#0f2563", padding:"24px 44px", display:"flex", justifyContent:"space-between", alignItems:"center" },
  adminBackBtn: { background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.18)", color:"#fff", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:13 },
  adminForm:    { background:"#fff", borderRadius:16, padding:"28px", border:"1px solid #e2e8f0", boxShadow:"0 2px 16px rgba(0,0,0,0.04)", position:"sticky", top:32 },
  adminLbl:     { display:"block", color:"#64748b", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:.5, marginBottom:5 },
  adminIn:      { width:"100%", padding:"9px 12px", borderRadius:8, border:"1.5px solid #e2e8f0", background:"#f8f7f4", color:"#1e293b", fontSize:14, outline:"none", boxSizing:"border-box" },
  adminTa:      { width:"100%", padding:"9px 12px", borderRadius:8, border:"1.5px solid #e2e8f0", background:"#f8f7f4", color:"#1e293b", fontSize:14, outline:"none", boxSizing:"border-box", resize:"vertical" },
  adminSel:     { width:"100%", padding:"9px 12px", borderRadius:8, border:"1.5px solid #e2e8f0", background:"#f8f7f4", color:"#1e293b", fontSize:14, outline:"none", boxSizing:"border-box" },
  addBtn:       { width:"100%", padding:"13px 0", background:"#0f2563", border:"none", color:"#fff", fontWeight:700, fontSize:15, borderRadius:10, cursor:"pointer" },
  bankCard:     { background:"#fff", borderRadius:16, border:"1px solid #e2e8f0", boxShadow:"0 2px 16px rgba(0,0,0,0.04)", overflow:"hidden" },

  // MODAL
  overlay: { position:"fixed", inset:0, background:"rgba(8,18,55,0.72)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:300, padding:16, backdropFilter:"blur(6px)" },
  modal:   { background:"#fff", borderRadius:20, padding:"34px 38px", width:"100%", maxWidth:360, boxShadow:"0 32px 80px rgba(0,0,0,0.25)" },
  modalIn: { width:"100%", padding:"12px 16px", borderRadius:10, border:"2px solid #e2e8f0", background:"#f8f7f4", color:"#1e293b", fontSize:16, outline:"none", boxSizing:"border-box", letterSpacing:4 },
}