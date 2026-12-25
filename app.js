"use strict";

const bulletin = "2026-12-07";
const directions = { noise: "噪声建模", mitigation: "误差缓解" };
const resources = {
  python: ["Python 入门", "https://docs.python.org/3/tutorial/index.html"],
  aer: ["Qiskit Aer 噪声建模教程", "https://qiskit.github.io/qiskit-aer/tutorials/3_building_noise_models.html"],
  scaling: ["Mitiq 门折叠教程", "https://mitiq.readthedocs.io/en/stable/examples/scaling.html"],
  ising: ["Mitiq Ising Notebook 示例", "https://mitiq.readthedocs.io/en/stable/examples/quantum_simulation_1d_ising.html"],
  ji: ["Ji 等：数据高效的量子噪声建模", "https://arxiv.org/abs/2509.12933"],
  daem: ["Liao 等：数据增强误差缓解论文", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11742722/"],
  mlp: ["scikit-learn MLP 回归示例与文档", "https://scikit-learn.org/stable/modules/generated/sklearn.neural_network.MLPRegressor.html"],
};

const currentTasks = [
  {
    id: "basis", track: "common", title: "约定共同的两比特 Ising 线路",
    work: "统一开放边界、J = 1、初态、门顺序和测量基。两组计算同一条无噪声线路的 ⟨X₁⟩，留作后续比较的参考值。",
    deliver: "共享线路文件或线路图，以及一个可复跑的无噪声参考结果。",
    accept: "两组使用相同参数及量子比特编号，并得到一致的 ⟨X₁⟩。",
    help: "先固定一套角度，记录基变换和比特顺序。复跑通过后再扩到四比特。",
  },
  {
    id: "calibrate", track: "noise", title: "用两条校准线路观察噪声",
    work: "用 Qiskit Aer 制备 |1⟩ 测 Z、制备 |+⟩ 测 X。依次运行无噪声、仅能量弛豫、仅相位噪声、两种噪声叠加。",
    deliver: "2 条线路 × 4 种设置，共 8 条原始计数记录，每条 1024 shots。",
    accept: "写明噪声通道插入的位置、参数和叠加顺序，解释两种测量各自对哪种噪声敏感。",
    help: "先确认无噪声结果和测量基。再逐个加入噪声，保留模拟种子。",
    links: ["aer"],
  },
  {
    id: "blind", track: "noise", title: "盲测噪声参数，预测一条新线路",
    work: "一位同学设置 3 对隐藏的弛豫与相位噪声参数，另一位用计数数据做网格搜索。揭晓后，把估计参数用于至少 1 条拟合时没见过的 Ising 线路。",
    deliver: "表格列出 3 对真值、估计值及两个参数的绝对误差，并给出新线路的预测 ⟨X₁⟩、模拟测量值和差值。",
    accept: "先固定估计再揭晓真值。把新线路和噪声配置交给误差缓解组。",
    help: "用一对参数先走通生成、拟合和揭晓流程，确认脚本只读取计数数据。",
    links: ["aer", "ji"],
  },
  {
    id: "zne", track: "mitigation", title: "跑通普通 ZNE",
    work: "先跑 Mitiq 折叠例子，再接入共同两比特线路。分别在折叠尺度 1、3、5 测 ⟨X₁⟩，拟合直线并外推到尺度 0，至少做 3 个线路参数点。",
    deliver: "一张噪声尺度与测量值关系图及一份 CSV，含三种含噪结果、无噪声参考、外推值及缓解前后的绝对误差。",
    accept: "参考值来自同一条无噪声线路，每个参数点的结果均可复现，并保留误差变大的情况。",
    help: "先用一个参数点跑通。Ising 教程包含纵场项，接入共同模型时将其设为 0。",
    links: ["scaling", "ising"],
  },
  {
    id: "surrogate", track: "mitigation", title: "尝试 S-ZNE，准备一条辅助线路",
    work: "普通 ZNE 跑通后，固定门结构、改变角度，用三角特征和岭回归预测三个尺度的含噪值，再做同样的外推。保留至少 3 个独立角度比较 ZNE 和 S-ZNE。",
    deliver: "对照结果及训练、验证和预测的测量次数。若刚跑通普通 ZNE，本周先交 1 条辅助线路及其无噪声参考值。",
    accept: "S-ZNE 的测试角度未参加训练。后续 DAEM 用辅助线路标签训练，在独立 Ising 线路上检验。",
    help: "请导师指定往届 S-ZNE 报告对应章节。先做岭回归和一条可验证的辅助线路，再接入小网络。",
    links: ["daem", "mlp"],
  },
  {
    id: "handoff", track: "common", title: "交换实验数据并请同学复跑",
    work: "共享 CSV，记录线路编号、外场、线路参数、噪声配置、折叠尺度、测量次数、种子和结果。约一位同学用你的命令复跑。",
    deliver: "每组交可运行代码、原始数据、一张图和周报。说明实验结果、卡点及下周计划。",
    accept: "同学可按命令复跑，并按同一无噪声线路值核对结果。",
    help: "如果卡在安装或运行，先交环境版本、运行命令和完整报错。",
  },
];

const firstMonday = Date.parse(`${bulletin}T00:00:00+08:00`);
const dayMs = 24 * 60 * 60 * 1000;
const weekMs = 7 * dayMs;
const weekDate = new Intl.DateTimeFormat("zh-CN", {
  month: "long", day: "numeric", timeZone: "Asia/Shanghai",
});
const routeWeeks = trainingPlan.noise.map((_, index) => String(index + 1).padStart(2, "0"));
const calendarWeeks = [bulletin, ...routeWeeks.slice(1)];

function dateRange(index) {
  const monday = firstMonday + index * weekMs;
  return weekDate.formatRange(new Date(monday), new Date(monday + 6 * dayMs));
}

function currentWeekKey(now = Date.now()) {
  const index = Math.floor((now - firstMonday) / weekMs);
  return calendarWeeks[Math.min(calendarWeeks.length - 1, Math.max(0, index))];
}

const weeks = [
  [bulletin, `第 1 周 · ${dateRange(0)}`],
  ...routeWeeks.map((key, index) => [key, index === 0
    ? "第 1 周 · 环境准备"
    : `第 ${index + 1} 周 · ${dateRange(index)}`]),
];
const weekNames = Object.fromEntries(weeks);
const storageKey = "tianmu-2026:v1";
const $ = (id) => document.getElementById(id);
let storageAvailable = true;
let week = bulletin;
let filter = "all";

function loadState() {
  const initial = { checked: {}, drafts: {}, reports: {} };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "null");
    return stored?.checked && stored?.drafts && stored?.reports ? stored : initial;
  } catch {
    storageAvailable = false;
    return initial;
  }
}

