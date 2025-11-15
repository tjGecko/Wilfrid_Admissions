const allCourses = [
  {
    course_code: "CP104",
    title: "Introduction to Programming",
    credits: 0.5,
    prerequisites: "None",
    exclusions: "CP103",
    url: "https://academic-calendar.wlu.ca/course.php?c=76411&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP164",
    title: "Data Structures I",
    credits: 0.5,
    prerequisites: "CP104",
    exclusions: "CP114",
    url: "https://academic-calendar.wlu.ca/course.php?c=76412&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP213",
    title: "Introduction to Object-Oriented Programming",
    credits: 0.5,
    prerequisites: "CP164 (or CP114)",
    url: "https://academic-calendar.wlu.ca/course.php?c=76414&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP214",
    title: "Discrete Structures for Computer Science",
    credits: 0.5,
    prerequisites: "None listed",
    url: "https://academic-calendar.wlu.ca/course.php?c=76461&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP216",
    title: "Introduction to Microprocessors",
    credits: 0.5,
    prerequisites: "CP102, CP103 (or CP120/CP120) and CP104 (or CP114)",
    url: "https://academic-calendar.wlu.ca/course.php?c=76415&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP220",
    title: "Digital Electronics",
    credits: 0.5,
    prerequisites: "None listed",
    url: "https://academic-calendar.wlu.ca/course.php?c=76413&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP264",
    title: "Data Structures II",
    credits: 0.5,
    prerequisites: "CP164",
    url: "https://academic-calendar.wlu.ca/course.php?c=76451&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP312",
    title: "Algorithm Design and Analysis I",
    credits: 0.5,
    prerequisites: "CP214 and CP264",
    url: "https://academic-calendar.wlu.ca/course.php?c=76416&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP317",
    title: "Software Engineering",
    credits: 0.5,
    prerequisites: "CP213",
    url: "https://academic-calendar.wlu.ca/course.php?c=76419&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP363",
    title: "Database I",
    credits: 0.5,
    prerequisites: "CP264",
    url: "https://academic-calendar.wlu.ca/course.php?c=76420&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP372",
    title: "Computer Networks",
    credits: 0.5,
    prerequisites: "CP264",
    url: "https://academic-calendar.wlu.ca/course.php?c=76422&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "CP386",
    title: "Operating Systems",
    credits: 0.5,
    prerequisites: "CP316",
    url: "https://academic-calendar.wlu.ca/course.php?c=76431&cal=1&d=3118&s=1152&y=92",
  },
  {
    course_code: "MA102",
    title: "Introduction to Functions and Differential Calculus",
    credits: 0.5,
    prerequisites:
      "Completion of Calculus Preparation Evaluation (CPE) and 12U Advanced Functions",
    exclusions: "MA100, MA101, MA103, MA110*, MA129",
    url: "https://academic-calendar.wlu.ca/course.php?c=76528&cal=1&d=3120&s=1152&y=92",
  },
  {
    course_code: "MA103",
    title: "Calculus I",
    credits: 0.5,
    prerequisites:
      "One of (MA102); or (minimum 75% on CPE and one of MA100, MA129, Grade 12 Calculus); or (registration in Laurier internal BBA double degree program)",
    exclusions: "MA101, MA110*",
    url: "https://academic-calendar.wlu.ca/course.php?c=76526&cal=1&d=3120&s=1152&y=92",
  },
  {
    course_code: "MA122",
    title: "Introductory Linear Algebra",
    credits: 0.5,
    prerequisites: "None",
    exclusions: "MA123",
    url: "https://academic-calendar.wlu.ca/course.php?c=76530&cal=1&d=3120&s=1152&y=92",
  },
  {
    course_code: "MA123",
    title: "Introductory Linear Algebra with Applications",
    credits: 0.5,
    prerequisites: "None",
    exclusions: "MA122",
    url: "https://academic-calendar.wlu.ca/course.php?c=76599&cal=1&d=3120&s=1152&y=92",
  },
  {
    course_code: "PS101",
    title: "Introduction to Psychology I",
    credits: 0.5,
    prerequisites: "None",
    exclusions: "PS100*",
    url: "https://academic-calendar.wlu.ca/course.php?c=76226&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS102",
    title: "Introduction to Psychology II",
    credits: 0.5,
    prerequisites: "None",
    exclusions: "PS100*",
    url: "https://academic-calendar.wlu.ca/course.php?c=76276&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS260",
    title: "Introduction to Cognitive Psychology",
    credits: 0.5,
    prerequisites: "PS101 or PS102",
    url: "https://academic-calendar.wlu.ca/course.php?c=76229&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS262",
    title: "Introduction to Perception",
    credits: 0.5,
    prerequisites: "PS101 or PS102",
    url: "https://academic-calendar.wlu.ca/course.php?c=76231&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS263",
    title: "Behavioural Neuroscience",
    credits: 0.5,
    prerequisites: "PS101 or PS102",
    url: "https://academic-calendar.wlu.ca/course.php?c=76232&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS270",
    title: "Social Psychology",
    credits: 0.5,
    prerequisites: "PS101 or PS102",
    url: "https://academic-calendar.wlu.ca/course.php?c=76234&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS275",
    title: "Introduction to Developmental Psychology: Infancy and Childhood",
    credits: 0.5,
    prerequisites: "PS101 or PS102",
    url: "https://academic-calendar.wlu.ca/course.php?c=76237&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS276",
    title: "Introduction to Developmental Psychology: Adolescence and Young Adulthood",
    credits: 0.5,
    prerequisites: "PS101 or PS102",
    url: "https://academic-calendar.wlu.ca/course.php?c=76238&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS295",
    title: "Introduction to Research Methods",
    credits: 0.5,
    prerequisites: "PS101 or PS102",
    url: "https://academic-calendar.wlu.ca/course.php?c=76246&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS296",
    title: "Introduction to Statistics",
    credits: 0.5,
    prerequisites: "PS101 or PS102",
    url: "https://academic-calendar.wlu.ca/course.php?c=76247&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS367",
    title: "Research in Cognitive Neuroscience",
    credits: 0.5,
    prerequisites: "PS260, PS263, PS295",
    url: "https://academic-calendar.wlu.ca/course.php?c=76280&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS394",
    title: "Linear Models",
    credits: 0.5,
    prerequisites: "PS296",
    url: "https://academic-calendar.wlu.ca/course.php?c=76261&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS395",
    title: "Analysis of Variance",
    credits: 0.5,
    prerequisites: "PS296",
    url: "https://academic-calendar.wlu.ca/course.php?c=76260&cal=1&d=3115&s=1152&y=92",
  },
  {
    course_code: "PS467",
    title: "Seminar in Cognitive Neuroscience",
    credits: 0.5,
    prerequisites: "PS360 or PS362 or PS363 or PS367",
    url: "https://academic-calendar.wlu.ca/course.php?c=76281&cal=1&d=3115&s=1152&y=92",
  },
];

