import { useState, useMemo } from "react";

// ─── DATA ───────────────────────────────────────────────
const INITIAL_WEEKLY_DATA = [
  { sheet:"20-240469",  start_date:"2026-04-20", label:"20-24 เม.ย.", month:"2026-04", cash:744,  transfer:590, lm_before_gp:106, gp_fee:29.49,  lm_after_gp:76.51,  net_sales:1440, cost:570.25, gross_profit:793.24,  wrong_brew:0,  daily:[
    {date:"2026-04-21",cash:220,payment:35, lineman:0,     net_sales:255, cost:246.5, gross_profit:8.5},
    {date:"2026-04-22",cash:80, payment:35, lineman:0,     net_sales:115, cost:75,    gross_profit:40},
    {date:"2026-04-23",cash:275,payment:100,lineman:0,     net_sales:375, cost:33,    gross_profit:342},
    {date:"2026-04-24",cash:169,payment:420,lineman:76.51, net_sales:695, cost:215.75,gross_profit:449.76},
  ]},
  { sheet:"2604-10569", start_date:"2026-04-26", label:"26 เม.ย.-1 พ.ค.", month:"2026-04", cash:1380, transfer:509, lm_before_gp:604, gp_fee:168.03, lm_after_gp:435.97, net_sales:2493, cost:384,   gross_profit:1905.97, wrong_brew:35, daily:[
    {date:"2026-04-26",cash:295,payment:40, lineman:0,      net_sales:335, cost:51,  gross_profit:284},
    {date:"2026-04-27",cash:245,payment:70, lineman:259.13, net_sales:674, cost:122, gross_profit:417.13},
    {date:"2026-04-28",cash:310,payment:0,  lineman:176.84, net_sales:555, cost:62,  gross_profit:424.84},
    {date:"2026-04-29",cash:290,payment:105,lineman:0,      net_sales:395, cost:43,  gross_profit:352},
    {date:"2026-04-30",cash:240,payment:294,lineman:0,      net_sales:534, cost:106, gross_profit:428},
  ]},
  { sheet:"3-80569",    start_date:"2026-05-03", label:"3-8 พ.ค.",         month:"2026-05", cash:559,  transfer:305, lm_before_gp:289, gp_fee:80.4,   lm_after_gp:208.6,  net_sales:1153, cost:322,   gross_profit:750.6,   wrong_brew:0,  daily:[
    {date:"2026-05-04",cash:70, payment:190,lineman:108.27, net_sales:410, cost:221, gross_profit:147.27},
    {date:"2026-05-06",cash:419,payment:80, lineman:0,      net_sales:499, cost:42,  gross_profit:457},
    {date:"2026-05-07",cash:70, payment:35, lineman:139,    net_sales:244, cost:59,  gross_profit:185},
  ]},
  { sheet:"10-150569",  start_date:"2026-05-10", label:"10-15 พ.ค.",       month:"2026-05", cash:1145, transfer:640, lm_before_gp:434, gp_fee:120.74, lm_after_gp:313.26, net_sales:2219, cost:626,   gross_profit:1472.26, wrong_brew:0,  daily:[
    {date:"2026-05-10",cash:435,payment:220,lineman:79.4,   net_sales:765, cost:248, gross_profit:486.4},
    {date:"2026-05-11",cash:175,payment:90, lineman:0,      net_sales:265, cost:84,  gross_profit:181},
    {date:"2026-05-12",cash:225,payment:0,  lineman:0,      net_sales:225, cost:41,  gross_profit:184},
    {date:"2026-05-13",cash:110,payment:215,lineman:90.14,  net_sales:649, cost:134, gross_profit:424.86},
    {date:"2026-05-14",cash:200,payment:115,lineman:0,      net_sales:315, cost:119, gross_profit:196},
  ]},
  { sheet:"17-220569",  start_date:"2026-05-17", label:"17-22 พ.ค.",       month:"2026-05", cash:1060, transfer:759, lm_before_gp:150, gp_fee:41.73,  lm_after_gp:108.27, net_sales:1969, cost:616,   gross_profit:1311.27, wrong_brew:0,  daily:[
    {date:"2026-05-17",cash:425,payment:200,lineman:108.27, net_sales:775, cost:212, gross_profit:521.27},
    {date:"2026-05-18",cash:110,payment:40, lineman:0,      net_sales:150, cost:56,  gross_profit:94},
    {date:"2026-05-19",cash:320,payment:0,  lineman:0,      net_sales:320, cost:91,  gross_profit:229},
    {date:"2026-05-21",cash:135,payment:399,lineman:0,      net_sales:534, cost:233, gross_profit:301},
    {date:"2026-05-22",cash:70, payment:120,lineman:0,      net_sales:190, cost:24,  gross_profit:166},
  ]},
  { sheet:"24-310569",  start_date:"2026-05-24", label:"24-31 พ.ค.",       month:"2026-05", cash:1100, transfer:759, lm_before_gp:329, gp_fee:91.53,  lm_after_gp:237.47, net_sales:2188, cost:591.75,gross_profit:1504.72, wrong_brew:0,  daily:[
    {date:"2026-05-25",cash:290,payment:140,lineman:0,      net_sales:430, cost:201.75,gross_profit:228.25},
    {date:"2026-05-26",cash:40, payment:264,lineman:0,      net_sales:304, cost:30,  gross_profit:274},
    {date:"2026-05-27",cash:115,payment:0,  lineman:0,      net_sales:115, cost:77,  gross_profit:38},
    {date:"2026-05-28",cash:95, payment:150,lineman:126.32, net_sales:420, cost:135, gross_profit:236.32},
    {date:"2026-05-31",cash:560,payment:205,lineman:111.16, net_sales:919, cost:148, gross_profit:728.16},
  ]},
  { sheet:"4-50669",    start_date:"2026-05-31", label:"31 พ.ค.-5 มิ.ย.", month:"2026-06", cash:275,  transfer:200, lm_before_gp:409, gp_fee:113.78, lm_after_gp:295.22, net_sales:884,  cost:326,   gross_profit:444.22,  wrong_brew:0,  daily:[
    {date:"2026-06-04",cash:55, payment:45, lineman:0,      net_sales:100, cost:126, gross_profit:-26},
    {date:"2026-06-05",cash:220,payment:155,lineman:295.22, net_sales:784, cost:200, gross_profit:470.22},
  ]},
  { sheet:"7-120669",   start_date:"2026-06-07", label:"7-12 มิ.ย.",       month:"2026-06", cash:740,  transfer:599, lm_before_gp:180, gp_fee:50.08,  lm_after_gp:129.92, net_sales:1519, cost:537.75,gross_profit:931.17,  wrong_brew:0,  daily:[
    {date:"2026-06-07",cash:275,payment:105,lineman:0,      net_sales:380, cost:82.75,gross_profit:297.25},
    {date:"2026-06-08",cash:265,payment:134,lineman:0,      net_sales:399, cost:49,  gross_profit:350},
    {date:"2026-06-09",cash:30, payment:110,lineman:129.92, net_sales:320, cost:0,   gross_profit:187.92},
    {date:"2026-06-11",cash:105,payment:35, lineman:0,      net_sales:140, cost:154, gross_profit:-14},
    {date:"2026-06-12",cash:65, payment:215,lineman:0,      net_sales:280, cost:170, gross_profit:110},
  ]},
];

const ALL_ITEMS = [
  "กาแฟเนส","กาแฟโบราณ","กาแฟสด","แก้ว 16 Oz.","แก้ว 20 Oz.","โกโก้","ไข่มุก",
  "คาร์เนชั่น","ชาเขียว","ชาไทย","ชาดำ/ชามะลิ","ติ่งฟง","ถุงเดี่ยว","ถุุงคู่",
  "นมข้น","นมผง Dreamy","นมสดแกลอน","นมสดขวดกลาง","น้ำแข็งเล็ก","น้ำแข็งใหญ่",
  "น้ำเชื่อมเล็ก","น้ำเชื่อมใหญ่","น้ำตาลดำ","น้ำผึ้ง","เนสวีต้า","ปีโป้",
  "ฝาโดม","ฝาเรียบ","มะพร้าว","ลองบีช","หลอดมุก","หลอดเล็ก","โอรีโอ้",
  "โอวัลติน","เฮลซ์บูลบอย","M 150","ถ้วยกุ่ยช่าย","ถุงกุ่ยช่าย","ไม้จิ้มกุ่ยช่าย"
];

