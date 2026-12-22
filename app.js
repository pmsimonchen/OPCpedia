/* ============================================================
   OPC 信息聚合平台 · 数据与应用逻辑
   数据基于公开资料整理，效力以官方发布为准。
   ============================================================ */

/* ---------- 1. 数据层 ---------- */

const POLICIES = (window.POLICIES_DATA || []).map(p => ({ ...p, amount: p.amountText || '—', amountNum: p.amount || 0 }));

const ARTICLE_URL = 'https://mp.weixin.qq.com/s/DzNI32dN9YCEXMhxY04Y-g';
const COMMUNITIES = (window.COMMUNITIES_DATA || []).map(c => {
  const service = c.service || '';
  let type = '综合型社区';
  if (/跨境|出海|国际|海外/.test(service)) type = '跨境出海型';
  else if (/基金|投资|融资|创投|天使|直投/.test(service)) type = '投融资型';
  else if (/短剧|影视|文创|动漫|游戏|数字人|直播/.test(service)) type = '数字文创型';
  else if (/算力券|模型券|Token|语料券|算力/.test(service)) type = '算力驱动型';
  else if (/免租|免费工位|零成本|低成本|房租减免/.test(service)) type = '低成本孵化型';
  const tags = (c.tags && c.tags.length) ? c.tags : [type.replace('型', '')];
  return {
    ...c,
    city: c.city || c.province,
    region: c.province,
    type,
    tags,
    features: service.split(/[；;]/).map(x => x.trim()).filter(Boolean).slice(0, 8),
    desc: service,
    sourceName: c.sourceName || '全国OPC社区大全（萌叔Simon）',
    source: c.source || ARTICLE_URL,
  };
});

const STATS = [
  { num: POLICIES.length, unit: '条', label: '聚合政策' },
  { num: COMMUNITIES.length, unit: '家', label: 'OPC 社区' },
  { num: new Set(COMMUNITIES.map(c => c.city)).size, unit: '座', label: '覆盖城市' },
  { num: 156, unit: '个', label: '优质项目' },
  { num: 26, unit: '场', label: '赛事活动' },
  { num: 12, unit: '类', label: '支持工具' },
];

const CITIES = [
  { name: '杭州', region: '浙江', policies: 42, communities: 100, level: 'hot', tags: '算力券 · Token券 · 场景清单' },
  { name: '北京', region: '北京', policies: 35, communities: 11, level: 'hot', tags: 'OPC券 · 订单拆解 · 亦庄' },
  { name: '上海', region: '上海', policies: 38, communities: 26, level: 'hot', tags: '超级个体 · 临港 · 张江' },
  { name: '苏州', region: '江苏', policies: 71, communities: 29, level: 'hot', tags: '一站式平台 · 政策库' },
  { name: '成都', region: '四川', policies: 13, communities: 10, level: 'warm', tags: '13条措施 · 最高2500万' },
  { name: '深圳', region: '广东', policies: 24, communities: 12, level: 'warm', tags: '万平社区 · 4×10计划' },
  { name: '青岛', region: '山东', policies: 18, communities: 15, level: 'warm', tags: '算力券 · AIGC场景' },
  { name: '海南', region: '海南', policies: 16, communities: 10, level: 'warm', tags: '一核两极 · 最高800万' },
  { name: '厦门', region: '福建', policies: 12, communities: 8, level: 'warm', tags: '五位一体 · 公共服务平台' },
  { name: '宁波', region: '浙江', policies: 11, communities: 7, level: 'mid', tags: '滨海创业之都' },
  { name: '邯郸', region: '河北', policies: 9, communities: 6, level: 'mid', tags: '独立备案 · 订单撮合' },
  { name: '扬州', region: '江苏', policies: 14, communities: 18, level: 'mid', tags: '四券 · 18个社区' },
];

const PROJECTS = [
  { name: 'AI 武侠短片《信》工作室', track: 'AIGC 内容', city: '北京', stage: '已落地', desc: '13 分钟 AI 武侠短片入围可灵 AI 全球新影像创作大赛十强，于戛纳国际电视节展映。', needs: ['人才住房补贴', '社区孵化'] },
  { name: '智能审计系统', track: '智能体开发', city: '邯郸', stage: '已接单', desc: '基于平台技术资源研发，实现审计报告秒级生成，大幅压缩人工耗时。', needs: ['算力资源', '订单对接'] },
  { name: '工业设备预测性维护方案', track: '工业 AI', city: '苏州', stage: '内测中', desc: '通过数据和 AI 模型预测设备零件更换时点，解决大厂看不上、维修公司干不了的缝隙市场。', needs: ['场景验证', '数据供给'] },
  { name: 'AI 短剧出海工作流', track: 'AIGC 内容', city: '杭州', stage: '已营收', desc: '基于海外真实营收数据选题，配套生产级 SaaS 建站与全球收款方法论。', needs: ['出海服务', '算力券'] },
  { name: '具身智能教育套件', track: 'AI 硬件', city: '南京', stage: '原型阶段', desc: '面向 AI4S 与教育场景的具身智能开发套件，依托社区实验室完成原型验证。', needs: ['中试验证', '种子资金'] },
  { name: '智能体技能管理平台', track: '智能体开发', city: '杭州', stage: '内测中', desc: '扫描并集中管理散落在 Codex / Claude / Cursor 的本地技能文件，提供搜索、筛选与快照。', needs: ['模型券', '用户场景'] },
];

const EVENTS = [
  { name: '2026 全球超级个体（OPC 3.0）创新创业大赛', organizer: 'GEC  Academy', tracks: '自由赛道 / 企业命题 Bounty', deadline: '报名进行中', prizes: '一等奖 10000 元 + 投资孵化对接', status: '报名中', city: '全国', source: 'http://opc.gecacademy.cn/' },
  { name: 'OPC 超级个体创新创业大赛（上海）', organizer: '上海市经信委 / 徐汇区 / 临港集团等', tracks: 'AI软件 / AIGC内容 / AI硬件设计', deadline: '2027-01-10', prizes: '60 个总决赛席位，一等奖 5 万元', status: '报名中', city: '上海', source: 'https://www.cet.com.cn/cms/show-10681173.html' },
  { name: '首届"创梦杯"OPC 创新创业大赛', organizer: '海口国家高新区 / 海南师范大学 / OPC中国', tracks: '学生组 / 社会组', deadline: '已结束', prizes: '60 个项目晋级线下路演', status: '已结束', city: '海南', source: 'https://www.opcchina.ai/?page_id=4025&user=1' },
  { name: '第十五届中国创新创业大赛"AI+OPC"专业赛', organizer: '科技部火炬中心 / 杭州', tracks: 'AI 创新应用', deadline: '已结束', prizes: '算力代奖金 + 场景清单对接', status: '已结束', city: '杭州', source: 'https://tidenews.com.cn/news.html?id=3635278' },
  { name: '2026 CDIC 昌平数字经济科创大赛 · OPC 种子赛道', organizer: '北京市昌平区', tracks: 'OPC 种子赛道', deadline: '项目招募中', prizes: '总奖金超 400 万元 + 千万级投资基金', status: '报名中', city: '北京', source: 'https://caijing.chinadaily.com.cn/a/202606/22/WS6a38fc8ca310d709c2fb96ba.html' },
  { name: '苏州 OPC 大赛', organizer: '苏州市', tracks: '人工智能 OPC 创新', deadline: '已结束', prizes: '奖金池 200 万元', status: '已结束', city: '苏州', source: 'https://suzhouopc.com/' },
  { name: 'iCAN 2026 全国总决赛 · 北京亦庄 OPC 超级派', organizer: '北京经开区', tracks: 'AI 创新', deadline: '已结束', prizes: 'OPC 券 + 社区全周期孵化', status: '已结束', city: '北京', source: 'https://www.beijing.gov.cn/ywdt/gzdt/202612/t20261203_4965073.html' },
];

