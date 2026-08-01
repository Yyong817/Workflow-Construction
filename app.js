const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const dayKey=()=>new Date().toISOString().slice(0,10);const storeKey=`yuyuos-${dayKey()}`;
const defaults=[
 {id:'creator',title:'写出 1 个自媒体选题钩子',meta:'创作 · 20 分钟',tag:'今日重要',important:true},
 {id:'english',title:'雅思听力精听 1 个 Section',meta:'英语 · 35 分钟',tag:'输入'},
 {id:'design',title:'毕业设计：完善空间动线草图',meta:'毕业设计 · 50 分钟',tag:'深度工作',important:true},
 {id:'interaction',title:'临摹 1 个移动端任务流',meta:'交互设计 · 30 分钟',tag:'作品集'},
 {id:'film',title:'收集 3 个 AI 短片镜头灵感',meta:'AI影视 · 20 分钟',tag:'灵感'},
 {id:'health',title:'完成肩颈 + 核心训练',meta:'健康 · 30 分钟',tag:'身体'},
 {id:'speak',title:'英语口语影子跟读 15 分钟',meta:'英语 · 15 分钟',tag:'表达'},
 {id:'review',title:'睡前完成今日复盘',meta:'复盘 · 10 分钟',tag:'收尾'}
];
const state=JSON.parse(localStorage.getItem(storeKey)||'null')||{tasks:defaults.map(x=>({...x,done:false})),focus:0,water:750,mood:0,review:{win:'',tomorrow:''}};
const save=()=>localStorage.setItem(storeKey,JSON.stringify(state));
const quotes=[['先完成，再完美。','把今天最重要的一件事做好，剩下的时间就会开始发光。'],['你不需要一下子变厉害。','只要每天向想成为的人靠近一点点，就已经很勇敢。'],['小步，也算抵达。','把复杂的未来，折叠成今天可以完成的一件小事。'],['灵感会奖励一直在场的人。','先记录、先尝试、先发布，答案会在行动中慢慢长出来。']];
const ideas=[
 {platform:'douyin',label:'抖音热点',heat:'热度 96',title:'“AI 帮我把毕业设计做成电影”过程记录',desc:'用前后对比 + 失败片段建立真实感，适合连续更新。',tags:['低门槛','强反差','学生成长'],url:'https://www.douyin.com/search/AI%20%E6%AF%95%E4%B8%9A%E8%AE%BE%E8%AE%A1'},
 {platform:'bili',label:'B站教程',heat:'收藏型',title:'零基础用 AI 做一支 30 秒氛围短片',desc:'从脚本、分镜、出图到图生视频，拆成可跟练的四步。',tags:['实操教程','可复用','AI影视'],url:'https://search.bilibili.com/all?keyword=AI%E7%9F%AD%E7%89%87%20%E9%9B%B6%E5%9F%BA%E7%A1%80'},
 {platform:'ai',label:'AI Skill',heat:'效率 +++',title:'用 Codex 把重复工作做成自己的 Skill',desc:'选一个每天重复的流程，记录规则并做成可复用能力。',tags:['效率提升','开发实操','小白友好'],url:'https://www.bilibili.com/search?keyword=Codex%20Skill'},
 {platform:'douyin',label:'抖音热点',heat:'热度 91',title:'环境设计生转交互：我的 100 天迁移计划',desc:'身份变化天然自带叙事张力，每周发布一次里程碑。',tags:['成长线','系列内容','转专业'],url:'https://www.douyin.com/search/%E7%8E%AF%E5%A2%83%E8%AE%BE%E8%AE%A1%20%E4%BA%A4%E4%BA%92%E8%AE%BE%E8%AE%A1'},
 {platform:'bili',label:'B站灵感',heat:'高完播',title:'一个空间如何讲故事？用电影分镜做毕设叙事',desc:'把空间节点对应为远景、中景、特写，形成参观节奏。',tags:['跨界方法','毕设','叙事设计'],url:'https://search.bilibili.com/all?keyword=%E7%A9%BA%E9%97%B4%E5%8F%99%E4%BA%8B%20%E6%AF%95%E4%B8%9A%E8%AE%BE%E8%AE%A1'},
 {platform:'ai',label:'今日工具',heat:'新手友好',title:'用 NotebookLM 做论文阅读与考研知识库',desc:'上传材料、生成问题、整理引用，建立可追溯的复习体系。',tags:['论文阅读','知识库','研究效率'],url:'https://search.bilibili.com/all?keyword=NotebookLM%20%E6%95%99%E7%A8%8B'}
];
const growth=[
 {icon:'🎙️',title:'优质内容博主',desc:'建立选题库、表达力与稳定发布节奏',progress:22,accent:'#d76e9a',tone:'#f9e4ed',today:'写一个“环境设计转交互”的 30 秒口播钩子',link:'https://search.bilibili.com/all?keyword=%E8%87%AA%E5%AA%92%E4%BD%93%E5%86%85%E5%AE%B9%E5%88%9B%E4%BD%9C'},
 {icon:'🌍',title:'英语 / 考研 / 雅思',desc:'听说读写并进，目标是无障碍沟通',progress:34,accent:'#6f9fb4',tone:'#e1f0f5',today:'精听雅思 Section 2；影子跟读 15 分钟',link:'https://search.bilibili.com/all?keyword=%E9%9B%85%E6%80%9D%E5%A4%87%E8%80%83%E8%AE%A1%E5%88%92'},
 {icon:'🎬',title:'AI 剧本与影视',desc:'从灵感、剧本到可控镜头的完整工作流',progress:18,accent:'#8c75b4',tone:'#eee8f7',today:'给“会做梦的房间”写 8 镜头分镜',link:'https://search.bilibili.com/all?keyword=AI%E5%BD%B1%E8%A7%86%20%E5%88%86%E9%95%9C'},
 {icon:'🏛️',title:'环境设计毕业设计',desc:'概念、空间叙事、图纸与最终表达',progress:46,accent:'#c0943e',tone:'#fbf1d7',today:'完成核心区动线与 2 张氛围草图',link:'https://search.bilibili.com/all?keyword=%E7%8E%AF%E5%A2%83%E8%AE%BE%E8%AE%A1%20%E6%AF%95%E4%B8%9A%E8%AE%BE%E8%AE%A1'},
 {icon:'⌘',title:'交互设计考研',desc:'用户研究、信息架构、原型与作品集',progress:26,accent:'#6f9871',tone:'#e5f0e2',today:'拆解一个任务管理 App 的关键用户流',link:'https://search.bilibili.com/all?keyword=%E4%BA%A4%E4%BA%92%E8%AE%BE%E8%AE%A1%20%E8%80%83%E7%A0%94'},
 {icon:'✨',title:'AI 效率与开发',desc:'每周掌握一个工具，并产出可复用 Skill',progress:31,accent:'#d57c70',tone:'#f9e6e0',today:'把一个重复流程写成 5 步标准操作',link:'https://search.bilibili.com/all?keyword=AI%E6%95%88%E7%8E%87%E5%B7%A5%E5%85%B7%20%E6%95%99%E7%A8%8B'}
];
const timeline=[['08:30','晨间启动','英语听力 + 今日规划'],['10:00','深度创作','毕业设计核心任务'],['14:30','技能成长','交互设计 / AI 实操'],['17:30','身体充电','训练 + 晚餐'],['21:30','输出与复盘','口播练习 + 日总结']];

