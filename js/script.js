/* ================================================================
   VEMU Library – Complete JavaScript
   ================================================================ */

/* ---- UTILITY ---- */
function pad(n){return n<10?'0'+n:n}
function fmtDate(d){const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const dt=new Date(d);return `${pad(dt.getDate())} ${months[dt.getMonth()]} ${dt.getFullYear()}`}
function today(){return new Date().toISOString().split('T')[0]}
function daysLate(due,ret){const d=new Date(due),r=new Date(ret);return Math.max(0,Math.floor((r-d)/86400000))}
function daysLeft(due){const d=new Date(due),n=new Date();return Math.floor((d-n)/86400000)}

function showToast(msg,type='info'){
  const t=document.getElementById('toast');if(!t)return;
  const icons={success:'fa-check-circle',error:'fa-times-circle',info:'fa-info-circle',warn:'fa-exclamation-triangle'};
  t.innerHTML=`<i class="fas ${icons[type]||'fa-info-circle'}"></i>${msg}`;
  t.className=`toast ${type} show`;
  clearTimeout(window._tt);
  window._tt=setTimeout(()=>t.classList.remove('show'),3500);
}

function sec(id,link){
  document.querySelectorAll('.sec').forEach(s=>s.classList.remove('active'));
  const s=document.getElementById('sec-'+id);if(s)s.classList.add('active');
  document.querySelectorAll('.ni').forEach(n=>n.classList.remove('active'));
  if(link)link.classList.add('active');
  const titles={dashboard:'Dashboard',manageUsers:'Manage Users',addUser:'Add User',assignRoles:'Assign Roles',allRecords:'All Records',allBooks:'Books Catalog',transactions:'Transactions',reports:'Reports',backup:'Backup & Restore',addBook:'Add Book',updateBook:'Update Book',deleteBook:'Delete Book',searchBook:'Search Books',issueBook:'Issue Book',returnBook:'Return Book',renewBook:'Renew Book',fineManage:'Fine Management',overdueBooks:'Overdue Books',memberManage:'Members',profile:'My Profile',myBooks:'My Books',reqBook:'Request Book',renewReq:'Renew Book',myFines:'My Fines',history:'Borrow History'};
  const pt=document.querySelector('.tb-vemu .tv-sub');
  if(pt&&titles[id])pt.textContent=titles[id];
  if(window.innerWidth<=768)document.getElementById('sidebar')?.classList.remove('mob-open');
}

function toggleSB(){
  const sb=document.getElementById('sidebar'),main=document.getElementById('main');
  if(!sb)return;
  if(window.innerWidth<=768){sb.classList.toggle('mob-open');}
  else{const c=sb.classList.toggle('collapsed');if(main)main.classList.toggle('sb-col',c);}
}

function toggleTheme(){
  const h=document.documentElement,ic=document.getElementById('thIcon');
  const t=h.getAttribute('data-theme')==='dark'?'light':'dark';
  h.setAttribute('data-theme',t);
  if(ic)ic.className=t==='dark'?'fas fa-moon':'fas fa-sun';
  localStorage.setItem('lib_theme',t);
}
function applyTheme(){
  const t=localStorage.getItem('lib_theme')||'dark';
  document.documentElement.setAttribute('data-theme',t);
  const ic=document.getElementById('thIcon');
  if(ic)ic.className=t==='dark'?'fas fa-moon':'fas fa-sun';
}

function toggleNotif(){
  const p=document.getElementById('notifDrop');if(p)p.classList.toggle('open');
}
document.addEventListener('click',function(e){
  const p=document.getElementById('notifDrop'),b=document.querySelector('.notif-btn');
  if(p&&!p.contains(e.target)&&b&&!b.contains(e.target))p.classList.remove('open');
});

function updateClock(){
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const now=new Date();
  const d=document.getElementById('d1'),t=document.getElementById('t1');
  if(d)d.textContent=`${days[now.getDay()]}, ${pad(now.getDate())} ${months[now.getMonth()]} ${now.getFullYear()}`;
  if(t){let h=now.getHours(),m=now.getMinutes(),s=now.getSeconds(),ap=h>=12?'PM':'AM';h=h%12||12;t.textContent=`${pad(h)}:${pad(m)}:${pad(s)} ${ap}`;}
}

function runCounters(){
  document.querySelectorAll('.cnt').forEach(el=>{
    const target=parseInt(el.getAttribute('data-t'));let cur=0;
    const step=Math.max(1,Math.floor(target/50));
    const ti=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur;if(cur>=target)clearInterval(ti);},25);
  });
}

function toggleEye(btn){
  const inp=btn.closest('.iw')?.querySelector('input');if(!inp)return;
  inp.type=inp.type==='password'?'text':'password';
  btn.className=inp.type==='password'?'fas fa-eye eye-tog':'fas fa-eye-slash eye-tog';
}