const state = loadState();

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

function node(tag, content, className) {
  const result = document.createElement(tag);
  if (content != null) result.textContent = content;
  if (className) result.className = className;
  return result;
}

function resourceList(keys) {
  return keys.map((key) => {
    const [label, url] = resources[key];
    const item = node("li");
    const link = node("a", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    return item;
  });
}

function tasksFor(key) {
  if (key === bulletin) return currentTasks;
  const index = Number(key) - 1;
  return [
    ...Object.keys(directions).map((track) => ({
      id: track, track, ...trainingPlan[track][index],
    })),
    {
      id: "handoff", track: "common", title: "记录产物与下周计划",
      work: "和同伴核对本周结果。组长在周日提交三句话，写明做了什么、得到了什么结果、还有什么问题。",
      deliver: "一份小组周报，附算式、截图或代码中的一项。",
      accept: "一位同学能按记录复算或复跑。有困难时写清卡在哪一步。",
      help: "运行受阻时记下环境、命令和完整报错的位置。",
    },
  ];
}

function tasksForDirection(key, track) {
  return tasksFor(key).filter((task) => task.track === track || task.track === "common");
}

function checked(key, task) {
  return state.checked[key]?.[task.id] === true;
}

function detailList(fields) {
  const list = node("dl");
  fields.forEach(([label, value]) => list.append(node("dt", label), node("dd", value)));
  return list;
}

function renderExamplePreview(stem) {
  const details = node("details", null, "example-preview");
  const status = node("p", null, "small muted");
  status.setAttribute("role", "status");
  details.append(node("summary", "在线查看代码和数据"), status);
  let requested = false;
  details.addEventListener("toggle", async () => {
    if (!details.open || requested) return;
    requested = true;
    status.textContent = "正在读取示例文件…";
    try {
      const files = await Promise.all(["py", "csv"].map(async (extension) => {
        const name = `${stem}.${extension}`;
        const response = await fetch(name);
        if (!response.ok) throw new Error(`Cannot read ${name}`);
        const preview = node("pre");
        preview.tabIndex = 0;
        preview.setAttribute("aria-label", name);
        preview.append(node("code", await response.text()));
        return [node("h5", name), preview];
      }));
      details.append(...files.flat());
      status.hidden = true;
    } catch {
      requested = false;
      status.textContent = "暂时无法读取。可以收起后再打开重试。";
    }
  });
  return details;
}

function renderExample(example) {
  const section = node("section", null, "task-example");
  const steps = node("ol", null, "example-steps");
  steps.append(...example.steps.map((step) => node("li", step)));

  const downloads = node("div", null, "example-downloads");
  for (const [extension, label] of [["py", "下载 Python 示例"], ["csv", "下载示例 CSV"]]) {
    const link = node("a", label);
    link.href = `${example.stem}.${extension}`;
    link.download = `${example.stem}.${extension}`;
    downloads.append(link);
  }

  const command = `python ${example.stem}.py`;
  const commandBox = node("div", null, "example-command");
  const code = node("code", command);
  const copy = node("button", "复制命令");
  copy.type = "button";
  copy.setAttribute("aria-label", `复制命令 ${command}`);
  const feedback = node("span", null, "example-feedback small");
  feedback.setAttribute("role", "status");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(command);
      feedback.textContent = "已复制命令";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "已选中命令，可手动复制";
    }
  });
  commandBox.append(code, copy);

  const plot = node("details", null, "example-plot");
  const plotCommands = node("pre");
  plotCommands.tabIndex = 0;
  plotCommands.append(node("code", `python -m pip install matplotlib\n${command} --plot`));
  plot.append(node("summary", "生成实验图（可选）"),
    node("p", `已有 matplotlib 可直接运行第二行，输出 ${example.stem}.png。`, "small"),
    plotCommands);

  section.append(node("h4", "Python 动手示例"), node("p", example.dataNote, "small muted"),
    downloads, node("p", "把两个文件放到同一个文件夹，在该文件夹打开终端。基础运行只需 Python 3。", "small"),
    commandBox, feedback, steps, node("p", example.check, "example-check small"), plot,
    renderExamplePreview(example.stem));
  return section;
}