// 真实赛事：全国 26 场 OPC 相关赛事（结构化自 competitions-data.js）
const COMPETITIONS = (window.COMPETITIONS_DATA || []).map((c, i) => ({ ...c, rank: c.rank || i + 1 }));

// 真实资讯：来自 ima 知识库「OPC实验室」的 OPC 热点摘要周报
const WEEKLY_NEWS = (window.NEWS_DATA || []).map(n => ({
  id: n.id,
  week: n.week || '',
  date: n.date || n.orgDate || '',
  period: n.period || '',
  title: n.title || '',
  overview: n.overview || '',
  highlights: n.highlights || [],
  dataPoints: n.dataPoints || [],
  keywords: n.keywords || '',
  sourceUrl: n.sourceUrl || '',
  sourceName: n.sourceName || 'ima知识库·OPC实验室',
  isWeekly: true
}));

const NEWS = [
  { date: '2026-12-08', type: '城市实践', title: '邯郸经开 π·OPC 生态服务平台完成 ICP 备案，成为河北首个独立运营 OPC 平台', desc: '整合算力、模型、数据、工具、订单、政策六大资源，首批发布 9 个政企 AI 场景订单总金额超 130 万元。', source: 'https://kjt.hebei.gov.cn/hebkj/xwzx15/sxkj/hd5/2026120815201433418/index.html' },
  { date: '2026-10-19', type: '城市实践', title: '青岛老城接住"一人公司"：市南区发布 13 方面政策清单', desc: '专属算力券单主体最高 20 万元，每年开放不少于 50 个 AIGC 视频需求，设立 OPC 创业者服务驿站。', source: 'https://www.qingdao.gov.cn/ywdt/qsdt/202610/t20261019_10756114.shtml' },
  { date: '2026-09-20', type: '行业洞察', title: 'WAIC 发布《2026 中国 OPC 深度洞察报告》：超八成团队有试用用户', desc: '报告指出仅约三分之一 OPC 团队拿到付费收入，资金、场景与订单是主要瓶颈。', source: 'https://tidenews.com.cn/news.html?id=3635278' },
  { date: '2026-08-26', type: '城市实践', title: '厦门 OPC 公共服务平台（测试版）正式发布', desc: '以官网为统一入口，构建动态资讯、社区服务、产品工具、数据资源、普惠算力、场景供需六大核心功能。', source: 'https://xmtorch.xm.gov.cn/gxqdt_82627/mtjj/82690/202608/t20260826_3014335.html' },
  { date: '2026-06-22', type: '城市实践', title: '昌平"全生态陪伴式创业"让 OPC 超级个体不再孤军奋战', desc: '组建导师团、发布央企需求清单、以揭榜挂帅和场景券匹配项目订单，设 OPC 种子赛道。', source: 'https://caijing.chinadaily.com.cn/a/202606/22/WS6a38fc8ca310d709c2fb96ba.html' },
  // 官方媒体报道新闻（浏览器直载，按日期倒序）
  ...(window.NEWS_MEDIA_DATA || []).map(n => ({ ...n, isMedia: true })),
];

const OPPORTUNITIES = [
  { title: '文旅宣传 AIGC 视频需求', meta: '青岛市市南区 · 每年不少于 50 个', tag: 'AIGC视频' },
  { title: '政企 AI 应用场景订单（首批 9 个）', meta: '邯郸经开区 · 总额超 130 万元', tag: '场景订单' },
  { title: '企业命题 Bounty（智能体开发）', meta: '全球 OPC 3.0 大赛 · 可获商单/实习', tag: 'Bounty' },
  { title: '大订单原子化拆解任务', meta: '北京亦庄 · 提供信用背书与交付兜底', tag: '任务拆解' },
  { title: '央企 / 重点产业需求清单', meta: '北京昌平 · 揭榜挂帅 + 场景券', tag: '揭榜挂帅' },
];

/* ---------- 2. 工具函数 ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function toast(msg) {
  let el = document.createElement('div');
  el.textContent = msg;
  Object.assign(el.style, {
    position: 'fixed', left: '50%', top: '86px', transform: 'translateX(-50%)', zIndex: 300,
    background: 'rgba(11,27,52,.94)', color: '#fff', padding: '11px 20px', borderRadius: '10px',
    fontSize: '13px', boxShadow: '0 10px 30px rgba(0,0,0,.25)', transition: 'opacity .3s'
  });
  document.body.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 2600);
}

function unique(arr) { return [...new Set(arr.filter(Boolean))]; }

// 将混合格式日期（如「2026年上半年」「2026年8月上旬」「2026-12-11成文」）规范化为可比较的 YYYY-MM-DD
function dateKey(p) {
  const s = String(p.date || p.dateRaw || '');
  let m = s.match(/(20\d{2})-(\d{1,2})-(\d{1,2})/);
  if (m) return `${m[1]}-${String(m[2]).padStart(2,'0')}-${String(m[3]).padStart(2,'0')}`;
  m = s.match(/(20\d{2})年(\d{1,2})月(\d{1,2})日/);
  if (m) return `${m[1]}-${String(m[2]).padStart(2,'0')}-${String(m[3]).padStart(2,'0')}`;
  m = s.match(/(20\d{2})年(\d{1,2})月/);
  if (m) return `${m[1]}-${String(m[2]).padStart(2,'0')}-15`;
  m = s.match(/(20\d{2})年上半年/);
  if (m) return `${m[1]}-06-30`;
  m = s.match(/(20\d{2})年下半年/);
  if (m) return `${m[1]}-12-31`;
  m = s.match(/(20\d{2})/);
  if (m) return `${m[1]}-01-01`;
  return '';
}
const byDateDesc = (a, b) => dateKey(b).localeCompare(dateKey(a));

/* ---------- 3. 渲染：数据看板 / 城市 ---------- */
function renderStats() {
  $('#stats').innerHTML = STATS.map(s => `
    <div class="stat"><div class="stat-num">${s.num}<small>${s.unit}</small></div><div class="stat-label">${s.label}</div></div>
  `).join('');
  const h = $('#policyCountDescHome'); if (h) h.textContent = POLICIES.length;
  const a = $('#policyCountDescAll'); if (a) a.textContent = POLICIES.length;
}

