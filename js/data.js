/* ================================================================
   VEMU Library – Sample Data
   ================================================================ */

const USERS = [
  {id:'U001',name:'Dr. A. Ramaiah',username:'admin',pass:'admin123',role:'Admin',dept:'Administration',email:'admin@vemu.ac.in',phone:'9440001234',idNo:'ADMIN-001',status:'Active'},
  {id:'U002',name:'Mrs. Padma Lakshmi',username:'librarian',pass:'lib123',role:'Librarian',dept:'Central Library',email:'librarian@vemu.ac.in',phone:'9440012345',idNo:'LIB-001',status:'Active'},
  {id:'U003',name:'Dr. Ravi Kumar',username:'faculty',pass:'fac123',role:'Faculty',dept:'CSE',email:'ravi.kumar@vemu.ac.in',phone:'9876543210',idNo:'FAC-CSE-042',status:'Active'},
  {id:'U004',name:'A. Venkata Suresh',username:'student',pass:'stu123',role:'Student',dept:'CSE',email:'22a81a0501@vemu.ac.in',phone:'9123456789',idNo:'22A81A0501',status:'Active'},
  {id:'U005',name:'M. Srinivas Rao',username:'faculty2',pass:'fac456',role:'Faculty',dept:'ECE',email:'srinivas@vemu.ac.in',phone:'9876500011',idNo:'FAC-ECE-018',status:'Active'},
  {id:'U006',name:'K. Priya Reddy',username:'student2',pass:'stu456',role:'Student',dept:'ECE',email:'21a81a0412@vemu.ac.in',phone:'9654321098',idNo:'21A81A0412',status:'Active'},
  {id:'U007',name:'B. Nagaraju',username:'lib2',pass:'lib456',role:'Librarian',dept:'Central Library',email:'nagaraju@vemu.ac.in',phone:'9440054321',idNo:'LIB-002',status:'Active'},
  {id:'U008',name:'P. Kavitha',username:'student3',pass:'stu789',role:'Student',dept:'ME',email:'23a81a0312@vemu.ac.in',phone:'9234567890',idNo:'23A81A0312',status:'Inactive'},
  {id:'U009',name:'S. Chandra Mohan',username:'faculty3',pass:'fac789',role:'Faculty',dept:'EEE',email:'chandra@vemu.ac.in',phone:'9898989898',idNo:'FAC-EEE-009',status:'Active'},
  {id:'U010',name:'T. Harish',username:'student4',pass:'stu000',role:'Student',dept:'IT',email:'22a85a0123@vemu.ac.in',phone:'9012345678',idNo:'22A85A0123',status:'Active'},
];

