import {readFileSync} from "fs";
import {validateNetwork, routeTask} from "../runtime.js";
const net = JSON.parse(readFileSync(new URL("../skillrouter.network.json", import.meta.url)));
const manifest = JSON.parse(readFileSync(new URL("../agent-manifest.json", import.meta.url)));
let pass = 0;
const check = (name, fn) => { fn(); pass++; console.log("ok -", name); };
check("network validates", ()=>validateNetwork(net));
check("manifest front agent matches network", ()=>{
  if(manifest.networks[0].front_man !== net.metadata.front_man) throw new Error("mismatch");});
check("estimating task routes to calculator+verifier", ()=>{
  const r = routeTask("estimate wall quantity and cost", net).map(s=>s.agent);
  if(!r.includes("calculator") || r[r.length-1] !== "verifier") throw new Error(r.join(","));});
check("regulation task routes to searcher", ()=>{
  const r = routeTask("check the current regulation and price", net).map(s=>s.agent);
  if(!r.includes("searcher")) throw new Error(r.join(","));});
check("unknown task still gets planner+verifier", ()=>{
  const r = routeTask("do the thing", net).map(s=>s.agent);
  if(r.join() !== "planner,verifier") throw new Error(r.join(","));});
console.log(pass + "/5 tests passed");
