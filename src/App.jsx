import { useState, useEffect } from "react"
import questions from "./questions"

// ─── CONFIG ───────────────────────────────────────────────────────────────────

const ADMIN_PIN = "1234"
const YEAR = new Date().getFullYear()

// All images: black African students in school settings
// Using Unsplash direct photo IDs that reliably show African students
const IMAGES = {
  landing1: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=1800&q=80",
  landing2: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1800&q=80",
  landing3: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1800&q=80",
  primary1: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=1800&q=80",
  primary2: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1800&q=80",
  primary3: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1800&q=80",
  high1:    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1800&q=80",
  high2:    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1800&q=80",
  high3:    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1800&q=80",
  // Inline card/level images
  cardPrimary: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=800&q=80",
  cardHigh:    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
  ecdA:    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&q=80",
  ecdB:    "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=700&q=80",
  grade1:  "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=700&q=80",
  grade2:  "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=700&q=80",
  grade3:  "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700&q=80",
  grade4:  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&q=80",
  grade5:  "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=700&q=80",
  grade6:  "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=700&q=80",
  grade7:  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&q=80",
  oLevel:  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&q=80",
  aLevel:  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&q=80",
}

const LEVEL_IMG = {
  "ECD A": IMAGES.ecdA, "ECD B": IMAGES.ecdB,
  "Grade 1": IMAGES.grade1, "Grade 2": IMAGES.grade2,
  "Grade 3": IMAGES.grade3, "Grade 4": IMAGES.grade4,
  "Grade 5": IMAGES.grade5, "Grade 6": IMAGES.grade6,
  "Grade 7": IMAGES.grade7, "O Level": IMAGES.oLevel,
  "A Level": IMAGES.aLevel,
}

const LEVEL_DESC = {
  "ECD A":   "Early childhood foundation",
  "ECD B":   "Pre-primary preparation",
  "Grade 1": "First year of primary school",
  "Grade 2": "Building early literacy",
  "Grade 3": "Expanding core knowledge",
  "Grade 4": "Intermediate primary",
  "Grade 5": "Upper primary — critical thinking",
  "Grade 6": "Advanced primary learning",
  "Grade 7": "Primary leaving exam prep",
  "O Level": "Ordinary Level · Forms 1–4",
  "A Level": "Advanced Level · Lower & Upper 6",
}

const PRIMARY_LEVELS = ["ECD A","ECD B","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7"]
const HIGH_LEVELS    = ["O Level","A Level"]