// ราคาของเริ่มต้น (ข้อมูลปี 2569 จากไฟล์ที่ให้)
const INITIAL_PRICE_DATA = {
  "2569": {
    "แม็คโคร": {
      "นมสดแกลอน":79,"นมสดขวดกลาง":32,"นมข้น":28,"นมผง Dreamy":145,
      "กาแฟสด":220,"กาแฟโบราณ":95,"โกโก้":110,"ชาเขียว":85,"ชาไทย":75,
      "น้ำแข็งเล็ก":15,"น้ำแข็งใหญ่":25,"น้ำเชื่อมเล็ก":35,"น้ำเชื่อมใหญ่":65,
      "ไข่มุก":120,"ฝาโดม":55,"ฝาเรียบ":45,"หลอดมุก":38,"หลอดเล็ก":28,
      "แก้ว 16 Oz.":65,"แก้ว 20 Oz.":75,"ถุงเดี่ยว":25,"ถุุงคู่":35,
    },
    "โลตัส": {
      "นมสดแกลอน":82,"นมสดขวดกลาง":33,"นมข้น":30,"นมผง Dreamy":149,
      "กาแฟสด":235,"กาแฟโบราณ":99,"โกโก้":115,"ชาเขียว":89,"ชาไทย":79,
      "น้ำแข็งเล็ก":18,"น้ำแข็งใหญ่":28,"น้ำเชื่อมเล็ก":39,"น้ำเชื่อมใหญ่":69,
      "ไข่มุก":125,"ฝาโดม":59,"ฝาเรียบ":49,"หลอดมุก":42,"หลอดเล็ก":32,
      "แก้ว 16 Oz.":69,"แก้ว 20 Oz.":79,"ถุงเดี่ยว":29,"ถุุงคู่":39,
    },
    "ร้านส่ง": {
      "นมสดแกลอน":75,"นมสดขวดกลาง":30,"นมข้น":26,"นมผง Dreamy":139,
      "กาแฟสด":210,"กาแฟโบราณ":89,"โกโก้":105,"ชาเขียว":80,"ชาไทย":70,
      "น้ำแข็งเล็ก":12,"น้ำแข็งใหญ่":22,"น้ำเชื่อมเล็ก":32,"น้ำเชื่อมใหญ่":60,
      "ไข่มุก":115,"ฝาโดม":50,"ฝาเรียบ":42,"หลอดมุก":35,"หลอดเล็ก":25,
      "แก้ว 16 Oz.":60,"แก้ว 20 Oz.":70,"ถุงเดี่ยว":22,"ถุุงคู่":32,
    },
  }
};

