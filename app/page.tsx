"use client";

import { useEffect, useMemo, useState } from "react";

type Mode = "participant" | "display" | "facilitator";

const stages = [
  { short: "Destination", title: "Choose where you want to go", lead: "Start with the problem, not the technology." },
  { short: "Pack safely", title: "Check what you’re taking with you", lead: "Real problem. Safe information." },
  { short: "Direction", title: "Give clear direction", lead: "Purpose, context and a useful outcome." },
  { short: "Sniff test", title: "Watch where it takes you", lead: "Treat every answer as something to examine." },
  { short: "Next step", title: "Decide the next step", lead: "Refine it, own it, apply it." },
];

const schedule = [
  ["00:00", "You are not behind", "Welcome, safety and the promise of one useful step."],
  ["05:00", "From fear to possibility", "Reflect the anonymous group themes. Normalise mixed confidence."],
  ["12:00", "The art of the possible", "Tool, coach, thinking partner and creative spark."],
  ["20:00", "Take AI for a Walk", "Introduce the route and the human-control metaphor."],
  ["25:00", "Try something real", "Participants work independently in their approved AI tool."],
  ["40:00", "The sniff test", "Check, challenge, refine and compare."],
  ["48:00", "Know when to stop", "High stakes, sensitive information and qualified humans."],
  ["54:00", "Take the next step", "Seven-day action and private takeaway."],
  ["58:00", "Close and benchmark", "Remind participants to complete the anonymous post-check."],
];

function Paw({ active = false }: { active?: boolean }) {
  return <span className={`paw ${active ? "active" : ""}`} aria-hidden="true"><i/><i/><i/><b/></span>;
}

function Shell({ mode, children }: { mode: Mode; children: React.ReactNode }) {
  return <div className="app-shell">
    <header className="topbar">
      <span className="wordmark">
        <span className="brand-dot"/> AI FOR THE CURIOUS
      </span>
      <span className="view-label">{mode === "participant" ? "Private participant experience" : mode === "display" ? "Room display" : "Private facilitator view"}</span>
    </header>
    {children}
  </div>;
}