function countPractice(track) {
  const [n0, n1] = track === "noise" ? [151, 873] : [972, 52];
  const details = node("details", null, "example-preview");
  const answer = node("input");
  answer.type = "text";
  answer.inputMode = "decimal";
  answer.placeholder = "保留两位小数";
  const label = node("label", "结果 0 占百分之多少？ ");
  label.append(answer, " %");
  const check = node("button", "核对", "secondary");
  check.type = "button";
  const feedback = node("p", null, "small");
  feedback.setAttribute("role", "status");
  check.addEventListener("click", () => {
    const value = answer.value.trim().replace(/[%％]$/, "");
    const expected = 100 * n0 / (n0 + n1);
    if (!value || !Number.isFinite(Number(value))) {
      feedback.textContent = "请填入百分数，例如 25 表示 25%。";
    } else if (Math.abs(Number(value) - expected) < 0.005) {
      feedback.textContent = "算对了。下周可以用 Python 再算一次。";
    } else {
      feedback.textContent = "先把两次计数相加，再用结果 0 的次数除以总次数，最后乘 100。";
    }
  });
  details.append(node("summary", "在线练习"), node("p", "结果 0 有 " + n0 + " 次，结果 1 有 " + n1 + " 次。"), label, check, feedback);
  return details;
}

function taskCard(task) {
  const card = node("article", null, "task-card");
  const header = node("div", null, "task-header");
  const checkbox = node("input");
  checkbox.type = "checkbox";
  checkbox.checked = checked(week, task);
  checkbox.setAttribute("aria-label", `标记完成：${task.title}`);
  card.dataset.completed = checkbox.checked;
  const label = node("label", null, "check-label");
  label.append(checkbox, "完成");
  const chip = node("span", directions[task.track] || "两组共用", `chip ${task.track}`);
  header.append(chip, node("h3", task.title, "task-title"), label);
  const details = node("details");
  details.append(
    node("summary", "交付与验收提示"),
    detailList([["交付", task.deliver], ["验收", task.accept], ["卡住时", task.help]]),
  );
  if (task.links) {
    const references = node("ul", null, "resources");
    references.append(...resourceList(task.links));
    details.append(references);
  }
  checkbox.addEventListener("change", () => {
    state.checked[week] ??= {};
    state.checked[week][task.id] = checkbox.checked;
    card.dataset.completed = checkbox.checked;
    save();
    renderProgress();
  });
  card.append(header, node("p", task.work), details);
  if (week === "03" && task.track !== "common") card.append(countPractice(task.track));
  if (task.example) card.append(renderExample(task.example));
  return card;
}