// ─── HELPERS ────────────────────────────────────────────
const MONTHS_TH = ["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
const DAYS_TH   = ["อา","จ","อ","พ","พฤ","ศ","ส"];

const fmt      = n => Number(n||0).toLocaleString("th-TH",{minimumFractionDigits:0,maximumFractionDigits:2});
const fmtDate  = d => { const dt=new Date(d); return `${DAYS_TH[dt.getDay()]} ${dt.getDate()} ${MONTHS_TH[dt.getMonth()]}`; };
const monthKey = d => d.slice(0,7);
const monthLbl = mk => { const [y,m]=mk.split("-"); return `${MONTHS_TH[+m-1]} ${+y+543}`; };

// สร้างสัปดาห์อัตโนมัติสำหรับเดือน (จันทร์-อาทิตย์)
function getWeeksInMonth(yearMonth) {
  const [y,m] = yearMonth.split("-").map(Number);
  const first = new Date(y,m-1,1);
  const last  = new Date(y,m,0);
  const weeks = [];
  let cur = new Date(first);
  // เริ่มจากวันจันทร์แรก หรือวันที่ 1
  while (cur.getDay()!==1 && cur<=last) cur.setDate(cur.getDate()+1);
  if (cur>last) {
    // เดือนสั้นมาก ใช้ทั้งเดือนเป็นสัปดาห์เดียว
    weeks.push({from:first,to:last});
  } else {
    // สัปดาห์แรก: วัน 1 ถึงวันอาทิตย์แรก
    const prevSun = new Date(cur); prevSun.setDate(prevSun.getDate()-1);
    if (first<=prevSun) weeks.push({from:first,to:prevSun});
    while(cur<=last){
      const sun=new Date(cur); sun.setDate(sun.getDate()+6);
      if(sun>last) sun.setTime(last.getTime());
      weeks.push({from:new Date(cur),to:sun});
      cur.setDate(cur.getDate()+7);
    }
  }
  return weeks.map(w=>{
    const fd=w.from, td=w.to;
    const pad=n=>String(n).padStart(2,"0");
    const fStr=`${fd.getFullYear()}-${pad(fd.getMonth()+1)}-${pad(fd.getDate())}`;
    const tStr=`${td.getFullYear()}-${pad(td.getMonth()+1)}-${pad(td.getDate())}`;
    const lbl=`${fd.getDate()}-${td.getDate()} ${MONTHS_TH[fd.getMonth()]}`;
    return {key:`auto-${fStr}`, label:lbl, start:fStr, end:tStr, month:yearMonth};
  });
}

// ─── MINI CHART ─────────────────────────────────────────
function MiniBar({values,colors}){
  const max=Math.max(...values.map(Math.abs),1);
  return(
    <div style={{display:"flex",alignItems:"flex-end",gap:3,height:44}}>
      {values.map((v,i)=>(
        <div key={i} style={{flex:1,background:v<0?"#ef5350":(colors?.[i]||"#c8a26a"),
          height:`${Math.abs(v)/max*100}%`,borderRadius:"3px 3px 0 0",minHeight:2,opacity:0.85}} title={fmt(v)}/>
      ))}
    </div>
  );
}

function Donut({data}){
  const total=data.reduce((s,d)=>s+d.val,0);
  if(!total) return null;
  let cum=0; const r=40,cx=50,cy=50;
  const slices=data.map(d=>{
    const pct=d.val/total,start=cum,end=cum+pct; cum=end;
    const a1=(start*2*Math.PI)-Math.PI/2,a2=(end*2*Math.PI)-Math.PI/2;
    const x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1),x2=cx+r*Math.cos(a2),y2=cy+r*Math.sin(a2);
    return {...d,path:`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${pct>.5?1:0} 1 ${x2} ${y2} Z`,pct};
  });
  return(
    <div style={{display:"flex",alignItems:"center",gap:12}}>
      <svg viewBox="0 0 100 100" width={88} height={88}>
        {slices.map((s,i)=><path key={i} d={s.path} fill={s.color}/>)}
        <circle cx={cx} cy={cy} r={24} fill="white"/>
      </svg>
      <div style={{fontSize:11,lineHeight:2}}>
        {data.map((d,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:6}}>
            <div style={{width:10,height:10,borderRadius:2,background:d.color,flexShrink:0}}/>
            <span style={{color:"#666"}}>{d.label}</span>
            <span style={{fontWeight:700,color:"#333",marginLeft:"auto",paddingLeft:8}}>฿{fmt(d.val)}</span>
            <span style={{color:"#bbb",fontSize:10}}>({(d.val/total*100).toFixed(0)}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PRICE TAB ──────────────────────────────────────────
const SHOP_COLORS = ["#c8a26a","#1976d2","#388e3c","#9c27b0","#ef5350"];

function PriceTab(){
  const [priceData, setPriceData] = useState(INITIAL_PRICE_DATA);
  const [activeYear, setActiveYear] = useState("2569");
  const [compareMode, setCompareMode] = useState(false);
  const [compareYearA, setCompareYearA] = useState("2569");
  const [compareYearB, setCompareYearB] = useState("");
  const [selectedItem, setSelectedItem] = useState(ALL_ITEMS[0]);
  const [showAddShop, setShowAddShop] = useState(false);
  const [showAddYear, setShowAddYear] = useState(false);
  const [newShopName, setNewShopName] = useState("");
  const [newYear, setNewYear] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editBuf, setEditBuf]   = useState({});

  const years = Object.keys(priceData).sort();
  const shops = activeYear && priceData[activeYear] ? Object.keys(priceData[activeYear]) : [];

  // init edit buffer from current year
  function startEdit(){
    const buf={};
    shops.forEach(sh=>{
      ALL_ITEMS.forEach(it=>{ buf[`${sh}__${it}`]=priceData[activeYear]?.[sh]?.[it]||""; });
    });
    setEditBuf(buf);
    setEditMode(true);
  }
  function saveEdit(){
    const updated={...priceData};
    if(!updated[activeYear]) updated[activeYear]={};
    shops.forEach(sh=>{
      if(!updated[activeYear][sh]) updated[activeYear][sh]={};
      ALL_ITEMS.forEach(it=>{
        const v=parseFloat(editBuf[`${sh}__${it}`]);
        if(!isNaN(v)&&v>0) updated[activeYear][sh][it]=v;
        else delete updated[activeYear][sh][it];
      });
    });
    setPriceData(updated);
    setEditMode(false);
  }
  function addShop(){
    if(!newShopName.trim()) return;
    const updated={...priceData};
    years.forEach(y=>{ if(!updated[y][newShopName]) updated[y][newShopName]={}; });
    setPriceData(updated); setNewShopName(""); setShowAddShop(false);
  }
  function addYear(){
    if(!newYear.trim()||priceData[newYear]) return;
    const template={}; shops.forEach(sh=>{ template[sh]={}; });
    setPriceData(p=>({...p,[newYear]:template}));
    setActiveYear(newYear); setNewYear(""); setShowAddYear(false);
  }

  // cheapest shop per item
  const cheapest = useMemo(()=>{
    const res={};
    if(!priceData[activeYear]) return res;
    ALL_ITEMS.forEach(item=>{
      let min=Infinity,minSh=null;
      Object.entries(priceData[activeYear]).forEach(([sh,prices])=>{
        const p=prices[item];
        if(p&&p<min){min=p;minSh=sh;}
      });
      if(minSh) res[item]={shop:minSh,price:min};
    });
    return res;
  },[priceData,activeYear]);

  // compare two years for selectedItem
  const compareRows = useMemo(()=>{
    if(!compareMode||!compareYearA||!compareYearB) return [];
    const allShops=[...new Set([
      ...Object.keys(priceData[compareYearA]||{}),
      ...Object.keys(priceData[compareYearB]||{})
    ])];
    return allShops.map(sh=>{
      const pa=priceData[compareYearA]?.[sh]?.[selectedItem];
      const pb=priceData[compareYearB]?.[sh]?.[selectedItem];
      const diff=pa&&pb?pb-pa:null;
      const pct=pa&&pb?((pb-pa)/pa*100):null;
      return {sh,pa,pb,diff,pct};
    });
  },[compareMode,compareYearA,compareYearB,selectedItem,priceData]);

  const S2={
    card:{background:"white",borderRadius:12,padding:14,marginBottom:12,boxShadow:"0 2px 8px rgba(0,0,0,0.08)"},
    input:{width:"100%",border:"1.5px solid #e0d5cc",borderRadius:8,padding:"8px 10px",fontSize:13,outline:"none",boxSizing:"border-box",background:"white"},
    smallInput:{border:"1.5px solid #e0d5cc",borderRadius:6,padding:"5px 6px",fontSize:12,outline:"none",width:"62px",boxSizing:"border-box",textAlign:"right"},
    btn:(v)=>({border:"none",borderRadius:8,padding:"8px 14px",cursor:"pointer",fontWeight:600,fontSize:12,
      background:v==="primary"?"#c8a26a":v==="green"?"#388e3c":v==="red"?"#ef5350":v==="blue"?"#1976d2":"#f5f0eb",
      color:v&&v!=="ghost"?"white":"#4a2c2a"}),
    label:{fontSize:11,color:"#888",marginBottom:4,display:"block",marginTop:10},
    tag:(c)=>({background:c,color:"white",borderRadius:20,padding:"2px 9px",fontSize:10,fontWeight:700}),
  };

  return(
    <div>
      {/* ── ปีและ controls ── */}
      <div style={{...S2.card,padding:"12px 14px"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:10}}>
          <span style={{fontSize:13,fontWeight:700,color:"#4a2c2a"}}>📅 ปีที่บันทึก</span>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",flex:1}}>
            {years.map(y=>(
              <button key={y} style={{...S2.btn(activeYear===y?"primary":"ghost"),padding:"5px 14px",fontSize:12}}
                onClick={()=>{setActiveYear(y);setCompareYearA(y);}}>
                {y}
              </button>
            ))}
            <button style={{...S2.btn("ghost"),padding:"5px 12px",fontSize:12,border:"1.5px dashed #c8a26a",color:"#c8a26a"}}
              onClick={()=>setShowAddYear(true)}>+ เพิ่มปี</button>
          </div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <button style={S2.btn(editMode?"red":"primary")} onClick={editMode?saveEdit:startEdit}>
            {editMode?"💾 บันทึกราคา":"✏️ แก้ไขราคา"}
          </button>
          {editMode && <button style={S2.btn("ghost")} onClick={()=>setEditMode(false)}>ยกเลิก</button>}
          <button style={S2.btn("ghost")} onClick={()=>setShowAddShop(true)}>🏪 เพิ่มร้านค้า</button>
          <button style={{...S2.btn(compareMode?"blue":"ghost"),marginLeft:"auto"}}
            onClick={()=>setCompareMode(p=>!p)}>
            {compareMode?"🔙 ปิดเปรียบเทียบ":"📊 เปรียบเทียบปี"}
          </button>
        </div>
      </div>

      {/* ── โหมดเปรียบเทียบ ── */}
      {compareMode && (
        <div style={{...S2.card,border:"1.5px solid #1976d2"}}>
          <div style={{fontSize:13,fontWeight:700,color:"#1976d2",marginBottom:10}}>📊 เปรียบเทียบราคาระหว่างปี</div>
          <div style={{display:"flex",gap:10,marginBottom:12,flexWrap:"wrap"}}>
            <div style={{flex:1,minWidth:100}}>
              <label style={S2.label}>ปีที่ 1</label>
              <select style={S2.input} value={compareYearA} onChange={e=>setCompareYearA(e.target.value)}>
                {years.map(y=><option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div style={{flex:1,minWidth:100}}>
              <label style={S2.label}>ปีที่ 2</label>
              <select style={S2.input} value={compareYearB} onChange={e=>setCompareYearB(e.target.value)}>
                <option value="">-- เลือกปีเทียบ --</option>
                {years.filter(y=>y!==compareYearA).map(y=><option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
          <label style={S2.label}>สินค้าที่ต้องการเปรียบ</label>
          <select style={S2.input} value={selectedItem} onChange={e=>setSelectedItem(e.target.value)}>
            {ALL_ITEMS.map(it=><option key={it} value={it}>{it}</option>)}
          </select>

          {compareYearB && (
            <div style={{marginTop:12}}>
              <div style={{fontSize:12,fontWeight:600,color:"#555",marginBottom:8}}>
                📦 {selectedItem} — เทียบปี {compareYearA} vs {compareYearB}
              </div>
              {compareRows.map((row,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 0",borderBottom:"1px solid #f5f0eb",fontSize:12}}>
                  <div style={{width:70,fontWeight:600,color:"#4a2c2a",fontSize:11}}>{row.sh}</div>
                  <div style={{flex:1}}>
                    <span style={{color:"#888",fontSize:10}}>ปี {compareYearA}: </span>
                    <b>{row.pa?`฿${fmt(row.pa)}`:"-"}</b>
                  </div>
                  <div style={{flex:1}}>
                    <span style={{color:"#888",fontSize:10}}>ปี {compareYearB}: </span>
                    <b>{row.pb?`฿${fmt(row.pb)}`:"-"}</b>
                  </div>
                  <div style={{textAlign:"right",minWidth:70}}>
                    {row.diff!==null?(
                      <span style={{fontWeight:700,fontSize:12,color:row.diff>0?"#c62828":row.diff<0?"#2e7d32":"#888"}}>
                        {row.diff>0?"▲":"▼"} {Math.abs(row.pct).toFixed(1)}%
                        <div style={{fontSize:10,fontWeight:400}}>{row.diff>0?"+":""}{fmt(row.diff)} บ.</div>
                      </span>
                    ):<span style={{color:"#ccc",fontSize:11}}>ไม่มีข้อมูล</span>}
                  </div>
                </div>
              ))}
              {compareRows.length===0 && <div style={{color:"#bbb",fontSize:12,textAlign:"center",padding:12}}>ไม่มีข้อมูลร้านค้า</div>}
            </div>
          )}
        </div>
      )}

      {/* ── ตารางราคา ── */}
      {!compareMode && (
        <>
          {/* หัวร้านค้า */}
          <div style={{...S2.card,padding:"10px 14px"}}>
            <div style={{fontSize:12,fontWeight:600,color:"#7b4f3a",marginBottom:8}}>🏪 ร้านค้าในปี {activeYear}</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {shops.map((sh,i)=>(
                <span key={sh} style={S2.tag(SHOP_COLORS[i%SHOP_COLORS.length])}>{sh}</span>
              ))}
              {shops.length===0 && <span style={{color:"#bbb",fontSize:12}}>ยังไม่มีร้านค้า กด "เพิ่มร้านค้า"</span>}
            </div>
          </div>

          {/* ตารางรายการของ */}
          <div style={{...S2.card,padding:"10px 12px",overflowX:"auto"}}>
            <div style={{fontSize:12,fontWeight:600,color:"#7b4f3a",marginBottom:10}}>
              {editMode?"✏️ กรอกราคาในแต่ละช่อง (บาท)":"💰 ราคาเปรียบเทียบทุกร้าน — ✅ = ถูกสุด"}
            </div>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12,minWidth:320}}>
              <thead>
                <tr style={{background:"#4a2c2a"}}>
                  <th style={{color:"white",padding:"7px 8px",textAlign:"left",fontWeight:600,fontSize:11,borderRadius:"4px 0 0 0"}}>สินค้า</th>
                  {shops.map((sh,i)=>(
                    <th key={sh} style={{color:"white",padding:"7px 6px",textAlign:"center",fontWeight:600,fontSize:11}}>
                      <span style={{display:"inline-block",width:8,height:8,borderRadius:"50%",background:SHOP_COLORS[i%SHOP_COLORS.length],marginRight:4}}/>
                      {sh}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ALL_ITEMS.map((item,ri)=>{
                  const isCheapest=cheapest[item];
                  return(
                    <tr key={item} style={{background:ri%2===0?"#fff8f3":"white"}}>
                      <td style={{padding:"7px 8px",fontWeight:500,color:"#444",fontSize:11,borderRight:"1px solid #f0e8e0"}}>{item}</td>
                      {shops.map((sh,si)=>{
                        const price=priceData[activeYear]?.[sh]?.[item];
                        const isBest=isCheapest&&isCheapest.shop===sh&&price;
                        return(
                          <td key={sh} style={{padding:"5px 6px",textAlign:"center",
                            background:isBest&&!editMode?"#e8f5e9":"transparent",
                            fontWeight:isBest&&!editMode?700:400,
                            color:isBest&&!editMode?"#2e7d32":"#333"}}>
                            {editMode?(
                              <input style={S2.smallInput} type="number" inputMode="decimal" min="0"
                                value={editBuf[`${sh}__${item}`]||""}
                                onChange={e=>setEditBuf(p=>({...p,[`${sh}__${item}`]:e.target.value}))}/>
                            ):(
                              price?(
                                <span>{isBest?"✅ ":""}{fmt(price)}</span>
                              ):<span style={{color:"#ddd"}}>-</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {shops.length===0 && <div style={{color:"#bbb",fontSize:12,textAlign:"center",padding:20}}>เพิ่มร้านค้าเพื่อเริ่มบันทึกราคา</div>}
          </div>

          {/* สรุปร้านถูกสุดต่อหมวด */}
          {shops.length>0 && !editMode && (
            <div style={S2.card}>
              <div style={{fontSize:12,fontWeight:600,color:"#7b4f3a",marginBottom:10}}>🏆 ร้านที่ถูกที่สุดในปี {activeYear}</div>
              {(()=>{
                const count={};
                shops.forEach(sh=>count[sh]=0);
                Object.values(cheapest).forEach(c=>{ if(count[c.shop]!==undefined) count[c.shop]++; });
                return(
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    {shops.map((sh,i)=>(
                      <div key={sh} style={{flex:1,minWidth:80,background:"#fff8f3",borderRadius:8,padding:"10px 12px",borderTop:`3px solid ${SHOP_COLORS[i%SHOP_COLORS.length]}`}}>
                        <div style={{fontWeight:700,fontSize:13,color:SHOP_COLORS[i%SHOP_COLORS.length]}}>{sh}</div>
                        <div style={{fontSize:20,fontWeight:900,color:"#2e7d32",marginTop:4}}>{count[sh]}</div>
                        <div style={{fontSize:10,color:"#999"}}>รายการถูกสุด</div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}
        </>
      )}

      {/* MODAL เพิ่มร้านค้า */}
      {showAddShop && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:100,display:"flex",alignItems:"flex-end"}}>
          <div style={{background:"white",borderRadius:"20px 20px 0 0",padding:20,width:"100%",maxWidth:700,margin:"0 auto"}}>
            <div style={{fontWeight:700,fontSize:16,color:"#4a2c2a",marginBottom:14}}>🏪 เพิ่มร้านค้าใหม่</div>
            <label style={S2.label}>ชื่อร้านค้า</label>
            <input style={S2.input} placeholder="เช่น บิ๊กซี, ร้านส่งใหม่..." value={newShopName}
              onChange={e=>setNewShopName(e.target.value)}/>
            <div style={{display:"flex",gap:10,marginTop:16}}>
              <button style={{...S2.btn("ghost"),flex:1}} onClick={()=>setShowAddShop(false)}>ยกเลิก</button>
              <button style={{...S2.btn("primary"),flex:2}} onClick={addShop}>เพิ่มร้านค้า</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL เพิ่มปี */}
      {showAddYear && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:100,display:"flex",alignItems:"flex-end"}}>
          <div style={{background:"white",borderRadius:"20px 20px 0 0",padding:20,width:"100%",maxWidth:700,margin:"0 auto"}}>
            <div style={{fontWeight:700,fontSize:16,color:"#4a2c2a",marginBottom:14}}>📅 เพิ่มปีใหม่</div>
            <div style={{fontSize:12,color:"#888",marginBottom:12}}>ปีพุทธศักราช เช่น 2570, 2571</div>
            <label style={S2.label}>ปี พ.ศ.</label>
            <input style={S2.input} placeholder="เช่น 2570" type="number" value={newYear}
              onChange={e=>setNewYear(e.target.value)}/>
            <div style={{display:"flex",gap:10,marginTop:16}}>
              <button style={{...S2.btn("ghost"),flex:1}} onClick={()=>setShowAddYear(false)}>ยกเลิก</button>
              <button style={{...S2.btn("primary"),flex:2}} onClick={addYear}>สร้างปีใหม่</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ───────────────────────────────────────────
export default function App(){
  const [tab,setTab]               = useState("daily");
  const [weeklyData,setWeeklyData] = useState(INITIAL_WEEKLY_DATA);
  const [selectedWeek,setSelWeek]  = useState(null);
  const [showAddDay,setShowAddDay] = useState(false);
  const [showAddWeek,setShowAddWeek]=useState(false);
  const [newDay,setNewDay]         = useState({date:"",cash:"",payment:"",lineman:"",gp_rate:27.8,cost:""});
  const [newWeek,setNewWeek]       = useState({label:"",start_date:"",month:"",cash:"",transfer:"",lm_before_gp:"",gp_fee:"",lm_after_gp:"",net_sales:"",cost:"",gross_profit:"",wrong_brew:""});
  const [costForm,setCostForm]     = useState({});
  const [costSaved,setCostSaved]   = useState(false);
  const [selMonth,setSelMonth]     = useState("all");

  const allMonthKeys = [...new Set(weeklyData.map(w=>w.month||monthKey(w.start_date)))].sort();
  const now = new Date();
  const curMK = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}`;
  const monthProfit = weeklyData.filter(w=>w.month===curMK).reduce((s,w)=>s+(w.gross_profit||0),0);

  const totalSales  = weeklyData.reduce((s,w)=>s+(w.net_sales||0),0);
  const totalCost   = weeklyData.reduce((s,w)=>s+(w.cost||0),0);
  const totalProfit = weeklyData.reduce((s,w)=>s+(w.gross_profit||0),0);
  const totalCash   = weeklyData.reduce((s,w)=>s+(w.cash||0),0);
  const totalTrans  = weeklyData.reduce((s,w)=>s+(w.transfer||0),0);
  const totalLM     = weeklyData.reduce((s,w)=>s+(w.lm_before_gp||0),0);
  const avgPct      = totalSales>0?(totalProfit/totalSales*100):0;

  // สัปดาห์อัตโนมัติในเดือนที่เลือก
  const autoWeeks = useMemo(()=>{
    if(selMonth==="all") return [];
    return getWeeksInMonth(selMonth);
  },[selMonth]);

  // สัปดาห์จาก data ในเดือนนั้น
  const dataWeeksInMonth = weeklyData.filter(w=>(w.month||monthKey(w.start_date))===selMonth);

  // รวม dropdown: auto weeks + data weeks ที่ไม่ซ้ำ
  const dropdownWeeks = useMemo(()=>{
    if(selMonth==="all") return weeklyData.map(w=>({key:w.sheet,label:w.label,hasData:true}));
    const result=[];
    autoWeeks.forEach(aw=>{
      const found=dataWeeksInMonth.find(dw=>dw.label===aw.label||dw.sheet===aw.key);
      result.push({key:found?found.sheet:aw.key, label:aw.label, hasData:!!found, autoStart:aw.start, autoEnd:aw.end});
    });
    // เพิ่ม data weeks ที่ label ไม่ตรงกับ auto week ใดเลย
    dataWeeksInMonth.forEach(dw=>{
      if(!result.find(r=>r.key===dw.sheet)) result.push({key:dw.sheet,label:dw.label,hasData:true});
    });
    return result;
  },[selMonth,autoWeeks,weeklyData,dataWeeksInMonth]);

  const selWeek = weeklyData.find(w=>w.sheet===selectedWeek);
  const costTotal = ALL_ITEMS.reduce((s,it)=>s+parseFloat(costForm[it+"_price"]||0),0);
  const allDaily  = weeklyData.flatMap(w=>w.daily.map(d=>({...d,week:w.label}))).sort((a,b)=>new Date(a.date)-new Date(b.date));
  const last5     = [...allDaily].slice(-5).reverse();

  function addDayToWeek(){
    if(!selectedWeek||!newDay.date){alert("กรุณาเลือกสัปดาห์และวันที่");return;}
    const lmNet=parseFloat(newDay.lineman||0)*(1-parseFloat(newDay.gp_rate||27.8)/100);
    const gpFee=parseFloat(newDay.lineman||0)*parseFloat(newDay.gp_rate||27.8)/100;
    const ns=parseFloat(newDay.cash||0)+parseFloat(newDay.payment||0)+lmNet;
    const gp=ns-parseFloat(newDay.cost||0);
    const day={date:newDay.date,cash:parseFloat(newDay.cash||0),payment:parseFloat(newDay.payment||0),lineman:lmNet,net_sales:ns,cost:parseFloat(newDay.cost||0),gross_profit:gp};
    // ถ้ายังไม่มี week นี้ใน data ให้สร้างอัตโนมัติ
    const exists=weeklyData.find(w=>w.sheet===selectedWeek);
    if(!exists){
      const aw=autoWeeks.find(a=>a.key===selectedWeek);
      if(aw){
        const newW={sheet:aw.key,label:aw.label,start_date:aw.start,month:aw.month,cash:day.cash,transfer:day.payment,lm_before_gp:parseFloat(newDay.lineman||0),gp_fee:gpFee,lm_after_gp:lmNet,net_sales:ns,cost:parseFloat(newDay.cost||0),gross_profit:gp,wrong_brew:0,daily:[day]};
        setWeeklyData(p=>[...p,newW]);
      }
    } else {
      setWeeklyData(prev=>prev.map(w=>{
        if(w.sheet!==selectedWeek) return w;
        const days=[...w.daily,day];
        return {...w,daily:days,cash:days.reduce((s,d)=>s+d.cash,0),transfer:days.reduce((s,d)=>s+d.payment,0),lm_before_gp:w.lm_before_gp+parseFloat(newDay.lineman||0),gp_fee:w.gp_fee+gpFee,lm_after_gp:w.lm_after_gp+lmNet,net_sales:w.net_sales+ns,cost:w.cost+parseFloat(newDay.cost||0),gross_profit:w.gross_profit+gp};
      }));
    }
    setNewDay({date:"",cash:"",payment:"",lineman:"",gp_rate:27.8,cost:""});
    setCostForm({}); setCostSaved(false);
  }

  function addWeek(){
    const mk=newWeek.start_date?monthKey(newWeek.start_date):curMK;
    setWeeklyData(p=>[...p,{sheet:`new-${Date.now()}`,label:newWeek.label||newWeek.start_date,start_date:newWeek.start_date,month:mk,cash:+newWeek.cash||0,transfer:+newWeek.transfer||0,lm_before_gp:+newWeek.lm_before_gp||0,gp_fee:+newWeek.gp_fee||0,lm_after_gp:+newWeek.lm_after_gp||0,net_sales:+newWeek.net_sales||0,cost:+newWeek.cost||0,gross_profit:+newWeek.gross_profit||0,wrong_brew:+newWeek.wrong_brew||0,daily:[]}]);
    setNewWeek({label:"",start_date:"",month:"",cash:"",transfer:"",lm_before_gp:"",gp_fee:"",lm_after_gp:"",net_sales:"",cost:"",gross_profit:"",wrong_brew:""});
    setShowAddWeek(false);
  }

  const tabs=[
    {id:"daily",    icon:"📝",label:"บันทึกยอดขาย"},
    {id:"dashboard",icon:"📊",label:"ภาพรวม"},
    {id:"weekly",   icon:"📅",label:"รายสัปดาห์"},
    {id:"price",    icon:"🏷️",label:"ราคาของ"},
  ];

  const S={
    app:{fontFamily:"'Segoe UI',Tahoma,sans-serif",minHeight:"100vh",background:"#f5f0eb",color:"#333",maxWidth:700,margin:"0 auto"},
    header:{background:"linear-gradient(135deg,#4a2c2a,#7b4f3a)",color:"white",padding:"14px 18px 10px",position:"sticky",top:0,zIndex:10},
    tabBar:{display:"flex",background:"#3d2320",borderBottom:"2px solid #c8a26a",overflowX:"auto"},
    tab:(a)=>({flexShrink:0,padding:"10px 10px",border:"none",background:a?"#c8a26a":"transparent",color:a?"#4a2c2a":"#e8d5c0",cursor:"pointer",fontSize:10,fontWeight:a?700:400,display:"flex",flexDirection:"column",alignItems:"center",gap:2,transition:"all 0.2s",minWidth:70}),
    body:{padding:"14px 12px",paddingBottom:28},
    card:{background:"white",borderRadius:12,padding:14,marginBottom:12,boxShadow:"0 2px 8px rgba(0,0,0,0.08)"},
    cardTitle:{fontSize:12,fontWeight:600,color:"#7b4f3a",marginBottom:10},
    stat:(a)=>({background:a||"#fff8f3",borderRadius:10,padding:"12px 14px",borderLeft:`3px solid ${a?"rgba(0,0,0,0.08)":"#c8a26a"}`}),
    statVal:{fontSize:20,fontWeight:800,color:"#4a2c2a",lineHeight:1.1},
    weekRow:(a)=>({display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:10,cursor:"pointer",background:a?"#fff8f0":"white",border:a?"1.5px solid #c8a26a":"1.5px solid #f0e8e0",marginBottom:8,transition:"all 0.15s"}),
    badge:(c)=>({background:c,color:"white",borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:700,whiteSpace:"nowrap"}),
    btn:(v)=>({border:"none",borderRadius:8,padding:"9px 16px",cursor:"pointer",fontWeight:600,fontSize:12,background:v==="primary"?"#c8a26a":v==="green"?"#388e3c":v==="danger"?"#ef5350":"#f5f0eb",color:v==="primary"||v==="green"||v==="danger"?"white":"#4a2c2a"}),
    input:{width:"100%",border:"1.5px solid #e0d5cc",borderRadius:8,padding:"9px 10px",fontSize:13,outline:"none",boxSizing:"border-box",background:"white"},
    label:{fontSize:11,color:"#888",marginBottom:4,display:"block",marginTop:10},
    itemCard:{background:"#fff8f3",border:"1.5px solid #f0e8e0",borderRadius:8,padding:"8px 10px"},
    dayRow:()=>({display:"flex",alignItems:"center",gap:5,padding:"8px 0",borderBottom:"1px solid #f5f0eb",fontSize:12}),
    pill:(c)=>({background:c,color:"white",borderRadius:20,padding:"2px 7px",fontSize:10,whiteSpace:"nowrap"}),
    section:{fontSize:12,fontWeight:700,color:"#7b4f3a",margin:"14px 0 6px",borderBottom:"1px solid #f0e8e0",paddingBottom:4,display:"flex",justifyContent:"space-between"},
  };

  return(
    <div style={S.app}>
      <div style={S.header}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:16,fontWeight:900,letterSpacing:0.3,lineHeight:1.2}}>☕ 689 Bowls & Bites</div>
            <div style={{fontSize:10,opacity:0.7,marginTop:2}}>ระบบจัดการยอดขาย & ต้นทุน</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:10,opacity:0.7,marginBottom:1}}>กำไร {monthLbl(curMK)}</div>
            <div style={{fontSize:22,fontWeight:900,color:"#fdd835",lineHeight:1}}>฿{fmt(monthProfit)}</div>
          </div>
        </div>
      </div>

      <div style={S.tabBar}>
        {tabs.map(t=>(
          <button key={t.id} style={S.tab(tab===t.id)} onClick={()=>setTab(t.id)}>
            <span style={{fontSize:15}}>{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div style={S.body}>

        {/* ══ TAB: บันทึกยอดขาย ══ */}
        {tab==="daily" && (
          <>
            <div style={{...S.card,background:"linear-gradient(135deg,#e8f5e9,#f0fff0)",border:"1.5px solid #388e3c"}}>
              <div style={{...S.cardTitle,color:"#1b5e20",fontSize:14}}>📝 บันทึกยอดขายประจำวัน</div>

              <label style={S.label}>📆 เดือน</label>
              <select style={S.input} value={selMonth} onChange={e=>{setSelMonth(e.target.value);setSelWeek(null);}}>
                <option value="all">-- ทุกเดือน --</option>
                {allMonthKeys.map(mk=><option key={mk} value={mk}>{monthLbl(mk)}</option>)}
              </select>

              <label style={S.label}>📅 สัปดาห์</label>
              <select style={S.input} value={selectedWeek||""} onChange={e=>setSelWeek(e.target.value)}>
                <option value="">-- เลือกสัปดาห์ --</option>
                {dropdownWeeks.map(w=>(
                  <option key={w.key} value={w.key}>
                    {w.label}{w.hasData?" ✅":""}
                  </option>
                ))}
              </select>

              <label style={S.label}>วันที่</label>
              <input style={S.input} type="date" value={newDay.date} onChange={e=>setNewDay(p=>({...p,date:e.target.value}))}/>

              <label style={S.label}>💵 เงินสด (บาท)</label>
              <input style={S.input} type="number" inputMode="decimal" placeholder="0" value={newDay.cash} onChange={e=>setNewDay(p=>({...p,cash:e.target.value}))}/>

              <label style={S.label}>📲 เงินโอน (บาท)</label>
              <input style={S.input} type="number" inputMode="decimal" placeholder="0" value={newDay.payment} onChange={e=>setNewDay(p=>({...p,payment:e.target.value}))}/>

              <label style={S.label}>🛵 ไลน์แมน ก่อนหัก GP (บาท)</label>
              <input style={S.input} type="number" inputMode="decimal" placeholder="0" value={newDay.lineman} onChange={e=>setNewDay(p=>({...p,lineman:e.target.value}))}/>

              <label style={S.label}>% ค่า GP (ปกติ 27.8%)</label>
              <input style={S.input} type="number" inputMode="decimal" placeholder="27.8" value={newDay.gp_rate} onChange={e=>setNewDay(p=>({...p,gp_rate:e.target.value}))}/>

              <label style={S.label}>🛒 ต้นทุนวันนี้ (บาท)</label>
              <input style={S.input} type="number" inputMode="decimal" placeholder="0 หรือกรอกจากตารางด้านล่าง" value={newDay.cost} onChange={e=>setNewDay(p=>({...p,cost:e.target.value}))}/>

              {(newDay.cash||newDay.payment||newDay.lineman)&&(()=>{
                const lmNet=parseFloat(newDay.lineman||0)*(1-parseFloat(newDay.gp_rate||27.8)/100);
                const gpFee=parseFloat(newDay.lineman||0)*parseFloat(newDay.gp_rate||27.8)/100;
                const ns=parseFloat(newDay.cash||0)+parseFloat(newDay.payment||0)+lmNet;
                const gp=ns-parseFloat(newDay.cost||0);
                return(
                  <div style={{background:"white",borderRadius:10,padding:12,marginTop:12,border:"1.5px solid #c8e6c9"}}>
                    <div style={{fontSize:12,fontWeight:600,color:"#2e7d32",marginBottom:8}}>📊 ตัวอย่างสรุป</div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:12}}>
                      <div>ค่า GP: <b style={{color:"#c62828"}}>฿{fmt(gpFee)}</b></div>
                      <div>ไลน์แมนสุทธิ: <b>฿{fmt(lmNet)}</b></div>
                      <div style={{gridColumn:"1/-1",borderTop:"1px solid #e8f5e9",paddingTop:6}}>ยอดขายสุทธิ: <b style={{fontSize:15,color:"#4a2c2a"}}>฿{fmt(ns)}</b></div>
                      <div style={{gridColumn:"1/-1"}}>กำไรหักต้นทุน: <b style={{fontSize:15,color:gp>=0?"#2e7d32":"#c62828"}}>{gp>=0?"+":""}฿{fmt(gp)}</b></div>
                    </div>
                  </div>
                );
              })()}
              <button style={{...S.btn("green"),width:"100%",marginTop:14,padding:13,fontSize:14}}
                onClick={()=>{if(selectedWeek)addDayToWeek();else alert("กรุณาเลือกสัปดาห์ก่อน");}}>
                ✅ บันทึกยอดขาย
              </button>
            </div>

            <div style={{...S.card,border:"1.5px solid #c8a26a"}}>
              <div style={{...S.cardTitle,fontSize:13}}>🛒 บันทึกต้นทุน / วัตถุดิบที่ซื้อวันนี้</div>
              <div style={{fontSize:11,color:"#aaa",marginBottom:10}}>กรอกราคา แล้วกดปุ่มด้านล่าง → ยอดจะถูกใส่ในช่องต้นทุนด้านบนอัตโนมัติ</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {ALL_ITEMS.map(item=>(
                  <div key={item} style={S.itemCard}>
                    <div style={{fontSize:11,fontWeight:600,color:"#4a2c2a",marginBottom:5}}>{item}</div>
                    <div style={{display:"flex",gap:4}}>
                      <input style={{...S.input,padding:"5px 6px",fontSize:11,width:38}} placeholder="จำนวน" type="number" inputMode="decimal" min="0"
                        value={costForm[item+"_qty"]||""} onChange={e=>setCostForm(p=>({...p,[item+"_qty"]:e.target.value}))}/>
                      <input style={{...S.input,padding:"5px 6px",fontSize:11}} placeholder="฿ราคา" type="number" inputMode="decimal" min="0"
                        value={costForm[item+"_price"]||""} onChange={e=>setCostForm(p=>({...p,[item+"_price"]:e.target.value}))}/>
                    </div>
                  </div>
                ))}
              </div>
              {costTotal>0&&(
                <div style={{background:"#fff3e0",borderRadius:8,padding:"10px 12px",marginTop:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:12,color:"#e65100",fontWeight:600}}>ต้นทุนรวมวันนี้</span>
                  <span style={{fontSize:20,fontWeight:900,color:"#e65100"}}>฿{fmt(costTotal)}</span>
                </div>
              )}
              <button style={{...S.btn("primary"),width:"100%",marginTop:10,padding:11,fontSize:13}}
                onClick={()=>{if(costTotal>0){setNewDay(p=>({...p,cost:costTotal.toFixed(2)}));setCostSaved(true);}}}>
                {costSaved?"✅ ใส่ยอดต้นทุนแล้ว":"📥 ใส่ยอดต้นทุนนี้ในช่องบันทึกยอดขายด้านบน"}
              </button>
              {costSaved&&<div style={{marginTop:6,fontSize:11,color:"#388e3c",textAlign:"center"}}>✔ ต้นทุน ฿{fmt(costTotal)} ถูกใส่แล้ว เลื่อนขึ้นกด "บันทึกยอดขาย"</div>}
            </div>
          </>
        )}

        {/* ══ TAB: ภาพรวม ══ */}
        {tab==="dashboard" && (
          <>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
              <div style={{...S.stat("#fff8f3"),gridColumn:"1/-1"}}>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <div><div style={{fontSize:11,color:"#999"}}>ยอดขายสุทธิรวม</div><div style={{fontSize:26,fontWeight:900,color:"#4a2c2a",marginTop:2}}>฿{fmt(totalSales)}</div></div>
                  <div style={{textAlign:"right"}}><div style={{fontSize:11,color:"#999"}}>อัตรากำไรเฉลี่ย</div><div style={{fontSize:26,fontWeight:900,color:"#2e7d32"}}>{avgPct.toFixed(1)}%</div></div>
                </div>
              </div>
              <div style={S.stat()}><div style={S.statVal}>฿{fmt(totalProfit)}</div><div style={{fontSize:10,color:"#999",marginTop:3}}>💰 กำไรรวม</div></div>
              <div style={{...S.stat("#fff5f5")}}><div style={{...S.statVal,color:"#c62828"}}>฿{fmt(totalCost)}</div><div style={{fontSize:10,color:"#999",marginTop:3}}>🛒 ต้นทุนรวม</div></div>
              <div style={{...S.stat("#f3f8ff")}}><div style={{...S.statVal,color:"#1565c0"}}>฿{fmt(totalCash)}</div><div style={{fontSize:10,color:"#999",marginTop:3}}>💵 เงินสดรวม</div></div>
              <div style={{...S.stat("#f3fff3")}}><div style={{...S.statVal,color:"#2e7d32"}}>฿{fmt(totalTrans)}</div><div style={{fontSize:10,color:"#999",marginTop:3}}>📲 เงินโอนรวม</div></div>
            </div>
            <div style={S.card}>
              <div style={S.cardTitle}>📅 ยอดขายล่าสุด 5 วัน</div>
              {last5.length===0&&<div style={{fontSize:12,color:"#bbb",textAlign:"center",padding:8}}>ยังไม่มีข้อมูล</div>}
              {last5.map((d,i)=>(
                <div key={i} style={S.dayRow()}>
                  <div style={{width:58,fontSize:11,color:"#888"}}>{fmtDate(d.date)}</div>
                  <div style={{fontSize:10,color:"#bbb",width:54,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.week?.split(" ")[0]}</div>
                  <span style={S.pill("#c8a26a")}>สด {fmt(d.cash)}</span>
                  <div style={{flex:1,textAlign:"right"}}>
                    <span style={{fontWeight:700}}>฿{fmt(d.net_sales)}</span>
                    <span style={{fontSize:10,color:d.gross_profit>=0?"#2e7d32":"#c62828",marginLeft:5}}>{d.gross_profit>=0?"+":""}฿{fmt(d.gross_profit)}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={S.card}><div style={S.cardTitle}>📈 ยอดขายสุทธิรายสัปดาห์</div><MiniBar values={weeklyData.map(w=>w.net_sales)} colors={weeklyData.map(()=>"#c8a26a")}/><div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:9,color:"#bbb",flexWrap:"wrap"}}>{weeklyData.map(w=><span key={w.sheet}>{w.label?.split(" ")[0]}</span>)}</div></div>
            <div style={S.card}><div style={S.cardTitle}>💚 กำไรหักต้นทุนรายสัปดาห์</div><MiniBar values={weeklyData.map(w=>w.gross_profit)} colors={weeklyData.map(w=>w.gross_profit<0?"#ef5350":"#388e3c")}/><div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>{weeklyData.map(w=><div key={w.sheet} style={{fontSize:10,color:w.gross_profit<0?"#c62828":"#2e7d32"}}>{w.label?.split(" ")[0]}: <b>฿{fmt(w.gross_profit)}</b></div>)}</div></div>
            <div style={S.card}><div style={S.cardTitle}>🥧 สัดส่วนช่องทางรับเงิน</div><Donut data={[{label:"เงินสด",val:totalCash,color:"#c8a26a"},{label:"เงินโอน",val:totalTrans,color:"#1976d2"},{label:"ไลน์แมน",val:totalLM,color:"#ff8f00"}]}/></div>
            <div style={S.card}><div style={S.cardTitle}>🏆 สัปดาห์ดีสุด vs ต่ำสุด</div>{(()=>{const best=[...weeklyData].sort((a,b)=>b.gross_profit-a.gross_profit)[0];const worst=[...weeklyData].sort((a,b)=>a.gross_profit-b.gross_profit)[0];return(<div style={{display:"flex",gap:10}}><div style={{flex:1,background:"#e8f5e9",borderRadius:8,padding:"10px 12px"}}><div style={{fontSize:10,color:"#555"}}>🥇 ดีที่สุด</div><div style={{fontWeight:700,fontSize:12,color:"#1b5e20",marginTop:2}}>{best.label}</div><div style={{fontSize:18,fontWeight:800,color:"#2e7d32"}}>฿{fmt(best.gross_profit)}</div></div><div style={{flex:1,background:"#fce4ec",borderRadius:8,padding:"10px 12px"}}><div style={{fontSize:10,color:"#555"}}>📉 ต่ำสุด</div><div style={{fontWeight:700,fontSize:12,color:"#b71c1c",marginTop:2}}>{worst.label}</div><div style={{fontSize:18,fontWeight:800,color:"#c62828"}}>฿{fmt(worst.gross_profit)}</div></div></div>);})()}</div>
          </>
        )}

        {/* ══ TAB: รายสัปดาห์ ══ */}
        {tab==="weekly" && (
          <>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div style={{fontSize:13,fontWeight:600,color:"#4a2c2a"}}>สัปดาห์ทั้งหมด ({weeklyData.length})</div>
              <button style={S.btn("primary")} onClick={()=>setShowAddWeek(true)}>+ เพิ่มสัปดาห์</button>
            </div>
            {allMonthKeys.map(mk=>{
              const wks=weeklyData.filter(w=>(w.month||monthKey(w.start_date))===mk);
              const mP=wks.reduce((s,w)=>s+w.gross_profit,0);
              return(
                <div key={mk}>
                  <div style={S.section}><span>📆 {monthLbl(mk)}</span><span style={{fontWeight:900,color:mP>=0?"#2e7d32":"#c62828"}}>กำไร ฿{fmt(mP)}</span></div>
                  {wks.map(w=>(
                    <div key={w.sheet} style={S.weekRow(selectedWeek===w.sheet)} onClick={()=>setSelWeek(selectedWeek===w.sheet?null:w.sheet)}>
                      <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:"#4a2c2a"}}>{w.label}</div><div style={{fontSize:11,color:"#aaa",marginTop:2}}>เริ่ม {fmtDate(w.start_date)}</div></div>
                      <div style={{textAlign:"right"}}><div style={{fontWeight:800,fontSize:15,color:"#4a2c2a"}}>฿{fmt(w.net_sales)}</div><span style={S.badge(w.gross_profit>=0?"#2e7d32":"#c62828")}>{w.gross_profit>=0?"+":""}฿{fmt(w.gross_profit)}</span></div>
                      <div style={{fontSize:16,color:"#c8a26a"}}>{selectedWeek===w.sheet?"▲":"▼"}</div>
                    </div>
                  ))}
                </div>
              );
            })}
            {selWeek&&(
              <div style={{...S.card,border:"1.5px solid #c8a26a",marginTop:4}}>
                <div style={S.cardTitle}>📋 รายละเอียด: {selWeek.label}</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12}}>
                  {[{label:"เงินสด",val:selWeek.cash,c:"#c8a26a"},{label:"เงินโอน",val:selWeek.transfer,c:"#1976d2"},{label:"ไลน์แมน",val:selWeek.lm_before_gp,c:"#ff8f00"},{label:"ค่า GP",val:selWeek.gp_fee,c:"#ef5350"},{label:"ยอดขายสุทธิ",val:selWeek.net_sales,c:"#4a2c2a"},{label:"ต้นทุน",val:selWeek.cost,c:"#666"}].map(x=>(
                    <div key={x.label} style={{background:"#fff8f3",borderRadius:8,padding:"8px 10px",borderTop:`3px solid ${x.c}`}}>
                      <div style={{fontSize:14,fontWeight:800,color:x.c}}>฿{fmt(x.val)}</div>
                      <div style={{fontSize:10,color:"#999",marginTop:2}}>{x.label}</div>
                    </div>
                  ))}
                </div>
                <div style={{background:selWeek.gross_profit>=0?"#e8f5e9":"#ffebee",borderRadius:8,padding:"10px 14px",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:12,color:"#555"}}>กำไรหักต้นทุน</span>
                  <span style={{fontSize:22,fontWeight:900,color:selWeek.gross_profit>=0?"#2e7d32":"#c62828"}}>{selWeek.gross_profit>=0?"+":""}฿{fmt(selWeek.gross_profit)}</span>
                </div>
                {selWeek.daily.length>0&&(<><div style={{...S.cardTitle,marginTop:8}}>📅 ยอดรายวัน</div>{selWeek.daily.map((d,i)=>(<div key={i} style={S.dayRow()}><div style={{width:58,color:"#888",fontSize:11}}>{fmtDate(d.date)}</div><span style={S.pill("#c8a26a")}>สด {fmt(d.cash)}</span><span style={S.pill("#1976d2")}>โอน {fmt(d.payment)}</span>{d.lineman>0&&<span style={S.pill("#ff8f00")}>LM {fmt(d.lineman)}</span>}<div style={{flex:1,textAlign:"right"}}><div style={{fontWeight:700,fontSize:12}}>฿{fmt(d.net_sales)}</div><div style={{fontSize:10,color:d.gross_profit<0?"#c62828":"#2e7d32"}}>กำไร {d.gross_profit>=0?"+":""}฿{fmt(d.gross_profit)}</div></div></div>))}</>)}
                <button style={{...S.btn("primary"),width:"100%",marginTop:12}} onClick={()=>setShowAddDay(true)}>+ เพิ่มยอดวันใหม่</button>
              </div>
            )}
            {showAddWeek&&(<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:100,display:"flex",alignItems:"flex-end"}}><div style={{background:"white",borderRadius:"20px 20px 0 0",padding:20,width:"100%",maxWidth:700,margin:"0 auto",maxHeight:"82vh",overflowY:"auto"}}><div style={{fontWeight:700,fontSize:16,color:"#4a2c2a",marginBottom:14}}>➕ เพิ่มสัปดาห์ใหม่</div>{[["label","ชื่อสัปดาห์","text"],["start_date","วันเริ่มต้น","date"],["cash","เงินสด","number"],["transfer","เงินโอน","number"],["lm_before_gp","ไลน์แมนก่อนหัก GP","number"],["gp_fee","ค่า GP","number"],["lm_after_gp","ไลน์แมนหลัก GP","number"],["net_sales","ยอดขายสุทธิ","number"],["cost","ต้นทุนรวม","number"],["gross_profit","กำไร","number"],["wrong_brew","ชงผิด","number"]].map(([k,ph,type])=>(<div key={k}><label style={S.label}>{ph}</label><input style={S.input} type={type} placeholder={ph} value={newWeek[k]} onChange={e=>setNewWeek(p=>({...p,[k]:e.target.value}))}/></div>))}<div style={{display:"flex",gap:10,marginTop:18}}><button style={{...S.btn(""),flex:1}} onClick={()=>setShowAddWeek(false)}>ยกเลิก</button><button style={{...S.btn("primary"),flex:2}} onClick={addWeek}>บันทึก</button></div></div></div>)}
            {showAddDay&&selWeek&&(<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:100,display:"flex",alignItems:"flex-end"}}><div style={{background:"white",borderRadius:"20px 20px 0 0",padding:20,width:"100%",maxWidth:700,margin:"0 auto",maxHeight:"75vh",overflowY:"auto"}}><div style={{fontWeight:700,fontSize:16,color:"#4a2c2a",marginBottom:4}}>📝 เพิ่มยอดขายรายวัน</div><div style={{fontSize:12,color:"#888",marginBottom:12}}>สัปดาห์: {selWeek.label}</div>{[["date","วันที่","date"],["cash","เงินสด (บาท)","number"],["payment","เงินโอน (บาท)","number"],["lineman","ไลน์แมน ก่อนหัก GP","number"],["gp_rate","อัตรา GP (%)","number"],["cost","ต้นทุนวันนี้ (บาท)","number"]].map(([k,ph,type])=>(<div key={k}><label style={S.label}>{ph}</label><input style={S.input} type={type} placeholder={ph} value={newDay[k]} onChange={e=>setNewDay(p=>({...p,[k]:e.target.value}))}/></div>))}<div style={{display:"flex",gap:10,marginTop:16}}><button style={{...S.btn(""),flex:1}} onClick={()=>setShowAddDay(false)}>ยกเลิก</button><button style={{...S.btn("primary"),flex:2}} onClick={addDayToWeek}>บันทึก</button></div></div></div>)}
          </>
        )}

        {/* ══ TAB: ราคาของ ══ */}
        {tab==="price" && <PriceTab/>}

      </div>
    </div>
  );
}
