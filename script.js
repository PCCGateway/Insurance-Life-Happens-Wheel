const $=id=>document.getElementById(id);
const canvas=$("wheel"),ctx=canvas.getContext("2d");
const colors=["#245f9e","#2d7f86","#c1932c","#735c9e","#4f8a62","#a54848","#3577a8","#d0a143","#527f9e","#5b946d","#8b6eae","#b85b5b"];

const events=[
{
 type:"Renters", label:"Apartment Fire", title:"Apartment Fire — Candle Left Burning",
 text:"A candle is left burning and causes a fire. Your belongings are damaged and the landlord claims you were negligent.",
 cost:32000,
 insured:{cost:500,desc:"Assume your renters policy covers your damaged personal property and applicable liability, subject to a $500 deductible and policy terms."},
 under:{cost:9500,desc:"You have renters insurance, but your personal-property and liability limits are too low. After the insurer reaches its limits, you still face $9,500 out of pocket."},
 uninsured:{cost:32000,desc:"You have no renters insurance. In this classroom scenario, you are personally exposed to the modeled $32,000 loss."},
 garnish:true
},
{
 type:"Renters", label:"Water Damage", title:"Burst Pipe Damages Your Belongings",
 text:"A pipe bursts in the apartment above you. Water ruins your laptop, bed, clothing, and furniture.",
 cost:7600,
 insured:{cost:500,desc:"Assume the sudden water loss is covered and your $500 deductible applies."},
 under:{cost:3100,desc:"You have only $5,000 of personal-property coverage. The deductible plus uncovered property leaves you with about $3,100 out of pocket."},
 uninsured:{cost:7600,desc:"The landlord repairs the building, but your belongings are your responsibility in this classroom scenario."},
 garnish:false
},
{
 type:"Renters", label:"Guest Injury", title:"Guest Injured in Your Apartment",
 text:"A guest trips over an extension cord, breaks an ankle, and makes a liability claim against you.",
 cost:24000,
 insured:{cost:750,desc:"Assume renters liability coverage applies and your remaining immediate exposure is about $750."},
 under:{cost:9000,desc:"Your liability limit is lower than the modeled claim. You are responsible for the amount above the limit."},
 uninsured:{cost:24000,desc:"Without applicable liability insurance, the modeled claim is your responsibility."},
 garnish:true
},
{
 type:"Health", label:"ER Surgery", title:"Emergency Surgery",
 text:"You need emergency abdominal surgery, imaging, anesthesia, and follow-up care.",
 cost:29000,
 insured:{cost:4200,desc:"Assume your plan leaves you responsible for deductible, copays, and coinsurance totaling about $4,200."},
 under:{cost:8500,desc:"You technically have health coverage, but the plan has a high deductible and high cost sharing. Your modeled out-of-pocket cost is $8,500."},
 uninsured:{cost:29000,desc:"Without health insurance, this classroom scenario treats the full modeled bill as your responsibility."},
 garnish:true
},
{
 type:"Health", label:"Broken Leg", title:"Broken Leg & Physical Therapy",
 text:"You break your leg, need an emergency-room visit, imaging, a procedure, and several weeks of physical therapy.",
 cost:14500,
 insured:{cost:2300,desc:"Assume network care and normal cost sharing leave you with $2,300 out of pocket."},
 under:{cost:6000,desc:"Your plan has high cost sharing and limited therapy benefits, leaving a modeled $6,000 expense."},
 uninsured:{cost:14500,desc:"Without coverage, you are responsible for the modeled cost in this simulation."},
 garnish:true
},
{
 type:"Auto", label:"At-Fault Crash", title:"At-Fault Auto Accident",
 text:"You cause a collision that damages another vehicle and your own car.",
 cost:21000,
 insured:{cost:1500,desc:"Assume applicable liability/collision coverage responds and your deductible plus immediate costs total about $1,500."},
 under:{cost:8500,desc:"Your liability/property-damage limit is too low and your own vehicle coverage is limited, leaving significant out-of-pocket exposure."},
 uninsured:{cost:21000,desc:"Without applicable coverage, the modeled damages are personally your responsibility, in addition to possible legal consequences."},
 garnish:true
},
{
 type:"Auto", label:"Car Theft", title:"Your Car Is Stolen",
 text:"Your vehicle is stolen overnight and is not recovered.",
 cost:18000,
 insured:{cost:1000,desc:"Assume you carry comprehensive coverage with a $1,000 deductible and the claim is covered."},
 under:{cost:6500,desc:"You have insurance, but the settlement is lower than what you still owe on the vehicle and you do not have gap coverage."},
 uninsured:{cost:18000,desc:"You do not carry comprehensive coverage. You must replace the vehicle while still handling any remaining loan obligations."},
 garnish:false
},
{
 type:"Disability", label:"3 Months Off", title:"Unable to Work for Three Months",
 text:"A non-work injury keeps you from performing your job for three months.",
 cost:9600,
 insured:{cost:3840,desc:"Assume disability coverage replaces 60% of your normal take-home income, leaving a modeled 40% income gap."},
 under:{cost:6240,desc:"Your benefit replaces only 35% of income, so the income gap is much larger."},
 uninsured:{cost:9600,desc:"Without disability income protection or another paid-leave source, the full three months of modeled take-home income is lost."},
 garnish:false
},
{
 type:"Disability", label:"6 Months Off", title:"Long Recovery — Six Months Unable to Work",
 text:"A serious illness prevents you from working for six months.",
 cost:19200,
 insured:{cost:7680,desc:"Assume disability coverage replaces 60% of income after any waiting period, leaving a modeled $7,680 gap."},
 under:{cost:12480,desc:"Your benefit amount is too low for your monthly obligations, leaving a modeled $12,480 income gap."},
 uninsured:{cost:19200,desc:"Without disability coverage or sufficient paid leave, the modeled six months of take-home income is lost."},
 garnish:false
},
{
 type:"Renters", label:"Burglary", title:"Apartment Burglary",
 text:"Your apartment is burglarized. A laptop, television, game system, jewelry, and other property are stolen.",
 cost:8200,
 insured:{cost:500,desc:"Assume covered theft and a $500 deductible."},
 under:{cost:3700,desc:"Your policy has low personal-property limits and a special limit on some valuable items, leaving $3,700 uncovered."},
 uninsured:{cost:8200,desc:"Without renters insurance, you replace the property using savings or debt."},
 garnish:false
},
{
 type:"Health", label:"Ambulance + ER", title:"Ambulance & Emergency Room Visit",
 text:"You experience severe chest pain. An ambulance transports you to the ER for testing and observation.",
 cost:7800,
 insured:{cost:1400,desc:"Assume your health plan leaves $1,400 in deductible/copay/coinsurance costs."},
 under:{cost:3300,desc:"Your plan has high cost sharing and the modeled ambulance expense is only partly covered."},
 uninsured:{cost:7800,desc:"Without coverage, the full modeled cost is your responsibility in this scenario."},
 garnish:true
},
{
 type:"Renters", label:"Dog Bite", title:"Your Dog Bites a Visitor",
 text:"Your dog bites a visitor in your apartment, resulting in medical treatment and a liability claim.",
 cost:17000,
 insured:{cost:750,desc:"Assume your renters liability policy covers the event and your modeled immediate expense is $750."},
 under:{cost:7000,desc:"Your policy limit is insufficient, or part of the loss is excluded, leaving $7,000 in modeled exposure."},
 uninsured:{cost:17000,desc:"Without applicable liability insurance, you are personally responsible for the modeled claim."},
 garnish:true
}
];