const svg = d3.select("#course-graph");
const tooltip = document.getElementById("tooltip");
const container = document.getElementById("graph-container");

const colors = {
  CP: "#58c5ff",
  PS: "#ffae7a",
  MA: "#c495ff",
  default: "#9fc0ff",
};

const placeholderTitle = "Additional supporting course";

const nodes = new Map();
const edges = [];
const prereqMap = new Map();
const adjacency = new Map();

const prereqRegex = /[A-Z]{2,4}\d{2,3}/g;

const normalize = (code) => code.trim().toUpperCase();

function ensureNode(course) {
  const code = normalize(course.course_code);
  if (!nodes.has(code)) {
    nodes.set(code, {
      code,
      title: course.title || placeholderTitle,
      url: course.url || null,
      source: course.url ? "catalog" : "inferred",
    });
  }
  return nodes.get(code);
}

allCourses.forEach((course) => {
  const code = normalize(course.course_code);
  ensureNode(course);
  const prereqString = course.prerequisites || "";
  const matches = prereqString.match(prereqRegex) || [];
  const cleanMatches = matches.map(normalize);

  prereqMap.set(code, cleanMatches);

  cleanMatches.forEach((prereqCode) => {
    if (!nodes.has(prereqCode)) {
      ensureNode({ course_code: prereqCode, title: placeholderTitle });
    }
    edges.push({ source: prereqCode, target: code });
  });
});

