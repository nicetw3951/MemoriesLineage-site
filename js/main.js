const API_URL = "https://script.google.com/macros/s/AKfycbw9mAM_Br8ZlFn5CWL0E9Q3JSkHilINtl0R9-B-G_ipeGrUuoxVP0JWSwJ6X1b6oiXT/exec";

let commentInterval = null;
let currentQuestionId = null;
let currentServer = 1; // 1 = 一服, 2 = 二服
let currentTabIndex = null;
let currentTabBtn = null;

function toggleServer() {
  const prevList = (typeof LIST_BY_SERVER !== "undefined" && LIST_BY_SERVER[currentServer]) || List;
  const prevTitle = currentTabIndex !== null ? prevList[currentTabIndex] : null;

  currentServer = currentServer === 1 ? 2 : 1;
  const isServer2 = currentServer === 2;
  document.body.classList.toggle("server-2", isServer2);

  const toggleBtn = document.getElementById("serverToggleBtn");
  if (toggleBtn) {
    toggleBtn.innerText = isServer2 ? "🔄 切換至舊服" : "🔥 切換至新服";
    toggleBtn.title = isServer2 ? "目前：新服（點擊切換至舊服）" : "目前：舊服（點擊切換至新服）";
  }

  const activeList = (typeof LIST_BY_SERVER !== "undefined" && LIST_BY_SERVER[currentServer]) || List;
  document.querySelectorAll("#headerNav button[data-index]").forEach(btn => {
    const idx = Number(btn.dataset.index);
    if (activeList[idx] !== undefined) {
      btn.innerText = activeList[idx];
    }
  });

  if (currentTabIndex !== null) {
    let targetIndex = prevTitle ? activeList.indexOf(prevTitle) : currentTabIndex;
    if (targetIndex === -1 || activeList[targetIndex] === "待更新") {
      targetIndex = 0;
    }
    const targetBtn = document.querySelector(`#headerNav button[data-index="${targetIndex}"]`);
    showData(targetIndex, targetBtn);
  }
}

// 防 XSS 跳脫函式
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


function showData(index, btnElem) {
  const activeList = (typeof LIST_BY_SERVER !== "undefined" && LIST_BY_SERVER[currentServer]) || List;
  const title = activeList[index];
  const serverData = DATA_BY_SERVER[currentServer] || DATA_SERVER_1;
  const text = serverData[index];
  const content = document.getElementById('content');

  if (title === "疑難雜症") {
    openFaqModal();
    return;
  }

  if (title === "待更新") {
    alert(text);
    return;
  }

  currentTabIndex = index;
  currentTabBtn = btnElem || null;

  document.querySelectorAll(".header-nav button:not(.server-toggle-btn)").forEach(b => b.classList.remove("active"));
  if (btnElem) btnElem.classList.add("active");

  if (commentInterval) {
    clearInterval(commentInterval);
    commentInterval = null;
  }

  const serverBadge = currentServer === 2
    ? `<span class="server-badge is-server-2">新服</span> `
    : `<span class="server-badge">舊服</span> `;

  if (text === "__ONLINE_COMMENT__") {
    content.innerHTML = `
      <div class="content-box">
        <h2 class="h2-purple">${serverBadge}遊戲內容Q&A 問答板 (提問 / 回覆)</h2>
        <div style="margin-top:15px;">
          <input id="visitorName" placeholder="暱稱 (玩家)" style="width:250px; max-width:100%; padding:8px; margin-bottom:8px; border:1px solid #ccc; border-radius:4px;"><br>
          <textarea id="questionInput" style="width:100%; max-width:550px; height:60px; padding:8px; border:1px solid #ccc; border-radius:4px; resize:none;" placeholder="請輸入你的問題"></textarea><br>
          <button class="download-btn" onclick="sendQuestion()">發佈問題</button>
        </div>
        
        <div style="margin-top:20px; border-top:1px dashed #ccc; padding-top:15px;">
          <input id="answerName" placeholder="暱稱 (玩家)" style="width:250px; max-width:100%; padding:8px; margin-bottom:8px; border:1px solid #ccc; border-radius:4px;"><br>
          <textarea id="answerInput" style="width:100%; max-width:550px; height:60px; padding:8px; border:1px solid #ccc; border-radius:4px; resize:none;" placeholder="請輸入你的回答"></textarea><br>
          <button class="download-btn" onclick="sendAnswer()">發佈回答</button>
        </div>

        <div id="qaList" style="margin-top:25px;">載入問答紀錄中...</div>
      </div>
    `;
    loadQA();
    commentInterval = setInterval(loadQA, 10000);
    return;
  }

  if (text === "__WEAPON_SHOWCASE_S2__") {
    renderWeaponShowcaseS2(content, serverBadge, title);
    return;
  }

  if (text === "__SUBCLASS_SYSTEM__") {
    renderSubClassSystem(content, serverBadge, title);
    return;
  }

  content.innerHTML = `
    <div class="content-box">
      <div class="h2-purple" style="border-bottom:2px solid #ddd; padding-bottom:8px; margin-bottom:15px;">${serverBadge}${title}</div>
      <div style="margin-top: 1rem;">${text}</div>
    </div>
  `;
}