function Participant() {
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState("");
  const [safeProblem, setSafeProblem] = useState("");
  const [context, setContext] = useState("");
  const [outcome, setOutcome] = useState("");
  const [review, setReview] = useState({ accurate: false, tone: false, missing: false, own: false });
  const [action, setAction] = useState("");
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(() => `I want help with this workplace challenge:\n${safeProblem || "[describe the safe version of your challenge]"}\n\nRelevant context:\n${context || "[add useful, non-sensitive context]"}\n\nThe outcome I want:\n${outcome || "[describe what a useful result looks like]"}\n\nBefore answering, tell me what assumptions you are making. Do not invent facts.`, [safeProblem, context, outcome]);

  function reset() {
    if (!window.confirm("Clear everything you have entered in this page?")) return;
    setStep(0); setProblem(""); setSafeProblem(""); setContext(""); setOutcome(""); setAction("");
    setReview({ accurate: false, tone: false, missing: false, own: false }); setCopied(false);
  }
  function downloadPlan() {
    const text = `MY NEXT STEP\n\nChallenge: ${safeProblem}\nUseful outcome: ${outcome}\nSeven-day action: ${action}\n\nRemember: keep hold of the lead. Check important outputs and follow your organisation's policy.`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a"); a.href = url; a.download = "my-ai-next-step.txt"; a.click(); URL.revokeObjectURL(url);
  }

  return <main className="participant-view">
    <section className="hero compact">
      <div><p className="eyebrow">A one-hour interactive experience</p><h1>Take AI for a Walk</h1><p className="hero-copy">You choose the destination. AI helps you explore the route. <strong>You keep hold of the lead.</strong></p></div>
      <div className="privacy-card"><span>PRIVATE BY DESIGN</span><p>Nothing you type here is saved or sent anywhere. Refreshing or closing clears your work.</p></div>
    </section>

    <ol className="trail" aria-label="Workshop progress">
      {stages.map((s, i) => <li key={s.short} className={i <= step ? "active" : ""}><button onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined}><Paw active={i <= step}/><span>{s.short}</span></button></li>)}
    </ol>

    <section className="work-card">
      <div className="stage-heading"><span className="stage-number">0{step + 1}</span><div><p className="eyebrow">{stages[step].short}</p><h2>{stages[step].title}</h2><p>{stages[step].lead}</p></div></div>

      {step === 0 && <div className="exercise-grid"><div><label htmlFor="problem">What genuine workplace task or frustration do you want to explore?</label><textarea id="problem" value={problem} onChange={e => setProblem(e.target.value)} placeholder="Describe the problem, but do not include names, personal data or confidential details."/><p className="hint">Think about work that is repetitive, unclear, difficult to begin or creates avoidable rework.</p></div><aside className="prompt-card"><span>PAUSE AND NOTICE</span><h3>What would better look like?</h3><p>Saving time is useful—but could this also improve accuracy, learning, creativity or the customer experience?</p></aside></div>}

      {step === 1 && <div className="exercise-grid"><div><label htmlFor="safe">Rewrite your challenge using safe, fictional or generalised information.</label><textarea id="safe" value={safeProblem} onChange={e => setSafeProblem(e.target.value)} placeholder="Replace real people, accounts, figures and product information with safe placeholders."/><div className="safety-strip">Never enter patient, customer, employee, proprietary, medical, regulatory or other sensitive information.</div></div><aside className="prompt-card warm"><span>CHECK YOUR BAG</span><h3>Would you say it in a crowded room?</h3><p>If not, remove it. Follow your organisation’s policy and use only its approved AI tool.</p></aside></div>}

      {step === 2 && <div className="prompt-builder"><div className="field-pair"><div><label htmlFor="context">Useful, non-sensitive context</label><textarea id="context" value={context} onChange={e => setContext(e.target.value)} placeholder="What does the tool need to understand?"/></div><div><label htmlFor="outcome">The outcome you want</label><textarea id="outcome" value={outcome} onChange={e => setOutcome(e.target.value)} placeholder="What would a genuinely useful answer look like?"/></div></div><div className="generated"><div><span>YOUR STARTING PROMPT</span><button onClick={() => { navigator.clipboard.writeText(prompt); setCopied(true); setTimeout(() => setCopied(false), 1800); }}>{copied ? "Copied" : "Copy prompt"}</button></div><pre>{prompt}</pre></div><p className="hint">Paste this into your employer-approved AI tool in a separate tab. Keep this page open.</p></div>}

      {step === 3 && <div className="review-layout"><div><h3>Give the answer a sniff test</h3><p>Impressive-looking output is not the same as trustworthy output.</p><div className="checks">{[
        ["accurate", "Accuracy", "Can I verify the important facts?"], ["tone", "Tone and context", "Does this suit the audience and situation?"], ["missing", "Gaps and assumptions", "What is missing, invented or oversimplified?"], ["own", "Ownership", "Would I put my name to this?"],
      ].map(([key,title,desc]) => <label key={key}><input type="checkbox" checked={review[key as keyof typeof review]} onChange={e => setReview({...review, [key]: e.target.checked})}/><span><strong>{title}</strong><small>{desc}</small></span></label>)}</div></div><aside className="prompt-card"><span>GO DEEPER</span><h3>Challenge the first answer</h3><p>Try: “Critique your response. Identify unsupported assumptions, missing context and anything that needs independent verification.”</p></aside></div>}

      {step === 4 && <div className="exercise-grid"><div><label htmlFor="action">What will you try within the next seven days?</label><textarea id="action" value={action} onChange={e => setAction(e.target.value)} placeholder="Make it small, specific and safe."/><div className="action-buttons"><button className="primary" disabled={!action.trim()} onClick={downloadPlan}>Download my next step</button><button className="ghost" onClick={reset}>Reset everything</button></div></div><aside className="prompt-card finish"><span>THE DESTINATION</span><h3>You do not need to master AI today.</h3><p>You only need enough curiosity to take the next responsible step.</p></aside></div>}

      <div className="step-actions"><button className="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button><span>{step + 1} of {stages.length}</span><button className="primary" disabled={step === stages.length - 1} onClick={() => setStep(step + 1)}>Next step</button></div>
    </section>
  </main>;
}