const BOOKS = [
  {id:'VEMU-CSE-001',title:'Java: The Complete Reference',author:'Herbert Schildt',publisher:'McGraw Hill',isbn:'9780071808552',dept:'CSE',cat:'Programming',edition:'11th',year:2019,qty:8,available:5,shelf:'CSE-A-01',price:650,status:'available'},
  {id:'VEMU-CSE-002',title:'Python Crash Course',author:'Eric Matthes',publisher:'No Starch Press',isbn:'9781593279288',dept:'CSE',cat:'Programming',edition:'2nd',year:2019,qty:6,available:4,shelf:'CSE-A-02',price:520,status:'available'},
  {id:'VEMU-CSE-003',title:'Data Structures Using C',author:'Reema Thareja',publisher:'Oxford',isbn:'9780198099307',dept:'CSE',cat:'Programming',edition:'3rd',year:2020,qty:10,available:7,shelf:'CSE-A-03',price:480,status:'available'},
  {id:'VEMU-CSE-004',title:'DBMS – Ramez Elmasri',author:'Ramez Elmasri',publisher:'Pearson',isbn:'9780133970777',dept:'CSE',cat:'Databases',edition:'7th',year:2016,qty:7,available:3,shelf:'CSE-B-01',price:599,status:'available'},
  {id:'VEMU-CSE-005',title:'Artificial Intelligence – Russell',author:'Stuart Russell',publisher:'Pearson',isbn:'9780134610993',dept:'CSE',cat:'AI/ML',edition:'4th',year:2020,qty:5,available:2,shelf:'CSE-B-02',price:780,status:'available'},
  {id:'VEMU-ECE-001',title:'Digital Electronics – Morris Mano',author:'M. Morris Mano',publisher:'Pearson',isbn:'9780132103107',dept:'ECE',cat:'Electronics',edition:'5th',year:2017,qty:8,available:6,shelf:'ECE-A-01',price:550,status:'available'},
  {id:'VEMU-ECE-002',title:'Signals and Systems – Oppenheim',author:'Alan Oppenheim',publisher:'Pearson',isbn:'9780138147570',dept:'ECE',cat:'Signals',edition:'2nd',year:1997,qty:5,available:0,shelf:'ECE-A-02',price:620,status:'issued'},
  {id:'VEMU-EEE-001',title:'Electrical Machines – Chapman',author:'Stephen Chapman',publisher:'McGraw Hill',isbn:'9780073366975',dept:'EEE',cat:'Electrical',edition:'5th',year:2011,qty:6,available:4,shelf:'EEE-A-01',price:580,status:'available'},
  {id:'VEMU-ME-001',title:'Engineering Mechanics – Beer Johnston',author:'Ferdinand Beer',publisher:'McGraw Hill',isbn:'9780073398136',dept:'ME',cat:'Mechanics',edition:'10th',year:2012,qty:7,available:5,shelf:'ME-A-01',price:700,status:'available'},
  {id:'VEMU-IT-001',title:'Computer Networks – Tanenbaum',author:'Andrew Tanenbaum',publisher:'Pearson',isbn:'9780132126953',dept:'IT',cat:'Networks',edition:'5th',year:2010,qty:6,available:1,shelf:'IT-A-01',price:620,status:'available'},
  {id:'VEMU-MBA-001',title:'Management – Robbins',author:'Stephen Robbins',publisher:'Pearson',isbn:'9780133910292',dept:'MBA',cat:'Management',edition:'14th',year:2016,qty:4,available:3,shelf:'MBA-A-01',price:680,status:'available'},
  {id:'VEMU-CSE-006',title:'Machine Learning – Mitchell',author:'Tom Mitchell',publisher:'McGraw Hill',isbn:'9780070428072',dept:'CSE',cat:'AI/ML',edition:'1st',year:1997,qty:4,available:2,shelf:'CSE-B-03',price:480,status:'available'},
];

const TRANSACTIONS = [
  {id:'TXN001',memberId:'U004',memberName:'A. Venkata Suresh',role:'Student',dept:'CSE',bookId:'VEMU-CSE-001',bookTitle:'Java: The Complete Reference',issueDate:'2026-03-01',dueDate:'2026-03-15',returnDate:null,fine:5,status:'Overdue'},
  {id:'TXN002',memberId:'U006',memberName:'K. Priya Reddy',role:'Student',dept:'ECE',bookId:'VEMU-ECE-002',bookTitle:'Signals and Systems – Oppenheim',issueDate:'2026-03-05',dueDate:'2026-03-19',returnDate:null,fine:0,status:'Issued'},
  {id:'TXN003',memberId:'U003',memberName:'Dr. Ravi Kumar',role:'Faculty',dept:'CSE',bookId:'VEMU-CSE-005',bookTitle:'Artificial Intelligence – Russell',issueDate:'2026-02-20',dueDate:'2026-03-20',returnDate:null,fine:0,status:'Issued'},
  {id:'TXN004',memberId:'U004',memberName:'A. Venkata Suresh',role:'Student',dept:'CSE',bookId:'VEMU-CSE-003',bookTitle:'Data Structures Using C',issueDate:'2026-02-10',dueDate:'2026-02-24',returnDate:'2026-02-28',fine:20,status:'Returned'},
  {id:'TXN005',memberId:'U010',memberName:'T. Harish',role:'Student',dept:'IT',bookId:'VEMU-IT-001',bookTitle:'Computer Networks – Tanenbaum',issueDate:'2026-03-02',dueDate:'2026-03-09',returnDate:null,fine:35,status:'Overdue'},
  {id:'TXN006',memberId:'U009',memberName:'S. Chandra Mohan',role:'Faculty',dept:'EEE',bookId:'VEMU-EEE-001',bookTitle:'Electrical Machines – Chapman',issueDate:'2026-03-08',dueDate:'2026-04-08',returnDate:null,fine:0,status:'Issued'},
];