document.getElementById("course-count").textContent = nodes.size;
document.getElementById("edge-count").textContent = edges.length;

nodes.forEach((_, code) => {
  if (!prereqMap.has(code)) {
    prereqMap.set(code, []);
  }
  adjacency.set(code, { prereqs: new Set(), dependents: new Set() });
});

edges.forEach((edge) => {
  const source = normalize(edge.source);
  const target = normalize(edge.target);
  if (!adjacency.has(source)) {
    adjacency.set(source, { prereqs: new Set(), dependents: new Set() });
  }
  if (!adjacency.has(target)) {
    adjacency.set(target, { prereqs: new Set(), dependents: new Set() });
  }
  adjacency.get(target).prereqs.add(source);
  adjacency.get(source).dependents.add(target);
});

const levelCache = new Map();

const prefixOrder = ["MA", "CP", "PS"];

function computeLevel(code, stack = new Set()) {
  if (levelCache.has(code)) return levelCache.get(code);
  if (stack.has(code)) return 0;
  stack.add(code);
  const prereqs = prereqMap.get(code) || [];
  if (prereqs.length === 0) {
    levelCache.set(code, 0);
    stack.delete(code);
    return 0;
  }
  const level = Math.max(...prereqs.map((p) => computeLevel(p, stack)), 0) + 1;
  levelCache.set(code, level);
  stack.delete(code);
  return level;
}

nodes.forEach((_, code) => computeLevel(code));

function groupByLevel() {
  const groups = new Map();
  nodes.forEach((node, code) => {
    const level = levelCache.get(code) ?? 0;
    if (!groups.has(level)) groups.set(level, []);
    groups.get(level).push(node);
  });
  groups.forEach((list) =>
    list.sort((a, b) => {
      const aPrefix = prefixOrder.find((prefix) => a.code.startsWith(prefix));
      const bPrefix = prefixOrder.find((prefix) => b.code.startsWith(prefix));
      const aRank = aPrefix ? prefixOrder.indexOf(aPrefix) : Number.MAX_SAFE_INTEGER;
      const bRank = bPrefix ? prefixOrder.indexOf(bPrefix) : Number.MAX_SAFE_INTEGER;
      if (aRank === bRank) return a.code.localeCompare(b.code);
      return aRank - bRank;
    })
  );
  return groups;
}

const margin = { top: 40, right: 80, bottom: 40, left: 80 };
const nodeSize = { width: 130, height: 44 };

let nodeSelection;
let linkSelection;

function layoutGraph() {
  const width = container.clientWidth;
  const height = Math.max(container.clientHeight, 560);
  const groups = groupByLevel();
  const sortedLevels = Array.from(groups.keys()).sort((a, b) => a - b);
  const levelCount = sortedLevels.length || 1;

  const usableWidth = width - margin.left - margin.right;
  const usableHeight = Math.max(height - margin.top - margin.bottom, 300);
  const horizontalGap = levelCount === 1 ? 0 : usableWidth / (levelCount - 1);

  const levelPositions = new Map();

  sortedLevels.forEach((level, levelIndex) => {
    const group = groups.get(level);
    const verticalGap = usableHeight / (group.length + 1);
    group.forEach((node, nodeIndex) => {
      const x = margin.left + levelIndex * horizontalGap;
      const y = margin.top + (nodeIndex + 1) * verticalGap;
      levelPositions.set(node.code, { x, y });
    });
  });

  return { width, height, positions: levelPositions };
}

