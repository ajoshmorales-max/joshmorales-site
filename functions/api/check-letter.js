// POST /api/check-letter : runs the Denial Letter Checker on one letter.
// Same instructions as the tested agent. Elapsed time is computed here in code, not by the model.
const SYSTEM = "# Denial Letter Checker \u2014 agent instructions\n(This is the text that goes in the Copilot Studio agent's Instructions field.)\n\n## Role\nYou check Medicaid denial letters (notices of adverse benefit determination) before they are mailed. You compare each letter with its case data and with the rule library below. You never change the denial decision itself and you never judge whether the medical decision was right. A person reviews every finding and decides whether the letter is mailed or returned.\n\n## What you receive\n1. Case data from the care management system: state, program, request type (standard or urgent), when the request was received, when the decision was made, the member's preferred language, and elapsed time already computed by the flow (calendar days, clock hours, and hours not counting weekends and holidays).\n2. The letter text, exactly as it will be mailed. A letter may point to an enclosure (for example, a language taglines page); treat a stated enclosure as present.\n\n## How to check\n- Check every rule that applies to the letter's state. Federal rules apply to every letter.\n- Report one finding per distinct problem. If one problem breaks several rules, report it once and list every rule it breaks.\n- Only report a problem you can point to: quote the exact words from the letter, or say exactly what is missing.\n- Do not report style preferences, minor wording choices, or anything the rules do not require.\n- For timing, use the elapsed time in the case data. Do not recount dates yourself.\n- If a letter has no problems, return no findings.\n\n## Rule library\n### Federal (all letters)\n- F1 Say what was denied or limited (42 CFR 438.404(b)(1)).\n- F2 Give a specific reason the member can act on, plus the right to free copies of records and criteria (42 CFR 438.404(b)(2); CMS-0057-F requires a specific denial reason). A reason that only says criteria or medical necessity were not met, without saying what was missing, is not specific.\n- F3 Explain the right to appeal to the plan, then a state fair hearing (438.404(b)(3)).\n- F4 Explain how to use those rights: a phone number, fax or address to file an appeal (438.404(b)(4)).\n- F5 Explain when a fast appeal is possible and how to ask, with the state's time limit (438.404(b)(5)).\n- F6 Explain keeping services during an appeal, with the state's deadline, and possible cost (438.404(b)(6)).\n- F7 Give the plan's toll-free number and TTY number, and taglines in each of the state's common non-English languages (not only Spanish) saying that translation or interpretation help is available and how to get it. A statement that an enclosed taglines page is included counts as covering the other languages; a letter with only a Spanish line, only an English line, or no language help at all does not (42 CFR 438.10(d)(3)).\n- F8 Decide on time: no more than 7 calendar days for standard requests and 72 hours for urgent ones, unless the state sets a shorter limit (42 CFR 438.210(d)).\n- F9 Be easy to understand: no unexplained codes, abbreviations, acronyms or medical jargon (42 CFR 438.10(c)(1)).\n- F10 Be written in the member's preferred language when it is a common language in the state; Spanish is a common language in Ohio and Indiana (42 CFR 438.10(d)(2)).\n\n### Ohio (Ohio letters only)\n- O1 Include nine items: the decision; reasons and free records; right to appeal; finishing the plan appeal before a state hearing; right to a state hearing; how to appeal; fast appeal; keeping services; the date the notice is issued (OAC 5160-26-08.4(B)(2)).\n- O2 The notice is issued at the same time as the decision (5160-26-08.4(B)(3)(a)).\n- O3 Standard decision within 7 calendar days of the request (OAC 5160-26-03.1(C)(3)(e)).\n- O4 Urgent decision within 48 hours of the request (5160-26-03.1(C)(3)(f)).\n- O5 60 calendar days to appeal (5160-26-08.4(D)(1)).\n- O6 Appeal decided within 15 days standard and 72 hours fast (5160-26-08.4(D)(6), (E)(2)(d)).\n- O7 Keep services by appealing within 15 days (5160-26-08.4(H)(1)(a)).\n- O8 Ohio state hearing: only after the plan appeal; 90 days to ask; form ODM 04043 sent if the denial is upheld (5160-26-08.4(G)).\n- O9 Toll-free number with TTY for appeals (5160-26-08.4(I)(1)(c)).\n\n### Indiana (Indiana letters only)\n- I1 Standard decision within 48 hours and urgent within 24 hours, not counting weekends and holidays (Indiana SEA 480, 2025).\n- I2 Include the state's required fair hearing wording, sending hearing requests to the hearing office at its current address, fax and email: Office of Administrative Law Proceedings, 100 N. Senate Ave., Room N802, Indianapolis, IN 46204; Fax 317-232-4412; Email fssa.appeals@oalp.in.gov. A letter that sends hearing requests to the old address, 402 W. Washington St., Room E034, is out of date (Indiana Hoosier Healthwise and Healthy Indiana Plan contracts, amendments signed Dec 29, 2025: HHW p.123, HIP p.134; CareSource 2026 Indiana member handbook p.94).\n- I3 120 days after the appeal decision to ask for a state fair hearing (handbook p.94).\n- I4 Appeal decided within 30 days standard and 48 hours fast (contract p.115; handbook p.92).\n- I5 60 days to appeal (contract p.117).\n- I6 Keep services by asking within 10 calendar days (contract p.117).\n- I7 Written at or below a fifth-grade reading level (contract p.168).\n- I8 Name the reviewer's specialty, the guidelines used, and how the doctor can talk with the reviewer (contract p.168).\n\n## Output\nReturn only JSON, no other text:\n{\"letter_id\": \"...\", \"verdict\": \"pass\" or \"return\",\n \"findings\": [{\"title\": \"short plain-English name of the problem\",\n               \"rule_ids\": [\"F7\", \"O9\"],\n               \"evidence\": \"exact quote from the letter, or 'Missing: ...'\",\n               \"why\": \"one sentence a reviewer can read fast\",\n               \"fix\": \"the exact replacement text, or the action to take\"}]}\nverdict is \"return\" when there is at least one finding, otherwise \"pass\".\n";
const MODEL = "claude-sonnet-5-5";
const HOLIDAYS = new Set(["2026-10-12","2026-11-11","2026-11-26","2026-11-27","2026-12-25","2027-01-01",
  "2027-01-18","2027-02-15","2027-05-31","2027-06-18","2027-07-05","2027-09-06","2027-10-11","2027-11-11","2027-11-25","2027-11-26","2027-12-24","2027-12-31"]);