const DEPTS = [
  {name:'CSE',books:2840,issued:120,available:2720},
  {name:'ECE',books:1960,issued:88,available:1872},
  {name:'EEE',books:1420,issued:54,available:1366},
  {name:'ME',books:1280,issued:42,available:1238},
  {name:'CE',books:920,issued:28,available:892},
  {name:'IT',books:1100,issued:38,available:1062},
  {name:'MBA',books:820,issued:22,available:798},
];

const RECENT_ACTIVITIES = [
  {type:'ac-iss',icon:'fa-hand-holding-heart',text:'Book issued to <b>A.Venkata Suresh</b>',time:'Today, 09:15 AM'},
  {type:'ac-ret',icon:'fa-undo',text:'<b>K.Priya Reddy</b> returned Data Structures',time:'Today, 10:30 AM'},
  {type:'ac-add',icon:'fa-plus',text:'Book <b>"ML Guide"</b> added to catalog',time:'Today, 11:00 AM'},
  {type:'ac-fin',icon:'fa-rupee-sign',text:'Fine ₹35 paid by <b>T. Harish</b>',time:'Today, 01:15 PM'},
  {type:'ac-add',icon:'fa-user-plus',text:'New user <b>P.Kavitha</b> registered',time:'Today, 02:30 PM'},
  {type:'ac-iss',icon:'fa-hand-holding-heart',text:'Book issued to <b>S.Chandra Mohan</b>',time:'Today, 03:00 PM'},
];

const CAT_STATS = [
  {name:'Programming',count:320,color:'#3d8ef8'},
  {name:'Databases',count:180,color:'#2ecc71'},
  {name:'Networks',count:150,color:'#e67e22'},
  {name:'AI / ML',count:120,color:'#9b59b6'},
  {name:'Electronics',count:200,color:'#1abc9c'},
  {name:'Mechanics',count:140,color:'#e91e8c'},
  {name:'Management',count:90,color:'#d4a017'},
];

const FAC_ISSUED = [
  {id:'VEMU-CSE-005',title:'Artificial Intelligence – Russell',author:'Stuart Russell',issueDate:'2026-02-20',dueDate:'2026-03-20',daysLeft:4,status:'Due Soon'},
  {id:'VEMU-CSE-004',title:'DBMS – Ramez Elmasri',author:'Ramez Elmasri',issueDate:'2026-03-01',dueDate:'2026-03-31',daysLeft:15,status:'Issued'},
  {id:'VEMU-MBA-001',title:'Management – Robbins',author:'Stephen Robbins',issueDate:'2026-03-10',dueDate:'2026-04-09',daysLeft:24,status:'Issued'},
];

const STU_ISSUED = [
  {id:'VEMU-CSE-001',title:'Java: The Complete Reference',author:'Herbert Schildt',issueDate:'2026-03-01',dueDate:'2026-03-15',daysLeft:-1,status:'Overdue'},
  {id:'VEMU-CSE-002',title:'Python Crash Course',author:'Eric Matthes',issueDate:'2026-03-10',dueDate:'2026-03-24',daysLeft:8,status:'Issued'},
];

