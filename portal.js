(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const title = $("title");
  const titleZh = title.textContent;
  const languages = $("#language");
  const plot = $("#plot");
  const series = plot && JSON.parse($("#series").textContent);
  let english = new URL(location.href).searchParams.get("lang") === "en";
  let opening = "100";

  // Local files can open in a text viewer despite the download attribute.
  if (location.protocol === "file:") {
    document.body.classList.add("local");
    $$(".file-arrow").forEach(arrow => {
      arrow.textContent = "↗";
      const link = arrow.closest("a");
      link.removeAttribute("download");
      link.target = "_blank";
      link.rel = "noopener";
    });
  }

  function translate(url) {
    if (english) url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    return url;
  }

  function draw() {
    const graph = [];
    const x = i => 40 + i * 60;
    const y = value => 144 - value * 1600;
    const colors = {"0":"#62626c", "25":"#526684", "100":"#c4623d"};
    const label = (a, b, t, anchor = "middle") =>
      graph.push(`<text x="${a}" y="${b}" text-anchor="${anchor}">${t}</text>`);
    for (const v of [0, .02, .04, .06, .08]) {
      graph.push(`<path d="M40 ${y(v)}H400" fill="none" stroke="#e4e4e7" stroke-dasharray="3 3"/>`);
      label(32, y(v) + 4, v.toFixed(2), "end");
    }
    for (let i = 0; i < 7; i++) label(x(i), 165, i * 30 + "s");
    for (const key of Object.keys(series).filter(key => key !== opening).concat(opening)) {
      const active = key === opening;
      const points = series[key].map((v, i) => `${x(i)},${y(v)}`).join(" ");
      graph.push(`<g stroke="${colors[key]}" opacity="${active ? 1 : .45}">
        <polyline fill="none" stroke-width="${active ? 2.6 : 1.5}" stroke-linejoin="round"
          stroke-dasharray="${active ? "none" : "5 4"}" points="${points}"/>`);
      if (active) series[key].forEach((v, i) => graph.push(
        `<circle cx="${x(i)}" cy="${y(v)}" r="4" stroke-width="2" fill="white"/>`
      ));
      graph.push("</g>");
    }
    plot.innerHTML = graph.join("");
    const value = series[opening].at(-1).toFixed(4);
    plot.setAttribute("aria-label", english
      ? `Absorbance over time at ${opening}% opening, reaching ${value} after 180 seconds`
      : `开度 ${opening}% 的吸光度曲线，等待 180 秒后读数为 ${value}`);
    $("output").textContent = value;
    $("output").style.color = colors[opening];
    $$(".options button").forEach(b => b.setAttribute("aria-pressed", b.textContent === opening + "%"));
  }

  function render() {
    document.documentElement.lang = english ? "en" : "zh-CN";
    title.textContent = english ? title.dataset.en : titleZh;
    languages.textContent = english ? "中文" : "EN";
    $$("a[href*='.html']").forEach(a => a.href = translate(new URL(a.href)).href);
    $$(".copy").forEach(b => b.textContent = english ? "Copy" : "复制");
    if (plot) draw();
  }
  languages.onclick = () => {
    english = !english;
    const url = translate(new URL(location.href));
    try { history.replaceState(null, "", url); }
    catch { location.replace(url); return; }
    render();
  };
  $$(".options button").forEach(b => b.onclick = () => {
    opening = b.textContent.slice(0, -1);
    draw();
  });
  $$(".copy").forEach(button => button.onclick = async () => {
    const code = button.parentElement.querySelector("code");
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = english ? "Copied" : "已复制";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = english ? "Ctrl/⌘+C" : "按 Ctrl/⌘+C";
    }
    setTimeout(() => button.textContent = english ? "Copy" : "复制", 2000);
  });
  render();
})();
