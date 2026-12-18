export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1909 — Pizza Dough Lab</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 12% -10%,#f8717133,transparent),radial-gradient(820px 520px at 112% 112%,#fbbf242b,transparent),#070b14;color:#eef4fb}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#f87171,#fbbf24);color:#0a0e16}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:32px;display:block;overflow-wrap:anywhere}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #f87171}
.row.warn{border-left-color:#f87171}.row.best{border-left-color:#fbbf24;background:rgba(255,255,255,.1)}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#050a12;color:#eef4fb;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#f87171,#fbbf24);color:#0a0e16;cursor:pointer;margin-top:12px}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:18px}
.big{font-size:clamp(44px,7vw,72px);font-weight:800;line-height:1}
.pizza-card{margin-top:20px;background:linear-gradient(160deg,rgba(248,113,113,.18),rgba(255,255,255,.05))}
.pizzawrap{display:flex;flex-wrap:wrap;gap:24px;align-items:center}
.pizza{flex:0 1 300px;width:min(300px,80vw);aspect-ratio:1;border-radius:50%;border:16px solid #d9a05b;position:relative;
 background:conic-gradient(#f87171 0 45deg,#fbbf24 45deg 90deg,#fb923c 90deg 135deg,#facc15 135deg 180deg,#ef4444 180deg 225deg,#f59e0b 225deg 270deg,#f87171 270deg 315deg,#fbbf24 315deg 360deg);
 box-shadow:0 26px 54px rgba(0,0,0,.45);animation:spin 46s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.pizza i{position:absolute;width:34px;height:34px;border-radius:50%;background:#b91c1c;border:3px solid #7f1d1d}
.pizza i:nth-child(1){left:22%;top:18%}.pizza i:nth-child(2){right:20%;top:30%}.pizza i:nth-child(3){left:38%;bottom:16%}.pizza i:nth-child(4){right:30%;bottom:34%}
.sectors{flex:1 1 280px;min-width:240px}

</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1909</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card pizza-card"><h2 data-i18n="hero"></h2>
<div class="pizzawrap"><div class="pizza"><i></i><i></i><i></i><i></i></div>
<div class="sectors"><div class="row best"><strong data-i18n="style"></strong><span id="style">–</span></div>
<h2 data-i18n="toppings"></h2><div id="tops"></div></div></div>
<h2 data-i18n="schedule"></h2><div id="sched"></div></section>
<div class="kpis"><div class="kpi"><span data-i18n="flour"></span><b id="k-flour">–</b></div><div class="kpi"><span data-i18n="water"></span><b id="k-water">–</b></div><div class="kpi"><span data-i18n="yeast"></span><b id="k-yeast">–</b></div><div class="kpi"><span data-i18n="balls"></span><b id="k-balls">–</b></div><div class="kpi"><span data-i18n="bake"></span><b id="k-bake">–</b></div></div>
<section class="card" style="margin-top:18px"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button>
<p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N={"en": {"title": "Pizza Dough Lab", "subtitle": "Hydration, fermentation, yeast and topping planner — private and offline.", "hero": "Pizza round · sectors", "toppings": "Toppings", "schedule": "Fermentation schedule", "flour": "Flour", "water": "Water", "yeast": "Instant yeast", "balls": "Dough balls", "bake": "Bake", "minutes": "min", "style": "Style", "perpizza": "g/pizza", "total": "g total", "mix": "mix and knead", "bulk": "bulk ferment", "ball": "ball and proof", "stretch": "stretch, top and bake", "try": "Plan your pizza night", "tryhint": "Paste JSON like the example (pizzas, ball_weight_g, hydration_pct, salt_pct, ferment_hours, temp_c, diameter_cm, toppings) and plan locally.", "run": "Build plan", "ok": "Plan updated.", "err": "Invalid JSON or dough data.", "limits": "Honest limits: yeast % is a rule of thumb for instant dry yeast at room temperature; fridge ferments, fresh yeast and sourdough behave differently. Judge the dough by feel and bake by color, not only by the clock."}, "pt": {"title": "Laboratório de Massa de Pizza", "subtitle": "Planejador de hidratação, fermentação, fermento e coberturas — privado e offline.", "hero": "Pizza redonda · fatias", "toppings": "Coberturas", "schedule": "Cronograma de fermentação", "flour": "Farinha", "water": "Água", "yeast": "Fermento seco instantâneo", "balls": "Bolinhas de massa", "bake": "Forno", "minutes": "min", "style": "Estilo", "perpizza": "g/pizza", "total": "g no total", "mix": "misturar e sovar", "bulk": "fermentação em bloco", "ball": "bolear e fermentar", "stretch": "abrir, cobrir e assar", "try": "Planeje sua noite de pizza", "tryhint": "Cole JSON como o exemplo (pizzas, ball_weight_g, hydration_pct, salt_pct, ferment_hours, temp_c, diameter_cm, toppings) e planeje localmente.", "run": "Montar plano", "ok": "Plano atualizado.", "err": "JSON ou dados da massa inválidos.", "limits": "Limites honestos: a % de fermento é regra prática para fermento seco instantâneo em temperatura ambiente; fermentação na geladeira, fermento fresco e levain se comportam diferente. Julgue a massa pelo toque e asse pela cor, não só pelo relógio."}, "es": {"title": "Laboratorio de Masa de Pizza", "subtitle": "Planificador de hidratación, fermentación, levadura y coberturas — privado y sin conexión.", "hero": "Pizza redonda · porciones", "toppings": "Coberturas", "schedule": "Cronograma de fermentación", "flour": "Harina", "water": "Agua", "yeast": "Levadura seca instantánea", "balls": "Bolitas de masa", "bake": "Horno", "minutes": "min", "style": "Estilo", "perpizza": "g/pizza", "total": "g en total", "mix": "mezclar y amasar", "bulk": "fermentación en bloque", "ball": "bolear y fermentar", "stretch": "estirar, cubrir y hornear", "try": "Planifica tu noche de pizza", "tryhint": "Pega JSON como el ejemplo (pizzas, ball_weight_g, hydration_pct, salt_pct, ferment_hours, temp_c, diameter_cm, toppings) y planifica localmente.", "run": "Construir plan", "ok": "Plan actualizado.", "err": "JSON o datos de masa no válidos.", "limits": "Límites honestos: el % de levadura es regla práctica para levadura seca instantánea a temperatura ambiente; fermentación en nevera, levadura fresca y masa madre se comportan distinto. Juzga la masa al tacto y hornea por color, no solo por el reloj."}};
let lang=localStorage.getItem("ara1909-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]||"");
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function el(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function render(){const d=data,t=I18N[lang];
el("k-flour").textContent=d.flour_g+"g"; el("k-water").textContent=d.water_g+"g";
 el("k-yeast").textContent=d.yeast_g+"g ("+d.yeast_pct+"%)";
 el("k-balls").textContent=d.pizzas+" × "+d.ball_weight_g+"g";
 el("k-bake").textContent="~"+d.bake_min+" "+t.minutes+" · "+d.bake_temp_c+"°C";
 el("style").textContent=d.style+" · "+d.hydration_pct+"% · "+d.diameter_cm+" cm · "+d.ferment_hours+"h @ "+d.temp_c+"°C";
 el("tops").innerHTML=d.toppings.map(x=>'<div class="row"><strong>'+esc(x.name)+'</strong><span>'+x.grams_per_pizza+" "+t.perpizza+" · "+x.total_g+" "+t.total+"</span></div>").join("");
 const stepKey=s=>s.startsWith("mix")?"mix":s.startsWith("bulk")?"bulk":s.startsWith("ball")?"ball":"stretch";
 el("sched").innerHTML=d.schedule.map(s=>'<div class="row best"><strong>'+esc(s.clock)+'</strong><span>'+esc(t[stepKey(s.step)]||s.step)+"</span></div>").join("");
}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1909-lang",lang);apply();});
el("run").onclick=async()=>{try{const r=await fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:el("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); el("msg").textContent=I18N[lang].ok;}
 catch(e){el("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
el("input").value=JSON.stringify({"pizzas": 4, "ball_weight_g": 280, "hydration_pct": 65, "salt_pct": 2.5, "ferment_hours": 24, "temp_c": 20, "diameter_cm": 32, "start_at": "18:00", "toppings": [{"name": "tomato sauce", "grams_per_pizza": 80}, {"name": "mozzarella", "grams_per_pizza": 100}, {"name": "basil", "grams_per_pizza": 5}, {"name": "olive oil", "grams_per_pizza": 8}]},null,2);
apply();
</script></body></html>
`;