function getVisitorID() {
  let id = localStorage.getItem("visitor_id");
  if (!id || !id.includes("訪客")) {
    id = "訪客" + Math.random().toString(36).substring(2, 7);
    localStorage.setItem("visitor_id", id);
  }
  return id;
}

async function sendQuestion() {
  const visitor = document.getElementById("visitorName").value.trim() || getVisitorID();
  const question = document.getElementById("questionInput").value.trim();
  if (!question) return alert("請輸入問題");

  await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ visitor, question })
  });
  document.getElementById("questionInput").value = "";
  loadQA();
}

function prepareAnswer(qid) {
  currentQuestionId = qid;
  alert("你正在回答問題 ID: " + qid);
}

async function sendAnswer() {
  if (!currentQuestionId) return alert("請先點選下方【回答這個問題】按鈕選擇問題");
  const answerer = document.getElementById("answerName").value.trim() || "玩家";
  const answer = document.getElementById("answerInput").value.trim();
  if (!answer) return alert("請輸入回答");

  await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ answerer, answer, questionId: currentQuestionId })
  });
  document.getElementById("answerInput").value = "";
  loadQA();
}

async function loadQA() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const qaList = document.getElementById("qaList");
    if (!qaList) return;

    data.sort((a, b) => new Date(b.time) - new Date(a.time));

    qaList.innerHTML = data.map(item => {
      const answersHtml = (item.answers && item.answers.length > 0)
        ? item.answers.map(a => {
            let displayName = escapeHtml(a.answerer);
            let displayColor = "#333";
            if (a.answerer === "<懷舊GM>") {
              displayName = "GM";
              displayColor = "red";
            } else if (a.answerer === "GM") {
              displayName = "玩家";
            }

            return `
              <div style="margin-left:20px; margin-top:6px; padding:6px; background:#f5f5f5; border-radius:4px;">
                <b>${displayName} 回覆：</b>
                <span style="color:${displayColor};">${escapeHtml(a.answer)}</span>
                <small style="margin-left:10px; color:#888;">${new Date(a.time).toLocaleString()}</small>
              </div>
            `;
          }).join("")
        : `<div style="margin-left:20px; margin-top:5px; color:#999;"><i>尚未有人回覆</i></div>`;

      return `
        <div style="padding:12px; border-bottom:1px solid #eee; margin-bottom:8px;">
          <small style="color:#888;">${new Date(item.time).toLocaleString()}</small>
          <b style="color:#0056b3;"> ${escapeHtml(item.visitor)}</b> 問：<br>
          <div style="margin: 6px 0 6px 15px; color:#222; font-weight:500;">${escapeHtml(item.question)}</div>
          ${answersHtml}
          <div style="margin-top:8px;">
            <button class="download-btn" style="padding:4px 10px; font-size:0.85rem;" onclick="prepareAnswer('${escapeHtml(item.id)}')">回答這個問題</button>
          </div>
        </div>
      `;
    }).join("");
  } catch(err) {
    console.log("讀取Q&A失敗:", err);
  }
}

// ================= 二服武器介紹互動展示 =================
let currentWeaponTypeS2 = "ALL";