function renderLatestPolicies() {
  const latest = [...POLICIES]
    .sort(byDateDesc)
    .slice(0, 6);
  $('#latestPolicyList').innerHTML = latest.map(p => {
    const regionText = [p.region, p.city].filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).join(' · ') || '全国';
    return `
    <div class="card" data-id="${p.id}">
      <div class="card-top">
        <div class="card-tags">
          <span class="tag purple">${esc(CAT_LABEL[p.category]||p.category)}</span>
          ${p.tags.slice(0,2).map((t,i) => `<span class="tag ${['','cyan','green'][i%3]}">${esc(t)}</span>`).join('')}
        </div>
        <span class="status ${esc(p.status)}">${esc(p.status)}</span>
      </div>
      <h3>${esc(p.name)}</h3>
      ${p.amount !== '—' ? `<div class="card-highlight">✦ 支持额度：${esc(p.amount)}</div>` : ''}
      <div class="card-meta">
        <span>${esc(regionText)} · ${esc(p.date)}</span>
        <span class="card-link">查看全文 →</span>
      </div>
    </div>`;
  }).join('');
  $$('#latestPolicyList .card').forEach(c => c.addEventListener('click', () => openPolicy(c.dataset.id)));
}

function renderCities(filterText = '') {
  const kw = filterText.trim().toLowerCase();
  // 基于真实政策数据按省份统计
  const stat = {};
  POLICIES.forEach(p => {
    const key = p.region || p.city;
    if (!key) return;
    if (!stat[key]) stat[key] = { name: key, region: key, policies: 0, communities: 0, level: 'mid', tags: '' };
    stat[key].policies++;
  });
  const hotCities = ['北京','上海','广东','浙江','江苏','四川','海南','山东'];
  const cityList = Object.values(stat)
    .map(c => ({ ...c, level: hotCities.includes(c.name) ? 'hot' : (c.policies >= 4 ? 'warm' : 'mid'), tags: `政策 ${c.policies} 条` }))
    .sort((a,b) => b.policies - a.policies)
    .slice(0, 16);
  const list = cityList.filter(c => !kw || (c.name + c.region + c.tags).toLowerCase().includes(kw));
  $('#cityMap').innerHTML = list.length ? list.map(c => `
    <button class="city-card ${c.level}" data-city="${esc(c.name)}">
      <h3>${esc(c.name)}</h3>
      <div class="city-meta">${esc(c.tags)}</div>
      <div class="city-nums"><span><b>${c.policies}</b> 条政策</span></div>
    </button>
  `).join('') : '<div class="empty">未找到相关地区</div>';

  $$('.city-card').forEach(card => card.addEventListener('click', () => {
    const city = card.dataset.city;
    $('#fRegion').value = city;
    policyPage = 1; renderPolicies();
    $('#policy').scrollIntoView({ behavior: 'smooth' });
    toast(`已筛选「${city}」的政策，共 ${getFilteredPolicies().length} 条`);
  }));
}

/* ---------- 4. 渲染：政策库 ---------- */
const PAGE_SIZE = 12;
let policyPage = 1;
let filteredCache = [];

const CAT_LABEL = { central: '中央政策', local: '地方专项', indiv: '个体经济' };

function initPolicyFilters() {
  const cats = unique(POLICIES.map(p => p.category));
  const regions = unique(POLICIES.map(p => p.region)).filter(Boolean).sort((a,b)=>a.localeCompare(b,'zh'));
  const types = unique(POLICIES.map(p => p.type)).sort((a,b)=>a.localeCompare(b,'zh'));
  const levels = unique(POLICIES.map(p => p.level));
  const statuses = unique(POLICIES.map(p => p.status));
  const fill = (sel, arr, labelFn) => arr.forEach(v => $(sel).insertAdjacentHTML('beforeend', `<option value="${esc(v)}">${esc(labelFn ? labelFn(v) : v)}</option>`));
  fill('#fCategory', cats, v => CAT_LABEL[v] || v);
  fill('#fRegion', regions); fill('#fType', types); fill('#fLevel', levels); fill('#fStatus', statuses);

  ['#fCategory', '#fRegion', '#fType', '#fLevel', '#fStatus', '#fSort'].forEach(sel =>
    $(sel).addEventListener('change', () => { policyPage = 1; renderPolicies(); }));
  $('#fKeyword').addEventListener('input', () => { policyPage = 1; renderPolicies(); });
  $('#btnResetPolicy').addEventListener('click', () => {
    ['#fCategory', '#fRegion', '#fType', '#fLevel', '#fStatus'].forEach(s => $(s).value = '');
    $('#fSort').value = 'date'; $('#fKeyword').value = '';
    policyPage = 1; renderPolicies();
  });
}

function getFilteredPolicies() {
  const cat = $('#fCategory').value;
  const r = $('#fRegion').value;
  const t = $('#fType').value;
  const l = $('#fLevel').value;
  const st = $('#fStatus').value;
  const sort = $('#fSort').value;
  const kw = $('#fKeyword').value.trim().toLowerCase();

  let list = POLICIES.filter(p => {
    if (cat && p.category !== cat) return false;
    if (r && p.region !== r && p.city !== r) return false;
    if (t && p.type !== t) return false;
    if (l && p.level !== l) return false;
    if (st && p.status !== st) return false;
    if (kw && !((p.name + p.org + p.docNo + p.summary + p.content + p.tags.join('')).toLowerCase().includes(kw))) return false;
    return true;
  });

  if (sort === 'amount') list.sort((a,b) => b.amountNum - a.amountNum || byDateDesc(a,b));
  else if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name, 'zh'));
  else list.sort(byDateDesc);
  return list;
}