function openDelModal(){document.getElementById('delModal')?.classList.add('open')}
function closeModal(id){document.getElementById(id)?.classList.remove('open')}
function execDel(){closeModal('delModal');document.getElementById('dbCard').style.display='none';document.getElementById('db-srch').value='';showToast('📚 Book deleted!','success')}

function dlReport(type){
  const data={users:'Name,Username,Role,Dept,Status\nDr. A.Ramaiah,admin,Admin,Administration,Active',books:'BookID,Title,Author,Dept,Available\nVEMU-CSE-001,Java Complete Ref,Herbert Schildt,CSE,5',issues:'TxnID,Member,Book,IssueDate,DueDate\nTXN001,A.Venkata Suresh,Java Ref,01-Mar,15-Mar',returns:'TxnID,Member,Book,ReturnDate,Fine\nTXN004,A.Venkata Suresh,Data Structures,28-Feb,₹20',overdue:'Member,Book,DueDate,DaysLate,Fine\nT.Harish,Computer Networks,09-Mar,7,₹35',fines:'Member,Book,Fine,Status\nT.Harish,Computer Networks,₹35,Pending',monthly:'Month,Issued,Returned,Fines\nMarch 2026,342,89,₹185'};
  const csv=data[type]||'No data';
  const blob=new Blob([csv],{type:'text/csv'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=`vemu_${type}_report.csv`;a.click();URL.revokeObjectURL(url);
  showToast(`📥 ${type.charAt(0).toUpperCase()+type.slice(1)} report downloaded!`,'success');
}

function doBackup(){showToast('✅ Backup created: backup_'+new Date().toISOString().split('T')[0]+'.zip','success')}
function doRestore(inp){if(inp.files.length)showToast('✅ Database restored from '+inp.files[0].name,'success')}

// ================================================================
// AUTH (Login / Register)
// ================================================================
let selectedRole='admin';
const PAGES={admin:'admin.html',librarian:'librarian.html',faculty:'faculty.html',student:'student.html'};
const DEMO={admin:{u:'admin',p:'admin123'},librarian:{u:'librarian',p:'lib123'},faculty:{u:'faculty',p:'fac123'},student:{u:'student',p:'stu123'}};

function getStoredUsers(){
  try{return JSON.parse(localStorage.getItem('vemu_users'))||[];}catch{return [];} }
function setStoredUsers(users){localStorage.setItem('vemu_users',JSON.stringify(users));}
function ensureUsers(){
  const existing=getStoredUsers();
  if(!existing||!existing.length){setStoredUsers(USERS);return USERS;}
  return existing;
}

function initAuth(){
  ensureUsers();
  selectRole('admin',document.querySelector(".role-btn[data-role='admin']"));
  document.getElementById('authToggle')?.addEventListener('click',e=>{e.preventDefault();toggleAuthMode();});
}

function toggleAuthMode(){
  const loginForm=document.getElementById('loginForm');
  const regForm=document.getElementById('registerForm');
  const demo=document.getElementById('demoCreds');
  const authTitle=document.querySelector('.lc-header h3');
  const authDesc=document.querySelector('.lc-header p');
  const btnText=document.getElementById('btnText');
  const toggleText=document.getElementById('authSwitchText');
  const toggleLink=document.getElementById('authToggle');
  if(!loginForm||!regForm||!authTitle||!authDesc||!btnText||!toggleText||!toggleLink) return;
  const isLogin=loginForm.style.display!=='none';
  if(isLogin){
    loginForm.style.display='none';
    regForm.style.display='block';
    if(demo)demo.style.display='none';
    authTitle.textContent='Create Account';
    authDesc.textContent='Register a new account to access the portal';
    btnText.textContent='Register';
    toggleText.textContent='Already have an account?';
    toggleLink.textContent='Sign In';
  } else {
    loginForm.style.display='block';
    regForm.style.display='none';
    if(demo)demo.style.display='block';
    authTitle.textContent='Welcome Back';
    authDesc.textContent='Sign in to access the library portal';
    btnText.textContent='Sign In as ' + selectedRole.charAt(0).toUpperCase()+selectedRole.slice(1);
    toggleText.textContent="Don't have an account?";
    toggleLink.textContent='Register';
  }
}

function selectRole(role,btn){
  selectedRole=role;
  document.querySelectorAll('.role-btn').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  const labels={admin:'Admin Username',librarian:'Librarian ID',faculty:'Faculty ID',student:'Roll Number / ID'};
  const el=document.getElementById('userLabel');if(el)el.textContent=labels[role];
  const btxt=document.getElementById('btnText');
  const loginForm=document.getElementById('loginForm');
  if(btxt&&loginForm&&loginForm.style.display!=='none') btxt.textContent=`Sign In as ${role.charAt(0).toUpperCase()+role.slice(1)}`;
  const d=DEMO[role];
  const du=document.getElementById('demoU'),dp=document.getElementById('demoP');
  if(du)du.textContent=d.u;if(dp)dp.textContent=d.p;
  createParticles();
}

function doLogin(e){
  e.preventDefault();
  const u=document.getElementById('username')?.value.trim();
  const p=document.getElementById('password')?.value.trim();
  const users=getStoredUsers();
  const user=users.find(x=>x.username===u&&x.pass===p&&x.role.toLowerCase()===selectedRole);
  if(user){
    const btn=document.querySelector('.btn-signin');
    if(btn){btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Signing in...';btn.disabled=true;}
    setTimeout(()=>window.location.href=PAGES[selectedRole]||'admin.html',1100);
  } else {
    showToast('Invalid credentials! Check username/password and role.','error');
    const card=document.querySelector('.login-card');
    if(card){card.style.transform='translateX(-8px)';setTimeout(()=>{card.style.transform='translateX(8px)';setTimeout(()=>card.style.transform='',160)},80);}
  }
}

function doRegister(e){
  e.preventDefault();
  const name=document.getElementById('regName')?.value.trim();
  const username=document.getElementById('regUsername')?.value.trim();
  const pass=document.getElementById('regPassword')?.value.trim();
  const pass2=document.getElementById('regPassword2')?.value.trim();
  const role=document.getElementById('regRole')?.value;
  if(!name||!username||!pass||!pass2||!role){showToast('Please fill out all fields.','warn');return;}
  if(pass!==pass2){showToast('Passwords do not match.','error');return;}
  const users=getStoredUsers();
  if(users.find(u=>u.username.toLowerCase()===username.toLowerCase())){showToast('This username is already taken.','error');return;}
  const newUser={id:'U'+Date.now(),name,username,pass,role:role.charAt(0).toUpperCase()+role.slice(1),dept:'',email:'',phone:'',idNo:'',status:'Active'};
  users.push(newUser);
  setStoredUsers(users);
  showToast('Registration successful! Please sign in.','success');
  toggleAuthMode();
  document.getElementById('username').value=username;
  document.getElementById('password').value='';
}

function createParticles(){
  const c=document.getElementById('particles');if(!c)return;c.innerHTML='';
  const icons=['fa-book','fa-book-open','fa-graduation-cap','fa-scroll','fa-pencil-alt','fa-university','fa-award','fa-atlas'];
  for(let i=0;i<24;i++){
    const el=document.createElement('span');el.className='ptcl';
    el.innerHTML=`<i class="fas ${icons[i%icons.length]}"></i>`;
    el.style.cssText=`left:${Math.random()*100}%;font-size:${0.7+Math.random()*1.2}rem;animation-duration:${9+Math.random()*14}s;animation-delay:${Math.random()*10}s`;
    c.appendChild(el);
  }
}

// ================================================================
// ADMIN
// ================================================================
function initAdmin(){
  applyTheme();updateClock();setInterval(updateClock,1000);runCounters();
  document.querySelectorAll('input[type="date"]').forEach(i=>i.value=today());
  renderDeptTable();renderRecentActivity();renderAllRecordsStats();renderUsersTable();renderRoleTable();renderAllBooks();renderTxnTable();
  document.getElementById('totalFine').textContent='₹'+FINE_LIST.filter(f=>f.status==='Pending').reduce((a,b)=>a+b.fine,0);
}

function renderDeptTable(){
  const tb=document.getElementById('deptTable');if(!tb)return;
  tb.innerHTML=DEPTS.map((d,i)=>`<tr class="dept-row"><td>${i+1}</td><td><b>${d.name}</b></td><td>${d.books.toLocaleString()}</td><td>${d.issued}</td><td>${d.available.toLocaleString()}</td></tr>`).join('');
}

function renderRecentActivity(){
  const el=document.getElementById('recentActivity');if(!el)return;
  el.innerHTML=RECENT_ACTIVITIES.map(a=>`<div class="act-i ${a.type}"><div class="act-dot"></div><div><span>${a.text}</span><small>${a.time}</small></div></div>`).join('');
}

let editingUserId=null;
function renderUsersTable(filtered=null){
  const tb=document.getElementById('usersTable');if(!tb)return;
  const list=filtered||USERS;
  tb.innerHTML=list.map(u=>`<tr><td>${u.id}</td><td><b>${u.name}</b></td><td>${u.username}</td><td><span class="role-badge ${u.role.toLowerCase()}">${u.role}</span></td><td>${u.dept}</td><td><span class="status-badge ${u.status.toLowerCase()}">${u.status}</span></td><td><button class="btn-xs edit" onclick="openEditUser('${u.id}')"><i class="fas fa-edit"></i></button><button class="btn-xs del" onclick="delUser('${u.id}')"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function filterUsers(){
  const q=(document.getElementById('userSearch')?.value||'').toLowerCase();
  const rf=(document.getElementById('roleFilter')?.value||'').toLowerCase();
  renderUsersTable(USERS.filter(u=>(!q||u.name.toLowerCase().includes(q)||u.username.toLowerCase().includes(q)||u.id.toLowerCase().includes(q))&&(!rf||u.role.toLowerCase()===rf)));
}

function openEditUser(id){
  const u=USERS.find(x=>x.id===id);if(!u)return;
  editingUserId=id;
  document.getElementById('eu-name').value=u.name;
  document.getElementById('eu-role').value=u.role;
  document.getElementById('eu-status').value=u.status;
  document.getElementById('editUserModal').classList.add('open');
}
function saveUserEdit(){
  const u=USERS.find(x=>x.id===editingUserId);
  if(u){u.name=document.getElementById('eu-name').value;u.role=document.getElementById('eu-role').value;u.status=document.getElementById('eu-status').value;}
  closeModal('editUserModal');renderUsersTable();showToast('User updated!','success');
}
function delUser(id){if(confirm('Delete this user?')){const i=USERS.findIndex(x=>x.id===id);if(i>-1)USERS.splice(i,1);renderUsersTable();showToast('User deleted.','info');}}

function addUser(e){
  e.preventDefault();
  const name=document.getElementById('nu-name').value;
  const username=document.getElementById('nu-user').value;
  const role=document.getElementById('nu-role').value;
  USERS.push({id:'U'+(USERS.length+1).toString().padStart(3,'0'),name,username,pass:'pass123',role,dept:document.getElementById('nu-dept').value,email:document.getElementById('nu-email').value,phone:document.getElementById('nu-phone').value,idNo:document.getElementById('nu-idno').value,status:'Active'});
  showToast(`✅ User "${name}" created as ${role}!`,'success');e.target.reset();renderUsersTable();
}

function renderRoleTable(filtered=null){
  const tb=document.getElementById('roleTable');if(!tb)return;
  const list=filtered||USERS;
  tb.innerHTML=list.map(u=>`<tr><td>${u.id}</td><td><b>${u.name}</b></td><td><span class="role-badge ${u.role.toLowerCase()}">${u.role}</span></td><td><select class="fsel" id="nr-${u.id}" style="padding:6px 10px"><option ${u.role==='Admin'?'selected':''}>Admin</option><option ${u.role==='Librarian'?'selected':''}>Librarian</option><option ${u.role==='Faculty'?'selected':''}>Faculty</option><option ${u.role==='Student'?'selected':''}>Student</option></select></td><td><button class="btn-xs pay" onclick="saveRole('${u.id}')"><i class="fas fa-save"></i> Save</button></td></tr>`).join('');
}
function saveRole(id){
  const u=USERS.find(x=>x.id===id);const sel=document.getElementById('nr-'+id);
  if(u&&sel){u.role=sel.value;renderRoleTable();renderUsersTable();showToast('Role updated!','success');}
}
function filterRoleTable(){
  const q=(document.getElementById('roleSearch')?.value||'').toLowerCase();
  renderRoleTable(USERS.filter(u=>!q||u.name.toLowerCase().includes(q)||u.id.toLowerCase().includes(q)));
}

function renderAllRecordsStats(){
  const el1=document.getElementById('rs-books'),el2=document.getElementById('rs-issued'),el3=document.getElementById('rs-over'),el4=document.getElementById('rs-fine');
  if(el1)el1.textContent=BOOKS.length;
  if(el2)el2.textContent=TRANSACTIONS.filter(t=>t.status==='Issued'||t.status==='Overdue').length;
  if(el3)el3.textContent=TRANSACTIONS.filter(t=>t.status==='Overdue').length;
  if(el4)el4.textContent='₹'+TRANSACTIONS.reduce((a,t)=>a+t.fine,0);
}
function renderAllBooks(filtered=null){
  const tb=document.getElementById('allBooksTable');if(!tb)return;
  const list=filtered||BOOKS;
  tb.innerHTML=list.map(b=>`<tr><td>${b.id}</td><td><b>${b.title}</b></td><td>${b.author}</td><td>${b.dept}</td><td>${b.qty}</td><td>${b.available}</td><td><span class="status-badge ${b.available>0?'active':'issued'}">${b.available>0?'Available':'Issued Out'}</span></td></tr>`).join('');
}
function filterBooks(){
  const q=(document.getElementById('bookSrch')?.value||'').toLowerCase();
  const df=(document.getElementById('deptFilter')?.value||'');
  renderAllBooks(BOOKS.filter(b=>(!q||b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q))&&(!df||b.dept===df)));
}
function filterRecords(){
  const f=(document.getElementById('recFilter')?.value||'');
  renderAllRecordsTable(f?TRANSACTIONS.filter(t=>t.status.includes(f)):TRANSACTIONS);
}
function renderAllRecordsTable(list=TRANSACTIONS){
  const tb=document.getElementById('allRecordsTable');if(!tb)return;
  tb.innerHTML=list.map(t=>`<tr><td>${t.id}</td><td>${t.memberName}</td><td>${t.bookTitle}</td><td><span class="status-badge ${t.status==='Returned'?'returned':t.status==='Overdue'?'overdue':'issued'}">${t.status==='Issued'?'Issue':t.status==='Returned'?'Return':'Overdue'}</span></td><td>${fmtDate(t.issueDate)}</td><td>${fmtDate(t.dueDate)}</td><td class="fine-cell">${t.fine>0?'₹'+t.fine:'—'}</td><td><span class="status-badge ${t.status.toLowerCase()}">${t.status}</span></td></tr>`).join('');
}
function renderTxnTable(){renderAllRecordsTable();}

// ================================================================
// LIBRARIAN
// ================================================================
function initLibrarian(){
  applyTheme();updateClock();setInterval(updateClock,1000);runCounters();
  document.querySelectorAll('input[type="date"]').forEach(i=>i.value=today());
  renderTopBooks();renderTodayActivity();renderOverdueAlert();renderCatBars();renderFineTable();renderOverdueTable();renderMembersTable();renderLibBookSearch();
  document.getElementById('libFine').textContent='₹'+FINE_LIST.filter(f=>f.status==='Pending').reduce((a,b)=>a+b.fine,0);
  document.getElementById('overdueTotal').textContent='₹'+OVERDUE_LIST.reduce((a,b)=>a+b.fine,0);
  document.getElementById('overdueCount').textContent=OVERDUE_LIST.length+' books overdue.';
}
function renderTopBooks(){
  const el=document.getElementById('topBooks');if(!el)return;
  el.innerHTML=TOP_BOOKS.map(b=>{
    const pct=Math.round(b.count/86*100);
    return `<div class="top-book-item"><div class="tb-rank r${b.rank}">${b.rank}</div><div style="flex:1"><span style="font-size:.83rem;font-weight:700;color:var(--txt)">${b.title}</span><div class="tb-bar"><div class="tb-fill" style="width:${pct}%"></div></div></div><span class="tb-cnt">${b.count}x</span></div>`;
  }).join('');
}
function renderTodayActivity(){
  const el=document.getElementById('todayActivity');if(!el)return;
  el.innerHTML=RECENT_ACTIVITIES.map(a=>`<div class="act-i ${a.type}"><div class="act-dot"></div><div><span>${a.text}</span><small>${a.time}</small></div></div>`).join('');
}
function renderOverdueAlert(){
  const tb=document.getElementById('overdueAlert');if(!tb)return;
  tb.innerHTML=OVERDUE_LIST.slice(0,4).map(o=>`<tr><td>${o.member}</td><td>${o.book}</td><td>${o.due} Mar</td><td><span class="overdue-badge">${o.days}d</span></td><td class="fine-cell">₹${o.fine}</td></tr>`).join('');
}
function renderCatBars(){
  const el=document.getElementById('catBars');if(!el)return;
  const max=Math.max(...CAT_STATS.map(c=>c.count));
  el.innerHTML=CAT_STATS.map(c=>`<div class="cat-bar-item"><div class="cb-label">${c.name}</div><div class="cb-bar"><div class="cb-fill" style="width:${Math.round(c.count/max*100)}%;background:${c.color}"></div></div><div class="cb-count">${c.count}</div></div>`).join('');
}
function renderFineTable(){
  const tb=document.getElementById('fineTable');if(!tb)return;
  tb.innerHTML=FINE_LIST.map((f,i)=>`<tr><td>${f.member}</td><td>${f.id}</td><td>${f.book}</td><td>${f.due}</td><td><span class="overdue-badge">${f.days}d</span></td><td class="fine-cell">₹${f.fine}</td><td><span class="status-badge ${f.status.toLowerCase()}">${f.status}</span></td><td><button class="btn-xs pay" onclick="payFineRow(${i})"><i class="fas fa-check"></i> Pay</button><button class="btn-xs clr" onclick="clearFineRow(${i})"><i class="fas fa-times"></i></button></td></tr>`).join('');
}
function payFineRow(i){FINE_LIST[i].status='Paid';renderFineTable();showToast('💳 Fine paid!','success')}
function clearFineRow(i){FINE_LIST.splice(i,1);renderFineTable();showToast('Fine cleared.','info')}
function renderOverdueTable(){
  const tb=document.getElementById('overdueTable');if(!tb)return;
  tb.innerHTML=OVERDUE_LIST.map(o=>`<tr><td>${o.member}</td><td><span class="role-badge ${o.role.toLowerCase()}">${o.role}</span></td><td>${o.dept}</td><td>${o.book}</td><td>${o.issue} Mar</td><td>${o.due} Mar</td><td><span class="overdue-badge">${o.days} days</span></td><td class="fine-cell">₹${o.fine}</td></tr>`).join('');
}
function renderMembersTable(filtered=null){
  const tb=document.getElementById('membersTable');if(!tb)return;
  const list=filtered||MEMBERS;
  tb.innerHTML=list.map(m=>`<tr><td>${m.id}</td><td><b>${m.name}</b></td><td><span class="role-badge ${m.role.toLowerCase()}">${m.role}</span></td><td>${m.dept}</td><td>${m.issued}</td><td class="fine-cell">${m.fine>0?'₹'+m.fine:'—'}</td><td><span class="status-badge ${m.status.toLowerCase()}">${m.status}</span></td></tr>`).join('');
}
function filterMembers(){
  const q=(document.getElementById('memSearch')?.value||'').toLowerCase();
  const rf=(document.getElementById('memRoleF')?.value||'');
  renderMembersTable(MEMBERS.filter(m=>(!q||m.name.toLowerCase().includes(q)||m.id.toLowerCase().includes(q))&&(!rf||m.role===rf)));
}
function renderLibBookSearch(){doBookSearch();}
function doBookSearch(){
  const q=(document.getElementById('sb-q')?.value||'').toLowerCase();
  const d=(document.getElementById('sb-dept')?.value||'');
  const c=(document.getElementById('sb-cat')?.value||'');
  const av=(document.getElementById('sb-av')?.value||'');
  const res=BOOKS.filter(b=>(!q||b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q)||b.id.toLowerCase().includes(q))&&(!d||b.dept===d)&&(!c||b.cat===c)&&(!av||(av==='available'?b.available>0:b.available===0)));
  const tb=document.getElementById('sbResults');if(!tb)return;
  tb.innerHTML=res.length===0?`<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--txt2)"><i class="fas fa-search" style="font-size:1.5rem;display:block;margin-bottom:8px"></i>No books found</td></tr>`:res.map(b=>`<tr><td>${b.id}</td><td><b>${b.title}</b></td><td>${b.author}</td><td>${b.dept}</td><td>${b.cat}</td><td>${b.qty}</td><td>${b.available}</td><td><span class="status-badge ${b.available>0?'active':'issued'}">${b.available>0?'Available':'Issued Out'}</span></td></tr>`).join('');
}

function searchBookEdit(){
  const v=document.getElementById('ub-srch')?.value.trim();
  if(!v){showToast('Enter a book ID','error');return;}
  document.getElementById('ubForm').style.display='block';
  showToast('Book found: '+v,'info');
}
function saveBookUpdate(){
  const t=document.getElementById('ub-t')?.value;
  showToast(`✅ Book "${t}" updated!`,'success');
}
function searchBookDel(){
  const v=document.getElementById('db-srch')?.value.trim();
  if(!v){showToast('Enter book ID','error');return;}
  document.getElementById('dbCard').style.display='flex';
  showToast('Book found!','info');
}

function addBook(e){
  e.preventDefault();
  const title=document.getElementById('ab-title').value;
  showToast(`✅ Book "${title}" added to library!`,'success');e.target.reset();
}
function issueBook(e){
  e.preventDefault();
  const name=document.getElementById('ib-mname').value,btitle=document.getElementById('ib-btitle').value;
  showToast(`✅ "${btitle}" issued to ${name}!`,'success');e.target.reset();
  document.querySelectorAll('#sec-issueBook input[type="date"]').forEach(i=>i.value=today());
}
function returnBook(e){
  e.preventDefault();
  const id=document.getElementById('rb-mid').value;
  showToast(`✅ Book returned for member ${id}!`,'success');e.target.reset();
  document.getElementById('fineBox').style.display='none';
}
function renewBook(e){
  e.preventDefault();
  const bid=document.getElementById('rew-bid').value,days=document.getElementById('rew-days').value;
  showToast(`✅ Book ${bid} renewed for ${days} more days!`,'success');e.target.reset();
}
function calcFine(){
  const due=document.getElementById('rb-ddate')?.value,ret=document.getElementById('rb-rdate')?.value;
  if(!due||!ret){showToast('Select both dates','error');return;}
  const dl=daysLate(due,ret),fine=dl*5;
  const box=document.getElementById('fineBox'),msg=document.getElementById('fineMsg'),amt=document.getElementById('fineAmt');
  if(box)box.style.display='block';
  if(dl<=0){
    if(msg)msg.textContent='✅ No fine – returned on time!';if(amt)amt.textContent='';
    box.querySelector('.fi-inner').style.cssText='background:rgba(46,204,113,.1);border-color:rgba(46,204,113,.2)';
    box.querySelector('i').style.color='var(--green)';box.querySelector('b').style.color='var(--green)';
  } else {
    if(msg)msg.textContent=`⚠️ ${dl} day(s) late. Fine:`;if(amt)amt.textContent=`₹${fine}`;
    box.querySelector('.fi-inner').style.cssText='background:rgba(231,76,60,.08);border-color:rgba(231,76,60,.2)';
    box.querySelector('i').style.color='var(--red)';box.querySelector('b').style.color='var(--red)';
  }
}

// ================================================================
// FACULTY
// ================================================================
function initFaculty(){
  applyTheme();updateClock();setInterval(updateClock,1000);runCounters();
  document.querySelectorAll('input[type="date"]').forEach(i=>i.value=today());
  renderFacIssuedBooks();renderFacAllBooks();renderFacRecommended();renderFacSearch();renderFacFines();
}
function renderFacIssuedBooks(){
  const tb=document.getElementById('facIssuedBooks');if(!tb)return;
  tb.innerHTML=FAC_ISSUED.map(b=>{
    const dl=b.daysLeft;
    const s=dl<0?'overdue':dl<=7?'Due Soon':'Issued';
    const sc=dl<0?'overdue':dl<=7?'issued':'active';
    return `<tr><td>${b.id}</td><td><b>${b.title}</b></td><td>${b.issueDate}</td><td>${b.dueDate}</td><td style="color:${dl<0?'var(--red)':dl<=7?'var(--orange)':'var(--green)'}">${dl<0?Math.abs(dl)+' days late':dl+' days left'}</td><td><span class="status-badge ${sc}">${s}</span></td></tr>`;
  }).join('');
}
function renderFacAllBooks(){
  const tb=document.getElementById('facAllBooks');if(!tb)return;
  tb.innerHTML=FAC_ISSUED.map(b=>{
    const dl=b.daysLeft;
    return `<tr><td>${b.id}</td><td><b>${b.title}</b></td><td>${b.author}</td><td>${b.issueDate}</td><td>${b.dueDate}</td><td style="color:${dl<0?'var(--red)':dl<=7?'var(--orange)':'var(--green)'}">${dl<0?Math.abs(dl)+' days late':dl+' days'}</td><td><span class="status-badge ${dl<0?'overdue':dl<=7?'issued':'active'}">${dl<0?'Overdue':dl<=7?'Due Soon':'Active'}</span></td><td><button class="btn-xs req" onclick="showToast('Renewal request sent!','success')"><i class="fas fa-sync"></i> Renew</button></td></tr>`;
  }).join('');
}
function renderFacRecommended(){
  const el=document.getElementById('facRecommended');if(!el)return;
  el.innerHTML=RECOMMENDED.map(r=>`<div class="rec-item"><div class="rec-cover" style="background:linear-gradient(135deg,${r.color},${r.color}99)"><i class="fas fa-book"></i></div><div class="rec-info"><span>${r.title}</span><small>${r.author}</small><a class="req-link" href="#" onclick="showToast('Request sent!','success')"><i class="fas fa-hand-point-right"></i> Request</a></div></div>`).join('');
}
function renderFacSearch(){doFacSearch();}
function doFacSearch(){
  const q=(document.getElementById('fac-srchq')?.value||'').toLowerCase();
  const d=(document.getElementById('fac-dept')?.value||'');
  const res=BOOKS.filter(b=>(!q||b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q))&&(!d||b.dept===d));
  const tb=document.getElementById('facSearchRes');if(!tb)return;
  tb.innerHTML=res.length===0?`<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--txt2)">No books found</td></tr>`:res.map(b=>`<tr><td>${b.id}</td><td><b>${b.title}</b></td><td>${b.author}</td><td>${b.dept}</td><td><span class="status-badge ${b.available>0?'active':'issued'}">${b.available>0?b.available+' copies':'Issued Out'}</span></td><td><button class="btn-xs req" onclick="showToast('Book request sent to librarian!','success')"><i class="fas fa-hand-point-right"></i> Request</button></td></tr>`).join('');
}
function renderFacFines(){
  const tb=document.getElementById('facFinesTable');if(!tb)return;
  tb.innerHTML=`<tr><td colspan="5" style="text-align:center;padding:20px;color:var(--green)"><i class="fas fa-check-circle" style="font-size:1.5rem;display:block;margin-bottom:8px"></i> No pending fines!</td></tr>`;
}
function facRequestBook(e){e.preventDefault();showToast('📚 Book request submitted to librarian!','success');e.target.reset();}
function facRenewBook(e){e.preventDefault();showToast('🔄 Renewal request submitted!','success');e.target.reset();}

// ================================================================
// STUDENT
// ================================================================
function initStudent(){
  applyTheme();updateClock();setInterval(updateClock,1000);runCounters();
  document.querySelectorAll('input[type="date"]').forEach(i=>i.value=today());
  renderStuIssuedBooks();renderStuAllBooks();renderStuRecommended();renderStuSearch();renderStuFines();renderStuHistory();
}
function renderStuIssuedBooks(){
  const tb=document.getElementById('stuIssuedBooks');if(!tb)return;
  tb.innerHTML=STU_ISSUED.map(b=>{
    const dl=b.daysLeft;
    const s=dl<0?'overdue':dl<=3?'Due Soon':'Active';
    const sc=dl<0?'overdue':dl<=3?'issued':'active';
    return `<tr><td><b>${b.title}</b></td><td>${b.issueDate}</td><td>${b.dueDate}</td><td style="color:${dl<0?'var(--red)':dl<=3?'var(--orange)':'var(--green)'}">${dl<0?Math.abs(dl)+' days late':dl+' days left'}</td><td><span class="status-badge ${sc}">${s}</span></td></tr>`;
  }).join('');
}
function renderStuAllBooks(){
  const tb=document.getElementById('stuAllBooks');if(!tb)return;
  tb.innerHTML=STU_ISSUED.map(b=>{
    const dl=b.daysLeft;
    return `<tr><td>${b.id}</td><td><b>${b.title}</b></td><td>${b.author}</td><td>${b.issueDate}</td><td>${b.dueDate}</td><td style="color:${dl<0?'var(--red)':dl<=3?'var(--orange)':'var(--green)'}">${dl<0?Math.abs(dl)+' days late':dl+' days'}</td><td><span class="status-badge ${dl<0?'overdue':dl<=3?'issued':'active'}">${dl<0?'Overdue':dl<=3?'Due Soon':'Active'}</span></td></tr>`;
  }).join('');
}
function renderStuRecommended(){
  const el=document.getElementById('stuRecommended');if(!el)return;
  el.innerHTML=RECOMMENDED.map(r=>`<div class="rec-item"><div class="rec-cover" style="background:linear-gradient(135deg,${r.color},${r.color}99)"><i class="fas fa-book"></i></div><div class="rec-info"><span>${r.title}</span><small>${r.author}</small><a class="req-link" href="#" onclick="showToast('Book requested!','success')"><i class="fas fa-hand-point-right"></i> Request</a></div></div>`).join('');
}
function doStuSearch(){
  const q=(document.getElementById('stu-srchq')?.value||'').toLowerCase();
  const d=(document.getElementById('stu-dept')?.value||'');
  const av=(document.getElementById('stu-av')?.value||'');
  const res=BOOKS.filter(b=>(!q||b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q))&&(!d||b.dept===d)&&(!av||(av==='available'?b.available>0:b.available===0)));
  const tb=document.getElementById('stuSearchRes');if(!tb)return;
  tb.innerHTML=res.length===0?`<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--txt2)">No books found</td></tr>`:res.map(b=>`<tr><td>${b.id}</td><td><b>${b.title}</b></td><td>${b.author}</td><td>${b.dept}</td><td><span class="status-badge ${b.available>0?'active':'issued'}">${b.available>0?b.available+' available':'Issued Out'}</span></td><td>${b.available>0?`<button class="btn-xs req" onclick="showToast('Request sent!','success')"><i class='fas fa-hand-point-right'></i> Request</button>`:'—'}</td></tr>`).join('');
}
function renderStuFines(){
  const tb=document.getElementById('stuFinesTable');if(!tb)return;
  const over=STU_ISSUED.filter(b=>b.daysLeft<0);
  if(over.length===0){
    tb.innerHTML=`<tr><td colspan="5" style="text-align:center;padding:20px;color:var(--green)"><i class="fas fa-check-circle" style="font-size:1.5rem;display:block;margin-bottom:8px"></i> No fines! Keep it up!</td></tr>`;
  } else {
    tb.innerHTML=over.map(b=>`<tr><td>${b.title}</td><td>${b.dueDate}</td><td><span class="overdue-badge">${Math.abs(b.daysLeft)} days</span></td><td class="fine-cell">₹${Math.abs(b.daysLeft)*2}</td><td><span class="status-badge pending">Pending</span></td></tr>`).join('');
  }
}
function renderStuHistory(){
  const tb=document.getElementById('stuHistory');if(!tb)return;
  tb.innerHTML=STU_HISTORY.map(h=>`<tr><td>${h.no}</td><td><b>${h.title}</b></td><td>${h.author}</td><td>${h.issueDate}</td><td>${h.returnDate}</td><td class="${h.fine==='₹0'?'':'fine-cell'}">${h.fine}</td><td><span class="status-badge returned">Returned</span></td></tr>`).join('');
}
function stuRequestBook(e){e.preventDefault();showToast('📚 Book request submitted!','success');e.target.reset();}
function stuRenewBook(e){e.preventDefault();showToast('🔄 Renewal request submitted to librarian!','success');e.target.reset();}

// ================================================================
// INIT on DOM ready
// ================================================================
document.addEventListener('DOMContentLoaded',()=>{
  applyTheme();
  createParticles(); // login page
  initAuth();
  updateClock();setInterval(updateClock,1000);
  document.querySelectorAll('input[type="date"]').forEach(i=>i.value=today());
  // Animate cards
  setTimeout(()=>{
    document.querySelectorAll('.sc').forEach((c,i)=>{
      c.style.opacity='0';c.style.transform='translateY(18px)';
      setTimeout(()=>{c.style.transition='all .4s ease';c.style.opacity='1';c.style.transform='translateY(0)';},i*70);
    });
  },100);
});