const ICONS = {
  Mathematics:"📐", English:"📖", Science:"🔬", "Social Studies":"🌍",
  Shona:"🗣️", Ndebele:"🗣️", History:"📜", Geography:"🗺️",
  Accounting:"🧾", Commerce:"💼", Physics:"⚛️", Chemistry:"🧪",
  Biology:"🧬", Economics:"📊",
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const shuffle = arr => [...arr].sort(() => Math.random() - 0.5)

function gradeResult(score, total) {
  const p = (score / total) * 100
  if (p >= 80) return { letter:"A", label:"Excellent",        color:"#22c55e", bg:"rgba(34,197,94,0.15)"  }
  if (p >= 70) return { letter:"B", label:"Very Good",        color:"#3b82f6", bg:"rgba(59,130,246,0.15)" }
  if (p >= 60) return { letter:"C", label:"Good",             color:"#f59e0b", bg:"rgba(245,158,11,0.15)" }
  if (p >= 50) return { letter:"D", label:"Satisfactory",     color:"#f97316", bg:"rgba(249,115,22,0.15)" }
  return           { letter:"U", label:"Needs Improvement", color:"#ef4444", bg:"rgba(239,68,68,0.15)"  }
}

function getBgImages(schoolType, hsLevel) {
  if (!schoolType) return [IMAGES.landing1, IMAGES.landing2, IMAGES.landing3]
  if (schoolType === "primary") return [IMAGES.primary1, IMAGES.primary2, IMAGES.primary3]
  if (hsLevel === "O Level")   return [IMAGES.high1, IMAGES.high2, IMAGES.high3]
  if (hsLevel === "A Level")   return [IMAGES.high2, IMAGES.high3, IMAGES.high1]
  return [IMAGES.high1, IMAGES.high2, IMAGES.high3]
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [allQ,        setAllQ]        = useState(questions)
  const [screen,      setScreen]      = useState("landing")
  // "landing" | "selectLevel" | "selectSubject" | "quiz" | "result" | "admin"

  // ── Selection ──
  const [schoolType,  setSchoolType]  = useState(null)  // "primary" | "high"
  const [level,       setLevel]       = useState(null)  // "ECD A"…"Grade 7" | "O Level" | "A Level"
  const [subject,     setSubject]     = useState(null)
  const [qCount,      setQCount]      = useState(10)

  // ── Quiz ──
  const [quizQs,      setQuizQs]      = useState([])
  const [idx,         setIdx]         = useState(0)
  const [answers,     setAnswers]     = useState({})
  const [missing,     setMissing]     = useState([])
  const [showWarn,    setShowWarn]    = useState(false)

  // ── Admin ──
  const [adminOk,     setAdminOk]     = useState(false)
  const [showPin,     setShowPin]     = useState(false)
  const [pin,         setPin]         = useState("")
  const [pinErr,      setPinErr]      = useState(false)

  // ── Bg slideshow index ──
  const [bgIdx, setBgIdx] = useState(0)
  const bgImages = getBgImages(schoolType, level)
  useEffect(() => {
    const t = setInterval(() => setBgIdx(i => (i + 1) % 3), 8000)
    return () => clearInterval(t)
  }, [schoolType, level])
  useEffect(() => { setBgIdx(0) }, [schoolType, level])

  // ── Derived ──
  const hsLevel = schoolType === "high" ? level : null
  const availSubjects = (schoolType && level)
    ? [...new Set(allQ.filter(q => q.schoolType === schoolType && q.level === level).map(q => q.subject))]
    : []
  const available = (schoolType && level && subject)
    ? allQ.filter(q => q.schoolType === schoolType && q.level === level && q.subject === subject).length
    : 0

  // ── Actions ──
  function pickSchoolType(type) {
    setSchoolType(type); setLevel(null); setSubject(null)
    setScreen("selectLevel")
  }

  function pickLevel(lv) {
    setLevel(lv); setSubject(null)
    setScreen("selectSubject")
  }

  function startQuiz() {
    const pool = allQ.filter(q =>
      q.schoolType === schoolType && q.level === level && q.subject === subject
    )
    const count = Math.min(qCount, pool.length)
    const picked = shuffle(pool).slice(0, count).map(q => ({
      ...q,
      shuffledOptions: shuffle([...q.options])
    }))
    // Set state synchronously — pass directly so we don't depend on stale quizQs
    setQuizQs(picked)
    setIdx(0)
    setAnswers({})
    setMissing([])
    setShowWarn(false)
    setScreen("quiz")
  }

  function doAnswer(opt) {
    setAnswers(prev => ({ ...prev, [idx]: opt }))
    setMissing(prev => prev.filter(i => i !== idx))
  }

  function trySubmit(currentQuizQs) {
    const gaps = currentQuizQs.map((_, i) => i).filter(i => answers[i] === undefined)
    if (gaps.length > 0) {
      setMissing(gaps)
      setShowWarn(true)
      setIdx(gaps[0])
      return
    }
    setShowWarn(false)
    setScreen("result")
  }

  function goHome() {
    setScreen("landing")
    setSchoolType(null); setLevel(null); setSubject(null)
    setQuizQs([]); setIdx(0); setAnswers({})
    setMissing([]); setShowWarn(false)
  }

  function unlockAdmin() {
    if (pin === ADMIN_PIN) {
      setAdminOk(true); setShowPin(false)
      setPin(""); setPinErr(false); setScreen("admin")
    } else setPinErr(true)
  }

  // Compute score only on result screen using current quizQs
  const score = quizQs.filter((q, i) => answers[i] === q.answer).length

  return (
    <>
      <style>{GLOBAL_CSS}</style>

      {/* Background */}
      <div className="bgWrap">
        {bgImages.map((url, i) => (
          <div key={url} className="bgSlide" style={{
            backgroundImage: `url(${url})`,
            opacity: i === bgIdx ? 1 : 0,
          }} />
        ))}
        <div className="bgOverlay" />
      </div>

      <div className="appRoot">
        {screen === "landing" && (
          <LandingScreen
            allQ={allQ}
            onPick={pickSchoolType}
            onAdmin={() => adminOk ? setScreen("admin") : setShowPin(true)}
          />
        )}

        {screen === "selectLevel" && (
          <SelectLevelScreen
            schoolType={schoolType}
            onPick={pickLevel}
            onBack={() => setScreen("landing")}
          />
        )}

        {screen === "selectSubject" && (
          <SelectSubjectScreen
            schoolType={schoolType}
            level={level}
            allQ={allQ}
            availSubjects={availSubjects}
            subject={subject}
            setSubject={setSubject}
            qCount={qCount}
            setQCount={setQCount}
            available={available}
            onStart={startQuiz}
            onBack={() => setScreen("selectLevel")}
          />
        )}

        {screen === "quiz" && quizQs.length > 0 && (
          <QuizScreen
            quizQs={quizQs}
            idx={idx}
            setIdx={setIdx}
            answers={answers}
            missing={missing}
            showWarn={showWarn}
            setShowWarn={setShowWarn}
            onAnswer={doAnswer}
            onSubmit={() => trySubmit(quizQs)}
            onHome={goHome}
            schoolType={schoolType}
            level={level}
            subject={subject}
          />
        )}

        {screen === "result" && quizQs.length > 0 && (
          <ResultScreen
            quizQs={quizQs}
            answers={answers}
            score={score}
            schoolType={schoolType}
            level={level}
            subject={subject}
            onRetry={goHome}
          />
        )}

        {screen === "admin" && (
          <AdminScreen allQ={allQ} setAllQ={setAllQ} onBack={goHome} />
        )}
      </div>

      {showPin && (
        <PinModal
          pin={pin} setPin={setPin} pinErr={pinErr}
          onSubmit={unlockAdmin}
          onClose={() => { setShowPin(false); setPin(""); setPinErr(false) }}
        />
      )}
    </>
  )
}

// ─── LANDING ──────────────────────────────────────────────────────────────────

function LandingScreen({ allQ, onPick, onAdmin }) {
  return (
    <div className="page">
      <TopBar onAdmin={onAdmin} />

      <div className="heroBlock">
        <p className="eyebrow">ZIMBABWE EDUCATIONAL TECHNOLOGY INSTITUTE</p>
        <h1 className="heroH1">Welcome to<br /><span className="gold">EduQuiz Zimbabwe</span></h1>
        <p className="heroSub">
          Trusted by educators and learners across Zimbabwe for over 20 years.<br className="hideMobile" />
          Select your education level below to begin your assessment.
        </p>
      </div>

      <div className="levelCards">
        {/* Primary Card */}
        <button className="levelCard" onClick={() => onPick("primary")}>
          <div className="lcImgWrap">
            <img src={IMAGES.cardPrimary} alt="Primary school students" className="lcImg" />
            <div className="lcImgOverlay" />
          </div>
          <div className="lcBody">
            <span className="lcIcon">🏫</span>
            <h2 className="lcTitle">Primary School</h2>
            <p className="lcSub">ECD A · ECD B · Grades 1 – 7</p>
            <p className="lcDesc">Foundation through upper primary. Covers Mathematics, English, Science, Social Studies, Shona and Ndebele.</p>
            <div className="lcStats">
              <span><strong>{allQ.filter(q => q.schoolType === "primary").length}</strong> Questions</span>
              <span className="lcStatSep" />
              <span><strong>9</strong> Levels</span>
            </div>
            <div className="lcCta">Select Primary School →</div>
          </div>
        </button>

        {/* High School Card */}
        <button className="levelCard" onClick={() => onPick("high")}>
          <div className="lcImgWrap">
            <img src={IMAGES.cardHigh} alt="High school students" className="lcImg" />
            <div className="lcImgOverlay" />
          </div>
          <div className="lcBody">
            <span className="lcIcon">🎓</span>
            <h2 className="lcTitle">High School</h2>
            <p className="lcSub">O Level · A Level</p>
            <p className="lcDesc">Secondary education assessments. Covers Mathematics, English, Sciences, History, Geography, Accounting and more.</p>
            <div className="lcStats">
              <span><strong>{allQ.filter(q => q.schoolType === "high").length}</strong> Questions</span>
              <span className="lcStatSep" />
              <span><strong>2</strong> Levels</span>
            </div>
            <div className="lcCta">Select High School →</div>
          </div>
        </button>
      </div>

      <div className="credStrip">
        {[
          [allQ.length, "Questions"],
          ["9", "Primary Levels"],
          ["2", "HS Levels"],
          ["14+", "Subjects"],
          ["20+", "Yrs Experience"],
        ].map(([n, l], i, arr) => (
          <span key={l} className="credStripGroup">
            <span className="credStripItem">
              <strong className="credN">{n}</strong>
              <span className="credL">{l}</span>
            </span>
            {i < arr.length - 1 && <span className="credSep" />}
          </span>
        ))}
      </div>

      <footer className="footer">
        © {YEAR} EduQuiz Zimbabwe · Zimbabwe Educational Technology Institute · All Rights Reserved
      </footer>
    </div>
  )
}

// ─── SELECT LEVEL ─────────────────────────────────────────────────────────────

function SelectLevelScreen({ schoolType, onPick, onBack }) {
  const isPrimary = schoolType === "primary"
  const levels = isPrimary ? PRIMARY_LEVELS : HIGH_LEVELS

  return (
    <div className="page">
      <TopBar showBack onBack={onBack} />
      <div className="modalPageWrap">
        <div className="modalCard">
          <div className="modalCardHead">
            <p className="eyebrow">{isPrimary ? "PRIMARY SCHOOL" : "HIGH SCHOOL"}</p>
            <h2 className="modalTitle">Select Your {isPrimary ? "Grade" : "Level"}</h2>
            <p className="modalSub">
              {isPrimary
                ? "Choose your current grade from ECD A through to Grade 7."
                : "Choose between Ordinary Level and Advanced Level."}
            </p>
          </div>

          <div className={isPrimary ? "levelGrid3" : "levelGrid2"}>
            {levels.map(lv => (
              <button key={lv} className="levelPickBtn" onClick={() => onPick(lv)}>
                <div className="lpImgWrap">
                  <img src={LEVEL_IMG[lv]} alt={lv} className="lpImg" />
                  <div className="lpImgOverlay" />
                  <div className="lpImgText">
                    <p className="lpName">{lv}</p>
                    <p className="lpDesc">{LEVEL_DESC[lv]}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── SELECT SUBJECT ───────────────────────────────────────────────────────────

function SelectSubjectScreen({ schoolType, level, allQ, availSubjects, subject, setSubject, qCount, setQCount, available, onStart, onBack }) {
  const canStart = !!(subject && available > 0)

  return (
    <div className="page">
      <div className="subjectPageLayout">
        {/* LEFT — level image panel */}
        <div className="subjectLeft">
          <img src={LEVEL_IMG[level]} alt={level} className="subjectLeftImg" />
          <div className="subjectLeftOverlay" />
          <div className="subjectLeftContent">
            <button className="backBtnWhite" onClick={onBack}>← Back</button>
            <div className="subjectLeftBottom">
              <p className="eyebrow">{schoolType === "primary" ? "PRIMARY SCHOOL" : "HIGH SCHOOL"}</p>
              <h2 className="subjectLevelName">{level}</h2>
              <p className="subjectLevelDesc">{LEVEL_DESC[level]}</p>
              <div className="subjectTagsWrap">
                {availSubjects.map(s => (
                  <span key={s} className="subjectTag">{ICONS[s] || "📚"} {s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — selection form */}
        <div className="subjectRight">
          <div className="subjectRightInner">
            <p className="eyebrowDark">STEP 2 OF 2</p>
            <h2 className="formTitle">Choose Subject &amp; Questions</h2>
            <p className="formSub">Select the subject you want to be assessed on.</p>

            <div className="subjectGrid">
              {availSubjects.map(sub => {
                const cnt = allQ.filter(q =>
                  q.schoolType === schoolType && q.level === level && q.subject === sub
                ).length
                const active = subject === sub
                return (
                  <button key={sub} className={`subjectBtn${active ? " subjectBtnOn" : ""}`}
                    onClick={() => setSubject(sub)}>
                    <span className="subjectBtnIcon">{ICONS[sub] || "📚"}</span>
                    <div className="subjectBtnText">
                      <p className="subjectBtnName">{sub}</p>
                      <p className="subjectBtnCount">{cnt} questions</p>
                    </div>
                    {active && <span className="subjectBtnDot">●</span>}
                  </button>
                )
              })}
            </div>

            {subject && (
              <>
                <p className="countLabel">Number of Questions</p>
                <div className="countRow">
                  {[5, 10, 15, 20].map(n => {
                    const tooMany = available < n
                    return (
                      <button key={n}
                        className={`countBtn${qCount === n ? " countBtnOn" : ""}${tooMany ? " countBtnOff" : ""}`}
                        onClick={() => !tooMany && setQCount(n)}>
                        {n}
                      </button>
                    )
                  })}
                </div>
                <p className="availNote">{available} question{available !== 1 ? "s" : ""} available</p>
              </>
            )}

            {canStart && (
              <div className="summaryBox">
                {[
                  ["School", schoolType === "primary" ? "Primary School" : "High School"],
                  ["Level", level],
                  ["Subject", subject],
                  ["Questions", Math.min(qCount, available)],
                  ["Est. Time", `~${Math.ceil(Math.min(qCount, available) * 1.5)} min`],
                ].map(([k, v]) => (
                  <div key={k} className="summaryRow">
                    <span className="summaryK">{k}</span>
                    <span className="summaryV">{v}</span>
                  </div>
                ))}
              </div>
            )}

            <button className={`startBtn${canStart ? "" : " startBtnOff"}`}
              onClick={canStart ? onStart : undefined}>
              {canStart ? "Start Assessment →" : "Select a subject to continue"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── QUIZ SCREEN ──────────────────────────────────────────────────────────────

function QuizScreen({ quizQs, idx, setIdx, answers, missing, showWarn, setShowWarn, onAnswer, onSubmit, onHome, schoolType, level, subject }) {
  const total    = quizQs.length
  const q        = quizQs[idx]
  const selected = answers[idx]
  const pct      = Math.round((Object.keys(answers).length / total) * 100)
  const isMiss   = missing.includes(idx)
  const isLast   = idx === total - 1
  const ansCount = Object.keys(answers).length

  if (!q) return null

  return (
    <div className="quizLayout">
      {/* ── SIDEBAR ── */}
      <aside className="quizSidebar">
        <div className="sidebarTop">
          <button className="exitBtn" onClick={onHome}>← Exit</button>
          <p className="sidebarBrand">🎓 EduQuiz</p>
        </div>

        <div className="sidebarInfo">
          {[
            ["School", schoolType === "primary" ? "Primary" : "High School"],
            ["Level", level],
            ["Subject", subject],
          ].map(([k, v]) => (
            <div key={k} className="sidebarRow">
              <span className="sidebarK">{k}</span>
              <span className="sidebarV">{v}</span>
            </div>
          ))}
        </div>

        {/* Circular progress */}
        <div className="circleWrap">
          <svg viewBox="0 0 80 80" width="80" height="80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
            <circle cx="40" cy="40" r="34" fill="none" stroke="#c8a84b" strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 34}`}
              strokeDashoffset={`${2 * Math.PI * 34 * (1 - pct / 100)}`}
              strokeLinecap="round"
              style={{ transform: "rotate(-90deg)", transformOrigin: "center", transition: "stroke-dashoffset .4s" }}
            />
            <text x="40" y="45" textAnchor="middle" fill="#c8a84b" fontSize="15" fontWeight="800">{pct}%</text>
          </svg>
          <p className="circleLabel">{ansCount}/{total} answered</p>
        </div>

        {/* Navigator */}
        <div>
          <p className="navTitle">Question Navigator</p>
          <div className="navGrid">
            {quizQs.map((_, i) => {
              let cls = "navDot"
              if (i === idx) cls += " navDotCur"
              else if (missing.includes(i)) cls += " navDotMiss"
              else if (answers[i] !== undefined) cls += " navDotDone"
              return (
                <button key={i} className={cls}
                  onClick={() => { setIdx(i); setShowWarn(false) }}>
                  {i + 1}
                </button>
              )
            })}
          </div>
        </div>

        <div className="navLegend">
          {[["#c8a84b","Current"],["#22c55e","Answered"],["rgba(255,255,255,0.12)","Unanswered"],["#ef4444","Missing"]].map(([c,l]) => (
            <div key={l} className="legendRow">
              <span className="legendDot" style={{ background: c }} />
              {l}
            </div>
          ))}
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="quizMain">

        {/* Warning banner */}
        {showWarn && (
          <div className="warnBanner">
            <span className="warnIcon">⚠</span>
            <div className="warnBody">
              <p className="warnTitle">{missing.length} unanswered question{missing.length > 1 ? "s" : ""}!</p>
              <p className="warnText">
                You must answer all questions before submitting.
                Missing: <strong>{missing.map(i => `Q${i + 1}`).join(", ")}</strong>.
                They are highlighted in red in the navigator on the left.
              </p>
            </div>
            <button className="warnJumpBtn"
              onClick={() => { setIdx(missing[0]); setShowWarn(false) }}>
              Go to Q{missing[0] + 1} →
            </button>
          </div>
        )}

        {/* Top row */}
        <div className="quizTopRow">
          <div className="quizBadges">
            <span className="pillDark">{ICONS[subject]} {subject}</span>
            <span className="pillLight">{level}</span>
          </div>
          <span className="qCounter">Q {idx + 1} of {total}</span>
        </div>

        {/* Progress bar */}
        <div className="progressBar">
          <div className="progressFill" style={{ width: `${pct}%` }} />
        </div>

        {/* Question card */}
        <div className={`questionCard${isMiss ? " questionCardMiss" : ""}`}>
          {isMiss && <span className="missTag">⚠ Answer required</span>}
          <p className="qNum">Question {idx + 1}</p>
          <p className="qText">{q.question}</p>
        </div>

        {selected && (
          <p className="changeHint">💡 You can change your answer before submitting.</p>
        )}

        {/* Options */}
        <div className="optionsList">
          {q.shuffledOptions.map((opt, i) => {
            const on = selected === opt
            return (
              <button key={i} className={`optBtn${on ? " optBtnOn" : ""}`}
                onClick={() => onAnswer(opt)}>
                <span className={`optLetter${on ? " optLetterOn" : ""}`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="optText">{opt}</span>
                {on && <span className="optDot">●</span>}
              </button>
            )
          })}
        </div>

        {/* Navigation row */}
        <div className="quizNavRow">
          <button className={`navBtn${idx === 0 ? " navBtnOff" : ""}`}
            onClick={() => idx > 0 && setIdx(i => i - 1)}>
            ← Prev
          </button>
          <div className="navMid">
            <p className="navMidText">{ansCount} of {total} answered</p>
          </div>
          {isLast
            ? <button className="navBtn submitBtn" onClick={onSubmit}>Submit ✓</button>
            : <button className="navBtn nextBtn" onClick={() => setIdx(i => i + 1)}>Next →</button>
          }
        </div>

        {/* Submit early if all answered */}
        {!isLast && ansCount === total && (
          <div className="earlySubmit">
            <button className="navBtn submitBtn" onClick={onSubmit}>
              All Answered — Submit Quiz ✓
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

// ─── RESULT SCREEN ────────────────────────────────────────────────────────────

function ResultScreen({ quizQs, answers, score, schoolType, level, subject, onRetry }) {
  const total  = quizQs.length
  const res    = gradeResult(score, total)
  const pct    = Math.round((score / total) * 100)
  const passed = quizQs.filter((_, i) => answers[i] === quizQs[i].answer)
  const failed = quizQs.filter((_, i) => answers[i] !== quizQs[i].answer)
  const [tab,  setTab] = useState("all")

  const list = tab === "all" ? quizQs : tab === "passed" ? passed : failed

  return (
    <div className="resultLayout">
      {/* LEFT panel */}
      <div className="resultLeft">
        <div className="resultLeftBg" />
        <div className="resultLeftContent">
          <p className="resultEyebrow">ASSESSMENT COMPLETE</p>
          <p className="resultMeta">{schoolType === "primary" ? "Primary" : "High School"} · {level} · {subject}</p>

          <div className="gradeBadge" style={{ borderColor: res.color, background: res.bg }}>
            <span style={{ color: res.color, fontSize: 52, fontWeight: 900, fontFamily: "'Playfair Display',Georgia,serif" }}>
              {res.letter}
            </span>
          </div>
          <p className="gradeLabel" style={{ color: res.color }}>{res.label}</p>

          <div className="scoreRow">
            <span className="scoreNum" style={{ color: res.color }}>{score}</span>
            <span className="scoreSep">/</span>
            <span className="scoreTotal">{total}</span>
          </div>
          <p className="scorePct">{pct}% Score</p>

          <div className="resultDivider" />

          <div className="resultStatsRow">
            <div className="resultStat">
              <span className="resultStatNum" style={{ color: "#22c55e" }}>✓ {passed.length}</span>
              <span className="resultStatLbl">Correct</span>
            </div>
            <div className="resultStatSep" />
            <div className="resultStat">
              <span className="resultStatNum" style={{ color: "#ef4444" }}>✗ {failed.length}</span>
              <span className="resultStatLbl">Incorrect</span>
            </div>
          </div>

          <div className="resultDivider" />

          <div className="resultDetails">
            {[
              ["School", schoolType === "primary" ? "Primary" : "High School"],
              ["Level", level],
              ["Subject", subject],
              ["Date", new Date().toLocaleDateString("en-ZW", { day: "numeric", month: "long", year: "numeric" })],
            ].map(([k, v]) => (
              <div key={k} className="resultDetailRow">
                <span className="resultDetailK">{k}</span>
                <span className="resultDetailV">{v}</span>
              </div>
            ))}
          </div>

          <button className="retryBtn" onClick={onRetry}>↩ Start New Assessment</button>
        </div>
      </div>

      {/* RIGHT panel */}
      <div className="resultRight">
        <h2 className="reviewTitle">Detailed Review</h2>
        <p className="reviewSub">Review your answers and learn from any mistakes.</p>

        <div className="tabRow">
          {[
            { k: "all",    l: `All (${total})` },
            { k: "passed", l: `✓ Correct (${passed.length})` },
            { k: "failed", l: `✗ Incorrect (${failed.length})` },
          ].map(t => (
            <button key={t.k} className={`tabBtn${tab === t.k ? " tabBtnOn" : ""}`}
              onClick={() => setTab(t.k)}>
              {t.l}
            </button>
          ))}
        </div>

        <div className="reviewList">
          {list.map(q => {
            const gi  = quizQs.indexOf(q)
            const ok  = answers[gi] === q.answer
            const ans = answers[gi]
            return (
              <div key={q.id} className="reviewCard" style={{ borderLeftColor: ok ? "#22c55e" : "#ef4444" }}>
                <div className="reviewBadges">
                  <span className="reviewBadge">Q{gi + 1}</span>
                  <span className="reviewBadge">{q.subject}</span>
                  <span className="reviewBadge" style={{
                    background: ok ? "#dcfce7" : "#fee2e2",
                    color: ok ? "#16a34a" : "#dc2626"
                  }}>
                    {ok ? "✓ Correct" : "✗ Incorrect"}
                  </span>
                </div>
                <p className="reviewQ">{q.question}</p>
                <div className="reviewAnswerBox">
                  {!ok && (
                    <div className="reviewAnswerRow">
                      <span className="reviewAnswerK">Your Answer:</span>
                      <span className="reviewAnswerV" style={{ color: "#ef4444" }}>{ans || "Not answered"}</span>
                    </div>
                  )}
                  <div className="reviewAnswerRow">
                    <span className="reviewAnswerK">Correct Answer:</span>
                    <span className="reviewAnswerV" style={{ color: "#16a34a" }}>{q.answer}</span>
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
  const empty = { schoolType: "primary", level: "Grade 1", subject: "Mathematics", question: "", options: ["","","",""], answer: "" }
  const [form,   setForm]   = useState(empty)
  const [fST,    setFST]    = useState("all")
  const [fLv,    setFLv]    = useState("all")
  const [fSub,   setFSub]   = useState("all")
  const [okMsg,  setOkMsg]  = useState("")
  const [errMsg, setErrMsg] = useState("")

  const formLevels   = form.schoolType === "primary" ? PRIMARY_LEVELS : HIGH_LEVELS
  const formSubjects = form.schoolType === "primary"
    ? ["Mathematics","English","Science","Social Studies","Shona","Ndebele"]
    : ["Mathematics","English","Science","History","Geography","Accounting","Commerce","Physics","Chemistry","Biology","Economics"]

  const allLevels   = [...new Set(allQ.map(q => q.level))]
  const allSubjects = [...new Set(allQ.map(q => q.subject))]

  function validate() {
    if (!form.question.trim()) return "Question text is required."
    if (form.options.some(o => !o.trim())) return "All 4 options are required."
    if (!form.answer) return "Please select the correct answer."
    return ""
  }

  function addQ() {
    const e = validate()
    if (e) { setErrMsg(e); return }
    setAllQ(p => [...p, { ...form, id: Date.now(), options: form.options.map(o => o.trim()) }])
    setForm(empty); setErrMsg("")
    setOkMsg("Question added successfully.")
    setTimeout(() => setOkMsg(""), 3000)
  }

  function delQ(id) {
    if (window.confirm("Delete this question?")) setAllQ(p => p.filter(q => q.id !== id))
  }

  let vis = allQ
  if (fST  !== "all") vis = vis.filter(q => q.schoolType === fST)
  if (fLv  !== "all") vis = vis.filter(q => q.level === fLv)
  if (fSub !== "all") vis = vis.filter(q => q.subject === fSub)

  return (
    <div className="adminPage">
      <div className="adminHeader">
        <div className="adminHeaderLeft">
          <button className="adminBackBtn" onClick={onBack}>← Back</button>
          <div>
            <h1 className="adminTitle">Administrator Portal</h1>
            <p className="adminSub">Manage the full question bank.</p>
          </div>
        </div>
        <div className="adminHeaderStats">
          {[["Total Q's", allQ.length], ["Schools", "2"], ["Levels", "11"]].map(([l, n]) => (
            <div key={l} className="adminStat">
              <p className="adminStatN">{n}</p>
              <p className="adminStatL">{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="adminBody">
        {/* Form */}
        <div className="adminFormCard">
          <h3 className="adminFormTitle">Add New Question</h3>

          <div className="adminRow2">
            <div>
              <label className="adminLbl">School Type</label>
              <select className="adminSel" value={form.schoolType}
                onChange={e => setForm(f => ({ ...f, schoolType: e.target.value, level: e.target.value === "primary" ? "Grade 1" : "O Level" }))}>
                <option value="primary">Primary</option>
                <option value="high">High School</option>
              </select>
            </div>
            <div>
              <label className="adminLbl">Level</label>
              <select className="adminSel" value={form.level}
                onChange={e => setForm(f => ({ ...f, level: e.target.value }))}>
                {formLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div className="adminField">
            <label className="adminLbl">Subject</label>
            <select className="adminSel" value={form.subject}
              onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}>
              {formSubjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="adminField">
            <label className="adminLbl">Question Text</label>
            <textarea className="adminTa" rows={3} placeholder="Type the question here..."
              value={form.question} onChange={e => setForm(f => ({ ...f, question: e.target.value }))} />
          </div>

          <div className="adminRow2">
            {form.options.map((o, i) => (
              <div key={i}>
                <label className="adminLbl">Option {String.fromCharCode(65 + i)}</label>
                <input className="adminIn" value={o} placeholder={`Option ${String.fromCharCode(65 + i)}`}
                  onChange={e => {
                    const u = [...form.options]; u[i] = e.target.value
                    setForm(f => ({ ...f, options: u }))
                  }} />
              </div>
            ))}
          </div>

          <div className="adminField">
            <label className="adminLbl">Correct Answer</label>
            <select className="adminSel" value={form.answer}
              onChange={e => setForm(f => ({ ...f, answer: e.target.value }))}>
              <option value="">— Select correct option —</option>
              {form.options.filter(o => o.trim()).map((o, i) => <option key={i} value={o}>{o}</option>)}
            </select>
          </div>

          {errMsg && <p className="adminErr">⚠ {errMsg}</p>}
          {okMsg  && <p className="adminOk">✓ {okMsg}</p>}
          <button className="adminAddBtn" onClick={addQ}>Add to Question Bank</button>
        </div>

        {/* Bank */}
        <div className="bankCard">
          <div className="bankHeader">
            <h3 className="adminFormTitle">Question Bank</h3>
            <div className="bankFilters">
              <select className="adminSel bankSel" value={fST} onChange={e => setFST(e.target.value)}>
                <option value="all">All Schools</option>
                <option value="primary">Primary</option>
                <option value="high">High School</option>
              </select>
              <select className="adminSel bankSel" value={fLv} onChange={e => setFLv(e.target.value)}>
                <option value="all">All Levels</option>
                {allLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <select className="adminSel bankSel" value={fSub} onChange={e => setFSub(e.target.value)}>
                <option value="all">All Subjects</option>
                {allSubjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <span className="bankCount">{vis.length} shown</span>
            </div>
          </div>

          <div className="bankList">
            {vis.length === 0 && <p className="bankEmpty">No questions match the filter.</p>}
            {vis.map((q, i) => (
              <div key={q.id} className="bankRow">
                <div className="bankRowNum">{i + 1}</div>
                <div className="bankRowBody">
                  <div className="bankRowBadges">
                    {[q.schoolType === "primary" ? "Primary" : "High School", q.level, q.subject].map(t => (
                      <span key={t} className="bankBadge">{t}</span>
                    ))}
                  </div>
                  <p className="bankQ">{q.question}</p>
                  <p className="bankA">✓ {q.answer}</p>
                </div>
                <button className="bankDelBtn" onClick={() => delQ(q.id)}>Delete</button>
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
    <div className="overlay">
      <div className="modal">
        <h3 className="modalH3">Administrator Access</h3>
        <p className="modalP">Enter your PIN to continue.</p>
        <input type="password" maxLength={6} className="modalIn" placeholder="● ● ● ●"
          value={pin} onChange={e => setPin(e.target.value)}
          onKeyDown={e => e.key === "Enter" && onSubmit()} autoFocus />
        {pinErr && <p className="pinErr">Incorrect PIN. Please try again.</p>}
        <div className="modalBtns">
          <button className="modalSubmit" onClick={onSubmit}>Unlock</button>
          <button className="modalCancel" onClick={onClose}>Cancel</button>
        </div>
        <p className="modalHint">Default PIN: 1234</p>
      </div>
    </div>
  )
}

// ─── TOP BAR ──────────────────────────────────────────────────────────────────

function TopBar({ onAdmin, showBack, onBack }) {
  return (
    <div className="topBar">
      <div className="topBarLeft">
        {showBack && (
          <button className="backBtn" onClick={onBack}>← Back</button>
        )}
        <div className="brandRow">
          <div className="brandIcon">🎓</div>
          <div>
            <p className="brandName">EduQuiz Zimbabwe</p>
            <p className="brandSub">National Assessment Platform</p>
          </div>
        </div>
      </div>
      <div className="topBarRight">
        <span className="credBadge">20+ Years</span>
        <span className="credText hideMobile">Zimbabwe National Curriculum Aligned</span>
        {onAdmin && (
          <button className="adminTopBtn" onClick={onAdmin}>⚙ Admin</button>
        )}
      </div>
    </div>
  )
}

// ─── GLOBAL CSS ───────────────────────────────────────────────────────────────

const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html, body { height: 100%; width: 100%; overflow-x: hidden; }

body {
  font-family: 'Source Sans 3', system-ui, sans-serif;
  font-size: 16px;
  background: #0a1230;
  color: #1e293b;
}

/* ── Background ── */
.bgWrap {
  position: fixed; inset: 0; z-index: 0;
}
.bgSlide {
  position: absolute; inset: 0;
  background-size: cover; background-position: center;
  transition: opacity 1.5s ease-in-out;
}
.bgOverlay {
  position: absolute; inset: 0;
  background: linear-gradient(160deg, rgba(8,18,55,0.83) 0%, rgba(8,18,55,0.68) 55%, rgba(8,18,55,0.80) 100%);
}

/* ── App root ── */
.appRoot {
  position: relative; z-index: 10;
  min-height: 100vh;
  display: flex; flex-direction: column;
}

/* ── PAGE wrapper ── */
.page {
  flex: 1; display: flex; flex-direction: column;
  min-height: 100vh;
}

/* ── TOP BAR ── */
.topBar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 40px;
  background: rgba(8,18,55,0.55);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(200,168,75,0.18);
  flex-shrink: 0;
}
.topBarLeft { display: flex; align-items: center; gap: 14px; }
.topBarRight { display: flex; align-items: center; gap: 12px; }
.brandRow { display: flex; align-items: center; gap: 12px; }
.brandIcon {
  width: 40px; height: 40px; border-radius: 10px;
  background: rgba(200,168,75,0.2); border: 1px solid rgba(200,168,75,0.35);
  display: flex; align-items: center; justify-content: center; font-size: 20px;
  flex-shrink: 0;
}
.brandName { color: #fff; font-family: 'Playfair Display',Georgia,serif; font-size: 17px; font-weight: 900; }
.brandSub  { color: rgba(255,255,255,0.4); font-size: 11px; }
.credBadge { background: #c8a84b; color: #0a1230; font-size: 11px; font-weight: 800; padding: 4px 10px; border-radius: 4px; letter-spacing: .5px; }
.credText  { color: rgba(255,255,255,0.45); font-size: 12px; }
.adminTopBtn, .backBtn {
  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18);
  color: rgba(255,255,255,0.75); font-size: 13px; padding: 7px 14px;
  border-radius: 8px; cursor: pointer;
}

/* ── HERO ── */
.heroBlock { padding: 48px 40px 24px; max-width: 800px; }
.eyebrow { color: #c8a84b; font-size: 11px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 12px; }
.eyebrowDark { color: #c8a84b; font-size: 11px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 8px; }
.heroH1 { font-family: 'Playfair Display',Georgia,serif; font-size: clamp(36px,5vw,58px); font-weight: 900; color: #fff; line-height: 1.1; letter-spacing: -1px; margin-bottom: 14px; }
.gold { color: #c8a84b; }
.heroSub { color: rgba(255,255,255,0.55); font-size: clamp(14px,1.8vw,16px); line-height: 1.75; }

/* ── LEVEL CARDS ── */
.levelCards {
  display: flex; gap: 24px; padding: 8px 40px 32px; flex: 1;
  flex-wrap: wrap;
}
.levelCard {
  flex: 1; min-width: 280px;
  background: rgba(8,18,55,0.65); backdrop-filter: blur(20px);
  border: 1px solid rgba(200,168,75,0.22); border-radius: 20px;
  overflow: hidden; cursor: pointer; text-align: left;
  box-shadow: 0 16px 50px rgba(0,0,0,0.4);
  transition: transform .25s, box-shadow .25s;
}
.levelCard:hover { transform: translateY(-6px); box-shadow: 0 26px 60px rgba(0,0,0,0.55); }
.lcImgWrap { position: relative; height: 220px; overflow: hidden; }
.lcImg { width: 100%; height: 100%; object-fit: cover; display: block; }
.lcImgOverlay { position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(8,18,55,0.92) 100%); }
.lcBody { padding: 22px 26px 26px; }
.lcIcon { font-size: 34px; display: block; margin-bottom: 10px; }
.lcTitle { font-family: 'Playfair Display',Georgia,serif; color: #fff; font-size: clamp(22px,2.5vw,28px); font-weight: 900; margin-bottom: 5px; }
.lcSub   { color: #c8a84b; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; }
.lcDesc  { color: rgba(255,255,255,0.55); font-size: 14px; line-height: 1.65; margin-bottom: 16px; }
.lcStats { display: flex; align-items: center; gap: 0; margin-bottom: 18px; color: rgba(255,255,255,0.5); font-size: 13px; }
.lcStatSep { width: 1px; height: 14px; background: rgba(255,255,255,0.2); margin: 0 12px; }
.lcCta { display: inline-block; background: #c8a84b; color: #0a1230; font-weight: 800; font-size: 14px; padding: 10px 20px; border-radius: 10px; }

/* ── CRED STRIP ── */
.credStrip {
  display: flex; justify-content: center; align-items: center; flex-wrap: wrap;
  padding: 14px 40px;
  background: rgba(8,18,55,0.5); backdrop-filter: blur(8px);
  border-top: 1px solid rgba(255,255,255,0.06);
  gap: 0;
}
.credStripGroup { display: flex; align-items: center; }
.credStripItem { display: flex; flex-direction: column; align-items: center; padding: 4px 20px; }
.credN { font-family: 'Playfair Display',Georgia,serif; color: #c8a84b; font-size: 22px; font-weight: 900; display: block; }
.credL { color: rgba(255,255,255,0.35); font-size: 10px; text-transform: uppercase; letter-spacing: .5px; }
.credSep { width: 1px; height: 32px; background: rgba(255,255,255,0.1); }

.footer { padding: 12px 40px; text-align: center; color: rgba(255,255,255,0.2); font-size: 11px; border-top: 1px solid rgba(255,255,255,0.05); background: rgba(8,18,55,0.4); }

/* ── SELECT LEVEL MODAL PAGE ── */
.modalPageWrap {
  flex: 1; display: flex; align-items: center; justify-content: center;
  padding: 24px 40px;
}
.modalCard {
  background: rgba(8,18,55,0.78); backdrop-filter: blur(24px);
  border: 1px solid rgba(200,168,75,0.2); border-radius: 22px;
  padding: 32px 36px;
  width: 100%; max-width: 940px;
  box-shadow: 0 32px 80px rgba(0,0,0,0.5);
}
.modalCardHead { text-align: center; margin-bottom: 28px; }
.modalTitle { font-family: 'Playfair Display',Georgia,serif; color: #fff; font-size: clamp(22px,3vw,30px); font-weight: 900; margin-bottom: 6px; }
.modalSub   { color: rgba(255,255,255,0.45); font-size: 14px; }

.levelGrid3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
.levelGrid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }

.levelPickBtn { background: none; border: none; padding: 0; cursor: pointer; border-radius: 14px; overflow: hidden; box-shadow: 0 6px 20px rgba(0,0,0,0.4); transition: transform .2s, box-shadow .2s; }
.levelPickBtn:hover { transform: scale(1.04); box-shadow: 0 12px 32px rgba(0,0,0,0.55); }
.lpImgWrap { position: relative; height: 140px; overflow: hidden; }
.lpImg { width: 100%; height: 100%; object-fit: cover; display: block; }
.lpImgOverlay { position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 20%, rgba(8,18,55,0.88) 100%); }
.lpImgText { position: absolute; bottom: 0; left: 0; right: 0; padding: 10px 14px; }
.lpName { color: #fff; font-weight: 800; font-size: 14px; }
.lpDesc { color: rgba(255,255,255,0.5); font-size: 11px; margin-top: 2px; }

/* Level grid for A/O level — bigger cards */
.levelGrid2 .lpImgWrap { height: 200px; }
.levelGrid2 .lpName { font-size: 20px; }
.levelGrid2 .lpDesc { font-size: 13px; margin-top: 4px; }

/* ── SELECT SUBJECT ── */
.subjectPageLayout {
  display: grid; grid-template-columns: 340px 1fr;
  flex: 1; min-height: calc(100vh - 0px);
}
.subjectLeft { position: relative; overflow: hidden; min-height: 400px; }
.subjectLeftImg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.subjectLeftOverlay { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(8,18,55,0.25) 0%, rgba(8,18,55,0.85) 55%, rgba(8,18,55,0.97) 100%); }
.subjectLeftContent { position: relative; z-index: 2; padding: 28px 30px; display: flex; flex-direction: column; height: 100%; }
.backBtnWhite { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.18); color: rgba(255,255,255,0.75); font-size: 13px; padding: 7px 14px; border-radius: 8px; cursor: pointer; align-self: flex-start; }
.subjectLeftBottom { margin-top: auto; }
.subjectLevelName { font-family: 'Playfair Display',Georgia,serif; color: #fff; font-size: clamp(28px,3vw,40px); font-weight: 900; margin-bottom: 8px; margin-top: 8px; }
.subjectLevelDesc { color: rgba(255,255,255,0.5); font-size: 14px; margin-bottom: 14px; }
.subjectTagsWrap { display: flex; flex-wrap: wrap; gap: 8px; }
.subjectTag { background: rgba(200,168,75,0.15); border: 1px solid rgba(200,168,75,0.3); color: rgba(255,255,255,0.65); font-size: 11px; padding: 4px 10px; border-radius: 6px; }

.subjectRight { background: #f8f7f4; overflow-y: auto; }
.subjectRightInner { padding: 40px 48px; max-width: 700px; }
.formTitle { font-family: 'Playfair Display',Georgia,serif; color: #0f2563; font-size: clamp(22px,2.5vw,28px); font-weight: 900; margin-bottom: 6px; }
.formSub   { color: #64748b; font-size: 14px; margin-bottom: 24px; }

.subjectGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px; }
.subjectBtn {
  display: flex; align-items: center; gap: 12px;
  padding: 13px 15px; background: #fff;
  border: 2px solid #e2e8f0; border-radius: 12px;
  cursor: pointer; text-align: left; transition: all .18s;
}
.subjectBtn:hover { border-color: #c8a84b; background: rgba(200,168,75,0.05); transform: translateY(-2px); }
.subjectBtnOn { background: #f0f4ff !important; border: 2px solid #0f2563 !important; box-shadow: 0 4px 16px rgba(15,37,99,0.12); }
.subjectBtnIcon { font-size: 22px; flex-shrink: 0; }
.subjectBtnText { flex: 1; }
.subjectBtnName  { color: #1e293b; font-size: 14px; font-weight: 700; }
.subjectBtnCount { color: #94a3b8; font-size: 12px; margin-top: 1px; }
.subjectBtnDot   { color: #c8a84b; font-size: 16px; }

.countLabel { color: #1e293b; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 10px; }
.countRow { display: flex; gap: 10px; margin-bottom: 8px; }
.countBtn { flex: 1; padding: 12px 0; background: #fff; border: 2px solid #e2e8f0; border-radius: 10px; cursor: pointer; color: #64748b; font-weight: 700; font-size: 16px; transition: all .18s; }
.countBtn:hover { transform: translateY(-2px); }
.countBtnOn  { background: #0f2563 !important; border-color: #0f2563 !important; color: #fff !important; box-shadow: 0 6px 20px rgba(15,37,99,0.25); }
.countBtnOff { opacity: .25; cursor: not-allowed; }
.availNote { color: #94a3b8; font-size: 12px; margin-bottom: 20px; }

.summaryBox { background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 18px; margin-bottom: 20px; }
.summaryRow { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #e2e8f0; }
.summaryRow:last-child { border-bottom: none; }
.summaryK { color: #94a3b8; font-size: 13px; }
.summaryV { color: #1e293b; font-size: 14px; font-weight: 700; }

.startBtn { width: 100%; padding: 16px 0; background: #0f2563; border: none; color: #fff; font-weight: 700; font-size: 16px; border-radius: 12px; cursor: pointer; box-shadow: 0 8px 28px rgba(15,37,99,0.3); transition: all .2s; }
.startBtn:hover { transform: translateY(-2px); box-shadow: 0 14px 40px rgba(15,37,99,0.45); }
.startBtnOff { background: #e2e8f0 !important; color: #94a3b8 !important; cursor: not-allowed !important; box-shadow: none !important; transform: none !important; }

/* ── QUIZ ── */
.quizLayout {
  display: grid; grid-template-columns: 270px 1fr;
  min-height: 100vh; background: #f8f7f4;
}
.quizSidebar {
  background: #0f2563; padding: 22px 18px;
  display: flex; flex-direction: column; gap: 20px;
  overflow-y: auto;
}
.sidebarTop { display: flex; justify-content: space-between; align-items: center; }
.exitBtn { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: rgba(255,255,255,0.7); font-size: 12px; padding: 6px 12px; border-radius: 7px; cursor: pointer; }
.sidebarBrand { color: #fff; font-family: 'Playfair Display',Georgia,serif; font-weight: 800; font-size: 14px; }
.sidebarInfo { background: rgba(255,255,255,0.06); border-radius: 10px; padding: 12px 14px; display: flex; flex-direction: column; gap: 8px; }
.sidebarRow { display: flex; justify-content: space-between; }
.sidebarK { color: rgba(255,255,255,0.4); font-size: 12px; }
.sidebarV { color: #fff; font-size: 12px; font-weight: 700; }
.circleWrap { display: flex; flex-direction: column; align-items: center; }
.circleLabel { color: rgba(255,255,255,0.4); font-size: 11px; margin-top: 6px; text-align: center; }
.navTitle { color: rgba(255,255,255,0.5); font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
.navGrid { display: grid; grid-template-columns: repeat(5,1fr); gap: 5px; }
.navDot { width: 100%; aspect-ratio: 1; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; cursor: pointer; color: rgba(255,255,255,0.4); font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; transition: background .15s; }
.navDotCur  { background: #c8a84b !important; border-color: #c8a84b !important; color: #0f2563 !important; }
.navDotDone { background: rgba(34,197,94,0.2) !important; border-color: rgba(34,197,94,0.4) !important; color: #22c55e !important; }
.navDotMiss { background: rgba(239,68,68,0.25) !important; border-color: rgba(239,68,68,0.6) !important; color: #ef4444 !important; }
.navLegend { display: flex; flex-direction: column; gap: 6px; margin-top: auto; }
.legendRow { display: flex; align-items: center; gap: 7px; color: rgba(255,255,255,0.4); font-size: 11px; }
.legendDot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

.quizMain { padding: 32px 48px; display: flex; flex-direction: column; overflow-y: auto; }

.warnBanner { display: flex; align-items: flex-start; gap: 12px; background: #fff7ed; border: 1px solid #fed7aa; border-left: 4px solid #f97316; border-radius: 12px; padding: 14px 18px; margin-bottom: 20px; }
.warnIcon { font-size: 20px; color: #ea580c; flex-shrink: 0; }
.warnBody { flex: 1; }
.warnTitle { color: #9a3412; font-weight: 800; font-size: 14px; margin-bottom: 3px; }
.warnText  { color: #c2410c; font-size: 13px; line-height: 1.5; }
.warnJumpBtn { background: #ea580c; border: none; color: #fff; font-weight: 700; font-size: 12px; padding: 7px 13px; border-radius: 7px; cursor: pointer; flex-shrink: 0; align-self: flex-start; }

.quizTopRow { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.quizBadges { display: flex; gap: 8px; flex-wrap: wrap; }
.pillDark  { background: #0f2563; color: #fff; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 6px; }
.pillLight { background: #fff; color: #0f2563; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 6px; border: 1px solid #e2e8f0; }
.qCounter  { color: #94a3b8; font-size: 13px; }

.progressBar { height: 4px; background: #e2e8f0; border-radius: 99px; overflow: hidden; margin-bottom: 28px; }
.progressFill { height: 100%; background: linear-gradient(90deg,#0f2563,#c8a84b); border-radius: 99px; transition: width .4s; }

.questionCard { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 26px 30px; box-shadow: 0 2px 16px rgba(0,0,0,0.04); }
.questionCardMiss { border: 2px solid #f97316 !important; box-shadow: 0 0 0 4px rgba(249,115,22,0.1) !important; }
.missTag { display: inline-block; background: #fff7ed; color: #ea580c; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 6px; margin-bottom: 10px; }
.qNum  { color: #c8a84b; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px; }
.qText { font-family: 'Playfair Display',Georgia,serif; font-size: clamp(18px,2vw,23px); font-weight: 700; color: #0f2563; line-height: 1.5; }

.changeHint { color: #92400e; font-size: 13px; margin-top: 12px; padding: 8px 14px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; }

.optionsList { display: flex; flex-direction: column; gap: 11px; margin-top: 18px; }
.optBtn { display: flex; align-items: center; gap: 14px; padding: 15px 18px; background: #fff; border: 2px solid #e2e8f0; border-radius: 12px; cursor: pointer; color: #1e293b; width: 100%; text-align: left; transition: all .15s; }
.optBtn:hover { border-color: #c8a84b; background: rgba(200,168,75,0.06); transform: translateX(4px); }
.optBtnOn { background: rgba(200,168,75,0.09) !important; border: 2px solid #c8a84b !important; box-shadow: 0 4px 14px rgba(200,168,75,0.15); }
.optLetter { width: 30px; height: 30px; border-radius: 50%; background: #f1f5f9; border: 2px solid #e2e8f0; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; color: #64748b; flex-shrink: 0; }
.optLetterOn { background: #c8a84b !important; border-color: #c8a84b !important; color: #0f2563 !important; }
.optText { flex: 1; font-size: 15px; }
.optDot  { color: #c8a84b; font-size: 16px; }

.quizNavRow { display: flex; align-items: center; gap: 16px; margin-top: 28px; }
.navBtn { padding: 12px 22px; border-radius: 10px; border: 2px solid #e2e8f0; background: #fff; color: #1e293b; font-weight: 700; font-size: 14px; cursor: pointer; white-space: nowrap; transition: all .15s; }
.navBtn:hover { transform: translateY(-1px); }
.navBtnOff { opacity: .3; cursor: not-allowed; }
.nextBtn   { background: #0f2563 !important; border-color: #0f2563 !important; color: #fff !important; box-shadow: 0 4px 14px rgba(15,37,99,0.25); }
.submitBtn { background: #16a34a !important; border-color: #16a34a !important; color: #fff !important; box-shadow: 0 4px 14px rgba(22,163,74,0.3); }
.navMid { flex: 1; text-align: center; }
.navMidText { color: #94a3b8; font-size: 12px; }
.earlySubmit { text-align: center; margin-top: 14px; }

/* ── RESULT ── */
.resultLayout { display: grid; grid-template-columns: 340px 1fr; min-height: 100vh; }
.resultLeft { background: #0f2563; position: relative; overflow: hidden; }
.resultLeftBg { position: absolute; inset: 0; background: radial-gradient(ellipse at top, rgba(200,168,75,0.15) 0%, transparent 65%); pointer-events: none; }
.resultLeftContent { position: relative; z-index: 2; padding: 44px 34px; display: flex; flex-direction: column; align-items: center; min-height: 100vh; }
.resultEyebrow { color: #c8a84b; font-size: 10px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 4px; align-self: flex-start; }
.resultMeta    { color: rgba(255,255,255,0.45); font-size: 12px; margin-bottom: 24px; align-self: flex-start; }
.gradeBadge { width: 110px; height: 110px; border-radius: 50%; border: 4px solid; display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
.gradeLabel { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 20px; }
.scoreRow { display: flex; align-items: baseline; gap: 8px; margin-bottom: 4px; }
.scoreNum   { font-family: 'Playfair Display',Georgia,serif; font-size: 72px; font-weight: 900; line-height: 1; }
.scoreSep   { color: rgba(255,255,255,0.2); font-size: 40px; }
.scoreTotal { font-family: 'Playfair Display',Georgia,serif; color: rgba(255,255,255,0.35); font-size: 40px; font-weight: 700; }
.scorePct   { color: rgba(255,255,255,0.4); font-size: 15px; margin-bottom: 20px; }
.resultDivider { width: 44px; height: 2px; background: rgba(200,168,75,0.4); margin: 0 auto 20px; }
.resultStatsRow { display: flex; width: 100%; background: rgba(255,255,255,0.05); border-radius: 12px; padding: 16px 0; margin-bottom: 20px; }
.resultStat { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; }
.resultStatNum { font-size: 22px; font-weight: 800; }
.resultStatLbl { color: rgba(255,255,255,0.4); font-size: 10px; text-transform: uppercase; letter-spacing: .5px; }
.resultStatSep { width: 1px; background: rgba(255,255,255,0.1); }
.resultDetails { width: 100%; margin-bottom: 28px; }
.resultDetailRow { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
.resultDetailK { color: rgba(255,255,255,0.4); font-size: 13px; }
.resultDetailV { color: #fff; font-size: 13px; font-weight: 700; }
.retryBtn { margin-top: auto; width: 100%; padding: 14px 0; background: #c8a84b; border: none; color: #0f2563; font-weight: 800; font-size: 15px; border-radius: 12px; cursor: pointer; }

.resultRight { padding: 40px 52px; background: #f8f7f4; overflow-y: auto; }
.reviewTitle { font-family: 'Playfair Display',Georgia,serif; font-size: clamp(22px,2.5vw,28px); font-weight: 900; color: #0f2563; margin-bottom: 6px; }
.reviewSub   { color: #64748b; font-size: 14px; margin-bottom: 22px; }
.tabRow { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
.tabBtn   { padding: 8px 16px; border-radius: 8px; border: 2px solid #e2e8f0; background: #fff; color: #64748b; font-size: 13px; font-weight: 700; cursor: pointer; transition: all .15s; }
.tabBtnOn { background: #0f2563 !important; border-color: #0f2563 !important; color: #fff !important; }
.reviewList  { display: flex; flex-direction: column; gap: 12px; }
.reviewCard  { background: #fff; border-radius: 12px; padding: 18px 20px; border-left: 4px solid; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
.reviewBadges { display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 8px; }
.reviewBadge  { background: #f1f5f9; color: #64748b; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px; }
.reviewQ      { color: #1e293b; font-size: 14px; font-weight: 600; line-height: 1.5; margin-bottom: 10px; }
.reviewAnswerBox { background: #f8f7f4; border-radius: 8px; padding: 10px 14px; display: flex; flex-direction: column; gap: 5px; }
.reviewAnswerRow { display: flex; gap: 10px; align-items: flex-start; }
.reviewAnswerK   { color: #94a3b8; font-size: 13px; min-width: 110px; flex-shrink: 0; }
.reviewAnswerV   { font-size: 13px; font-weight: 700; }

/* ── ADMIN ── */
.adminPage { min-height: 100vh; background: #f8f7f4; display: flex; flex-direction: column; }
.adminHeader { background: #0f2563; padding: 22px 44px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; }
.adminHeaderLeft { display: flex; align-items: center; gap: 18px; }
.adminBackBtn { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); color: #fff; border-radius: 8px; padding: 7px 14px; cursor: pointer; font-size: 13px; }
.adminTitle { font-family: 'Playfair Display',Georgia,serif; color: #fff; font-size: 22px; font-weight: 900; }
.adminSub   { color: rgba(255,255,255,0.45); font-size: 13px; margin-top: 2px; }
.adminHeaderStats { display: flex; gap: 32px; }
.adminStat  { text-align: center; }
.adminStatN { font-family: 'Playfair Display',Georgia,serif; color: #c8a84b; font-size: 26px; font-weight: 900; }
.adminStatL { color: rgba(255,255,255,0.4); font-size: 11px; text-transform: uppercase; }
.adminBody  { display: grid; grid-template-columns: 400px 1fr; gap: 26px; padding: 30px 44px; flex: 1; align-items: start; }
.adminFormCard { background: #fff; border-radius: 16px; padding: 26px; border: 1px solid #e2e8f0; box-shadow: 0 2px 16px rgba(0,0,0,0.04); position: sticky; top: 30px; }
.adminFormTitle { font-family: 'Playfair Display',Georgia,serif; color: #0f2563; font-size: 18px; font-weight: 800; margin-bottom: 18px; }
.adminLbl  { display: block; color: #64748b; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; margin-bottom: 5px; }
.adminIn   { width: 100%; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #e2e8f0; background: #f8f7f4; color: #1e293b; font-size: 14px; outline: none; }
.adminTa   { width: 100%; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #e2e8f0; background: #f8f7f4; color: #1e293b; font-size: 14px; outline: none; resize: vertical; font-family: inherit; }
.adminSel  { width: 100%; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #e2e8f0; background: #f8f7f4; color: #1e293b; font-size: 14px; outline: none; }
.adminRow2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
.adminField{ margin-bottom: 14px; }
.adminErr  { color: #ef4444; font-size: 13px; margin-bottom: 10px; }
.adminOk   { color: #22c55e; font-size: 13px; margin-bottom: 10px; }
.adminAddBtn { width: 100%; padding: 13px 0; background: #0f2563; border: none; color: #fff; font-weight: 700; font-size: 15px; border-radius: 10px; cursor: pointer; }
.bankCard   { background: #fff; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 2px 16px rgba(0,0,0,0.04); overflow: hidden; }
.bankHeader { padding: 18px 22px; border-bottom: 1px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
.bankFilters{ display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.bankSel    { width: auto !important; }
.bankCount  { background: #f1f5f9; color: #64748b; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 6px; }
.bankList   { max-height: 560px; overflow-y: auto; }
.bankEmpty  { color: #94a3b8; text-align: center; padding: 40px; }
.bankRow    { display: flex; align-items: flex-start; gap: 12px; padding: 16px 22px; border-bottom: 1px solid #f8f7f4; }
.bankRowNum { width: 28px; height: 28px; border-radius: 50%; background: #f1f5f9; color: #94a3b8; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 11px; flex-shrink: 0; }
.bankRowBody{ flex: 1; }
.bankRowBadges { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 5px; }
.bankBadge  { background: #eff6ff; color: #3b82f6; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 4px; }
.bankQ      { color: #1e293b; font-size: 13px; line-height: 1.5; }
.bankA      { color: #16a34a; font-size: 12px; margin-top: 3px; font-weight: 600; }
.bankDelBtn { background: #fff1f1; border: 1px solid #fecaca; color: #ef4444; border-radius: 7px; padding: 5px 12px; cursor: pointer; font-size: 12px; font-weight: 700; flex-shrink: 0; }

/* ── MODAL ── */
.overlay { position: fixed; inset: 0; background: rgba(8,18,55,0.72); display: flex; align-items: center; justify-content: center; z-index: 300; padding: 16px; backdrop-filter: blur(6px); }
.modal    { background: #fff; border-radius: 20px; padding: 32px 36px; width: 100%; max-width: 360px; box-shadow: 0 32px 80px rgba(0,0,0,0.25); }
.modalH3  { font-family: 'Playfair Display',Georgia,serif; color: #0f2563; font-size: 21px; font-weight: 900; margin-bottom: 5px; }
.modalP   { color: #64748b; font-size: 14px; margin-bottom: 20px; }
.modalIn  { width: 100%; padding: 12px 16px; border-radius: 10px; border: 2px solid #e2e8f0; background: #f8f7f4; color: #1e293b; font-size: 16px; outline: none; letter-spacing: 4px; }
.pinErr   { color: #ef4444; font-size: 13px; margin-top: 7px; }
.modalBtns { display: flex; gap: 10px; margin-top: 16px; }
.modalSubmit { flex: 1; padding: 11px 0; background: #0f2563; border: none; color: #fff; font-weight: 700; font-size: 14px; border-radius: 10px; cursor: pointer; }
.modalCancel { flex: 1; padding: 11px 0; background: #f1f5f9; border: none; color: #64748b; font-weight: 700; font-size: 14px; border-radius: 10px; cursor: pointer; }
.modalHint   { color: #cbd5e1; font-size: 11px; margin-top: 12px; }

/* ── RESPONSIVE ── */
@media (max-width: 900px) {
  .subjectPageLayout { grid-template-columns: 1fr; }
  .subjectLeft { min-height: 260px; max-height: 280px; }
  .subjectRightInner { padding: 28px 24px; }
  .quizLayout { grid-template-columns: 1fr; }
  .quizSidebar { display: none; }
  .quizMain { padding: 20px 20px; }
  .resultLayout { grid-template-columns: 1fr; }
  .resultLeft { min-height: auto; }
  .resultLeftContent { padding: 32px 24px; min-height: auto; }
  .resultRight { padding: 28px 24px; }
  .adminBody { grid-template-columns: 1fr; }
  .adminFormCard { position: static; }
  .levelGrid3 { grid-template-columns: repeat(2,1fr); }
}

@media (max-width: 640px) {
  .topBar { padding: 12px 20px; }
  .heroBlock { padding: 28px 20px 16px; }
  .levelCards { padding: 8px 20px 24px; gap: 16px; }
  .lcImgWrap { height: 180px; }
  .credStrip { padding: 10px 20px; }
  .credStripItem { padding: 4px 10px; }
  .modalPageWrap { padding: 16px 16px; }
  .modalCard { padding: 22px 18px; }
  .levelGrid3 { grid-template-columns: repeat(2,1fr); gap: 10px; }
  .levelGrid2 { grid-template-columns: 1fr; }
  .subjectGrid { grid-template-columns: 1fr; }
  .adminHeader { padding: 18px 20px; }
  .adminBody   { padding: 20px 20px; }
  .adminRow2   { grid-template-columns: 1fr; }
  .countRow    { gap: 6px; }
  .quizMain    { padding: 16px 16px; }
  .resultLeft  { display: none; }
  .resultRight { padding: 20px 18px; }
  .warnBanner  { flex-direction: column; }
  .hideMobile  { display: none; }
  .bankHeader  { flex-direction: column; align-items: flex-start; }
  .heroH1      { font-size: 32px; }
}

@media (max-width: 400px) {
  .levelGrid3 { grid-template-columns: 1fr 1fr; }
  .lpImgWrap  { height: 110px; }
  .lpName     { font-size: 12px; }
  .lpDesc     { display: none; }
}
`