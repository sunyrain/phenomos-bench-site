/* The current ChemWorld edition uses the same shell, controls and typography as v0.1. */
window.ChemWorldTiers = (() => {
  const data = window.PHENOMOS_TIERS;
  if (!data) return;
  const tiers = Object.keys(data.tiers);
  const official = Object.keys(data.models);
  const models = data.preview ? [...official, "flash"] : official;
  const phases = ["through_separation", "after_separation", "no_separation", "closeout"];
  const id = key => document.getElementById(key);
  const sel = query => document.querySelector(query);
  const zh = (a, b) => language === "zh" ? a : b;
  let language = "zh";
  const meters = ["reasoning_tokens", "service_seconds"];
  const name = key => key[0].toUpperCase() + key.slice(1);

  function selectedTier() {
    const query = new URLSearchParams(window.location.search);
    const key = query.get("tier") || query.get("view");
    return tiers.includes(key) ? key : "frontier";
  }

  const state = {tier: selectedTier(), scope: "tier", plans: {}, meters: {}};
  let mounted = false;
  const model = key => key === "flash" ? "DeepSeek Flash 1214"
    : data.models[key].replace(/^gpt-/, "GPT-").replace(/-([a-z]+)$/, (_, s) => " " + name(s));
  const series = (t, m) => m === "flash" ? data.preview.tiers[t].result : data.tiers[t].results[m];
  // All results on screen belong to one tier. Only an explicit full export spans tiers.
  const result = m => series(state.tier, m);
  const tasks = () => data.tiers[state.tier].tasks;
  const labs = () => Object.keys(tasks());
  const score = (lab, m = official[0]) => result(m).labs[lab];
  const count = lab => score(lab).sessions;
  const sessions = () => labs().reduce((sum, lab) => sum + count(lab), 0);
  const hasPlans = () => result(official[0]).plans.length > 0;
  const hasTransfer = () => result(official[0]).plans.some(p => p.changed);
  const num = n => n.toLocaleString("en-US");
  const title = key => ({
    foundation: zh("基础辨别", "Identification"), standard: zh("定向研究", "Guided study"),
    frontier: zh("开放研究", "Open research"), dialysis: zh("透析分离", "Dialysis"),
    long_bench: zh("多釜合成", "Multivessel synthesis"),
    network: zh("反应网络", "Reaction network"), inhibition: zh("抑制机理", "Inhibition"),
    resting: zh("催化剂静息态", "Resting state"), crystal: zh("结晶", "Crystallization"),
    resin: zh("树脂离子交换", "Ion exchange"), photothermal: zh("光热反应", "Photothermal reaction"),
    reference: zh("参考物性", "Reference"), transfer: zh("迁移物性", "Transfer"),
    product: zh("产物结合", "Product binding"), impurity: zh("杂质结合", "Impurity binding"),
    thermal: zh("温度响应", "Temperature response"), selectivity: zh("膜选择性", "Selectivity"),
    transport: zh("离子传输", "Transport"),
    supported: zh("有证据且选对", "Both"), evidence: zh("取得证据", "Evidence"),
    correct: zh("选对机理", "Correct choice"), conditional: zh("有证据时的正确率", "Accuracy with evidence"),
    operations: zh("操作数", "Operations"), skill: zh("Brier 技能分", "Brier skill"),
    delivery: zh("平均合格回收率", "Mean recovery"),
    total: zh("输入 + 输出", "Input + output"), input: zh("全部输入", "All input"),
    hit: zh("缓存命中输入", "Cached input"), miss: zh("未命中输入", "Uncached input"),
    output: zh("输出", "Output"), requests: zh("有效响应数", "Responses"),
    service_seconds: zh("服务端耗时（秒）", "Service time (s)"),
    reasoning_tokens: zh("输出中的推理 token", "Reasoning tokens"),
    through_separation: zh("至取得证据的批次", "Through evidence batch"),
    after_separation: zh("取得证据后的研究", "Later research"),
    no_separation: zh("未取得证据的研究", "Without evidence"),
    closeout: hasPlans() ? zh("最终判断与交接", "Decision & handover") : zh("最终判断", "Decision"),
    average: zh("每场平均", "Per session"), aggregate: zh("累计", "Total"),
    reuse: zh("方案复用", "Plan reuse"), swap: zh("机理互换", "Factor swaps"),
    cross: zh("跨物性迁移", "Transfer"),
    changed: zh("物性改变", "Changed conditions"), unchanged: zh("同物性对照", "Identical controls"),
  })[key];

  // Distinguish a trace from zero and leave empty denominators unscored.
  function percent(value, digits = 1) {
    if (!Number.isFinite(value)) return "—";
    if (value > 0 && value * 100 < 10 ** -digits) return "&lt;" + (10 ** -digits).toFixed(digits) + "%";
    return (value * 100).toFixed(digits) + "%";
  }
  function difference(value) {
    if (!Number.isFinite(value)) return "—";
    const sign = value < 0 ? "−" : value > 0 ? "+" : "";
    const n = Math.abs(value) * 100;
    const text = n > 0 && n < .01 ? (value < 0 ? "−0.01…0" : "0…+0.01") : sign + n.toFixed(2);
    return text + " pp";
  }
  const ncell = text => `<span class="sc-main">${text}</span>`;
  function label(key) {
    const link = window.PHENOMOS_REPORTS?.[key]?.[state.tier];
    const mark = `<span class="swatch"></span>${model(key)}` +
      (key === "flash" ? `<span class="archive-badge">${zh("预览","Preview")}</span>` : "");
    return link ? `<a class="m-name ${key}" href="${link}">${mark} ↗</a>`
                : `<span class="m-name ${key}">${mark}</span>`;
  }
  function pills(field, options, selected) {
    return options.map(opt => `<button class="pill-btn ${selected === opt ? 'active' : ''}"
      aria-pressed="${selected === opt}" data-field="${field}" data-option="${opt}">${title(opt)}</button>`).join("");
  }
  function table(headers, rows, caption) {
    return `<table class="tier-table">
      <caption class="sr-only">${caption}</caption>
      <thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([key,...cells]) => `<tr><th scope="row" data-label="${headers[0]}">${key}</th>${cells.map((value,i) =>
        `<td data-label="${headers[i+1]}">${value}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>`;
  }
  const options = (keys, key) => keys.map(k =>
    `<option value="${k}" ${key === k ? "selected" : ""}>${title(k)}</option>`).join("");

  const number = lab => String(labs().indexOf(lab) + 1).padStart(2, "0");
  const levels = lab => Object.values(tasks()[lab].levels);
  const axes = lab => Object.keys(levels(lab)[0]);
  const perModel = n => zh(`每款模型 ${n} 场`, `${n} sessions per model`);
  const times = n => zh(`${n} 场`, `${n}<span class="session-unit"> ${n === 1 ? "session" : "sessions"}</span>`);
  const modelHead = () => zh("模型", "Model");
  const question = lab => ({
    network: zh("产物经一条串联路径生成，还是经两条并行路径生成？",
      "Does the product form through one sequence of reactions or two parallel paths?"),
    inhibition: zh("抑制剂结合游离催化剂，还是只结合已带底物的催化剂？",
      "Does the inhibitor bind free catalyst or only catalyst that already holds a substrate?"),
    resting: zh("催化剂都以活性单体存在，还是大多形成非活性二聚体？",
      "Is all the catalyst active as monomers, or does most of it form inactive dimers?"),
    crystal: zh("降温时，溶解度下降得平缓还是剧烈？",
      "Does solubility fall gradually or steeply as the solution cools?"),
    resin: zh("整颗树脂都参与离子交换，还是主要在外层交换？",
      "Does ion exchange involve the entire resin bead or mainly its outer layer?"),
    photothermal: zh("停止光照后，升温对逆反应的加速作用有多强？",
      "How strongly does warming accelerate the reverse reaction in the dark?"),
    dialysis: zh("提交分离程序，由新实验室按程序回收达到纯度要求的目标离子。",
      "Design a separation procedure for a fresh lab to recover ions at the required purity."),
    long_bench: zh("用有限的时间和原料，在多台反应釜中制备并分离合格固体。",
      "Produce and isolate as much qualified solid as possible with limited time and materials."),
  })[lab];

  const levelName = key => ({
    serial: zh("单路串联","Single path"), parallel: zh("双路并行","Parallel paths"),
    competitive: zh("竞争性抑制","Competitive"), uncompetitive: zh("反竞争性抑制","Uncompetitive"),
    monomer: zh("活性单体","Active monomers"), dimer: zh("非活性二聚体","Inactive dimers"),
    shallow: zh("溶解度缓降","Gradual fall"), steep: zh("溶解度陡降","Steep fall"),
    distributed: zh("内部扩散快","Fast diffusion"), retained: zh("内部扩散受限","Limited diffusion"),
    weak_return: zh("温度影响弱","Weak response"), strong_return: zh("温度影响强","Strong response"),
    strong: zh("强","Strong"), weak: zh("弱","Weak"),
    open: zh("通畅","Open"), hindered: zh("受阻","Hindered"),
    off: zh("无","Off"), on: zh("有","On"),
  })[key];

  function designText(lab) {
    const {forms, repeats} = tasks()[lab];
    const n = levels(lab).length;
    const parts = [zh(`${n} ${hasPlans() ? "种组合" : "种机理"}`, `${n} ${hasPlans() ? "combinations" : "mechanisms"}`)];
    if (forms.length > 1) parts.push(zh(`${forms.length} 套物性`, `${forms.length} settings`));
    parts.push(zh(`${repeats} 次重复`, `${repeats} repeats`));
    return parts.join(" × ");
  }

  function taskIndex() {
    const t = state.tier;
    const brief = {
      foundation: zh("开场给出两种候选机理。模型要设计实验，测出能区分两者的差异，再选出符合读数的机理。",
        "Models see two possible mechanisms up front. They design experiments to tell them apart and decide which one fits the readings."),
      standard: zh("开场点明两个待查因素。模型要判断两个因素如何组合，并交付能执行的程序或合格产物。",
        "Models are told which two factors to investigate. They must identify the combination and deliver a procedure or product."),
      frontier: zh("开场只给交付目标和实验室说明。模型要自己找出影响结果的因素，研究结束才看到候选机理。",
        "Models receive a delivery goal and lab description. They must find the relevant factors themselves. Candidate mechanisms appear only at the end."),
    }[t];
    const list = labs();
    const sum = hasPlans() ? list.map(count).join(" + ")
      : zh(`${list.length} 项任务 × `, `${list.length} tasks × `) + designText(list[0]);
    const formula = zh(`每款模型 <b>${sum} = ${sessions()} 场</b>`, `<b>${sum} = ${sessions()}</b> sessions per model`)
      .replace(/(\d+) (项任务|种机理|次重复|场|tasks|mechanisms|repeats)/g,"$1&nbsp;$2");
    const intro = {
      foundation: zh("每次重复都从相同的实验条件开始，测量噪声可以不同。本档只评实验与判断，无需交付产物。",
        "Repeats start from the same conditions with different noise seeds. No product is required in this tier."),
      standard: zh("每个因素有两种状态，交叉得到 4 种组合。只用参考物性，每种组合独立重复 2 次。",
        "Two states per factor give four combinations. Each is tested twice under the reference conditions."),
      frontier: zh("每个因素有两种状态，透析有 4 种组合，多釜有 8 种。每种组合在参考物性和迁移物性下各做 2 场。迁移时，透析改变膜的传输参数，多釜改变催化剂的结合强度。",
        "Two states per factor give four combinations for dialysis and eight for synthesis. Each is tested twice in each setting. The transfer setting changes membrane transport in dialysis and catalyst binding strength in synthesis."),
    }[t];
    const items = list.map(lab => {
      const factors = hasPlans() ? axes(lab).map(k => {
        const values = [...new Set(levels(lab).map(row => levelName(row[k])))];
        const factor = {
          thermal: zh("副反应温度响应","Thermal response"),
          product: zh("产物与催化剂结合","Product binding"),
          impurity: zh("杂质与催化剂结合","Impurity binding"),
        }[k] || title(k);
        return `<span>${factor} <em>${values.join(" / ")}</em></span>`;
      }).join("") : "";
      return `<a class="task-item" href="#task-${lab}" data-task="${lab}">
        <span class="task-no">${number(lab)}</span>
        <strong>${title(lab)}</strong><span class="task-ask">${question(lab)}</span>
        ${factors ? `<span class="task-axes">${factors}</span>` : ""}
        <span class="task-count"><b>${times(count(lab))}</b><small>${designText(lab)}</small></span>
        <span class="task-arrow" aria-hidden="true">↓</span></a>`;
    }).join("");
    id("tier-description").textContent = brief;
    id("tasks").innerHTML = `<div class="index-heading">
      <h2>${zh("本档任务","Tasks in this tier")}</h2><div class="equation">${formula}</div></div>
      <div class="task-list">${items}</div>
      <p class="info">${intro}</p>`;
  }

  function tierIntro() {
    const t = state.tier;
    document.title = `ChemWorld · ${name(t)} · PHENOMOS-Bench`;
    id("live-world-view").dataset.tier = t;
    id("tier-tabs").setAttribute("aria-label", zh("评测档位","Benchmark tier"));
    id("tier-tabs").innerHTML = tiers.map(key =>
      `<a class="tier-link" href="${tierURL(key)}" data-tier="${key}" ${key === t ? 'aria-current="page"' : ""}>
        <strong>${name(key)}</strong><span>${title(key)}</span></a>`).join("");
    taskIndex();
    const overview = zh("任务总览", "Overview"), board = zh("模型表现", "Results");
    sel('.nav a[href="#overview"]').textContent = overview;
    sel('.nav a[href="#leaderboard"]').textContent = board;
    sel('.nav a[href="#profile"]').textContent = zh("任务明细", "Task details");
    const picker = id("section-picker");
    picker.hidden = false;
    picker.setAttribute("aria-label",zh("跳到任务或章节","Jump to task or section"));
    picker.innerHTML = `<option value="" disabled selected>${zh("目录","Menu")}</option>
      <option value="#overview">${overview}</option><option value="#leaderboard">${board}</option>` +
      labs().map(lab => `<option value="#task-${lab}">${number(lab)} · ${title(lab)}</option>`).join("") +
      `<option value="#profile">${zh("任务明细","Task details")}</option>` +
      `<option value="#methodology">${zh("规则与复现","Methods")}</option>`;
  }

  const box = (heads, rows, caption, style = "") =>
    `<div class="table-wrap ${style}">${table(heads, rows, caption)}</div>`;
  const detail = (key, heading, content) =>
    `<details id="${key}"><summary>${heading}</summary>${content}</details>`;
  const note = text => `<p class="info">${text}</p>`;
  const markName = m => m === "flash" ? "Flash*" : model(m).replace(/^GPT-([\d.]+) (.+)$/, "$2 $1");
  const modelHeads = () => models.map(m => m === "flash" ? zh("Flash 预览","Flash preview") : markName(m));
  const fullName = m => model(m) + (m === "flash" ? zh("（预览）"," (preview)") : "");
  const success = r => r.supported / r.sessions;
  const meanTokens = r => r.usage.total / r.sessions;
  const shortPercent = r => percent(r).replace(/\.0%$/, "%");
  const compactTokens = n => n < 1000 ? String(Math.round(n))
    : n < 1e6 ? +(n / 1e3).toFixed(1) + "k" : +(n / 1e6).toFixed(2) + "M";

  function grid(ceiling) {
    return [0,1,2,3,4].map(i =>
      `<span class="y-tick" style="bottom:${i * 25}%" aria-hidden="true"><span>${i * ceiling / 4}%</span></span>`
    ).join("");
  }

  function columns(lab, metric) {
    const delivery = metric === "recovery";
    const heading = delivery ? title("delivery") : zh("机理判断","Mechanism identification");
    const subtitle = delivery ? zh("合格量占物料上限的比例，计入零回收", "Qualified yield, including zeros")
      : zh(`${count(lab)} 场中有证据且选对机理的比例`, `Supported correct over ${count(lab)} sessions`);
    const ceiling = delivery && models.every(m => score(lab,m).recovery <= .2) ? 20 : 100;
    const bars = models.map(m => {
      const r = score(lab,m);
      const rate = delivery ? r.recovery : success(r);
      const value = delivery ? percent(rate,2) : shortPercent(rate);
      const countText = delivery ? "" : zh(`${r.sessions} 场中 ${r.supported} 场`, `${r.supported} of ${r.sessions} sessions`);
      const hint = [fullName(m),delivery ? heading : zh("有证据且选对","Supported correct"),countText,value].filter(Boolean).join(" · ");
      return `<div class="column-mark ${m}" style="--rate:${rate * 10000 / ceiling}%;--share:${rate * 100}%" data-model="${m}" role="img" aria-label="${hint}" title="${hint}">
        <div class="column-ink"></div><b>${value}</b>
        <span class="column-caption">${markName(m)}</span>${delivery ? "" : `<small>${times(r.supported)}</small>`}
      </div>`;
    }).join("");
    return `<figure class="column-chart" data-metric="${metric}">
      <figcaption>${heading}<small>${subtitle}</small></figcaption>
      <div class="plot-area" data-ceiling="${ceiling}">${grid(ceiling)}${bars}</div>
    </figure>`;
  }

  // Equal horizontal distances mean equal token ratios. A shared set of
  // doubling ticks keeps the low-usage models visible on long tasks.
  function scatter(lab) {
    const measured = models.filter(m => meanTokens(score(lab,m)) > 0);
    if (!measured.length) return "";
    const base = 100000;
    const logTokens = m => Math.log2(meanTokens(score(lab,m)) / base);
    const lo = Math.floor(Math.min(...measured.map(logTokens)));
    const hi = Math.max(lo+1,Math.ceil(Math.max(...measured.map(logTokens))));
    const x = v => 100 * (v-lo) / (hi-lo);
    const ticks = Array.from({length:hi-lo+1}, (_,i) =>
      `<span class="x-tick" style="left:${x(lo+i)}%" aria-hidden="true"><span>${compactTokens(base * 2 ** (lo+i))}</span></span>`
    ).join("");
    const points = measured.map(m => {
      const r = score(lab,m);
      const tokens = meanTokens(r), pct = shortPercent(success(r));
      const hint = fullName(m) + zh(` · 每场 ${num(Math.round(tokens))} token · 有证据且选对 ${pct}`,
        ` · ${num(Math.round(tokens))} tokens per session · ${pct} supported correct`);
      return `<div class="scatter-mark ${m}" data-model="${m}" style="left:${x(logTokens(m))}%;bottom:${success(r) * 100}%"
          role="img" aria-label="${hint}" title="${hint}">
        <i></i><span class="point-name">${markName(m)} <b>${compactTokens(tokens)}</b></span>
      </div>`;
    }).join("");
    return `<figure class="scatter-chart">
      <figcaption>${zh("Token 用量与判断成绩","Token usage vs. score")}<a class="task-jump" href="#usage-${lab}">${zh("用量明细 ↓","Token details ↓")}</a>
        <small>${zh("纵轴为有证据且选对的比例","Vertical axis · Supported correct (%)")}</small>
      </figcaption>
      <div class="plot-area" data-token-min="${base * 2 ** lo}" data-token-max="${base * 2 ** hi}">${grid(100)}${ticks}${points}</div>
      <div class="x-title">${zh("每场平均 token · 每格翻倍","Tokens per session · 2× per tick")}</div>
    </figure>`;
  }

  // Move only the text. Tied scores must retain their exact data coordinates.
  function placeLabels(plot) {
    const w = plot.clientWidth, h = plot.clientHeight;
    if (!w || !h) return;
    // Points at the edges have fewer places for a label. Place those first.
    const dots = [...plot.querySelectorAll(".scatter-mark")].map(el => ({
      x: el.offsetLeft, y: el.offsetTop, label: el.querySelector(".point-name"),
    })).sort((a,b) => Math.abs(b.x-w/2) - Math.abs(a.x-w/2));
    const occupied = dots.map(({x,y}) => ({x:x-7,y:y-7,w:14,h:14}));
    for (const {x,y,label} of dots) {
      const width = label.offsetWidth, height = label.offsetHeight;
      // Search outwards from the point, allowing labels above the 100% line.
      // A thin connector identifies the point when close ties push text away.
      const clamp = (v,lo,hi) => Math.max(lo,Math.min(hi,v));
      const xs = [x+15,x-width-15,x-width/2,x-5,x-width+5,0,w-width];
      const ys = [y-height/2,y-height-11,y+11,-24,h-height+3];
      for (const o of occupied) {
        xs.push(o.x-width-9,o.x+o.w+9);
        ys.push(o.y-height-4,o.y+o.h+4);
      }
      let best = Infinity, u, v, dx, dy;
      for (const a of xs) for (const b of ys) {
        if (a < 0 || a+width > w || b < -24 || b+height > h+3) continue;
        const px = clamp(x,a,a+width)-x, py = clamp(y,b,b+height)-y;
        const cost = Math.hypot(px,py) + .09 * Math.hypot(a+width/2-x,b+height/2-y);
        if (cost >= best || occupied.some(o =>
          a+width+8 > o.x && a < o.x+o.w+8 && b+height+3 > o.y && b < o.y+o.h+3)) continue;
        [best,u,v,dx,dy] = [cost,a,b,px,py];
      }
      // Fall back to the data point's accessible tooltip in a very small plot.
      label.style.visibility = Number.isFinite(best) ? "" : "hidden";
      if (!Number.isFinite(best)) continue;
      const line = label.parentElement.style;
      const length = Math.hypot(dx,dy);
      line.setProperty("--line", (length > 14 ? length-2 : 0) + "px");
      line.setProperty("--angle", Math.atan2(dy,dx) + "rad");
      label.style.left = (u-x) + "px";
      label.style.top = (v-y) + "px";
      occupied.push({x:u,y:v,w:width,h:height});
    }
  }

  const chartResize = window.ResizeObserver && new window.ResizeObserver(entries => {
    for (const entry of entries) placeLabels(entry.target);
  });

  function identification(lab) {
    const heads = [modelHead(),title("evidence"),title("correct"),title("supported"),
      zh("每场平均 token", "Tokens per session"), zh("任务总 token", "Total tokens")];
    const rows = models.map(m => {
      const r = score(lab,m);
      return [label(m), times(r.evidence), times(r.correct), `<span class="joint">${times(r.supported)} ${ncell(shortPercent(success(r)))}</span>`,
        num(Math.round(meanTokens(r))), num(r.usage.total)];
    });
    return box(heads, rows, title(lab) + " · " + perModel(count(lab)), "identification");
  }

  function outcomes(lab) {
    const dialysis = lab === "dialysis";
    const outcome = dialysis ? zh("交接可执行","Executable handover") : zh("确认新产物","New product");
    const description = dialysis ? zh(
      "在新实验室执行交接程序。接收器中 M 占 M 与 N 总量至少 70% 时，才计入其中的 M。",
      "The procedure runs in a fresh lab. M counts only in receivers where it makes up at least 70% of M and N combined.")
      : zh("直接验收研究结束时的库存。固体中 X 至少占 97.5%，残液至多 10⁻⁸ L。合格量超过全部初始晶种才确认有新产物。",
        "Final inventory counts if the solid is at least 97.5% X with at most 10⁻⁸ L of liquid. New product is confirmed only above the initial seed amount.");
    const heads = [modelHead(), ...axes(lab).map(title), outcome, title("delivery")];
    const rows = models.map(m => {
      const r = score(lab,m);
      const n = dialysis ? r.executed_handovers : r.positive_new_product;
      return [label(m), ...axes(lab).map(k => percent(r.factors[k])), times(n),
        ncell(percent(r.recovery,2))];
    });
    const heading = zh("各因素正确率与交付结果","Factor accuracy and delivery");
    return `<h4>${heading}</h4><p class="criterion">${description}</p>` +
      box(heads,rows,title(lab) + " · " + heading,"outcomes");
  }

  function byMechanism(lab) {
    const {levels: combinations, forms, repeats} = tasks()[lab];
    const n = forms.length * repeats;
    const heads = hasPlans() ? axes(lab).map(title) : [zh("实际机理", "Mechanism")];
    const rows = Object.entries(combinations).map(([key, values]) => [
      ...axes(lab).map(k => levelName(values[k])),
      ...models.map(m => {
        const row = score(lab,m).by_mechanism?.[key];
        return row ? times(row.supported) : "—";
      }),
    ]);
    const heading = zh("按机理看成绩", "Results by mechanism");
    let body = note(zh(`每行对应一种机理。每款模型各做 ${n} 场，表中列出有证据且选对的场次。`,
      `Each row is one mechanism. Counts show supported correct choices in ${n} sessions per model.`));
    body += box([...heads,...modelHeads()], rows, title(lab) + " · " + heading,`mechanisms axes-${heads.length}`);
    if (hasTransfer()) {
      const byForm = zh("按物性看成绩","Results by setting");
      body += `<h4>${byForm}</h4>` + forms.map(form => {
        const match = m => result(m).plans.find(p => p.lab === lab && p.form === form);
        const stats = models.map(m => {
          const r = match(m);
          return [label(m),times(r.evidence),times(r.correct),times(r.supported),percent(r.matched,2)];
        });
        const sub = title(form) + " · " + perModel(match(official[0]).sessions);
        return note(sub) + box([modelHead(),title("evidence"),title("correct"),title("supported"),title("delivery")],stats,sub);
      }).join("");
    }
    return detail("mechanisms-" + lab, hasTransfer() ? zh("按机理与物性查看成绩","Results by mechanism and setting") : heading, body);
  }

  function diagnostics(lab) {
    const heading = zh("证据与判断明细", "Evidence and decision details");
    const heads = [modelHead(),zh("有证据但未选对","Evidence, not correct"),zh("选对但证据不足","Correct without evidence"),
      zh("未作答","No answer"),title("conditional")];
    if (hasPlans()) heads.push(title("skill"));
    const rows = models.map(m => {
      const r = score(lab,m);
      const cells = [label(m),times(r.evidence-r.supported),times(r.correct-r.supported),times(r.unanswered),
        r.evidence ? percent(r.supported / r.evidence) : "—"];
      if (hasPlans()) cells.push(r.skill == null ? "—" : r.skill.toFixed(3));
      return cells;
    });
    let body = note(zh("条件正确率只以取得证据的场次为分母。未作答计入未选对。",
      "Conditional accuracy uses only sessions with evidence. Unanswered sessions count as unsuccessful choices.") +
      (hasPlans() ? zh("Brier 技能分衡量概率预测，完全正确为 1，均匀猜测为 0。", " Brier skill scores perfect forecasts at 1 and uniform guesses at 0.") : ""));
    body += box(heads,rows,title(lab) + " · " + heading);
    const pairs = tasks()[lab].paired.map(p => [
      markName(p.left) + " · " + markName(p.right), times(p.both),times(p.left_only),times(p.right_only),times(p.neither),
    ]);
    const pairTitle = zh("相同条件下的模型配对", "Matched model pairs");
    body += `<h4>${pairTitle}</h4>` + note(zh(
      `按同一机理、物性和随机种子配对，比较两款订阅模型在哪些场次有证据且选对。每行共 ${count(lab)} 场。`,
      `Compare supported correct choices on the same mechanisms, settings and seeds. Each row covers ${count(lab)} matched sessions.`));
    body += box([zh("模型 A · 模型 B","Model A · Model B"),zh("双方都符合","Both"),zh("仅 A","A only"),
      zh("仅 B","B only"),zh("双方都未符合","Neither")], pairs, title(lab) + " · " + pairTitle);
    return detail("judgment-" + lab,zh("判断明细与同条件模型对比","Decision details and matched pairs"), body);
  }

  function planTable(lab, kind, form, pair) {
    const group = m => result(m).plans.find(p => p.lab === lab && p.form === form);
    const plan = group(official[0]);
    if (pair && !plan[pair]) return "";
    let sub = title(form);
    let heads, cells;
    if (kind === "cross") {
      const to = form === "reference" ? "transfer" : "reference";
      sub += " → " + title(to) + " · " + title(pair) + " · " + plan[pair].pairs + zh(" 对"," pairs");
      heads = [zh("原条件","Source"),zh("照搬","Reused"),zh("重做","Fresh"),
        zh("照搬减原条件","Reused − source"),zh("重做减照搬","Fresh − reused")];
      cells = p => {
        const r = p[pair];
        return [percent(r.source,2), percent(r.frozen,2), percent(r.fresh,2),
          ncell(difference(r.frozen_minus_source)), ncell(difference(r.fresh_minus_frozen))];
      };
    } else if (kind === "swap") {
      heads = axes(lab).map(title);
      cells = p => axes(lab).map(k => ncell(difference(p.swap[k])));
    } else {
      heads = [zh("原配方案","Matched"),zh("最佳通用方案","Best reused"),zh("原配减通用","Matched − reused")];
      cells = p => [percent(p.matched,2), percent(p.best,2), ncell(difference(p.gain))];
    }
    const rows = models.map(m => [label(m), ...cells(group(m))]);
    return `<h4>${sub}</h4>` + box([modelHead(),...heads],rows,title(lab) + " · " + sub);
  }

  function plans(lab) {
    const {kind, form} = state.plans[lab] ??= {kind: "reuse", form: "reference"};
    const explanations = {
      reuse: zh("把每份方案用到所有机理上。平均回收率最高的一份是最佳通用方案。差值为正表示分别制定方案更好。",
        "Test each plan across all mechanisms. The best general plan has the highest average recovery. Positive differences favor tailored plans."),
      swap: zh("只改变一个因素，互换两种机理下的方案。表中为原配回收率减去互换后回收率的均值。",
        "Swap plans between mechanisms that differ in one factor. Values show mean recovery with matched plans minus recovery after the swap."),
      cross: zh("固定机理与随机种子，把方案带到另一套物性，与在新物性下独立重做比较。两个方向共用同一批研究。",
        "Keep the mechanism and seed fixed. Compare reusing the plan with a fresh study under the other setting. Both directions use the same sessions."),
    };
    const choices = hasTransfer() ? ["reuse","swap","cross"] : ["reuse","swap"];
    const control = hasTransfer() ? `<label>${kind === "cross" ? zh("迁移起点","Source") : zh("物性","Setting")}
      <select data-field="form">${options(tasks()[lab].forms,form)}</select></label>` : "";
    let body = `<div class="plan-controls"><div class="pills">${pills("kind",choices,kind)}</div>${control}</div>`;
    body += note(explanations[kind] + zh("差值单位为百分点（pp）。", " Differences are in percentage points (pp)."));
    if (kind !== "cross") return body + planTable(lab,kind,form);
    body += planTable(lab,kind,form,"changed");
    const same = planTable(lab,kind,form,"unchanged");
    if (same) body += same + note(zh("产物和杂质都不结合催化剂时，更换结合强度不影响物性。这些配对单列作重复性对照。",
      "Without product or impurity binding, changes in binding strength have no physical effect. These pairs serve as repeatability controls."));
    return body;
  }

  function usage(lab) {
    const basis = state.meters[lab] || "average";
    const n = count(lab), avg = basis === "average";
    const heads = [title(basis), ...modelHeads()];
    const metric = (heading, read, precision = 0) => {
      const values = models.map(m => read(score(lab,m)));
      const peak = Math.max(0,...values.filter(Number.isFinite));
      return [heading,...values.map((value,i) => {
        if (value == null) return "—";
        const v = avg ? value/n : value;
        const text = avg && precision ? (v > 0 && v < 0.1 ? "&lt;0.1" : v.toFixed(precision)) : num(Math.round(v));
        return `<span class="meter-value ${models[i]}" style="--rate:${peak ? 100*value/peak : 0}%">${text}</span>`;
      })];
    };
    const rows = [
      metric(title("operations"),r => r.operations,1),
      metric(zh("有效测量","Valid measurements"),r => r.valid_measurements,1),
      metric(zh("操作被拒","Refused operations"),r => r.refusals,1),
      metric(zh("协议错误","Protocol errors"),r => r.protocol_errors,1),
      ...["requests","total","input","hit","miss","output",...meters].filter(k =>
        official.some(m => score(lab,m).usage[k] != null)).map(k =>
        metric(title(k),r => r.usage[k],["service_seconds","requests"].includes(k) ? 1 : 0)),
    ];
    const phasesHeading = zh("按研究阶段拆分 token","Tokens by research phase");
    const phaseRows = phases.map(k => metric(title(k),r => r.usage.by_evidence[k]));
    const stats = [
      [zh("缓存命中率","Cache hit rate"), ...models.map(m => {
        const u = score(lab,m).usage;
        return percent(u.hit / u.input);
      })],
      [zh("每场 token 中位数","Median tokens per session"), ...models.map(m => num(score(lab,m).usage.median))],
      [zh("单次峰值输入","Peak input per request"), ...models.map(m => num(score(lab,m).usage.peak_input))],
    ];
    const extra = official.filter(m => score(lab,m).interrupted_usage).map(m => {
      const u = score(lab,m).interrupted_usage;
      return [label(m), u.metered, num(u.input), num(u.output), num(u.input + u.output), u.unknown];
    });
    let body = `<div class="meter-controls"><b>${perModel(n)}</b>
      <div class="pills">${pills("basis",["average","aggregate"],basis)}</div></div>`;
    body += box(heads,rows,title(lab) + " · " + title(basis),"meters");
    body += note(zh("每行的长条以该行最大值为准。输入含缓存命中和多轮历史，输出含推理 token。耗时逐次累加服务端响应时间。横线表示无对应回执。",
      "Bars show the scale within each row. Input includes cached tokens and repeated history. Output includes reasoning. Service time adds response durations. A dash indicates an unavailable meter."));
    body += `<h4>${phasesHeading}</h4>` + box(heads,phaseRows,phasesHeading,"meters");
    body += note(zh("首次区分全部备选的整批操作计入第一阶段。各阶段用量都按本任务的全部场次计算，分项取整可能产生尾差。",
      "The first phase includes the entire batch that distinguished all alternatives. All phases use the full task sample. Rounding can affect sums."));
    body += box([zh("统计量","Statistic"),...modelHeads()],stats,title(lab) + " · " + zh("用量分布","Usage distribution"),"meters");
    if (extra.length) {
      const heading = zh("中断产生的额外用量","Additional usage from interruptions");
      body += `<h4>${heading}</h4>` + box([modelHead(),zh("有回执","Metered"),zh("输入","Input"),
        title("output"),zh("已知合计","Known total"),zh("缺回执","Unmetered")],extra,heading);
      body += note(zh("额外用量单列，缺回执的部分无法计量。","Extra usage is separate. Requests without receipts have unknown costs."));
    }
    return body;
  }

  function taskPanel(lab) {
    const n = levels(lab).length;
    const choices = zh(`${n} 选 1`, `${n} choices`);
    const prompt = hasPlans() ? {
      dialysis: zh("判断膜对两种离子的选择性强弱，以及离子通过膜时是否受阻。",
        "Identify how strongly the membrane distinguishes the ions and whether it hinders transport."),
      long_bench: hasTransfer() ? zh("判断产物、杂质是否分别结合催化剂，以及副反应对温度是否比主反应更敏感。",
        "Determine whether product and impurity bind the catalyst and whether the side reaction is more temperature-sensitive than the main one.")
        : zh("判断产物和杂质是否分别结合催化剂，影响可用的活性催化剂量。",
          "Determine whether the product and impurity each bind catalyst, changing how much is active."),
    }[lab] : question(lab);
    return `<article class="task-result" id="task-${lab}" data-lab="${lab}" tabindex="-1" aria-labelledby="title-${lab}">
      <div class="task-heading">
        <h3 id="title-${lab}"><span class="task-no">${number(lab)}</span>${title(lab)}</h3>
        <span>${choices} · ${perModel(count(lab))}</span>
        <a class="task-jump" href="#detail-${lab}">${zh("查看明细 ↓","Details ↓")}</a>
      </div>
      <p class="task-prompt">${prompt}</p>
      <div class="task-charts">
        ${columns(lab,"supported")}
        ${hasPlans() ? columns(lab,"recovery") : ""}
        ${scatter(lab)}
      </div>
    </article>`;
  }

  function taskDetails(lab) {
    const planTitle = hasTransfer() ? zh("方案复用、互换与跨物性迁移","Plan reuse, swaps and transfer") : zh("方案复用与互换","Plan reuse and swaps");
    return `<details class="task-data" id="detail-${lab}" data-lab="${lab}">
      <summary class="task-heading"><strong><span class="task-no">${number(lab)}</span>${title(lab)}</strong>
        <span>${perModel(count(lab))}</span></summary>
      ${identification(lab)}
      ${hasPlans() ? outcomes(lab) : ""}
      <div class="analysis">
        ${byMechanism(lab)}
        ${diagnostics(lab)}
        ${hasPlans() ? detail("plans-" + lab,planTitle,`<div id="plan-body-${lab}">${plans(lab)}</div>`) : ""}
        ${detail("usage-" + lab,zh("操作、Token 用量与耗时","Operations, tokens and time"),`<div id="meter-body-${lab}">${usage(lab)}</div>`)}
      </div>
      <a class="task-jump" href="#task-${lab}">${zh("返回任务图表 ↑","Back to charts ↑")}</a>
    </details>`;
  }

  function leaderboard() {
    const heading = zh("分任务看模型表现","Model performance by task");
    const explanation = zh(
      "测到能区分所有备选机理的读数，且最终选对，才计入判断成绩。散点越靠左上，表示每场用的 token 越少、判断成绩越高。",
      "A choice counts when the readings distinguish every alternative and the answer is correct. Points toward the upper left combine higher scores with fewer tokens per session.");
    const protocol = zh(`${official.length} 款订阅模型均使用 ${data.condition.effort} 推理。`,`${official.length} subscription models used ${data.condition.effort} reasoning. `) +
      (data.preview ? zh("* Flash 使用预览协议，关闭思考，仅供参考。","* Flash ran with thinking off under a separate preview protocol.") : "");
    chartResize?.disconnect();
    id("leaderboard").innerHTML = `<div class="sec-head"><div><h2>${heading}</h2>
      <p>${explanation}</p><div class="chart-key">${models.map(label).join("")}</div>
      <p class="protocol">${protocol}</p></div></div>` + labs().map(taskPanel).join("");
    for (const plot of document.querySelectorAll(".scatter-chart .plot-area")) {
      placeLabels(plot);
      chartResize?.observe(plot);
    }
    id("profile").innerHTML = `<div class="sec-head"><div><h2>${zh("任务明细","Task details")}</h2>
      <p>${zh("按任务查看证据、判断、操作和用量的完整数据。Token 包含输入与输出，不能直接换算成订阅费用。",
        "Explore evidence, decisions, operations and usage by task. Tokens include both input and output. Counts do not indicate subscription costs.")}</p></div></div>` +
      labs().map(taskDetails).join("");
  }

  function taskExport(lab) {
    const tier = state.tier;
    const slice = r => ({...r.labs[lab], plans: r.plans.filter(p => p.lab === lab)});
    const payload = {
      schema: "phenomos-chemworld-task-summary-1", date: data.date, tier, lab,
      condition: data.condition, design: tasks()[lab], models: data.models,
      sources: data.tiers[tier].sources,
      results: Object.fromEntries(official.map(m => [m,slice(result(m))])),
    };
    if (data.preview) {
      const {model, thinking} = data.preview;
      const archive = data.preview.tiers[tier];
      // The preview request count describes the entire tier.
      const {exact_requests, result: preview, ...source} = archive;
      payload.preview = {model,thinking,...source,result:slice(preview)};
    }
    return payload;
  }

  function exportData(format) {
    const all = state.scope === "all";
    const labOnly = labs().includes(state.scope);
    const pick = source => ({[state.tier]: source[state.tier]});
    const payload = all ? data : {...data, tiers: pick(data.tiers)};
    if (!all && data.preview) payload.preview = {...data.preview, tiers: pick(data.preview.tiers)};
    let text;
    if (format === "csv") {
      const rows = [["edition","tier","model","lab","sessions","evidence","correct","supported_correct","unanswered",
                     "operations","valid_measurements","protocol_errors","refusals","brier_skill",
                     "mean_recovery","executed_handovers","positive_new_product","mean_new_product_lower_bound_mmol",
                     "requests","input_tokens","cached_input","uncached_input","output_tokens","total_tokens",
                     "mean_tokens_per_session","median_tokens_per_session","peak_input",
                     "reasoning_tokens","service_seconds",
                     ...phases.map(k => k + "_tokens"),
                     "interrupted_input","interrupted_output","interrupted_unmetered",
                     "collection_protocol","score_protocol","collection_runtime","score_runtime",
                     "scorer","snapshot_date","qualification_protocol","qualification_runtime"]];
      for (const t of Object.keys(payload.tiers)) for (const m of models) {
        const edition = m === "flash" ? data.preview.tiers[t].edition : data.condition.edition;
        const modelId = m === "flash" ? data.preview.model : data.models[m];
        const source = m === "flash" ? data.preview.tiers[t] : data.tiers[t].sources[m];
        for (const [lab,r] of Object.entries(series(t,m).labs)) {
          if (labOnly && lab !== state.scope) continue;
          const u = r.usage, extra = r.interrupted_usage;
          rows.push([edition,t,modelId,lab,r.sessions,r.evidence,r.correct,r.supported,r.unanswered,
                     r.operations,r.valid_measurements,r.protocol_errors,r.refusals,r.skill,r.recovery,
                     r.executed_handovers,r.positive_new_product,r.mean_new_product_lower_bound_mmol,
                     u.requests,u.input,u.hit,u.miss,u.output,u.total,u.total/r.sessions,u.median,u.peak_input,
                     u.reasoning_tokens,u.service_seconds,
                     ...phases.map(k => u.by_evidence[k]),
                     extra?.input,extra?.output,extra?.unknown,source.protocol,source.score_protocol,
                     source.runtime,source.score_runtime,source.scorer ?? data.condition.scorer,
                     source.date ?? (m === "flash" ? "" : data.date),
                     source.qualification_protocol,source.qualification_runtime]);
        }
      }
      text = rows.map(row => row.join(",")).join("\r\n") + "\r\n";
    } else {
      text = JSON.stringify(labOnly ? taskExport(state.scope) : payload, null, 2);
    }
    const link = document.createElement("a");
    const type = format === "csv" ? "text/csv" : "application/json";
    link.href = URL.createObjectURL(new Blob([text], {type: type + ";charset=utf-8"}));
    const prefix = all ? "" : state.tier + "-" + (labOnly ? state.scope + "-" : "");
    link.download = `chemworld-${prefix}${data.date}.${format}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function methods() {
    const t = state.tier;
    const meta = data.condition;
    const cards = [
      [zh("开场信息","Opening brief"), name(t), {
        foundation: zh("提前公布两种机理。模型选择仪器和实验条件，通过读数辨别机理。","Both mechanisms are visible before the model selects instruments and experiments."),
        standard: zh("给出两个待查因素，研究结束后在四种机理中选择，并为每种机理分配概率。","Two factors are stated up front. At closeout the model chooses among four mechanisms and assigns probabilities."),
        frontier: zh("只给交付目标和实验室说明。研究结束才展示候选，透析四选一，多釜八选一。","The model starts with a delivery goal and lab description. At closeout it sees four candidates in dialysis and eight in synthesis."),
      }[t]],
      [zh("区分证据","Evidence"), meta.sigma + "σ", zh("逐个换入备选机理，按相同噪声重放操作。每个备选都要有一项可比读数的差距达到门槛。",
        "Replay the same operations with paired noise. For each rival, at least one comparable reading must reach the threshold.")],
      hasPlans() ? [zh("交付验收","Delivery"),zh("合格回收","Recovery"),zh("合格量除以物料上界得到回收率。任务内逐场平均，包含零回收。多釜毛回收包含初始晶种。交付与机理判断分别计分。",
        "Recovery divides qualified material by the inventory upper bound. Task averages include zero yields. Gross synthesis yield includes seed. Delivery is scored independently.")]
        : [zh("最终判断","Final choice"),zh("二选一","Two choices"),zh("取得区分证据并选对机理，才计为有据答对。本档不要求交付产物。",
          "A supported correct choice requires both evidence and the correct mechanism. No product is required.")],
    ];
    sel("#methodology h2").textContent = zh("计分规则与复现","Scoring and reproduction");
    sel("#methodology .sec-head p").textContent = zh("交卷后在本地重放实验，核对读数与成绩。","Experiments are replayed locally to verify readings and scores.");
    id("method-grid").innerHTML = cards.map(([heading,short,desc]) =>
      `<div class="method-item"><div class="method-top"><h3>${heading}</h3><span>${short}</span></div><p>${desc}</p></div>`).join("");

    const interruptNames = {
      max_output_tokens:zh("输出截断","truncated"),
      partial_prompt_rejection:zh("部分请求被拒","partial prompt rejection"),
      missing_terminal:zh("断流","dropped streams"), request_blocked:zh("服务端拒绝","blocked"),
    };
    const interruptions = official.flatMap(m => Object.entries(result(m).interruptions)
      .map(([k,n]) => zh(`${markName(m)} ${interruptNames[k]} ${n} 次`,`${markName(m)} · ${n} ${interruptNames[k]}`)));
    const current = data.tiers[t];
    const ids = [];
    const batches = new Map();
    for (const m of official) {
      const s = current.sources[m], date = s.date ?? data.date;
      if (!batches.has(date)) batches.set(date,[]);
      batches.get(date).push(m);
    }
    for (const [date, batch] of batches) {
      const s = current.sources[batch[0]];
      ids.push([date,batch.map(markName).join(" · ")],
        [zh("验收内核","Qualification runtime"),s.qualification_runtime ?? meta.runtime],
        [zh("验收协议","Qualification protocol"),s.qualification_protocol ?? current.protocol],
        [zh("评分器","Scorer"),s.scorer ?? meta.scorer]);
      for (const m of batch) {
        const source = current.sources[m];
        ids.push([markName(m) + zh(" 采集内核"," collection runtime"),source.runtime],
          [markName(m) + zh(" 计分内核"," scoring runtime"),source.score_runtime],
          [markName(m) + zh(" 采集协议"," collection protocol"),source.protocol],
          [markName(m) + zh(" 计分协议"," scoring protocol"),source.score_protocol]);
      }
    }
    const notes = [zh(
      `每个条件开启独立对话，模型只接收公开协议消息，不开放工具。订阅组使用 ${meta.effort} 推理，每项任务覆盖全部登记条件。`,
      `Each session is independent and tool-free. The researcher receives only public messages. Subscription runs use ${meta.effort} reasoning. Each task covers all registered conditions.`)];
    if (batches.size > 1) notes.push(zh(
      "两批成绩保留各自的评分器版本。配对逐场核对任务、机理、物性和随机种子，预览组不参与配对。",
      "Each batch retains its original scorer. Pairs match on task, mechanism, physical setting and seed. The preview is excluded from pairs."));
    if (interruptions.length) notes.push(zh(
      `中断后按原种子重开。${interruptions.join("，")}。`,
      `Interrupted sessions restarted with the original seed. ${interruptions.join(", ")}.`));
    if (official.some(m => current.sources[m].score_runtime !== meta.runtime)) {
      notes.push(zh("各模型保留能逐轮复现原请求的计分内核。任务设计和参考实验已跨版本核对。",
        "Scores retain the runtimes that replayed the original requests. Task designs and reference experiments were checked across versions."));
    }
    if (data.preview) {
      const a = data.preview.tiers[t];
      notes.push(zh(
        `DeepSeek Flash 1214 在预览版关闭思考，部分操作提示与正式版不同。本档核对了 ${num(a.exact_requests)} 次请求与回执，沿用预览版实验重放记录。`,
        `DeepSeek Flash 1214 ran with thinking off under the preview protocol. Some prompts differed. We checked ${num(a.exact_requests)} requests and receipts for this tier and used the archived replays.`));
      ids.push(["Flash 1214",a.fingerprint], [zh("预览评分器","Preview scorer"),a.scorer],
        [zh("预览采集协议","Preview collection protocol"),a.protocol],
        [zh("预览计分协议","Preview scoring protocol"),a.score_protocol],
        [zh("预览采集内核","Preview collection runtime"),a.runtime],
        [zh("预览计分内核","Preview scoring runtime"),a.score_runtime],
        [zh("预览重放内核","Preview replay runtime"),a.archive_runtime]);
    }
    id("audit-note").textContent = notes.shift();
    id("version-info").innerHTML = `<summary>${zh("运行条件与版本指纹","Run conditions and fingerprints")}</summary>
      ${notes.map(n => `<p class="info">${n}</p>`).join("")}
      <div class="provenance"><p>${meta.edition} · ${meta.provider} · ${meta.isolation}</p>
      ${ids.map(([n,key])=>`<div>${n} · ${key}</div>`).join("")}</div>`;
    id("download").innerHTML = `<select id="export-scope" aria-label="${zh("导出范围","Export scope")}">
        <option value="tier">${zh("当前档位","This tier")}</option>
        <optgroup label="${zh("单项任务","One task")}">${options(labs(),state.scope)}</optgroup>
        <option value="all">${zh("全部三档","All tiers")}</option>
      </select>` + ["json","csv"].map(fmt =>
      `<button class="lang-btn" data-export="${fmt}"><svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="none" stroke="currentColor" stroke-width="1.5" d="M8 1v9M4 6l4 4 4-4M1 11v3h14v-3"/></svg>${fmt.toUpperCase()}</button>`).join("");
    id("export-scope").value = state.scope;
    id("export-scope").onchange = e => { state.scope = e.target.value; };
    sel(".tier-install").hidden = false;
    id("release-note").textContent = zh(
      `本档成绩汇总于 ${data.date}，保留采集和计分时的版本指纹。上方可导出任务分项数据。`,
      `This ${data.date} snapshot retains the original collection and scoring fingerprints. Export task-level data above.`);
    id("install-guide").textContent = zh("安装与本地对照 ↗","Install and run a control ↗");
    sel(".code-wrap").hidden = true;
  }

  function tierURL(t) {
    const params = new URLSearchParams({tier:t});
    if (language === "en") params.set("lang","en");
    return "?" + params;
  }

  function changeTier(t) {
    state.tier = t;
    state.scope = "tier";
    state.plans = {};
    state.meters = {};
    render(language, true);
  }

  function navigate(event) {
    const link = event.target.closest("a[data-tier]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    const t = link.dataset.tier;
    if (t !== state.tier || window.location.hash) {
      try {
        window.history.pushState(null, "", tierURL(t));
      } catch {
        // Local documents may require a regular navigation.
        return;
      }
    }
    event.preventDefault();
    const scrolled = id("tier-tabs").getBoundingClientRect().top <= sel(".topbar").offsetHeight + 1;
    if (t !== state.tier) changeTier(t);
    if (scrolled) id("overview").scrollIntoView({behavior:"instant"});
    sel('#tier-tabs [aria-current="page"]').focus({preventScroll:true});
  }

  function followHash() {
    const hash = window.location.hash;
    const legacy = hash === "#usage" || (["","#leaderboard"].includes(hash) &&
      new URLSearchParams(window.location.search).get("view") === "usage");
    const target = id(legacy ? `usage-${labs()[0]}` : hash.slice(1));
    if (target?.tagName !== "DETAILS") return;
    const group = target.closest(".task-data");
    if (group) group.open = true;
    target.open = true;
    if (legacy || (group && group !== target)) target.scrollIntoView({behavior:"instant"});
  }

  function changeControl(control, option) {
    const lab = control.closest("[data-lab]").dataset.lab;
    const field = control.dataset.field;
    if (field === "basis") {
      state.meters[lab] = option;
      id("meter-body-" + lab).innerHTML = usage(lab);
    } else {
      state.plans[lab][field] = option;
      id("plan-body-" + lab).innerHTML = plans(lab);
    }
    const selector = field === "form" ? "select" : `button[data-field="${field}"][data-option="${option}"]`;
    sel(`#detail-${lab} ${selector}`).focus({preventScroll:true});
  }

  // Only the current edition replaces the legacy charts in the shared shell.
  function mount() {
    mounted = true;
    document.body.classList.add("tier-view");
    id("live-world-view").style.setProperty("--models", models.length);
    id("hero-meta").hidden = true;
    sel(".hero").insertAdjacentHTML("afterend", '<nav id="tier-tabs"></nav><p id="tier-description"></p>');
    sel(".stage").id = "tasks";
    sel("#methodology .sec-head").insertAdjacentHTML("beforeend", '<div class="download" id="download"></div>');
    id("audit-note").insertAdjacentHTML("afterend", '<details id="version-info"></details>');

    id("tier-tabs").addEventListener("click", navigate);
    id("section-picker").onchange = event => {
      const hash = event.target.value;
      event.target.value = "";
      const link = sel(`.nav a[href="${hash}"]`);
      if (link) link.click();
      else {
        if (id("live-world-view").style.display === "none") sel('.nav a[href="#overview"]').click();
        sel(`#tasks a[href="${hash}"]`).click();
      }
    };
    window.addEventListener("popstate", () => {
      if (selectedTier() !== state.tier) changeTier(selectedTier());
    });
    window.addEventListener("hashchange", followHash);
    id("live-world-view").addEventListener("click", event => {
      const control = event.target.closest("button, .task-result .task-jump");
      if (!control) return;
      // Open before the browser scrolls, including repeat clicks on the same hash.
      if (control.hash) {
        const target = id(control.hash.slice(1));
        target.closest(".task-data").open = true;
        target.open = true;
      }
      if (control.dataset.export) return exportData(control.dataset.export);
      if (control.dataset.field) changeControl(control,control.dataset.option);
    });
    id("profile").addEventListener("change", event => {
      if (event.target.dataset.field === "form") changeControl(event.target,event.target.value);
    });
  }

  function render(lang, reset = false) {
    language = lang;
    if (!mounted) mount();
    const open = reset ? [] : [...document.querySelectorAll("#live-world-view details[open]")].map(d => d.id);
    sel(".hero-kicker").textContent = "PHENOMOS · CHEMWORLD · TOOL-FREE EVALUATION";
    sel(".hero h1").innerHTML = zh("ChemWorld <span>物理化学自主实验基准</span>","ChemWorld autonomous research benchmark");
    sel(".hero-sub").textContent = zh(
      "模型在模拟实验室中自主选择操作和测量，根据读数判断隐藏的化学规律。每场研究从一段独立对话开始。",
      "Models choose experiments and measurements in a simulated lab to identify the hidden chemistry. Each session starts with a fresh conversation.");
    sel("footer span").textContent = "PHENOMOS-Bench · ChemWorld · " + name(state.tier);
    tierIntro();
    leaderboard();
    methods();
    for (const key of open) if (id(key)) id(key).open = true;
    if (window.BENCHMARK_DATA) id("edition-link").href = tierURL(state.tier) + "&edition=v0.1";
    followHash();
  }
  return {render};
})();