function renderWeaponShowcaseS2(content, serverBadge, title) {
  currentWeaponTypeS2 = "ALL";
  const weapons = typeof SERVER2_WEAPONS !== "undefined" ? SERVER2_WEAPONS : [];
  const types = [];
  const seen = new Set();
  weapons.forEach(w => {
    if (!seen.has(w.type)) {
      seen.add(w.type);
      types.push({ type: w.type, label: w.typeLabel });
    }
  });

  const typeButtonsHtml = [
    `<button class="weapon-filter-btn active" data-type="ALL" onclick="setWeaponTypeS2('ALL', this)">全部 (${weapons.length})</button>`,
    ...types.map(t => `<button class="weapon-filter-btn" data-type="${escapeHtml(t.type)}" onclick="setWeaponTypeS2('${escapeHtml(t.type)}', this)">${escapeHtml(t.label)}</button>`)
  ].join("");

  content.innerHTML = `
    <div class="content-box">
      <div class="h2-purple" style="border-bottom:2px solid #ddd; padding-bottom:8px; margin-bottom:15px;">${serverBadge} ${title}（資料庫樣本預覽）</div>
      <div class="weapon-toolbar">
        <input type="text" id="weaponSearchS2" class="weapon-search-input" placeholder="🔍 搜尋武器名稱..." oninput="filterWeaponsS2()">
        <select id="weaponClassS2" class="weapon-class-select" onchange="filterWeaponsS2()">
          <option value="ALL">全部職業</option>
          <option value="王族">王族</option>
          <option value="騎士">騎士</option>
          <option value="法師">法師</option>
          <option value="妖精">妖精</option>
          <option value="黑妖">黑妖</option>
          <option value="龍騎">龍騎</option>
          <option value="幻術">幻術</option>
        </select>
        <span id="weaponCountS2" class="weapon-count-label"></span>
      </div>
      <div class="weapon-filter-bar">${typeButtonsHtml}</div>
      <div id="weaponGridS2" class="weapon-grid"></div>
    </div>
  `;

  filterWeaponsS2();
}

function setWeaponTypeS2(type, btnElem) {
  currentWeaponTypeS2 = type;
  document.querySelectorAll(".weapon-filter-btn").forEach(b => b.classList.remove("active"));
  if (btnElem) btnElem.classList.add("active");
  filterWeaponsS2();
}