function renderPolicies() {
  const list = getFilteredPolicies();
  filteredCache = list;
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (policyPage > pages) policyPage = pages;
  const start = (policyPage - 1) * PAGE_SIZE;
  const pageList = list.slice(start, start + PAGE_SIZE);

  $('#policyCount').textContent = total;
  $('#policyEmpty').hidden = total > 0;

  // 结果栏
  const activeFilters = [];
  [['#fCategory','分类'],['#fRegion','地区'],['#fType','类型'],['#fLevel','层级'],['#fStatus','状态']].forEach(([sel,label]) => {
    const v = $(sel).value;
    if (v) activeFilters.push(`${label}：${sel === '#fCategory' ? (CAT_LABEL[v]||v) : v}`);
  });
  const kw = $('#fKeyword').value.trim();
  if (kw) activeFilters.push(`关键词：${kw}`);
  $('#resultBar').innerHTML = `
    <div>共检索到 <b>${total}</b> 条政策 · 第 ${policyPage}/${pages} 页
      ${activeFilters.length ? `<span class="result-chips">${activeFilters.map(f=>`<span>${esc(f)}</span>`).join('')}</span>` : ''}
    </div>`;

  $('#policyList').innerHTML = pageList.map(p => {
    const regionText = [p.region, p.city].filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).join(' · ') || '全国';
    return `
    <div class="card" data-id="${p.id}">
      <div class="card-top">
        <div class="card-tags">
          <span class="tag purple">${esc(CAT_LABEL[p.category]||p.category)}</span>
          ${p.tags.slice(0,2).map((t,i) => `<span class="tag ${['','cyan','green'][i%3]}">${esc(t)}</span>`).join('')}
        </div>
        <span class="status ${esc(p.status)}">${esc(p.status)}</span>
      </div>
      <h3>${esc(p.name)}</h3>
      ${p.amount !== '—' ? `<div class="card-highlight">✦ 支持额度：${esc(p.amount)}</div>` : ''}
      <div class="card-meta">
        <span>${esc(regionText)} · ${esc(p.level)} · ${esc(p.date)}</span>
        <span class="card-link">查看全文 →</span>
      </div>
    </div>`;
  }).join('');
  $$('#policyList .card').forEach(c => c.addEventListener('click', () => openPolicy(c.dataset.id)));

  // 分页
  if (pages <= 1) { $('#pagination').innerHTML = ''; return; }
  let html = `<button data-page="${policyPage-1}" ${policyPage===1?'disabled':''}>‹ 上一页</button>`;
  const pageNums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - policyPage) <= 2) pageNums.push(i);
    else if (pageNums[pageNums.length-1] !== '…') pageNums.push('…');
  }
  pageNums.forEach(n => {
    html += n === '…' ? `<button disabled>…</button>` : `<button data-page="${n}" class="${n===policyPage?'active':''}">${n}</button>`;
  });
  html += `<button data-page="${policyPage+1}" ${policyPage===pages?'disabled':''}>下一页 ›</button>`;
  html += `<span class="page-info">共 ${pages} 页 / ${total} 条</span>`;
  $('#pagination').innerHTML = html;
  $$('#pagination button[data-page]').forEach(b => b.addEventListener('click', () => {
    policyPage = Number(b.dataset.page); renderPolicies();
    $('#policy').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

function openPolicy(id) {
  const p = POLICIES.find(x => x.id === id);
  if (!p) return;
  const regionText = [p.region, p.city].filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).join(' · ') || '全国';
  const contentHtml = (p.content || '')
    .split('\n')
    .filter(l => l.trim())
    .map(l => `<p>${esc(l)}</p>`)
    .join('');
  $('#modalBody').innerHTML = `
    <div class="modal-tags">
      <span class="tag purple">${esc(CAT_LABEL[p.category]||p.category)}</span>
      ${p.tags.map((t,i) => `<span class="tag ${['','cyan','green','orange'][i%4]}">${esc(t)}</span>`).join('')}
      <span class="status ${esc(p.status)}">${esc(p.status)}</span>
    </div>
    <h2>${esc(p.name)}</h2>
    ${p.amount !== '—' ? `<div class="highlight-box">支持额度：${esc(p.amount)}</div>` : ''}
    <div class="modal-section"><h4>政策信息</h4>
      <div class="meta-grid">
        <div><span>发布日期</span><span>${esc(p.dateRaw || p.date)}</span></div>
        <div><span>发布单位</span><span>${esc(p.org || '—')}</span></div>
        <div><span>文号</span><span class="docno">${esc(p.docNo || '—')}</span></div>
        <div><span>地区 / 层级</span><span>${esc(regionText)} · ${esc(p.level)}</span></div>
        <div><span>政策类型</span><span>${esc(p.type)}</span></div>
        <div><span>条目编号</span><span>${esc(p.id)} / ${POLICIES.length}</span></div>
      </div>
    </div>
    <div class="modal-section"><h4>内容摘要</h4><p>${esc(p.summary)}</p></div>
    <div class="modal-section"><h4>政策全文 / 详细内容</h4>
      <div class="content-box">${contentHtml || '<p>该条目暂未收录全文，请点击下方原文链接查看。</p>'}</div>
    </div>
    <div class="source-box">
      <div class="source-row"><span class="source-label">政策来源</span>${
        p.source && p.source.startsWith('http')
          ? `<a class="source-name" href="${esc(p.source)}" target="_blank" rel="noopener">${esc(p.org || '查看原文')} <span class="source-ext">↗</span></a>`
          : `<span class="source-name source-muted">${esc(p.org || '未标注来源')}</span>`
      }</div>
      <div class="source-note">汇编自全国OPC政策大全 · 具体效力以官方发布为准</div>
    </div>`;
  $('#modalBody').parentElement.classList.add('modal-wide');
  $('#modalMask').hidden = false;
}
function closeModal() {
  $('#modalMask').hidden = true;
  $('#modalBody').parentElement.classList.remove('modal-wide');
}

function exportPolicyCsv() {
  const header = ['编号','政策名称','发布日期','发布单位','文号','地区','层级','类型','状态','支持额度','摘要','来源链接'];
  const q = s => '"' + String(s||'').replace(/"/g,'""') + '"';
  const rows = filteredCache.map(p => [p.id,p.name,p.dateRaw||p.date,p.org,p.docNo,[p.region,p.city].filter(Boolean).join('/'),p.level,p.type,p.status,p.amountText||'—',p.summary,p.source].map(q).join(','));
  const csv = '\uFEFF' + header.map(q).join(',') + '\n' + rows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url;
  a.download = 'OPC政策筛选结果_' + filteredCache.length + '条.csv';
  a.click(); URL.revokeObjectURL(url);
  toast('已导出 ' + filteredCache.length + ' 条政策为 CSV');
}

/* ---------- 5. 渲染：社区库 ---------- */
const COMMUNITY_PAGE_SIZE = 12;
let communityPage = 1;
let communityFiltered = [];

function initCommunityFilters() {
  const provs = unique(COMMUNITIES.map(c => c.province)).sort((a, b) => a.localeCompare(b, 'zh'));
  const cities = unique(COMMUNITIES.map(c => c.city)).sort((a, b) => a.localeCompare(b, 'zh'));
  const tagCount = {};
  COMMUNITIES.forEach(c => c.tags.forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  const tags = Object.keys(tagCount).sort((a, b) => tagCount[b] - tagCount[a]);
  const fill = (sel, arr) => arr.slice(0, 40).forEach(v => $(sel).insertAdjacentHTML('beforeend', `<option value="${esc(v)}">${esc(v)}</option>`));
  fill('#cProvince', provs); fill('#cCity', cities); fill('#cTag', tags);
  ['#cProvince', '#cCity', '#cTag'].forEach(sel => $(sel).addEventListener('change', () => { communityPage = 1; renderCommunities(); }));
  $('#cKeyword').addEventListener('input', () => { communityPage = 1; renderCommunities(); });
  $('#btnResetCommunity').addEventListener('click', () => {
    ['#cProvince', '#cCity', '#cTag'].forEach(sel => $(sel).value = '');
    $('#cKeyword').value = '';
    communityPage = 1;
    renderCommunities();
  });
}

function renderCommunities() {
  const prov = $('#cProvince').value, city = $('#cCity').value;
  const tag = $('#cTag').value, kw = $('#cKeyword').value.trim().toLowerCase();
  communityFiltered = COMMUNITIES.filter(c =>
    (!prov || c.province === prov) && (!city || c.city === city) &&
    (!tag || c.tags.includes(tag)) &&
    (!kw || [c.name, c.address, c.service, c.requirement, c.contact, c.province, c.city].join(' ').toLowerCase().includes(kw))
  );
  const total = communityFiltered.length;
  const pages = Math.max(1, Math.ceil(total / COMMUNITY_PAGE_SIZE));
  if (communityPage > pages) communityPage = pages;
  const pageList = communityFiltered.slice((communityPage - 1) * COMMUNITY_PAGE_SIZE, communityPage * COMMUNITY_PAGE_SIZE);

  $('#communityCount').textContent = total;
  const descEl = $('#communityCountDesc'); if (descEl) descEl.textContent = COMMUNITIES.length;
  $('#communityEmpty').hidden = total > 0;
  $('#cResultBar').innerHTML = `<div>共找到 <b>${total}</b> 个 OPC 社区 · 第 ${communityPage}/${pages} 页</div>`;

  const short = t => t.length > 92 ? t.slice(0, 92) + '…' : t;
  $('#communityList').innerHTML = pageList.map(c => `
    <div class="card" data-id="${c.id}">
      <div class="card-top">
        <div class="card-tags">${c.tags.slice(0, 3).map((t, i) => `<span class="tag ${['cyan','green','purple'][i%3]}">${esc(t)}</span>`).join('')}</div>
        <span class="status 正式">${esc(c.type)}</span>
      </div>
      <h3>${esc(c.name)}</h3>
      <p>${esc(short(c.service))}</p>
      <div class="card-highlight">📍 ${esc(c.address)}</div>
      <div class="card-meta"><span>${esc(c.province)} · ${esc(c.city)}${c.sourceUrl ? ` · <span class="card-src-tag">🔗 ${esc(c.sourceUrlType || '原始链接')}</span>` : ''}</span><span class="card-link">查看详情 →</span></div>
    </div>
  `).join('');
  $$('#communityList .card').forEach(el => el.addEventListener('click', () => openCommunity(el.dataset.id)));

  if (pages <= 1) { $('#cPagination').innerHTML = ''; return; }
  let html = `<button data-page="${communityPage-1}" ${communityPage===1?'disabled':''}>‹ 上一页</button>`;
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - communityPage) <= 2) nums.push(i);
    else if (nums[nums.length-1] !== '…') nums.push('…');
  }
  nums.forEach(n => {
    html += n === '…' ? `<button disabled>…</button>` : `<button data-page="${n}" class="${n===communityPage?'active':''}">${n}</button>`;
  });
  html += `<button data-page="${communityPage+1}" ${communityPage===pages?'disabled':''}>下一页 ›</button>`;
  html += `<span class="page-info">共 ${pages} 页 / ${total} 个社区</span>`;
  $('#cPagination').innerHTML = html;
  $$('#cPagination button[data-page]').forEach(b => b.addEventListener('click', () => {
    communityPage = Number(b.dataset.page); renderCommunities();
    $('#community').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

function openCommunity(id) {
  const c = COMMUNITIES.find(x => x.id === id);
  if (!c) return;
  $('#modalBody').innerHTML = `
    <div class="modal-tags">
      ${c.tags.map((t, i) => `<span class="tag ${['cyan','green','purple'][i%3]}">${esc(t)}</span>`).join('')}
      <span class="status 正式">${esc(c.type)}</span>
    </div>
    <h2>${esc(c.name)}</h2>
    <div class="highlight-box">📍 ${esc(c.province)} · ${esc(c.city)} · ${esc(c.address)}</div>
    <div class="modal-section"><h4>服务内容</h4>
      <div class="content-box">${esc(c.service)}</div>
    </div>
    ${c.requirement ? `<div class="modal-section"><h4>招募要求</h4><p>${esc(c.requirement)}</p></div>` : ''}
    <div class="modal-section"><h4>联系方式</h4><p>${esc(c.contact || '—')}</p></div>
    <div class="source-box">
      <div class="source-row"><span class="source-label">原始链接</span>${
        c.sourceUrl && c.sourceUrl.startsWith('http')
          ? `<a class="source-name" href="${esc(c.sourceUrl)}" target="_blank" rel="noopener">${esc(c.sourceUrlName || '查看原文')} <span class="source-ext">↗</span></a>${c.sourceUrlType ? `<span class="src-badge">${esc(c.sourceUrlType)}</span>` : ''}`
          : `<span class="source-name source-muted">暂未收录原始链接</span>`
      }</div>
      ${c.sourceUrlNote ? `<div class="source-note">${esc(c.sourceUrlNote)}</div>` : ''}
    </div>
  `;
  $('#modalBody').parentElement.classList.add('modal-wide');
  $('#modalMask').hidden = false;
}

/* ---------- 6. 渲染：项目 / 赛事 ---------- */
function renderProjects() {
  $('#projectPane').innerHTML = PROJECTS.map(p => `
    <div class="card" style="cursor:default">
      <div class="card-top"><div class="card-tags"><span class="tag">${esc(p.track)}</span><span class="tag green">${esc(p.city)}</span></div><span class="status 正式">${esc(p.stage)}</span></div>
      <h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
      <div class="card-highlight">需求：${esc(p.needs.join(' / '))}</div>
    </div>
  `).join('');
}

const COMPETITION_PAGE_SIZE = 12;
let competitionPage = 1;
let competitionFiltered = [];
const COMPETITION_STATUS_ORDER = { '报名中': 0, '进行中': 1, '已截止': 2, '已结束': 3 };

function initCompetitionFilters() {
  const cities = unique(COMPETITIONS.map(c => c.city)).sort((a, b) => a.localeCompare(b, 'zh'));
  const levels = ['国家级', '省级', '市级', '区级', '企业生态'].filter(l => COMPETITIONS.some(c => c.level === l));
  const statuses = ['报名中', '进行中', '已截止', '已结束'].filter(s => COMPETITIONS.some(c => c.status === s));
  const fill = (sel, arr) => arr.forEach(v => $(sel).insertAdjacentHTML('beforeend', `<option value="${esc(v)}">${esc(v)}</option>`));
  fill('#eCity', cities); fill('#eLevel', levels); fill('#eStatus', statuses);
  ['#eCity', '#eLevel', '#eStatus'].forEach(sel => $(sel).addEventListener('change', () => { competitionPage = 1; renderCompetitions(); }));
  $('#eKeyword').addEventListener('input', () => { competitionPage = 1; renderCompetitions(); });
  $('#btnResetCompetition').addEventListener('click', () => {
    ['#eCity', '#eLevel', '#eStatus'].forEach(sel => $(sel).value = '');
    $('#eKeyword').value = '';
    competitionPage = 1;
    renderCompetitions();
  });
}

function renderEvents() {
  initCompetitionFilters();
  renderCompetitions();
}

function renderCompetitions() {
  const city = $('#eCity').value, level = $('#eLevel').value, status = $('#eStatus').value;
  const kw = $('#eKeyword').value.trim().toLowerCase();
  competitionFiltered = COMPETITIONS.filter(c =>
    (!city || c.city === city) && (!level || c.level === level) && (!status || c.status === status) &&
    (!kw || [c.name, c.short, c.organizers.join(' '), c.tracks.join(' '), c.tags.join(' ')].join(' ').toLowerCase().includes(kw))
  );
  competitionFiltered.sort((a, b) =>
    (COMPETITION_STATUS_ORDER[a.status] ?? 9) - (COMPETITION_STATUS_ORDER[b.status] ?? 9) || a.rank - b.rank
  );
  const total = competitionFiltered.length;
  const pages = Math.max(1, Math.ceil(total / COMPETITION_PAGE_SIZE));
  if (competitionPage > pages) competitionPage = pages;
  const pageList = competitionFiltered.slice((competitionPage - 1) * COMPETITION_PAGE_SIZE, competitionPage * COMPETITION_PAGE_SIZE);

  const ongoing = COMPETITIONS.filter(c => c.status === '报名中' || c.status === '进行中').length;
  $('#competitionCount').textContent = COMPETITIONS.length;
  $('#competitionEmpty').hidden = total > 0;
  $('#eResultBar').innerHTML = `<div>共 <b>${total}</b> 场赛事 · 正在征集 <b>${ongoing}</b> 场 · 第 ${competitionPage}/${pages} 页</div>`;

  $('#competitionList').innerHTML = pageList.map(c => `
    <div class="card" data-id="${esc(c.id)}">
      <div class="card-top">
        <div class="card-tags"><span class="tag orange">${esc(c.city)}</span><span class="tag">${esc(c.level)}</span></div>
        <span class="status ${esc(c.status)}">${esc(c.status)}</span>
      </div>
      <h3>${esc(c.short || c.name)}</h3>
      <p><b>主办：</b>${esc(c.organizers.join(' / '))}<br /><b>赛道：</b>${esc(c.tracks.join(' / '))}</p>
      <div class="card-highlight">🏆 ${esc(c.prize)}</div>
      <div class="card-meta"><span>📅 截止 ${esc(c.deadline)} · ${esc(c.sourceName)}</span><span class="card-link">查看详情 →</span></div>
    </div>
  `).join('');
  $$('#competitionList .card').forEach(el => el.addEventListener('click', () => openCompetition(el.dataset.id)));

  if (pages <= 1) { $('#ePagination').innerHTML = ''; return; }
  let html = `<button data-page="${competitionPage - 1}" ${competitionPage === 1 ? 'disabled' : ''}>‹ 上一页</button>`;
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - competitionPage) <= 2) nums.push(i);
    else if (nums[nums.length - 1] !== '…') nums.push('…');
  }
  nums.forEach(n => {
    html += n === '…' ? `<button disabled>…</button>` : `<button data-page="${n}" class="${n === competitionPage ? 'active' : ''}">${n}</button>`;
  });
  html += `<button data-page="${competitionPage + 1}" ${competitionPage === pages ? 'disabled' : ''}>下一页 ›</button>`;
  html += `<span class="page-info">共 ${pages} 页 / ${total} 场赛事</span>`;
  $('#ePagination').innerHTML = html;
  $$('#ePagination button[data-page]').forEach(b => b.addEventListener('click', () => {
    competitionPage = Number(b.dataset.page); renderCompetitions();
    $('#project').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

function openCompetition(id) {
  const c = COMPETITIONS.find(x => x.id === id);
  if (!c) return;
  $('#modalBody').innerHTML = `
    <div class="modal-tags">
      ${c.tags.map((t, i) => `<span class="tag ${['cyan', 'green', 'purple'][i % 3]}">${esc(t)}</span>`).join('')}
      <span class="status ${esc(c.status)}">${esc(c.status)}</span>
    </div>
    <h2>${esc(c.name)}</h2>
    <div class="highlight-box">📍 ${esc(c.city)} · ${esc(c.region)} · ${esc(c.level)} · 📅 报名截止 ${esc(c.deadline)}</div>
    <div class="modal-section"><h4>主办 / 承办单位</h4><div class="content-box">${esc(c.organizers.join(' / '))}</div></div>
    <div class="modal-section"><h4>赛事赛道</h4><p>${esc(c.tracks.join(' / '))}</p></div>
    <div class="modal-section"><h4>奖项与奖金</h4><div class="content-box">${esc(c.prize)}</div></div>
    <div class="modal-section"><h4>赛程安排</h4><p>${esc(c.schedule)}</p></div>
    <div class="modal-section"><h4>参赛权益</h4><p>${esc(c.benefits)}</p></div>
    <div class="source-box">
      <div class="source-row"><span class="source-label">信息来源</span>${
        c.sourceUrl && c.sourceUrl.startsWith('http')
          ? `<a class="source-name" href="${esc(c.sourceUrl)}" target="_blank" rel="noopener">${esc(c.sourceName)} <span class="source-ext">↗</span></a>`
          : `<span class="source-name source-muted">${esc(c.sourceName || '未标注')}</span>`
      }</div>
      <div class="source-note">赛事信息以主办方官方最新公告为准</div>
    </div>
  `;
  $('#modalBody').parentElement.classList.add('modal-wide');
  $('#modalMask').hidden = false;
}

/* ---------- 7. 渲染：资讯 / 机会 ---------- */
function renderNews(type = 'all') {
  const weeklyHtml = (type === 'all' || type === '热点周报') ? WEEKLY_NEWS.map((n, i) => {
    const d = (n.date || '').split('-');
    const dd = d.length === 3 ? d[2] : (d[0] || '');
    const ym = d.length === 3 ? `${d[0]}-${d[1]}` : '';
    return `<div class="news-item news-weekly" data-weekly="${esc(n.id)}">
      <div class="news-date"><b>${esc(dd)}</b>${esc(ym)}</div>
      <div class="news-main"><span class="tag purple">热点周报 ${esc(n.week)}</span>
        <h3 style="margin-top:6px">${esc(n.title)}</h3>
        <p>${esc(n.overview.length > 150 ? n.overview.slice(0, 150) + '…' : n.overview)}</p>
        <div class="weekly-period">📅 ${esc(n.period)} · ${esc(n.highlights.length)} 个热点</div>
      </div>
      <div class="news-arrow" title="查看周报详情">›</div>
    </div>`;
  }).join('') : '';

  const list = type === '热点周报' ? [] : NEWS.filter(n => type === 'all' || n.type === type);
  const normalHtml = list.map(n => {
    const d = n.date.split('-');
    return `<div class="news-item">
      <div class="news-date"><b>${d[2]}</b>${d[0]}-${d[1]}</div>
      <div class="news-main"><span class="tag cyan">${esc(n.type)}</span>
        ${n.isMedia && n.media ? `<span class="tag media-tag" title="官方媒体报道">${esc(n.media)}</span>` : ''}
        <h3 style="margin-top:6px">${esc(n.title)}</h3><p>${esc(n.desc)}</p></div>
      <a class="news-arrow" href="${esc(n.source)}" target="_blank" rel="noopener" title="查看原文">→</a>
    </div>`;
  }).join('');

  $('#newsList').innerHTML = weeklyHtml + normalHtml;
  $$('#newsList .news-weekly').forEach(el => el.addEventListener('click', () => openNews(el.dataset.weekly)));
}

function openNews(id) {
  const n = WEEKLY_NEWS.find(x => x.id === id);
  if (!n) return;
  const hls = n.highlights.map(h => {
    const src = (h.source || '').trim();
    const links = src.match(/https?:\/\/[^\s]+/g) || [];
    const srcHtml = links.length
      ? links.map(u => `<a class="source-name" href="${esc(u)}" target="_blank" rel="noopener">来源链接 <span class="source-ext">↗</span></a>`).join(' ')
      : (src ? `<span class="source-name source-muted">${esc(src)}</span>` : '');
    return `<div class="hl-card">
      <div class="hl-title">${esc(h.title || '')}</div>
      ${h.tag ? `<div class="hl-tag">${esc(h.tag)}</div>` : ''}
      ${h.summary ? `<div class="hl-summary">${esc(h.summary)}</div>` : ''}
      ${srcHtml ? `<div class="hl-source">${srcHtml}</div>` : ''}
    </div>`;
  }).join('');
  const dp = n.dataPoints.length ? `<div class="modal-section"><h4>本周数据速览</h4><div class="dp-grid">${n.dataPoints.map(x => `<div class="dp-item"><b>${esc(x.value)}</b><span>${esc(x.label)}</span></div>`).join('')}</div></div>` : '';
  $('#modalBody').innerHTML = `
    <div class="modal-tags"><span class="tag purple">热点周报 ${esc(n.week)}</span><span class="status 正式">${esc(n.period)}</span></div>
    <h2>${esc(n.title)}</h2>
    <div class="highlight-box">📌 发布 ${esc(n.date)} · 覆盖 ${esc(n.period)}</div>
    <div class="modal-section"><h4>本周概览</h4><div class="content-box">${esc(n.overview)}</div></div>
    <div class="modal-section"><h4>热点速览（${n.highlights.length}）</h4><div class="hl-list">${hls || '<p>暂无热点条目</p>'}</div></div>
    ${dp}
    ${n.keywords ? `<div class="modal-section"><h4>关键词</h4><p class="kw-line">${esc(n.keywords)}</p></div>` : ''}
  `;
  $('#modalBody').parentElement.classList.add('modal-wide');
  $('#modalMask').hidden = false;
}

function renderOpportunities() {
  $('#opportunityList').innerHTML = OPPORTUNITIES.map(o => `
    <div class="opp-item"><div><div class="opp-title">${esc(o.title)}</div><div class="opp-meta">${esc(o.meta)}</div></div><span class="tag green">${esc(o.tag)}</span></div>
  `).join('');
}

/* ---------- 8. 自测 ---------- */
const TEST_QUESTIONS = [
  { title: '1 / 4　你目前主要在哪座城市发展？', options: ['杭州', '北京 / 上海', '成都 / 重庆', '其他城市'] },
  { title: '2 / 4　你的经营主体状态是？', options: ['已注册公司', '正在注册中', '尚未注册', '个人自由职业'] },
  { title: '3 / 4　你当前最需要哪类支持？', options: ['算力 / 模型补贴', '免费或低成本工位', '资金奖励 / 种子基金', '场景订单 / 客户'] },
  { title: '4 / 4　你的主要赛道是？', options: ['AIGC / 内容创作', '智能体开发', 'AI 硬件 / 制造', '其他方向'] },
];
let testStep = 0, testAnswers = [];

function renderTest() {
  if (testStep < TEST_QUESTIONS.length) {
    const q = TEST_QUESTIONS[testStep];
    $('#testBody').innerHTML = `<div class="q-title">${q.title}</div><div class="q-options">${q.options.map((o,i) => `<button class="q-opt ${testAnswers[testStep] === i ? 'selected' : ''}" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    $('#testNext').textContent = testStep === TEST_QUESTIONS.length - 1 ? '查看结果' : '下一步';
    $$('.q-opt').forEach(b => b.addEventListener('click', () => {
      testAnswers[testStep] = Number(b.dataset.i);
      renderTest();
    }));
  } else {
    const need = testAnswers[2];
    const typeMap = { 0: ['算力券','模型券','数据要素'], 1: ['空间载体','行动计划'], 2: ['资金奖励','金融服务'], 3: ['场景订单','行动计划'] };
    const wanted = typeMap[need] || [];
    let matched = POLICIES.filter(p => wanted.some(w => p.tags.includes(w) || p.type === w)).slice(0, 4);
    if (!matched.length) matched = POLICIES.filter(p => p.amount !== '—').slice(0, 3);
    $('#testBody').innerHTML = `<div class="test-result"><h3>✨ 为你匹配到 ${matched.length} 条可能适合的政策</h3>
      ${matched.map(p => `<div class="match-policy"><h4>${esc(p.name)}</h4><p>${esc(p.amountText||p.amount)} · ${esc(p.region||'全国')} · ${esc(p.summary.slice(0,60))}…</p></div>`).join('')}
      <p style="font-size:12px;color:#94a3b8;margin-top:14px">以上为规则匹配结果，具体申报请以官方原文为准。</p></div>`;
    $('#testNext').textContent = '重新测试';
  }
}

/* ---------- 9. AI 助手 ---------- */
function aiReply(q) {
  const s = q.toLowerCase();
  if (/成都/.test(s)) return { text: '成都拟出台 13 条 OPC 政策，补贴累计最高 2500 万元：算力券按购买费用 60%、每年最高 500 万元；模型券按 Token 费用 30%、最高 100 万元。', source: 'https://ex.chinadaily.com.cn/exchange/partners/82/rss/channel/cn/columns/j3u3t6/stories/WS69c267b7a310942cc49a4b8f.html' };
  if (/杭州/.test(s)) return { text: '杭州 OPC 每年最高可申领 1000 万元算力券，滨江区另有总额 1 亿元 Token 券"免申即享"直达云账户；全市 OPC 企业超 3000 家、社区超 100 个。', source: 'https://tidenews.com.cn/news.html?id=3635278' };
  if (/免费工位|工位|租金|场地/.test(s)) return { text: '可关注：上海临港最长 3 年办公场地免租；杭州滨江最高 100% 工位空间补贴；青岛李沧共享工位每月最低 350 元；苏州独墅湖青年创新创业港为毕业 5 年内大学生提供免费工位。', source: 'https://suzhouopc.com/communities' };
  if (/算力|模型券|token/.test(s)) return { text: '主流支持方式：算力券（成都 60%/最高500万、青岛 20%/最高20万、深圳最高100万）、模型券（北京亦庄 OPC 券单企最高100万）、Token 券（杭州总额1亿元免申即享）。', source: 'https://opc.xycn.cc/policies' };
  if (/赛事|大赛|比赛/.test(s)) return { text: '正在报名的有：2026 全球超级个体（OPC 3.0）创新创业大赛、上海 OPC 超级个体创新创业大赛（截止 2027-01-10）、昌平 CDIC OPC 种子赛道。可在"项目赛事"页查看。', source: 'http://opc.gecacademy.cn/' };
  if (/订单|场景|客户/.test(s)) return { text: '各地正在开放真实场景：邯郸首批 9 个政企 AI 订单超 130 万元；青岛每年不少于 50 个 AIGC 视频需求；北京亦庄把大订单拆解为原子化任务并提供交付兜底。', source: 'https://www.beijing.gov.cn/ywdt/gzdt/202612/t20261203_4965073.html' };
  if (/自测|申请|匹配/.test(s)) return { text: '点击政策库右上角的"我能申请吗？自测"，回答 4 个问题即可获得匹配政策清单。', source: '' };
  return { text: '我是基于站内数据的助手（已收录 ' + POLICIES.length + ' 条政策）。你可以问我"成都有什么 OPC 政策""免费工位怎么找""哪些赛事在报名"等问题。更多结构化信息请在政策库、社区库和项目赛事中筛选查看。', source: '' };
}

function pushAiMsg(role, html) {
  const div = document.createElement('div');
  div.className = 'ai-msg ' + role;
  div.innerHTML = html;
  $('#aiMessages').appendChild(div);
  $('#aiMessages').scrollTop = $('#aiMessages').scrollHeight;
}

function sendAi(q) {
  if (!q.trim()) return;
  pushAiMsg('user', esc(q));
  $('#aiInput').value = '';
  setTimeout(() => {
    const r = aiReply(q);
    pushAiMsg('bot', esc(r.text) + (r.source ? `<a class="ai-source" href="${esc(r.source)}" target="_blank" rel="noopener">查看来源 ↗</a>` : ''));
  }, 420);
}

/* ---------- 10. 全局搜索 ---------- */
function globalSearch(kw) {
  if (!kw.trim()) { toast('请输入搜索关键词'); return; }
  ['#fCategory','#fRegion','#fType','#fLevel','#fStatus'].forEach(s => $(s).value = '');
  $('#fKeyword').value = kw.trim();
  policyPage = 1; renderPolicies();
  $('#policy').scrollIntoView({ behavior: 'smooth' });
  toast(`已按「${kw}」筛选政策，找到 ${getFilteredPolicies().length} 条结果`);
}

/* ---------- 11. 事件绑定 ---------- */
function bindEvents() {
  // 导航
  $$('.nav-link').forEach(a => a.addEventListener('click', () => {
    $$('.nav-link').forEach(x => x.classList.remove('active'));
    a.classList.add('active');
    $('#mainNav').classList.remove('open');
  }));
  $('#menuToggle').addEventListener('click', () => $('#mainNav').classList.toggle('open'));
  $('#btnAllPolicy').addEventListener('click', () => {
    $$('.nav-link').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#policy'));
    $('#policy').scrollIntoView({ behavior: 'smooth' });
  });

  // 搜索
  $('#btnSearch').addEventListener('click', () => globalSearch($('#globalSearch').value));
  $('#globalSearch').addEventListener('keydown', e => { if (e.key === 'Enter') globalSearch(e.target.value); });
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $('#globalSearch').value = c.dataset.search; globalSearch(c.dataset.search);
  }));

  // 弹窗
  $('#modalClose').addEventListener('click', closeModal);
  $('#modalMask').addEventListener('click', e => { if (e.target.id === 'modalMask') closeModal(); });

  // 项目 / 赛事切换
  $$('#projectTabs .seg').forEach(b => b.addEventListener('click', () => {
    $$('#projectTabs .seg').forEach(x => x.classList.remove('active')); b.classList.add('active');
    const isProject = b.dataset.seg === 'projects';
    $('#projectPane').hidden = !isProject; $('#eventPane').hidden = isProject;
  }));

  // 资讯切换
  $$('#newsTabs .seg').forEach(b => b.addEventListener('click', () => {
    $$('#newsTabs .seg').forEach(x => x.classList.remove('active')); b.classList.add('active');
    renderNews(b.dataset.news);
  }));

  // 能力表单（提交后经 FormSubmit 发送邮件登记）
  $('#abCity').innerHTML = '<option value="">所在城市</option>' + unique(COMMUNITIES.map(c => c.city)).map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  $('#abilityForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const name = $('#abName').value.trim();
    const skill = $('#abSkill').value.trim();
    const email = $('#abEmail').value.trim();
    const phone = $('#abPhone').value.trim();
    const city = $('#abCity').value;
    const caseInfo = $('#abCase').value.trim();

    // 验证：必填项
    if (!name || !skill || !email) {
      toast('请填写名字、核心能力和联系邮箱');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast('请填写有效的联系邮箱');
      return;
    }

    const tip = $('#formTip');
    const btn = form.querySelector('button[type="submit"]');
    tip.hidden = true;
    tip.classList.remove('tip-error');
    btn.disabled = true;
    const originalText = btn.textContent;
    btn.textContent = '提交中…';

    const subject = 'OPCpedia 能力登记：' + name + ' - ' + skill;
    const payload = {
      '_subject': subject,
      '_replyto': email,
      '_captcha': 'false',
      '_template': 'table',
      '姓名/团队': name,
      '核心能力': skill,
      '所在城市': city || '未填写',
      '交付案例': caseInfo || '未填写',
      '联系邮箱': email,
      '联系电话': phone || '未填写'
    };

    // 兜底：自动发送失败时，预填全部内容打开邮件客户端，用户点发送即可
    const mailBody = [
      '姓名/团队：' + name,
      '核心能力：' + skill,
      '所在城市：' + (city || '未填写'),
      '交付案例：' + (caseInfo || '未填写'),
      '联系邮箱：' + email,
      '联系电话：' + (phone || '未填写')
    ].join('\n');
    const mailto = 'mailto:pmsimonchen@163.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(mailBody);
    const fallback = () => {
      tip.innerHTML = '自动发送未成功，已为你填好邮件内容 — <a href="' + mailto + '" style="color:#0ea5e9;text-decoration:underline">点击这里打开邮件发送</a>，在邮件中点「发送」即可完成登记。';
      tip.classList.add('tip-error');
      tip.hidden = false;
      toast('自动发送未成功，请点击提示中的邮件链接发送');
    };

    // 8 秒超时，避免 fetch 挂起导致按钮永久停在"提交中…"
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const resp = await fetch('https://formsubmit.co/ajax/pmsimonchen@163.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timer);
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.success !== false) {
        tip.textContent = '您发布的能力已登记，后续会通知您';
        tip.classList.remove('tip-error');
        tip.hidden = false;
        toast('您发布的能力已登记，后续会通知您');
        form.reset();
      } else {
        fallback();
      }
    } catch (err) {
      clearTimeout(timer);
      fallback();
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  });

  // 自测
  $('#btnSelfTest').addEventListener('click', () => { testStep = 0; testAnswers = []; renderTest(); $('#testMask').hidden = false; });
  $('#testClose').addEventListener('click', () => $('#testMask').hidden = true);
  $('#testMask').addEventListener('click', e => { if (e.target.id === 'testMask') $('#testMask').hidden = true; });
  $('#testNext').addEventListener('click', () => {
    if (testStep >= TEST_QUESTIONS.length) { testStep = 0; testAnswers = []; }
    else if (testAnswers[testStep] !== undefined) testStep++;
    else { toast('请先选择一个选项'); return; }
    renderTest();
  });

  // AI 助手
  const toggleAi = () => { $('#aiPanel').hidden = !$('#aiPanel').hidden; if (!$('#aiPanel').hidden) $('#aiInput').focus(); };
  $('#aiFab').addEventListener('click', toggleAi);
  $('#btnAi').addEventListener('click', toggleAi);
  $('#aiClose').addEventListener('click', () => $('#aiPanel').hidden = true);
  $('#aiSend').addEventListener('click', () => sendAi($('#aiInput').value));
  $('#aiInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendAi(e.target.value); });
  $$('.ai-quick button').forEach(b => b.addEventListener('click', () => sendAi(b.textContent)));

  // 滚动导航高亮
  const sections = ['home', 'overview', 'policy', 'community', 'project', 'news', 'match'];
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 140;
    let current = 'home';
    sections.forEach(id => { const el = document.getElementById(id); if (el && el.offsetTop <= y) current = id; });
    $$('.nav-link').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  }, { passive: true });
}

/* ---------- 12. 启动 ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderStats();
  renderLatestPolicies();
  renderCities();
  initPolicyFilters();
  renderPolicies();
  initCommunityFilters();
  renderCommunities();
  renderProjects();
  renderEvents();
  renderNews();
  renderOpportunities();
  bindEvents();
});