function render() {
  const { width, height, positions } = layoutGraph();

  svg.attr("viewBox", `0 0 ${width} ${height}`);
  svg.selectAll("*").remove();

  const defs = svg.append("defs");
  const gradient = defs
    .append("linearGradient")
    .attr("id", "edgeGradient")
    .attr("x1", "0%")
    .attr("y1", "0%")
    .attr("x2", "100%")
    .attr("y2", "0%");

  gradient.append("stop").attr("offset", "0%").attr("stop-color", colors.MA);
  gradient.append("stop").attr("offset", "45%").attr("stop-color", colors.CP);
  gradient.append("stop").attr("offset", "100%").attr("stop-color", colors.PS);

  defs
    .append("marker")
    .attr("id", "arrowhead")
    .attr("viewBox", "0 0 10 10")
    .attr("refX", 10)
    .attr("refY", 5)
    .attr("markerWidth", 8)
    .attr("markerHeight", 8)
    .attr("orient", "auto-start-reverse")
    .append("path")
    .attr("d", "M 0 0 L 10 5 L 0 10 z")
    .attr("fill", colors.CP);

  const linkGroup = svg.append("g").attr("class", "links");

  linkSelection = linkGroup
    .selectAll("path")
    .data(edges, (d) => `${d.source}-${d.target}`)
    .join("path")
    .attr("class", "link")
    .attr("d", (d) => curvePath(positions.get(normalize(d.source)), positions.get(normalize(d.target))))
    .attr("marker-end", "url(#arrowhead)");

  nodeSelection = svg
    .append("g")
    .attr("class", "nodes")
    .selectAll("g.node")
    .data(Array.from(nodes.values()))
    .join("g")
    .attr("class", (d) => `node ${d.source === "inferred" ? "placeholder" : ""}`)
    .attr("transform", (d) => {
      const pos = positions.get(d.code);
      return `translate(${pos.x - nodeSize.width / 2}, ${pos.y - nodeSize.height / 2})`;
    })
    .on("mouseenter", (event, d) => {
      showTooltip(event, d);
      highlightConnections(d.code);
    })
    .on("mousemove", (event, d) => showTooltip(event, d))
    .on("mouseleave", () => {
      hideTooltip();
      clearHighlights();
    })
    .on("click", (_, d) => {
      if (d.url) {
        window.open(d.url, "_blank");
      }
    });

  nodeSelection
    .append("rect")
    .attr("width", nodeSize.width)
    .attr("height", nodeSize.height)
    .attr("fill", (d) => getNodeFill(d.code));

  nodeSelection
    .append("text")
    .attr("x", nodeSize.width / 2)
    .attr("y", nodeSize.height / 2 + 4)
    .attr("text-anchor", "middle")
    .text((d) => d.code);
}

function getNodeFill(code) {
  if (code.startsWith("CP")) return "rgba(88, 197, 255, 0.18)";
  if (code.startsWith("PS")) return "rgba(255, 174, 122, 0.2)";
  if (code.startsWith("MA")) return "rgba(196, 149, 255, 0.18)";
  return "rgba(255, 255, 255, 0.08)";
}

function curvePath(source, target) {
  if (!source || !target) return "";
  const midX = (source.x + target.x) / 2;
  return `M${source.x},${source.y} C ${midX},${source.y} ${midX},${target.y} ${target.x},${target.y}`;
}

function showTooltip(event, node) {
  tooltip.textContent = node.title;
  tooltip.setAttribute("aria-hidden", "false");
  const { offsetWidth, offsetHeight } = tooltip;
  const margin = 12;
  let left = event.clientX - offsetWidth / 2;
  let top = event.clientY - offsetHeight - 18;

  if (left < margin) left = margin;
  if (left + offsetWidth + margin > window.innerWidth)
    left = window.innerWidth - offsetWidth - margin;
  if (top < margin) top = event.clientY + 18;
  if (top + offsetHeight + margin > window.innerHeight)
    top = window.innerHeight - offsetHeight - margin;

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function hideTooltip() {
  tooltip.setAttribute("aria-hidden", "true");
}

function highlightConnections(code) {
  if (!nodeSelection || !linkSelection) return;
  const relatedNodes = new Set([code]);
  const data = adjacency.get(code);
  if (data) {
    data.prereqs.forEach((c) => relatedNodes.add(c));
    data.dependents.forEach((c) => relatedNodes.add(c));
  }

  nodeSelection.classed("dimmed", (d) => !relatedNodes.has(d.code));
  linkSelection
    .classed("active", (d) => d.source === code || d.target === code)
    .classed("dimmed", (d) => d.source !== code && d.target !== code);
}

function clearHighlights() {
  if (!nodeSelection || !linkSelection) return;
  nodeSelection.classed("dimmed", false);
  linkSelection.classed("active", false).classed("dimmed", false);
}

function debounce(fn, delay = 200) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(null, args), delay);
  };
}

render();
window.addEventListener("resize", debounce(render, 200));