function filterWeaponsS2() {
  const weapons = typeof SERVER2_WEAPONS !== "undefined" ? SERVER2_WEAPONS : [];
  const keyword = (document.getElementById("weaponSearchS2")?.value || "").trim().toLowerCase();
  const cls = document.getElementById("weaponClassS2")?.value || "ALL";
  const grid = document.getElementById("weaponGridS2");
  const countEl = document.getElementById("weaponCountS2");
  if (!grid) return;

  const filtered = weapons.filter(w => {
    if (currentWeaponTypeS2 !== "ALL" && w.type !== currentWeaponTypeS2) return false;
    if (cls !== "ALL" && (!w.classes || !w.classes.includes(cls))) return false;
    if (keyword && !w.name.toLowerCase().includes(keyword)) return false;
    return true;
  });

  if (countEl) {
    countEl.textContent = `顯示 ${filtered.length} / ${weapons.length} 件`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="weapon-empty">找不到符合條件的武器</div>`;
    return;
  }

  grid.innerHTML = filtered.map(w => {
    const safeText = w.safe < 0 ? "不可強化" : `+${w.safe}`;
    const stats = [];
    if (w.hit) stats.push(`命中 ${w.hit > 0 ? "+" + w.hit : w.hit}`);
    if (w.dmg) stats.push(`額外傷害 ${w.dmg > 0 ? "+" + w.dmg : w.dmg}`);
    if (w.str) stats.push(`力量 ${w.str > 0 ? "+" + w.str : w.str}`);
    if (w.dex) stats.push(`敏捷 ${w.dex > 0 ? "+" + w.dex : w.dex}`);
    if (w.con) stats.push(`體質 ${w.con > 0 ? "+" + w.con : w.con}`);
    if (w.int) stats.push(`智力 ${w.int > 0 ? "+" + w.int : w.int}`);
    if (w.wis) stats.push(`精神 ${w.wis > 0 ? "+" + w.wis : w.wis}`);
    if (w.cha) stats.push(`魅力 ${w.cha > 0 ? "+" + w.cha : w.cha}`);
    if (w.hp) stats.push(`HP ${w.hp > 0 ? "+" + w.hp : w.hp}`);
    if (w.mp) stats.push(`MP ${w.mp > 0 ? "+" + w.mp : w.mp}`);
    if (w.hpr) stats.push(`回血 ${w.hpr > 0 ? "+" + w.hpr : w.hpr}`);
    if (w.mpr) stats.push(`回魔 ${w.mpr > 0 ? "+" + w.mpr : w.mpr}`);
    if (w.sp) stats.push(`魔攻 ${w.sp > 0 ? "+" + w.sp : w.sp}`);
    if (w.mr) stats.push(`魔防 ${w.mr > 0 ? "+" + w.mr : w.mr}`);
    if (w.crit) stats.push(`暴擊率 ${w.crit}%`);
    if (w.unbreakable) stats.push(`不會壞刀`);

    const skillsHtml = (w.skills && w.skills.length > 0)
      ? w.skills.map(sk => `<span class="weapon-stat-tag skill">✨ ${escapeHtml(sk)}</span>`).join("")
      : "";

    const statsHtml = (skillsHtml || stats.length > 0)
      ? skillsHtml + stats.map(s => `<span class="weapon-stat-tag">${escapeHtml(s)}</span>`).join("")
      : `<span class="weapon-stat-tag muted">無額外加成</span>`;

    const classesText = (w.classes && w.classes.length > 0) ? w.classes.join(" / ") : "無職業限制";

    return `
      <div class="weapon-card">
        <div class="weapon-card-header">
          <span class="weapon-name">${escapeHtml(w.name)}</span>
          <span class="weapon-type-badge">${escapeHtml(w.typeLabel)}</span>
        </div>
        <div class="weapon-core-stats">
          <span>⚔️ 攻擊：<b>${w.minDmg} / ${w.maxDmg}</b></span>
          <span>🛡️ 安定：<b>${safeText}</b></span>
        </div>
        <div class="weapon-classes">👤 職業：${escapeHtml(classesText)}</div>
        <div class="weapon-bonus-list">${statsHtml}</div>
      </div>
    `;
  }).join("");
}

let currentSubClassId = 1;

function renderSubClassSystem(content, serverBadge, title) {
  currentSubClassId = 1;
  const rules = typeof SUBCLASS_RULES !== "undefined" ? SUBCLASS_RULES : null;
  const classes = typeof SUBCLASS_CLASSES !== "undefined" ? SUBCLASS_CLASSES : [];

  const rulesHtml = rules ? `
    <div class="subclass-rules-section">
      <div class="subclass-section-title">【一、副職業系統基本規則】</div>
      <div class="subclass-rules-grid">
        <div class="subclass-rule-card">
          <h4>1. 學習上限（預設值，依 server_event 設定）</h4>
          <ul>${rules.limits.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div class="subclass-rule-card">
          <h4>2. 節點結構</h4>
          <ul>${rules.structure.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div class="subclass-rule-card">
          <h4>3. 消耗材料規則</h4>
          <table class="subclass-cost-table">
            <tbody>
              ${rules.materials.map(m => `<tr><th>${escapeHtml(m.tier)}</th><td>${escapeHtml(m.cost)}</td></tr>`).join("")}
            </tbody>
          </table>
          <p class="subclass-rule-note">※ ${escapeHtml(rules.materialNote)}</p>
        </div>
        <div class="subclass-rule-card">
          <h4>4. 主職共用與重置規則</h4>
          <ul>${rules.sharedAndReset.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
    </div>
  ` : "";

  const classTabsHtml = [
    `<button class="subclass-tab-btn active" data-cls="1" onclick="setSubClassTab(1, this)">王族</button>`,
    ...classes.filter(c => c.id !== 1).map(c => `<button class="subclass-tab-btn" data-cls="${c.id}" onclick="setSubClassTab(${c.id}, this)">${escapeHtml(c.name)}</button>`),
    `<button class="subclass-tab-btn" data-cls="ALL" onclick="setSubClassTab('ALL', this)">全部職業</button>`
  ].join("");

  content.innerHTML = `
    <div class="content-box">
      <div class="h2-purple" style="border-bottom:2px solid #ddd; padding-bottom:8px; margin-bottom:15px;">${serverBadge}${escapeHtml(title)}</div>
      ${rulesHtml}
      <div class="subclass-section-title" style="margin-top:20px;">【二、全職業技能點明細】</div>
      <div class="subclass-toolbar">
        <input type="text" id="subclassSearchInput" class="weapon-search-input" placeholder="🔍 搜尋節點名稱、效果或技能（如 減免、聖結界）..." oninput="filterSubClassNodes()">
        <select id="subclassTierFilter" class="weapon-class-select" onchange="filterSubClassNodes()">
          <option value="ALL">全部節點</option>
          <option value="AWAKENING">僅看覺醒點</option>
          <option value="MAJOR">僅看大點（被動／技能）</option>
        </select>
      </div>
      <div class="subclass-tab-bar">${classTabsHtml}</div>
      <div id="subclassListContainer"></div>
    </div>
  `;

  filterSubClassNodes();
}

function setSubClassTab(clsId, btnElem) {
  currentSubClassId = clsId;
  document.querySelectorAll(".subclass-tab-btn").forEach(b => b.classList.remove("active"));
  if (btnElem) btnElem.classList.add("active");
  filterSubClassNodes();
}

function filterSubClassNodes() {
  const classes = typeof SUBCLASS_CLASSES !== "undefined" ? SUBCLASS_CLASSES : [];
  const container = document.getElementById("subclassListContainer");
  if (!container) return;

  const keyword = (document.getElementById("subclassSearchInput")?.value || "").trim().toLowerCase();
  const tierFilter = document.getElementById("subclassTierFilter")?.value || "ALL";

  const targetClasses = currentSubClassId === "ALL"
    ? classes
    : classes.filter(c => c.id === currentSubClassId);

  const nodeNameById = {};
  classes.forEach(cls => {
    nodeNameById[String(cls.awakening.id)] = cls.awakening.name;
    cls.branches.forEach(b => {
      b.nodes.forEach(n => {
        nodeNameById[String(n.id)] = n.name;
      });
    });
  });

  const matchNode = (node, isAwakening) => {
    if (tierFilter === "AWAKENING" && !isAwakening) return false;
    if (tierFilter === "MAJOR" && !node.isMajor) return false;
    if (!keyword) return true;
    const preDisplay = nodeNameById[node.pre] || node.pre;
    const text = `${node.name} ${node.effect} ${preDisplay} ${node.cost} ${node.note || ""}`.toLowerCase();
    return text.includes(keyword);
  };

  const htmlParts = [];

  targetClasses.forEach(cls => {
    const showAwakening = matchNode(cls.awakening, true);
    const matchedBranches = cls.branches.map(b => ({
      label: b.label,
      nodes: b.nodes.filter(n => matchNode(n, false))
    })).filter(b => b.nodes.length > 0);

    if (!showAwakening && matchedBranches.length === 0) return;

    const awakeningHtml = showAwakening ? `
      <div class="subclass-awakening-card">
        <div class="subclass-node-top">
          <span class="subclass-badge awakening">★ 覺醒點</span>
          <strong class="subclass-node-name">${escapeHtml(cls.awakening.name)}</strong>
        </div>
        <div class="subclass-node-effect">${escapeHtml(cls.awakening.effect)}</div>
        <div class="subclass-node-meta">
          <span>前置：${escapeHtml(nodeNameById[cls.awakening.pre] || cls.awakening.pre)}</span>
          <span>材料：${escapeHtml(cls.awakening.cost)}</span>
        </div>
      </div>
    ` : "";

    const branchesHtml = matchedBranches.map(b => `
      <div class="subclass-branch-card">
        <div class="subclass-branch-title">▸ ${escapeHtml(b.label)}</div>
        <div class="subclass-node-list">
          ${b.nodes.map(n => {
            const badgeClass = n.isMajor ? (n.majorType === "passive" ? "major-passive" : "major-skill") : "minor";
            const badgeLabel = n.isMajor ? `★ ${n.tier}` : `${n.tier} 階`;
            const preDisplay = nodeNameById[n.pre] || n.pre;
            return `
              <div class="subclass-node-row ${n.isMajor ? "is-major" : ""}">
                <div class="subclass-node-top">
                  <span class="subclass-badge ${badgeClass}">${escapeHtml(badgeLabel)}</span>
                  <strong class="subclass-node-name">${escapeHtml(n.name)}</strong>
                </div>
                <div class="subclass-node-effect">${escapeHtml(n.effect)}</div>
                ${n.note ? `<div class="subclass-node-note">註：${escapeHtml(n.note)}</div>` : ""}
                <div class="subclass-node-meta">
                  <span>前置：${escapeHtml(preDisplay)}</span>
                  <span>材料：${escapeHtml(n.cost)}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `).join("");

    htmlParts.push(`
      <section class="subclass-class-block">
        <div class="subclass-class-header">
          <span>${escapeHtml(cls.name)}</span>
        </div>
        ${awakeningHtml}
        <div class="subclass-branch-grid">${branchesHtml}</div>
      </section>
    `);
  });

  container.innerHTML = htmlParts.length > 0
    ? htmlParts.join("")
    : `<div class="weapon-empty">找不到符合條件的副職業技能節點</div>`;
}

// ================= 彈窗與遮罩控制函式 (防阻擋) =================