let rotation=0,currentEvent=null,currentStatus=null;
function drawWheel(){
 const cx=260,cy=260,r=245,slice=2*Math.PI/events.length;
 ctx.clearRect(0,0,520,520);
 events.forEach((e,i)=>{
   const a0=rotation+i*slice-Math.PI/2;
   const a1=a0+slice;
   ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,a0,a1);ctx.closePath();
   ctx.fillStyle=colors[i%colors.length];ctx.fill();
   ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();
   ctx.save();ctx.translate(cx,cy);ctx.rotate(a0+slice/2);
   ctx.textAlign="right";ctx.fillStyle="#fff";ctx.font="bold 15px Arial";
   ctx.fillText(e.label,r-22,5);ctx.restore();
 });
 ctx.beginPath();ctx.arc(cx,cy,54,0,Math.PI*2);ctx.fillStyle="#173f6b";ctx.fill();
 ctx.strokeStyle="#fff";ctx.lineWidth=5;ctx.stroke();
 ctx.fillStyle="#fff";ctx.font="bold 15px Arial";ctx.textAlign="center";ctx.fillText("LIFE",cx,cy-3);ctx.fillText("HAPPENS",cx,cy+17);
}
drawWheel();

function money(n){return "$"+Math.round(n).toLocaleString();}
function spin(){
 if(!$("studentName").value.trim()){ $("studentName").focus(); return; }
 $("spinBtn").disabled=true;
 const chosen=Math.floor(Math.random()*events.length);
 const slice=2*Math.PI/events.length;
 const target=-(chosen*slice) + Math.PI*2*6;
 const start=rotation,delta=target-start;
 const duration=2600,startTime=performance.now();
 function animate(now){
   const t=Math.min(1,(now-startTime)/duration);
   const ease=1-Math.pow(1-t,3);
   rotation=start+delta*ease;
   drawWheel();
   if(t<1) requestAnimationFrame(animate);
   else{
     rotation=target%(Math.PI*2);
     currentEvent=events[chosen];
     const statuses=["insured","under","uninsured"];
     currentStatus=statuses[Math.floor(Math.random()*statuses.length)];
     showEvent();
     $("spinBtn").disabled=false;
   }
 }
 requestAnimationFrame(animate);
}
$("spinBtn").addEventListener("click",spin);