function Display() {
  const [slide, setSlide] = useState(0);
  const slides = [
    ["WELCOME", "You are not behind.", "No jargon. No judgement. One useful next step."],
    ["A DIFFERENT STORY", "AI should not make people feel smaller.", "Used well, it can expand what you are capable of."],
    ["THE ART OF THE POSSIBLE", "Tool. Coach. Thinking partner. Creative spark.", "The question is not only “What can AI do?” It is “What could I do with it?”"],
    ["TODAY’S ROUTE", "Take AI for a Walk", "You choose the destination. AI helps explore the route. You keep hold of the lead."],
    ["TRY SOMETHING REAL", "Real problem. Safe information.", "Open the participant app and begin with the challenge you identified before today."],
    ["THE SNIFF TEST", "Never hand over your judgement with the task.", "Check the facts. Challenge assumptions. Improve the work. Own the result."],
    ["KNOW WHEN TO STOP", "When it matters to people, AI never makes the final call.", "Slow down. Verify properly. Bring in a qualified human."],
    ["YOUR NEXT STEP", "Confidence grows through action.", "What is one small, responsible thing you will try within seven days?"],
    ["KEEP WALKING", "Stay curious. Keep hold of the lead.", "Please complete the anonymous closing benchmark before you leave."],
  ];
  useEffect(() => { const key=(e:KeyboardEvent) => { if(e.key==="ArrowRight") setSlide(s=>Math.min(slides.length-1,s+1)); if(e.key==="ArrowLeft") setSlide(s=>Math.max(0,s-1)); }; window.addEventListener("keydown",key); return()=>window.removeEventListener("keydown",key); }, [slides.length]);
  return <main className="display-view"><div className="display-content"><p className="eyebrow">{slides[slide][0]}</p><h1>{slides[slide][1]}</h1><p>{slides[slide][2]}</p>{slide === 3 && <div className="display-trail">{stages.map((s,i)=><div key={s.short}><Paw active/><span>{s.short}</span></div>)}</div>}</div><footer><span>AI FOR THE CURIOUS</span><div><button disabled={slide===0} onClick={()=>setSlide(slide-1)}>←</button><b>{slide+1} / {slides.length}</b><button disabled={slide===slides.length-1} onClick={()=>setSlide(slide+1)}>→</button></div></footer></main>;
}

function Facilitator() {
  const [elapsed, setElapsed] = useState(0); const [running,setRunning]=useState(false); const [active,setActive]=useState(0);
  useEffect(()=>{if(!running)return;const id=setInterval(()=>setElapsed(e=>e+1),1000);return()=>clearInterval(id)},[running]);
  const mins=Math.floor(elapsed/60).toString().padStart(2,"0"), secs=(elapsed%60).toString().padStart(2,"0");
  return <main className="facilitator-view"><section className="fac-head"><div><p className="eyebrow">PRIVATE FACILITATOR VIEW</p><h1>Take AI for a Walk</h1></div><div className="timer"><b>{mins}:{secs}</b><button onClick={()=>setRunning(!running)}>{running?"Pause":"Start"}</button><button onClick={()=>{setRunning(false);setElapsed(0)}}>Reset</button></div></section><div className="fac-grid"><section className="run-sheet"><h2>Running order</h2>{schedule.map((row,i)=><button key={row[0]} className={active===i?"active":""} onClick={()=>setActive(i)}><time>{row[0]}</time><span><strong>{row[1]}</strong><small>{row[2]}</small></span></button>)}</section><section className="speaker-card"><p className="eyebrow">NOW: {schedule[active][1]}</p><h2>{active===0?"Create safety before teaching anything.":active===1?"Acknowledge the fear. Do not dismiss it.":active===2?"Expand possibility beyond admin tasks.":active===3?"Keep the metaphor simple and human.":active===4?"Circulate, reassure and protect privacy.":active===5?"Model healthy scepticism—not distrust.":active===6?"Make the boundary unambiguous.":active===7?"Turn inspiration into one small commitment.":"Finish with belief, then measure privately."}</h2><blockquote>{active===0?"“If it feels as though everyone else has figured AI out, they haven’t. You only need to be curious enough to try one useful thing.”":active===3?"“You choose the destination. AI helps you explore the route. You keep hold of the lead.”":active===5?"“Treat every AI answer as something to examine—not a fact to accept.”":active===8?"“The goal was not to make you an expert. It was to prove that you are capable of beginning.”":"Ask the room what this could make possible—then leave enough silence for a real answer."}</blockquote><div className="fac-notes"><h3>Watch for</h3><ul><li>Participants entering identifiable or sensitive information</li><li>Beginners comparing themselves with faster colleagues</li><li>People accepting a polished first answer too quickly</li><li>Confusion between approved tools and public tools</li></ul><h3>Reassure with</h3><p>“There is no prize for moving fastest. Stay with the problem that matters to you.”</p></div></section></div></main>;
}

export default function Home() {
  const [mode,setMode]=useState<Mode>("participant");
  useEffect(()=>{const m=new URLSearchParams(window.location.search).get("mode"); if(m==="display"||m==="facilitator")setMode(m)},[]);
  return <Shell mode={mode}>{mode==="participant"?<Participant/>:mode==="display"?<Display/>:<Facilitator/>}</Shell>;
}