function visibleTasks() {
  return filter === "all" ? tasksFor(week) : tasksForDirection(week, filter);
}

function renderProgress() {
  const tasks = visibleTasks();
  const count = tasks.filter((task) => checked(week, task)).length;
  $("done-value").textContent = count;
  $("done-total").textContent = `/ ${tasks.length} 项`;
  $("personal-progress").max = tasks.length;
  $("personal-progress").value = count;
  $("progress-caption").textContent = storageAvailable
    ? "显示当前清单，勾选保存在此浏览器。"
    : "此浏览器无法保存记录，请及时导出周报。";
}

function renderTasks() {
  $("task-week").value = week;
  const hasExampleBanner = week === "02";
  $("weekly-heading").dataset.practical = hasExampleBanner;
  $("weekly-example-intro").hidden = !hasExampleBanner;
  $("weekly-mascot").hidden = !hasExampleBanner;
  $("bulletin-hero").hidden = week !== bulletin;
  $("bulletin-background").hidden = week !== bulletin;
  $("weekly-heading").hidden = week === bulletin;
  if (week !== bulletin) {
    const number = Number(week);
    $("weekly-date").textContent = dateRange(number - 1);
    $("weekly-title").textContent = number === 1 ? "第 1 周 · 环境准备" : `第 ${number} 周任务`;
  }
  $("task-list").replaceChildren(...visibleTasks().map(taskCard));
  renderProgress();
}

function renderPlan() {
  const heading = node("div", null, "plan-week plan-legend");
  heading.append(node("span", "周次"), node("span", "噪声建模"), node("span", "误差缓解"));
  const rows = weeks.slice(1).map(([key, label], index) => {
    const row = node("div", null, "plan-week");
    const link = node("a", "查看任务");
    link.href = `#tasks/${key}`;
    link.setAttribute("aria-label", `查看${label}任务`);
    row.append(node("span", `第 ${index + 1} 周`), node("span", trainingPlan.noise[index].title),
      node("span", trainingPlan.mitigation[index].title), link);
    return row;
  });
  $("plan-list").replaceChildren(heading, ...rows);
}