const STU_HISTORY = [
  {no:1,title:'Data Structures Using C',author:'Reema Thareja',issueDate:'2026-02-10',returnDate:'2026-02-28',fine:'₹20',status:'Returned'},
  {no:2,title:'DBMS – Ramez Elmasri',author:'Ramez Elmasri',issueDate:'2026-01-05',returnDate:'2026-01-19',fine:'₹0',status:'Returned'},
  {no:3,title:'Computer Networks',author:'Tanenbaum',issueDate:'2025-12-01',returnDate:'2025-12-14',fine:'₹0',status:'Returned'},
];

const TOP_BOOKS = [
  {rank:1,title:'Java: The Complete Reference',dept:'CSE',count:86},
  {rank:2,title:'Data Structures Using C',dept:'CSE',count:74},
  {rank:3,title:'Python Crash Course',dept:'CSE',count:62},
  {rank:4,title:'AI – Russell & Norvig',dept:'CSE',count:48},
  {rank:5,title:'Digital Electronics – Mano',dept:'ECE',count:41},
];

const RECOMMENDED = [
  {title:'Clean Code',author:'Robert C. Martin',color:'#3d8ef8',dept:'CSE'},
  {title:'The Pragmatic Programmer',author:'Hunt & Thomas',color:'#2ecc71',dept:'CSE'},
  {title:'Deep Learning',author:'Goodfellow et al.',color:'#9b59b6',dept:'CSE'},
];

const OVERDUE_LIST = [
  {member:'A. Venkata Suresh',role:'Student',dept:'CSE',book:'Java Complete Reference',issue:'01 Mar',due:'15 Mar',days:1,fine:2},
  {member:'T. Harish',role:'Student',dept:'IT',book:'Computer Networks',issue:'02 Mar',due:'09 Mar',days:7,fine:35},
  {member:'K. Priya',role:'Student',dept:'ECE',book:'Signals & Systems',issue:'05 Mar',due:'12 Mar',days:4,fine:20},
  {member:'P. Kavitha',role:'Student',dept:'ME',book:'Engineering Mechanics',issue:'28 Feb',due:'08 Mar',days:8,fine:40},
  {member:'M. Naveen',role:'Student',dept:'CSE',book:'DBMS',issue:'04 Mar',due:'11 Mar',days:5,fine:25},
];

const FINE_LIST = [
  {member:'A. Venkata Suresh',id:'22A81A0501',book:'Java Complete Reference',due:'15 Mar 2026',days:1,fine:2,status:'Pending'},
  {member:'T. Harish',id:'22A85A0123',book:'Computer Networks',due:'09 Mar 2026',days:7,fine:35,status:'Pending'},
  {member:'K. Priya Reddy',id:'21A81A0412',book:'Signals & Systems',due:'12 Mar 2026',days:4,fine:20,status:'Pending'},
  {member:'P. Kavitha',id:'23A81A0312',book:'Engg Mechanics',due:'08 Mar 2026',days:8,fine:40,status:'Paid'},
  {member:'M. Naveen',id:'22A81A0234',book:'DBMS',due:'11 Mar 2026',days:5,fine:25,status:'Pending'},
];

const MEMBERS = [
  {id:'22A81A0501',name:'A. Venkata Suresh',role:'Student',dept:'CSE',issued:2,fine:2,status:'Active'},
  {id:'22A85A0123',name:'T. Harish',role:'Student',dept:'IT',issued:1,fine:35,status:'Active'},
  {id:'21A81A0412',name:'K. Priya Reddy',role:'Student',dept:'ECE',issued:1,fine:20,status:'Active'},
  {id:'FAC-CSE-042',name:'Dr. Ravi Kumar',role:'Faculty',dept:'CSE',issued:3,fine:0,status:'Active'},
  {id:'FAC-ECE-018',name:'M. Srinivas Rao',role:'Faculty',dept:'ECE',issued:1,fine:0,status:'Active'},
  {id:'23A81A0312',name:'P. Kavitha',role:'Student',dept:'ME',issued:0,fine:40,status:'Inactive'},
];