function renderDate(){const d=new Date(),week=['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];$('#dateNum').textContent=String(d.getDate()).padStart(2,'0');$('#dateText').textContent=`${d.getMonth()+1}月 · ${week[d.getDay()]}`;const h=d.getHours();$('#greeting').textContent=`${h<11?'上午好':h<18?'下午好':'晚上好'}，Yuyu`;$('#weekNo').textContent=Math.ceil((((d-new Date(d.getFullYear(),0,1))/86400000)+new Date(d.getFullYear(),0,1).getDay()+1)/7)}
function renderTasks(filter='all'){const box=$('#taskList');box.innerHTML='';let list=state.tasks.filter(t=>filter==='done'?t.done:filter==='focus'?t.important:true);list.forEach(t=>{const row=document.createElement('label');row.className=`task-row ${t.done?'done':''}`;row.innerHTML=`<input class="task-check" type="checkbox" ${t.done?'checked':''}><div class="task-main"><b>${esc(t.title)}</b><span>${esc(t.meta)}</span></div><span class="task-tag ${t.important?'important':''}">${esc(t.tag||'日常')}</span>`;row.querySelector('input').addEventListener('change',e=>{t.done=e.target.checked;save();renderTasks(filter);updateStats()});box.append(row)});updateStats()}
function updateStats(){const done=state.tasks.filter(t=>t.done).length,total=state.tasks.length,rate=Math.round(done/Math.max(total,1)*100);$('#taskCounter').textContent=`${done} / ${total} 已完成`;$('#taskStat').textContent=`${done}/${total}`;$('#taskRate').textContent=done?`完成 ${rate}%`:'待开启';$('#focusMinutes').textContent=state.focus;$('#waterValue').textContent=`${state.water} / 1800 ml`;$('#streakSide').textContent=`连续成长 ${done===total?2:1} 天`;$('#streakValue').textContent=done===total?2:1;renderWater()}
function renderIdeas(seed=new Date().getDate()){const selected=[0,1,2].map((_,i)=>ideas[(seed+i)%ideas.length]);$('#ideaGrid').innerHTML=selected.map((x,i)=>`<article class="panel idea-card"><div class="idea-top"><span class="platform ${x.platform}">${x.label}</span><span class="heat">● ${x.heat}</span></div><h3>${x.title}</h3><p>${x.desc}</p><div class="analysis-tags">${x.tags.map(t=>`<span>${t}</span>`).join('')}</div><div class="idea-actions"><button data-add-idea="${i}">＋ 加入计划</button><a href="${x.url}" target="_blank" rel="noreferrer">去看看 ↗</a></div></article>`).join('');$$('[data-add-idea]').forEach((b,i)=>b.onclick=()=>{state.tasks.push({id:`idea-${Date.now()}`,title:selected[i].title,meta:'内容创作 · 30 分钟',tag:'灵感',important:false,done:false});save();renderTasks();toast('已加入今日计划')})}
function renderGrowth(){$('#growthGrid').innerHTML=growth.map(x=>`<article class="panel growth-card" style="--accent:${x.accent};--tone:${x.tone};--progress:${x.progress}%"><span class="growth-icon">${x.icon}</span><h3>${x.title}</h3><p>${x.desc}</p><div class="progress-meta"><span>本阶段进度</span><b>${x.progress}%</b></div><div class="progress-bar"><i></i></div><div class="growth-today"><b>TODAY</b>${x.today}</div><a href="${x.link}" target="_blank" rel="noreferrer">打开学习资源 ↗</a></article>`).join('')}
function renderTimeline(){$('#timeline').innerHTML=timeline.map(x=>`<div class="time-row"><time>${x[0]}</time><i class="time-line"></i><div><b>${x[1]}</b><small>${x[2]}</small></div></div>`).join('')}
function renderWater(){$('#waterCups').innerHTML=Array.from({length:8},(_,i)=>`<i class="cup ${i<Math.round(state.water/250)?'filled':''}"></i>`).join('')}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}
let toastTimer;function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),1800)}
function init(){renderDate();renderTasks();renderIdeas();renderGrowth();renderTimeline();$('#winText').value=state.review.win||'';$('#tomorrowText').value=state.review.tomorrow||'';if(state.mood)$$('#moodPicker button')[state.mood-1].classList.add('active');
  $('#randomQuote').onclick=()=>{const q=quotes[Math.floor(Math.random()*quotes.length)];$('#dailyTitle').textContent=q[0];$('#dailyQuote').textContent=q[1]};
  let ideaSeed=new Date().getDate();$('#refreshIdeas').onclick=()=>{renderIdeas(++ideaSeed);toast('灵感雷达已刷新')};
  $$('#taskFilters button').forEach(b=>b.onclick=()=>{$$('#taskFilters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderTasks(b.dataset.filter)});
  const modal=$('#taskModal');$('#addTaskBtn').onclick=()=>{modal.classList.add('show');modal.setAttribute('aria-hidden','false');setTimeout(()=>$('#taskTitleInput').focus(),50)};$('#closeModal').onclick=()=>closeModal();modal.onclick=e=>{if(e.target===modal)closeModal()};
  $('#taskForm').onsubmit=e=>{e.preventDefault();state.tasks.push({id:`custom-${Date.now()}`,title:$('#taskTitleInput').value.trim(),meta:`${$('#taskCategoryInput').value} · ${$('#taskTimeInput').value.trim()||'30 分钟'}`,tag:$('#taskImportantInput').checked?'今日重要':'自定义',important:$('#taskImportantInput').checked,done:false});save();renderTasks();e.target.reset();$('#taskTimeInput').value='30 分钟';closeModal();toast('新任务已加入今天')};
  $('#waterBtn').onclick=()=>{state.water=Math.min(2000,state.water+250);save();updateStats();toast(state.water>=1800?'今天的饮水目标达成啦！':'记录成功，记得慢慢喝')};
  $('#startFocus').onclick=()=>startFocus();$('#focusBtn').onclick=()=>{document.body.classList.toggle('focus-mode');toast(document.body.classList.contains('focus-mode')?'已进入专注模式':'已返回完整工作台')};
  $$('#moodPicker button').forEach(b=>b.onclick=()=>{state.mood=+b.dataset.mood;$$('#moodPicker button').forEach(x=>x.classList.toggle('active',x===b));save()});
  $('#saveReview').onclick=()=>{state.review={win:$('#winText').value,tomorrow:$('#tomorrowText').value};save();toast('今天被好好收藏起来了')};
  $('#openSettings').onclick=()=>toast('偏好设置将在下一版开放');
  const navs=[...$$('.nav-item'),...$$('.mobile-nav a')];navs.forEach(a=>a.onclick=()=>{const group=a.closest('.mobile-nav')?'.mobile-nav a':'.nav-item';$$(group).forEach(x=>x.classList.remove('active'));a.classList.add('active')});
}
function closeModal(){$('#taskModal').classList.remove('show');$('#taskModal').setAttribute('aria-hidden','true')}
function startFocus(){let left=25*60;const btn=$('#startFocus'),original=btn.innerHTML;btn.disabled=true;const tick=()=>{const m=String(Math.floor(left/60)).padStart(2,'0'),s=String(left%60).padStart(2,'0');btn.innerHTML=`<span>Ⅱ</span><div><b>专注中 ${m}:${s}</b><small>一次只做一件事</small></div>`;if(left--<=0){clearInterval(timer);state.focus+=25;save();updateStats();btn.innerHTML=original;btn.disabled=false;toast('完成 25 分钟专注，辛苦啦！')}};tick();const timer=setInterval(tick,1000)}
init();