function route() {
  const [requested, selected] = location.hash.slice(1).split("/");
  const view = ["plan", "review", "progress"].includes(requested) ? requested : "tasks";
  week = Object.hasOwn(weekNames, selected) ? selected : currentWeekKey();
  for (const link of document.querySelectorAll("nav [data-view]")) {
    if (link.dataset.view === view) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  for (const id of ["tasks", "plan", "review", "progress"]) $(id).hidden = id !== view;
  if (view === "tasks") renderTasks();
  if (view === "progress") renderPublicProgress();
  if (view === "review") {
    $("review-week").value = week;
    renderReview();
    loadPublicationFields();
  }
}

const reportFields = { evidence: "evidence", notes: "notes", nextSteps: "next-steps" };
const reportLabels = { evidence: "实验产物与复跑证据", notes: "本周记录与卡点", nextSteps: "下周计划" };
let reportWeek = bulletin;

function loadDraft() {
  const track = $("report-track").value;
  const draft = state.drafts[`${reportWeek}/${track}`] || {};
  const tasks = tasksForDirection(reportWeek, track);
  const count = tasks.filter((task) => checked(reportWeek, task)).length;
  $("report-count").textContent = `本组已勾选 ${count} / ${tasks.length} 项，含两组共用任务。`;
  for (const [field, id] of Object.entries(reportFields)) $(id).value = draft[field] || "";
  setStatus("report-status", "");
}

function getReport() {
  const track = $("report-track").value;
  return {
    schema: 1,
    week: reportWeek,
    track,
    completed: tasksForDirection(reportWeek, track).filter((task) => checked(reportWeek, task)).map(({ id }) => id),
    ...Object.fromEntries(Object.entries(reportFields).map(([field, id]) => [field, $(id).value.trim()])),
    exportedAt: new Date().toISOString(),
  };
}

function setStatus(id, content, error = false) {
  $(id).textContent = content;
  $(id).dataset.error = error;
}

function downloadReport(event) {
  event.preventDefault();
  const report = getReport();
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
  const objectUrl = URL.createObjectURL(blob);
  const link = node("a");
  link.href = objectUrl;
  link.download = `Tianmu-${report.week}-${report.track}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  setStatus("report-status", "周报文件已生成，可和实验产物一起上传到提交表单。");
}

function reportText(report) {
  const lines = tasksForDirection(report.week, report.track)
    .map((task) => `- [${report.completed.includes(task.id) ? "x" : " "}] ${task.title}`);
  return [
    `天目启航 · ${weekNames[report.week]} · ${directions[report.track]}`,
    ...lines,
    ...Object.entries(reportLabels).flatMap(([field, label]) => ["", label, report[field] || "—"]),
  ].join("\n");
}

async function copyReport() {
  const report = reportText(getReport());
  try {
    await navigator.clipboard.writeText(report);
    setStatus("report-status", "已复制周报文字，可粘贴到提交表单。");
  } catch {
    const box = node("textarea");
    box.value = report;
    box.readOnly = true;
    box.rows = 5;
    box.setAttribute("aria-label", "请手动复制的周报文字");
    const status = $("report-status");
    setStatus("report-status", "请手动复制下方周报文字。");
    status.append(box);
    box.focus();
    box.select();
  }
}

function validateReport(record) {
  if (!record || record.schema !== 1 || !Object.hasOwn(weekNames, record.week)
    || !Object.hasOwn(directions, record.track) || !Array.isArray(record.completed)
    || typeof record.exportedAt !== "string" || !Number.isFinite(Date.parse(record.exportedAt))) return null;

  const fields = ["evidence", "notes", "nextSteps"];
  if (fields.some((key) => typeof record[key] !== "string" || record[key].length > 1500)) return null;
  const tasks = tasksForDirection(record.week, record.track);
  if (record.completed.length > tasks.length
    || new Set(record.completed).size !== record.completed.length
    || record.completed.some((id) => !tasks.some((task) => task.id === id))) return null;

  return {
    schema: 1, week: record.week, track: record.track, completed: record.completed,
    exportedAt: record.exportedAt,
    ...Object.fromEntries(fields.map((key) => [key, record[key]])),
  };
}

async function importReports(event) {
  const files = [...event.target.files];
  event.target.value = "";
  if (!files.length) return;
  let imported = 0;
  let skipped = 0;
  const rejected = [];
  const importedWeeks = new Set();
  for (const file of files) {
    let report;
    try {
      if (file.size <= 25000) report = validateReport(JSON.parse(await file.text()));
    } catch {
      report = null;
    }
    if (!report) {
      rejected.push(file.name);
      continue;
    }
    const key = `${report.week}/${report.track}`;
    const existing = state.reports[key];
    if (existing && Date.parse(existing.exportedAt) >= Date.parse(report.exportedAt)) {
      skipped += 1;
      continue;
    }
    state.reports[key] = report;
    imported += 1;
    importedWeeks.add(report.week);
  }
  save();
  const details = [`导入 ${imported} 份`];
  if (skipped) details.push(`${skipped} 份重复或较早的周报已跳过`);
  if (rejected.length) details.push(`无法导入 ${rejected.join("、")}`);
  if (!storageAvailable) details.push("当前浏览器无法保存汇总，请保留原周报文件");
  setStatus("import-status", details.join("。") + "。", rejected.length > 0 || !storageAvailable);
  if (importedWeeks.size === 1 && location.hash.startsWith("#review")) {
    const [selected] = importedWeeks;
    location.hash = `review/${selected}`;
  }
  renderReview();
}

function renderReview() {
  const key = $("review-week").value;
  const panels = Object.entries(directions).map(([track, name]) => {
    const panel = node("article", null, "panel review-card");
    panel.append(node("h2", name));
    const report = state.reports[`${key}/${track}`];
    if (!report) {
      panel.append(node("p", "尚未导入本组周报", "muted"));
      return panel;
    }
    const tasks = tasksForDirection(key, track);
    const list = node("ul");
    list.append(...tasks.map((task) => node("li", `${report.completed.includes(task.id) ? "已勾选" : "待完成"} · ${task.title}`)));
    const timestamp = new Intl.DateTimeFormat("zh-CN", {
      dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Shanghai",
    }).format(new Date(report.exportedAt));
    panel.append(
      node("p", `学生自报 ${report.completed.length} / ${tasks.length} 项 · ${timestamp} 导出`, "small muted"),
      list, detailList(Object.entries(reportLabels).map(([field, label]) => [label, report[field] || "—"])),
    );
    return panel;
  });
  $("review-grid").replaceChildren(...panels);
  $("use-imported").disabled = !state.reports[`${key}/${$("publish-track").value}`];
}

const publicationStages = { received: "已收周报", verified: "已核验" };
const publicationDate = new Intl.DateTimeFormat("zh-CN", {
  dateStyle: "medium", timeZone: "Asia/Shanghai",
});
let published = null;
let loadingPublication = true;
const publicationEdits = new Map();

function normalizeProgress(value) {
  if (value?.schema !== 1 || !value.weeks || Array.isArray(value.weeks)
    || typeof value.weeks !== "object") throw new Error("Invalid progress file");
  const clean = { schema: 1, weeks: {} };
  for (const [key, records] of Object.entries(value.weeks)) {
    if (!Object.hasOwn(weekNames, key) || !records || typeof records !== "object") continue;
    for (const track of Object.keys(directions)) {
      const record = records[track];
      if (!record || !Object.hasOwn(publicationStages, record.stage)
        || !Array.isArray(record.completed) || typeof record.updatedAt !== "string"
        || !Number.isFinite(Date.parse(record.updatedAt))) continue;
      const completed = tasksForDirection(key, track).filter((task) => record.completed.includes(task.id));
      clean.weeks[key] ??= {};
      clean.weeks[key][track] = {
        stage: record.stage, completed: completed.map((task) => task.id), updatedAt: record.updatedAt,
      };
    }
  }
  return clean;
}

async function readPublicProgress() {
  const response = await fetch("progress.json", { cache: "no-store" });
  if (!response.ok) throw new Error("Progress file unavailable");
  return normalizeProgress(await response.json());
}

function renderPublicProgress() {
  $("public-week").value = week;
  document.querySelector("[data-week-link]").href = `#tasks/${week}`;
  setStatus("public-status", loadingPublication ? "正在读取公开进展。"
    : published ? "" : "无法加载公开进展，请刷新页面后重试。", !loadingPublication && !published);
  if (!published) {
    $("public-grid").replaceChildren();
    return;
  }
  const cards = Object.entries(directions).map(([track, label]) => {
    const card = node("article", null, "panel public-card");
    const header = node("div", null, "public-card-heading");
    const record = published.weeks[week]?.[track];
    header.append(node("h2", label), node("span", record ? publicationStages[record.stage] : "待导师发布", `chip ${track}`));
    card.append(header);
    const tasks = tasksForDirection(week, track);
    if (record) {
      const count = record.completed.length;
      const score = node("div", null, "progress-value");
      const indicator = node("progress");
      indicator.max = tasks.length;
      indicator.value = count;
      indicator.setAttribute("aria-label", `${label}完成进度`);
      score.append(node("strong", count), node("span", `/ ${tasks.length} 项`));
      card.append(score, indicator, node("p", `更新于 ${publicationDate.format(new Date(record.updatedAt))}`, "small muted"));
    } else {
      card.append(node("p", "本周暂无公开记录。", "muted"));
    }
    const list = node("ul", null, "public-tasks");
    for (const task of tasks) {
      const isDone = record?.completed.includes(task.id);
      const item = node("li");
      const status = record ? (isDone ? (record.stage === "verified" ? "已核验" : "已报完成") : "待完成") : "待发布";
      item.append(node("span", status, isDone ? "task-state task-state-done" : "task-state"), node("span", task.title));
      list.append(item);
    }
    card.append(list);
    return card;
  });
  $("public-grid").replaceChildren(...cards);
}

function showPublicationFields(completed, stage) {
  const key = $("review-week").value;
  const track = $("publish-track").value;
  const rows = tasksForDirection(key, track).map((task) => {
    const field = node("input");
    field.type = "checkbox";
    field.value = task.id;
    field.checked = completed.includes(task.id);
    const label = node("label", null, "check-label");
    label.append(field, task.title);
    return label;
  });
  $("publish-week-label").textContent = `${weekNames[key]}完成项`;
  $("publish-stage").value = stage;
  $("publish-task-list").replaceChildren(...rows);
  $("use-imported").disabled = !state.reports[`${key}/${track}`];
}

function loadPublicationFields() {
  const key = $("review-week").value;
  const track = $("publish-track").value;
  const record = publicationEdits.get(`${key}/${track}`) || published?.weeks[key]?.[track];
  showPublicationFields(record?.completed || [], record?.stage || "received");
}

async function initializePublication() {
  try {
    published = await readPublicProgress();
  } catch {
    published = null;
  }
  loadingPublication = false;
  if (!$("progress").hidden) route();
  if (!$("review").hidden) loadPublicationFields();
}

async function preparePublication() {
  const button = $("prepare-publication");
  const key = $("review-week").value;
  const track = $("publish-track").value;
  const completed = [...$("publish-task-list").querySelectorAll("input:checked")].map((item) => item.value);
  const stage = $("publish-stage").value;
  const updatedAt = new Date().toISOString();
  button.disabled = true;
  try {
    const latest = await readPublicProgress();
    publicationEdits.set(`${key}/${track}`, { stage, completed, updatedAt });
    for (const [entryKey, entry] of publicationEdits) {
      const [entryWeek, entryTrack] = entryKey.split("/");
      latest.weeks[entryWeek] ??= {};
      latest.weeks[entryWeek][entryTrack] = entry;
    }
    $("publication-json").value = JSON.stringify(normalizeProgress(latest), null, 2) + "\n";
    $("publication-result").hidden = false;
    setStatus("publication-status", `发布稿包含 ${publicationEdits.size} 项本次更新，等待提交到 GitHub。`);
  } catch {
    setStatus("publication-status", "无法读取现有进展，暂未更新发布稿。请通过在线 GitHub Pages 再试。", true);
  } finally {
    button.disabled = false;
  }
}

async function copyPublication() {
  const draft = $("publication-json");
  try {
    await navigator.clipboard.writeText(draft.value);
    setStatus("publication-status", "已复制发布稿，请在 GitHub 编辑页粘贴并提交。");
  } catch {
    draft.focus();
    draft.select();
    setStatus("publication-status", "已选中发布稿，请手动复制。");
  }
}

for (const [id, view] of [["task-week", "tasks"], ["review-week", "review"], ["public-week", "progress"]]) {
  const select = $(id);
  select.add(new Option("回到本周", ""));
  for (const [key, label] of weeks) select.add(new Option(label, key));
  select.addEventListener("change", () => {
    const target = `#${view}${select.value ? `/${select.value}` : ""}`;
    if (location.hash === target) route();
    else location.hash = target;
  });
}
$("publish-track").addEventListener("change", loadPublicationFields);
$("use-imported").addEventListener("click", () => {
  const report = state.reports[`${$("review-week").value}/${$("publish-track").value}`];
  if (report) showPublicationFields(report.completed, "received");
});
$("prepare-publication").addEventListener("click", preparePublication);
$("copy-publication").addEventListener("click", copyPublication);
$("task-filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-track]");
  if (!button) return;
  filter = button.dataset.track;
  for (const entry of $("task-filters").querySelectorAll("button")) {
    entry.setAttribute("aria-pressed", entry === button);
  }
  renderTasks();
});
$("open-report").addEventListener("click", () => {
  reportWeek = week;
  $("report-week-label").textContent = weekNames[week];
  if (Object.hasOwn(directions, filter)) $("report-track").value = filter;
  loadDraft();
  $("report-dialog").showModal();
});
$("close-report").addEventListener("click", () => $("report-dialog").close());
$("report-track").addEventListener("change", loadDraft);
$("report-form").addEventListener("input", (event) => {
  if (!Object.values(reportFields).includes(event.target.id)) return;
  const draft = getReport();
  state.drafts[`${reportWeek}/${draft.track}`] =
    Object.fromEntries(Object.keys(reportFields).map((key) => [key, draft[key]]));
  save();
  if (!storageAvailable) setStatus("report-status", "当前浏览器无法保存草稿，请先导出文件。", true);
});
$("report-form").addEventListener("submit", downloadReport);
$("copy-report").addEventListener("click", copyReport);
$("submit-report").addEventListener("click", copyReport);
$("choose-files").addEventListener("click", () => $("report-files").click());
$("report-files").addEventListener("change", importReports);
$("resources").append(...resourceList(Object.keys(resources)));
renderPlan();
window.addEventListener("hashchange", route);
route();
initializePublication();
