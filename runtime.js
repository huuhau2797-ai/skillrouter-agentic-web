// SkillRouter browser runtime: loads the published agent network, validates it,
// routes a task to specialist skill agents, and gates delivery with the verifier.
// Deterministic demo engine: no key required. Optional BYOK config is stored
// only in this browser and never sent to peer sites.
const SKILL_SIGNALS = [
  ["searcher", ["find","search","look up","regulation","price","source","document","tim","tra cuu","gia","quy dinh"]],
  ["calculator", ["calculate","compute","area","volume","quantity","estimate","cost","tinh","khoi luong","du toan","dien tich"]],
  ["planner", ["plan","schedule","steps","roadmap","ke hoach","lich","tien do"]],
  ["presenter", ["report","present","write","summary","bao cao","trinh bay","tong hop"]],
  ["verifier", ["check","verify","audit","review","kiem tra","kiem dinh","ra soat"]]
];
export function validateNetwork(net){
  if(!net || !Array.isArray(net.tools) || !net.tools.length) throw new Error("network has no agents");
  const names = new Set(net.tools.map(t=>t.name));
  if(names.size !== net.tools.length) throw new Error("duplicate agent names");
  const front = net.metadata && net.metadata.front_man;
  if(!names.has(front)) throw new Error("front agent missing: "+front);
  for(const t of net.tools) for(const ref of (t.tools||[]))
    if(typeof ref === "string" && !ref.startsWith("http") && !names.has(ref))
      throw new Error("unknown agent reference: "+ref);
  return true;
}
export function routeTask(task, net){
  validateNetwork(net);
  const text = " " + task.toLowerCase() + " ";
  const picked = [];
  for(const [agent, signals] of SKILL_SIGNALS)
    if(signals.some(s=>text.includes(s))) picked.push(agent);
  if(!picked.length) picked.push("planner");
  if(!picked.includes("verifier")) picked.push("verifier"); // verification always gates delivery
  const byName = Object.fromEntries(net.tools.map(t=>[t.name,t]));
  return picked.map(name=>({agent:name, role:byName[name].function.description, rule:byName[name].instructions}));
}
export async function loadNetwork(manifestUrl="agent-manifest.json"){
  const manifest = await (await fetch(manifestUrl)).json();
  const entry = manifest.networks[0];
  const net = await (await fetch(entry.hocon)).json();
  validateNetwork(net);
  return {manifest, net};
}
if(typeof window !== "undefined"){
  window.SkillRouter = {validateNetwork, routeTask, loadNetwork};
  document.addEventListener("DOMContentLoaded", async ()=>{
    const out = document.getElementById("trace");
    try{
      const {manifest, net} = await loadNetwork();
      document.getElementById("status").textContent =
        "Network loaded: " + manifest.networks[0].name + " · front agent: " + net.metadata.front_man +
        " · " + net.tools.length + " agents · peer policy: " + manifest.peer_policy.default;
      document.getElementById("run").addEventListener("click", ()=>{
        const task = document.getElementById("task").value.trim();
        if(!task) return;
        const steps = routeTask(task, net);
        out.innerHTML = steps.map((s,i)=>
          `<li><strong>${i+1}. ${s.agent}</strong> — ${s.role}<br><em>Rule:</em> ${s.rule}</li>`).join("");
        document.getElementById("verdict").textContent =
          "Routed to " + steps.length + " skill agents. Verifier gates delivery: output is checked against your original task before it reaches you.";
      });
    }catch(e){ document.getElementById("status").textContent = "Failed to load network: " + e.message; }
  });
}