function showEvent(){
 $("emptyState").classList.add("hidden");
 $("eventCard").classList.remove("hidden");
 $("comparisonPanel").classList.remove("hidden");
 $("completionPanel").classList.remove("hidden");
 const statusNames={insured:"INSURED",under:"UNDERINSURED",uninsured:"UNINSURED"};
 const data=currentEvent[currentStatus];
 $("eventType").textContent=currentEvent.type+" Insurance";
 $("eventTitle").textContent=currentEvent.title;
 $("eventText").textContent=currentEvent.text;
 $("insuranceStatus").textContent=statusNames[currentStatus];
 $("eventCost").textContent=money(currentEvent.cost);
 $("yourCost").textContent=money(data.cost);
 $("outcomeText").innerHTML="<strong>Your outcome:</strong> "+data.desc;

 $("insuredAmount").textContent=money(currentEvent.insured.cost);
 $("insuredDesc").textContent=currentEvent.insured.desc;
 $("underAmount").textContent=money(currentEvent.under.cost);
 $("underDesc").textContent=currentEvent.under.desc;
 $("uninsuredAmount").textContent=money(currentEvent.uninsured.cost);
 $("uninsuredDesc").textContent=currentEvent.uninsured.desc;

 const unpaid=currentStatus==="uninsured" ? currentEvent.uninsured.cost : currentStatus==="under" ? currentEvent.under.cost : 0;
 if(currentEvent.garnish && unpaid>0){
   $("garnishmentBox").classList.remove("hidden");
   const monthly=Number($("monthlyIncome").value||3200)*.10;
   $("garnishMonthly").textContent=money(monthly)+"/month";
   $("garnishMonths").textContent=Math.ceil(unpaid/monthly)+" months";
 } else {
   $("garnishmentBox").classList.add("hidden");
 }
 window.scrollTo({top:$("eventCard").offsetTop-40,behavior:"smooth"});
}

$("completeBtn").addEventListener("click",()=>{
 if(!currentEvent) return;
 $("completionName").textContent="Completed by: "+$("studentName").value;
 $("completionEvent").textContent=`Scenario: ${currentEvent.title} • Status: ${$("insuranceStatus").textContent} • Modeled personal cost: ${$("yourCost").textContent}`;
 $("completionCard").classList.remove("hidden");
 $("completionCard").scrollIntoView({behavior:"smooth"});
});
$("spinAgainBtn").addEventListener("click",()=>{
 $("completionCard").classList.add("hidden");
 $("budgetReflection").value="";
 $("comparisonReflection").value="";
 window.scrollTo({top:$("wheel").offsetTop-30,behavior:"smooth"});
});
$("printBtn").addEventListener("click",()=>window.print());
$("monthlyIncome").addEventListener("input",()=>{if(currentEvent)showEvent();});