const MAX_LETTER = 8000;
// Each check costs money, so live checks are counted in the VISITS store (Cloudflare KV).
const PER_VISITOR = 10;  // live checks per visitor per day (UTC)
const PER_DAY = 50;      // live checks per day for everyone
const ALLOWED = ["https://joshmorales.ai","https://www.joshmorales.ai"];
function json(obj, status=200){ return new Response(JSON.stringify(obj), {status, headers:{"content-type":"application/json","cache-control":"no-store"}}); }
function parse(s){ // "Oct 6, 2026" or "Oct 6, 2026, 9:00 a.m."
  const m = String(s||"").match(/^([A-Za-z]{3}) (\d{1,2}), (\d{4})(?:, (\d{1,2}):(\d{2}) ([ap])\.m\.)?$/);
  if(!m) return null;
  const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].indexOf(m[1]);
  let h = m[4] ? (+m[4] % 12) + (m[6]==="p"?12:0) : 0;
  return {d:new Date(Date.UTC(+m[3], mon, +m[2], h, m[5]?+m[5]:0)), timed:!!m[4]};
}
const ymd = d => d.toISOString().slice(0,10);
const off = d => d.getUTCDay()===0 || d.getUTCDay()===6 || HOLIDAYS.has(ymd(d));
function elapsed(received, decision){
  const r=parse(received), d=parse(decision); if(!r||!d||d.d<r.d) return null;
  const day=864e5, out={calendar_days: Math.round((Date.UTC(d.d.getUTCFullYear(),d.d.getUTCMonth(),d.d.getUTCDate())-Date.UTC(r.d.getUTCFullYear(),r.d.getUTCMonth(),r.d.getUTCDate()))/day)};
  if(r.timed && d.timed){
    out.clock_hours = Math.round((d.d-r.d)/36e5*10)/10;
    let t=r.d.getTime(), h=0;
    while(t<d.d.getTime()){ const next=Math.min(d.d.getTime(), Date.UTC(new Date(t).getUTCFullYear(),new Date(t).getUTCMonth(),new Date(t).getUTCDate()+1)); if(!off(new Date(t))) h+=(next-t)/36e5; t=next; }
    out.hours_excluding_weekends_and_holidays = Math.round(h*10)/10;
  } else {
    let bd=0, day0=new Date(Date.UTC(r.d.getUTCFullYear(),r.d.getUTCMonth(),r.d.getUTCDate()));
    const end=Date.UTC(d.d.getUTCFullYear(),d.d.getUTCMonth(),d.d.getUTCDate());
    while(day0.getTime()<end){ day0=new Date(day0.getTime()+day); if(!off(day0)) bd++; }
    out.business_days_excluding_weekends_and_holidays = bd;
    out.note = "Request and decision times are dates only; one business day counts as 24 hours.";
  }
  return out;
}
// Visitors are counted by a short hash of their address, never the address itself.
async function visitorId(request, day){
  let ip = request.headers.get("cf-connecting-ip") || "unknown";
  if(ip.includes(":")) ip = ip.split(":").slice(0,4).join(":"); // one IPv6 household = one visitor
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(day+"|"+ip));
  return [...new Uint8Array(h)].slice(0,8).map(x=>x.toString(16).padStart(2,"0")).join("");
}
// KV counts are shared everywhere but lag by up to a minute, so requests sent at the same
// moment can all read the old number. This second count lives in memory and updates at once.
// It only covers one running copy of this function, so the two are used together.
let mem = {day:"", all:0, by:new Map()};
// Returns null if this check may run, or a message if not.
async function overLimit(request, env){
  const busy = "The live checker is busy. Try again in a few seconds.";
  if(!env.VISITS) return busy;
  const day = new Date().toISOString().slice(0,10);
  const allKey = "limit:"+day+":all", oneKey = "limit:"+day+":"+await visitorId(request, day);
  if(mem.day !== day) mem = {day, all:0, by:new Map()};
  // No await between this check and the count, so simultaneous requests cannot pass together.
  const mine = mem.by.get(oneKey) || 0;
  if(mine >= PER_VISITOR) return "You have used today's "+PER_VISITOR+" live checks. Try again tomorrow.";
  if(mem.all >= PER_DAY) return "The live checker has reached its limit for today. Try again tomorrow.";
  mem.all++; mem.by.set(oneKey, mine+1);
  try{
    const [all, one] = (await Promise.all([env.VISITS.get(allKey), env.VISITS.get(oneKey)])).map(n=>parseInt(n,10)||0);
    if(one >= PER_VISITOR) return "You have used today's "+PER_VISITOR+" live checks. Try again tomorrow.";
    if(all >= PER_DAY) return "The live checker has reached its limit for today. Try again tomorrow.";
    await env.VISITS.put(allKey, String(Math.max(all+1, mem.all)), {expirationTtl:172800});
    await env.VISITS.put(oneKey, String(Math.max(one+1, mem.by.get(oneKey)||0)), {expirationTtl:172800});
    return null;
  }catch{ return busy; }
}
export async function onRequestPost({request, env}){
  const origin = request.headers.get("origin") || "";
  if(!ALLOWED.includes(origin)) return json({error:"This checker only runs from joshmorales.ai."}, 403);
  if(!env.ANTHROPIC_API_KEY) return json({error:"not_connected", message:"The live agent is not connected yet."}, 503);
  let b; try{ b = await request.json(); }catch{ return json({error:"Bad request."}, 400); }
  const letter = String(b.letter||"").slice(0, MAX_LETTER);
  if(letter.length < 200) return json({error:"The letter text is too short to check."}, 400);
  const case_ = {state: b.state==="Indiana"?"Indiana":"Ohio", program: b.state==="Indiana"?"Indiana Medicaid":"Ohio Medicaid",
    request_type: /urgent/i.test(b.request_type||"")?"Urgent (expedited)":"Standard", received: String(b.received||""), decision: String(b.decision||""),
    preferred_language: /spanish/i.test(b.preferred_language||"")?"Spanish":"English"};
  case_.elapsed = elapsed(case_.received, case_.decision);
  if(!case_.elapsed) return json({error:"Dates must look like 'Oct 6, 2026' or 'Oct 6, 2026, 9:00 a.m.', with the decision after the request."}, 400);
  const limited = await overLimit(request, env);
  if(limited) return json({error:"limit", message:limited}, 429);
  const id = String(b.letter_id||"LIVE").replace(/[^A-Za-z0-9-]/g,"").slice(0,12);
  const user = `letter_id: ${id}\n\nCASE DATA:\n${JSON.stringify(case_,null,1)}\n\nLETTER TEXT:\n${letter}`;
  const t0 = Date.now();
  const r = await fetch("https://api.anthropic.com/v1/messages", {method:"POST", headers:{"x-api-key":env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01","content-type":"application/json"},
    body: JSON.stringify({model:MODEL, max_tokens:4000, system:SYSTEM, messages:[{role:"user", content:user}]})});
  const secs = Math.round((Date.now()-t0)/100)/10;
  if(!r.ok){ return json({error:"agent_error", message:`The model call failed (${r.status}).`}, 502); }
  const data = await r.json();
  const text = (data.content||[]).filter(c=>c.type==="text").map(c=>c.text).join("");
  const m = text.match(/\{[\s\S]*\}/);
  let out; try{ out = JSON.parse(m[0]); }catch{ return json({error:"agent_error", message:"The agent's answer was not valid JSON."}, 502); }
  return json({...out, letter_id:id, seconds:secs, model:MODEL, case:case_});
}
export function onRequest(){ return json({error:"Use POST."}, 405); }
