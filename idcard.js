/* Dentera employee ID card (5.4 × 8.56 cm), drawn from the Canva design «Emplyees ID CARD».
   The card is painted on a canvas so the preview, PNG, PDF and print are the same picture.
   window.IDCARD.mount(el, { emps:[…], emp:record }) shows the builder; IDCARD.act('png'|'pdf'|'print'). */
(function(){
'use strict';
var W = 638, H = 1011;                       /* 5.4 × 8.56 cm at 300 dpi */
var NAVY = '#141480', CYAN = '#0eb6cc', BEIGE = '#c7bdaf', FONT = 'Almarai';
var BASE = 'assets/idcard/';
var PILL = 'M82.907,33.015L82.907,97.208C82.907,109.337 92.741,119.17 104.871,119.17C117.001,119.17 126.833,109.337 126.833,97.208L126.833,33.016C126.833,20.886 117.001,11.053 104.871,11.053C92.741,11.053 82.907,20.886 82.907,33.015Z';
var PB = { x:82.907, y:11.053, w:43.926, h:108.117 };   /* the pill's box in the avatar drawings' units */
function sv(d, t, w){ return '<path d="' + d + '" stroke="' + (w ? '#1fb7d1' : '#23b7d1') + '" stroke-width="' + (w || 1.87) + '" transform="matrix(' + t + ')" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
var AV = {
  f: '<path d="M0,72.215L-8.698,70.535L-8.698,48.746C-8.698,40.775 -15.16,34.313 -23.131,34.313C-31.103,34.313 -37.564,40.775 -37.564,48.746L-37.564,70.532L-46.438,73.229L-47.605,10.193L-20.998,-1.014L3.35,12.726L0,72.215Z" transform="matrix(1,0,0,1,127.9526,2.5985)" fill="#bbe0ea"/>' +
    sv('M-6.495,0L0,0', '-1,0,0,1,85.9788,87.1476') + sv('M0,22.804L1.033,8.147C1.033,5.257 3.039,2.444 5.937,1.979L17.279,0', '1,0,0,1,78.2403,72.3116') +
    sv('M0,-21.982L6.045,-20.824C8.943,-20.36 10.949,-17.846 10.949,-14.657L11.982,0', '1,0,0,1,119.5189,95.1153') +
    sv('M0,23.417L0,2.677C0,-5.674 6.563,-12.445 14.659,-12.445C22.754,-12.445 29.317,-5.674 29.317,2.677L29.307,23.42C29.307,30.291 23.737,35.862 16.866,35.862L12.284,35.862C7.95,35.862 3.929,33.606 1.669,29.909L0,27.179', '1,0,0,1,90.212,49.7131') +
    sv('M0,-16.477C0,-7.377 4.582,0 10.234,0C15.886,0 20.468,-7.377 20.468,-16.477', '1,0,0,1,94.6367,70.4552') +
    sv('M0,-1.939C1.871,-0.103 4.085,0 6.001,-1.658L6.326,-1.939', '1,0,0,1,101.7075,67.6345') +
    sv('M0,6.279C1.303,6.626 2.692,6.814 4.132,6.814C9.946,6.814 14.908,3.761 16.855,-0.535', '1,0,0,1,94.6367,47.6992'),
  m: '<path d="M0,77.443L-7.741,72.218L-5.672,60.782L-8.698,49.3C-8.698,41.329 -15.16,34.867 -23.131,34.867C-31.103,34.867 -37.564,41.329 -37.564,49.3L-40.252,61.057L-38.347,72.377L-46.438,77.903L-47.605,10.748L-20.998,-0.46L3.35,13.28L0,77.443Z" transform="matrix(1,0,0,1,127.9526,2.0441)" fill="#bbe0ea"/>' +
    sv('M-3.208,2.34C-2.32,2.641 0.165,2.721 1.707,2.34', '-0.305403,-0.952223,-0.952223,0.305403,115.200597,68.911213', 1.72) +
    sv('M-3.135,-2.385C-1.227,-1.909 1.285,-2.287 1.814,-2.385', '-0.266945,0.963712,0.963712,0.266945,98.571553,71.569063', 1.72) +
    sv('M6.435,-19.708C10.809,-12.382 10.662,-4.363 10.377,-2.666C10.147,-1.305 8.437,0.511 6.435,1.947C6.411,1.965 6.386,1.984 6.361,2.001C6.337,2.018 6.312,2.035 6.287,2.052', '-0.815216,0.579157,0.579157,0.815216,108.819905,65.669811', 1.72) +
    sv('M0,5.199C-2.311,1.661 -6.119,0 -10.463,0C-14.81,0 -18.608,1.656 -20.911,5.199', '1,0,0,1,115.3337,36.8654', 1.72) +
    sv('M15.188,2.465C15.188,2.495 15.189,2.526 15.189,2.555C15.189,2.586 15.188,2.616 15.188,2.646C15.177,5.11 14.687,7.557 13.71,8.531C12.492,9.747 6.04,14.511 -2.466,15.188', '0,1,1,0,102.4182,55.7961', 1.72) +
    sv('M0,21.157C0,21.157 0.514,14.545 -0.857,9.208C-2.228,3.87 -15.597,0 -15.597,0C-15.597,0 -17.482,4.701 -24.679,4.701C-31.875,4.701 -33.76,0 -33.76,0C-33.76,0 -47.129,3.87 -48.501,9.208C-49.872,14.545 -49.358,21.157 -49.358,21.157', '1,0,0,1,129.5494,72.6808', 1.72) +
    sv('M0,-0.866C0,-0.866 5.251,0 11.579,0C17.906,0 23.157,-0.866 23.157,-0.866', '1,0,0,1,93.0619,42.9982', 1.72) +
    sv('M0,-0.866C0,-0.866 6.143,0 13.545,0C20.947,0 27.09,-0.866 27.09,-0.866', '1,0,0,1,91.0956,45.4511', 1.72) +
    sv('M0,29.067C1.494,26.879 3.573,15.391 0.809,11.818C-2.253,7.859 -3.126,3.756 -6.642,3.984C-15.397,4.554 -14.872,0 -22.159,2.586C-26.517,4.133 -27.774,7.859 -30.836,11.818C-33.6,15.391 -31.521,26.879 -30.027,29.067', '1,0,0,1,119.8852,45.8003', 1.72) +
    sv('M-0.301,-0.301L0.301,-0.301', '0,1,1,0,107.1841,85.0846', 1.72) + sv('M-0.301,-0.301L0.301,-0.301', '0,1,1,0,107.1841,91.2472', 1.72) +
    sv('M-6.14,8.717C-6.14,8.717 4.125,11.094 12.378,8.718', '0.336873,-0.94155,-0.94155,-0.336873,98.446153,56.656189', 1.72) +
    sv('M-12.378,8.717C-12.378,8.717 -2.113,6.341 6.14,8.717', '-0.336873,-0.94155,-0.94155,0.336873,125.609453,44.909411', 1.72) +
    sv('M-11.577,-14.454C-11.577,-14.454 -14.361,-9.897 -14.721,-7.832C-15.082,-5.766 -12.675,-6.967 -11.577,-2.692C-10.479,1.585 -13.166,1.692 -11.855,3.328C-10.544,4.963 -5.83,7.597 -5.83,7.597', '-0.248752,-0.968567,-0.968567,0.248752,99.38407,52.244802', 1.72) +
    sv('M0,0.184C0,0.184 -0.548,0 -1.471,0C-2.394,0 -2.942,0.184 -2.942,0.184', '1,0,0,1,106.4284,66.3542', 1.72)
};
/* common Arabic job titles → the English line under the name */
var JOBS = [[/المدير العام|مدير عام/, 'General Manager'], [/مدير (ال)?فرع/, 'Branch Manager'], [/مدير (ال)?عيادات|مدير طبي|المدير الطبي/, 'Medical Director'], [/مدير (ال)?موارد/, 'HR Manager'], [/(اخصائي|أخصائي|اخصائية|أخصائية) موارد/, 'HR Specialist'],
  [/موارد بشرية/, 'Human Resources'], [/(اخصائي|أخصائي|اخصائية|أخصائية) تسويق/, 'Marketing Specialist'], [/تسويق/, 'Marketing'], [/خدمة (ال)?عملاء/, 'Customer Service'], [/استقبال/, 'Receptionist'],
  [/محاسب/, 'Accountant'], [/مالي/, 'Finance'], [/مساعد(ة)? طبيب (ال)?اسنان|مساعد(ة)? طبيب (ال)?أسنان|مساعد(ة)? (ال)?اسنان|مساعد(ة)? (ال)?أسنان/, 'Dental Assistant'], [/صحة (ال)?(اسنان|أسنان|فم)|صحة عامة/, 'Dental Hygienist'],
  [/فني (ال)?مختبر|فني (ال)?معمل|معمل (ال)?(اسنان|أسنان)/, 'Dental Lab Technician'], [/اشعة|أشعة/, 'Radiology Technician'], [/تعقيم/, 'Sterilization Technician'], [/ممرض|تمريض/, 'Nurse'],
  [/استشاري/, 'Consultant'], [/(طبيب|طبيبة) (ال)?(اسنان|أسنان) عام|طبيب عام/, 'General Dentist'], [/اخصائي|أخصائي|اخصائية|أخصائية/, 'Specialist'], [/طبيب|طبيبة/, 'Dentist'], [/سكرتير/, 'Secretary'],
  [/مشرف|مشرفة/, 'Supervisor'], [/منسق|منسقة/, 'Coordinator'], [/سائق/, 'Driver'], [/عامل|عاملة|نظافة/, 'Housekeeping'], [/تقنية المعلومات|تقني/, 'IT Specialist']];
function jobEn(t){ t = String(t || ''); for(var i = 0; i < JOBS.length; i++) if(JOBS[i][0].test(t)) return JOBS[i][1]; return ''; }

var ST = { emps:[], f:{ ar:'', en:'', tar:'', ten:'', no:'', av:'f' }, photo:null, key:'', batch:[] };
var IMG = {}, ready = null;
function $(s, r){ return (r || document).querySelector(s); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
function img(src){ return new Promise(function(ok, no){ var i = new Image(); i.onload = function(){ ok(i); }; i.onerror = function(){ no(new Error('تعذّر تحميل ' + src)); }; i.src = src; }); }
function svgImg(k){ return img('data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + PB.x + ' ' + PB.y + ' ' + PB.w + ' ' + PB.h + '" width="440" height="1083" preserveAspectRatio="none">' + AV[k] + '</svg>')); }
function load(){
  if(ready) return ready;
  if(!document.getElementById('idcFont')){ var l = document.createElement('link'); l.id = 'idcFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700&display=swap'; document.head.appendChild(l); }
  var fonts = new Promise(function(ok){ setTimeout(ok, 50); }).then(function(){
    if(!document.fonts || !document.fonts.load) return;
    var t = 'رويدا الاحمري المدير العام ABC 1234';
    return Promise.all([document.fonts.load('300 40px ' + FONT, t), document.fonts.load('400 40px ' + FONT, t)]).catch(function(){});
  });
  ready = Promise.all([img(BASE + 'bg1.png'), img(BASE + 'bg2.png'), img(BASE + 'pattern.png'), img(BASE + 'logo.png'), svgImg('f'), svgImg('m'), fonts]).then(function(a){
    IMG = { bg1:a[0], bg2:a[1], pat:a[2], logo:a[3], f:a[4], m:a[5] };
  });
  ready.catch(function(){ ready = null; });
  return ready;
}

/* ---------- painting (everything in card fractions, measured from the Canva page) ---------- */
function fit(ctx, text, weight, size, maxW){
  var s = size; ctx.font = weight + ' ' + s + 'px ' + FONT + ', "Noto Naskh Arabic", sans-serif';
  while(s > size * 0.45 && ctx.measureText(text).width > maxW){ s -= 1; ctx.font = weight + ' ' + s + 'px ' + FONT + ', "Noto Naskh Arabic", sans-serif'; }
  return s;
}
function paint(cv, f, photo, k){
  k = k || 1; cv.width = Math.round(W * k); cv.height = Math.round(H * k);
  var c = cv.getContext('2d'); c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H);
  function box(i, x, y, w, h){ c.drawImage(i, x * W, y * H, w * W, h * H); }
  box(IMG.bg1, -0.059, -0.049, 1.117, 1.099);
  box(IMG.bg2, -0.021, -0.067, 1.040, 1.067);
  box(IMG.pat, 0, -0.035, 0.997, 1.070); box(IMG.pat, 0.002, -0.035, 0.997, 1.070);
  c.lineCap = 'round';
  c.strokeStyle = BEIGE; c.lineWidth = 0.0021 * W; c.beginPath(); c.moveTo(0.0876 * W, 0.9385 * H); c.lineTo(0.791 * W, 0.9385 * H); c.stroke();
  c.strokeStyle = CYAN; c.lineWidth = 0.0063 * W; c.beginPath(); c.moveTo(0.0876 * W, 0.9383 * H); c.lineTo(0.1945 * W, 0.9383 * H); c.stroke();
  box(IMG.logo, 0.102, 0.049, 0.371, 0.085);
  /* the pill: white inside, the avatar or a photo clipped to it, a navy frame */
  var px = 0.5765 * W, py = 0.045 * H, pw = 0.2905 * W, ph = 0.4495 * H, sx = pw / PB.w, sy = ph / PB.h;
  var path = new Path2D(PILL);
  c.save(); c.translate(px, py); c.scale(sx, sy); c.translate(-PB.x, -PB.y);
  c.fillStyle = '#fff'; c.fill(path); c.clip(path);
  c.setTransform(k, 0, 0, k, 0, 0);
  if(photo){
    var r = Math.max(pw / photo.width, ph / photo.height), dw = photo.width * r, dh = photo.height * r;
    c.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
  } else c.drawImage(IMG[f.av === 'm' ? 'm' : 'f'], px, py, pw, ph);
  c.restore();
  c.save(); c.translate(px, py); c.scale(sx, sy); c.translate(-PB.x, -PB.y);
  c.strokeStyle = NAVY; c.lineWidth = 0.0034 * W / sx; c.stroke(path); c.restore();
  /* text */
  var mx = 0.078 * W, maxW = 0.86 * W;
  c.textBaseline = 'middle'; c.direction = 'rtl'; c.textAlign = 'left'; c.fillStyle = NAVY;
  fit(c, f.ar, 400, 0.0835 * W, maxW); c.fillText(f.ar, mx, 0.590 * H);
  c.direction = 'ltr'; c.textAlign = 'left'; c.fillStyle = CYAN;
  var en = String(f.en || '').toUpperCase(); fit(c, en, 400, 0.0681 * W, maxW); c.fillText(en, mx, 0.670 * H);
  c.fillStyle = NAVY; var ten = String(f.ten || '').toUpperCase(); fit(c, ten, 300, 0.0789 * W, 0.9 * W); c.fillText(ten, mx, 0.7505 * H);
  c.fillStyle = NAVY; c.fillRect(0, 0.7725 * H, W, 0.102 * H);
  c.fillStyle = '#fff'; c.direction = 'rtl'; c.textAlign = 'right'; fit(c, f.tar, 300, 0.0856 * W, 0.86 * W); c.fillText(f.tar, 0.94 * W, 0.8238 * H);
  c.fillStyle = NAVY; c.direction = 'ltr'; c.textAlign = 'left'; fit(c, String(f.no || ''), 300, 0.0536 * W, 0.17 * W); c.fillText(String(f.no || ''), 0.8128 * W, 0.955 * H);
  return cv;
}

/* ---------- employees ---------- */
function mem(){ try{ return JSON.parse(localStorage.getItem('dx_card_en') || '{}'); }catch(e){ return {}; } }
function remember(){ if(!ST.key) return; var m = mem(); m[ST.key] = { en:ST.f.en, ten:ST.f.ten }; try{ localStorage.setItem('dx_card_en', JSON.stringify(m)); }catch(e){} }
function keyOf(e){ return String(e.employee_id || e.national_id || e.name || ''); }
function isF(e){ return /أنث|انث|female|^f$|^ف/i.test(String(e.gender || '').trim()); }
function fromEmp(e){
  ST.key = keyOf(e); var m = mem()[ST.key] || {};
  ST.f = { ar:e.name_ar || e.name || '', en:m.en || e.name_en || e.english_name || e.en_name || '', tar:e.job_title || '', ten:m.ten || e.job_title_en || jobEn(e.job_title), no:e.employee_id || '', av:isF(e) ? 'f' : 'm' };
  /* an English name typed as the record's name goes to the English line */
  if(/^[A-Za-z .'-]+$/.test(ST.f.ar) && !ST.f.en){ ST.f.en = ST.f.ar; ST.f.ar = ''; }
  ST.photo = null;
}
function label(e){ return e.name + (e.employee_id ? ' — ' + e.employee_id : ''); }

/* ---------- UI ---------- */
var CSS = '.idc{display:grid;grid-template-columns:minmax(260px,1fr) auto;gap:22px;align-items:start}@media(max-width:820px){.idc{grid-template-columns:1fr}}' +
  '.idc-f{display:grid;gap:10px;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px}.idc-f label{display:grid;gap:4px;font-size:12.5px;color:var(--ink-soft)}' +
  '.idc-f input[type=text],.idc-f input[type=search]{font:inherit;font-size:14px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg);color:var(--ink)}.idc-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
  '.idc-av{display:flex;gap:6px;flex-wrap:wrap}.idc-av button{font:inherit;font-size:12.5px;padding:6px 12px;border-radius:999px;border:1px solid var(--border);background:var(--bg);color:var(--ink);cursor:pointer}.idc-av button.on{background:#141480;color:#fff;border-color:#141480}' +
  '.idc-p{display:grid;justify-items:center;gap:10px;position:sticky;top:12px}.idc-p canvas{width:270px;height:auto;aspect-ratio:638/1011;border-radius:12px;box-shadow:0 10px 30px rgba(20,20,128,.22),0 0 0 1px rgba(0,0,0,.06);background:#eee}' +
  '.idc-p small{color:var(--ink-faint);font-size:11.5px}.idc-a{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.idc-h{font-size:12px;color:var(--ink-faint);line-height:1.7}' +
  '.idc-b{border-top:1px dashed var(--border);padding-top:10px;display:grid;gap:6px}.idc-b ul{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}.idc-b li{font-size:12px;background:var(--accent-soft);color:var(--accent-ink);border-radius:999px;padding:3px 4px 3px 10px;display:flex;gap:4px;align-items:center}.idc-b li button{border:0;background:transparent;color:inherit;cursor:pointer;font-size:13px;padding:0 4px}';
var ROOT = null;
function mount(el, o){
  o = o || {}; ROOT = el; ST.emps = o.emps || [];
  if(!document.getElementById('idcCss')){ var s = document.createElement('style'); s.id = 'idcCss'; s.textContent = CSS; document.head.appendChild(s); }
  if(o.emp) fromEmp(o.emp);
  var f = ST.f;
  el.innerHTML = '<div class="idc"><div class="idc-f">' +
    '<label>الموظف<input type="search" id="idcEmp" list="idcList" placeholder="اكتب اسم الموظف أو رقمه…" value="' + esc(o.emp ? label(o.emp) : '') + '"></label><datalist id="idcList">' + ST.emps.map(function(e){ return '<option value="' + esc(label(e)) + '">'; }).join('') + '</datalist>' +
    '<div class="idc-row"><label>الاسم بالعربي<input type="text" data-k="ar" value="' + esc(f.ar) + '"></label><label>الاسم بالإنجليزي<input type="text" dir="ltr" data-k="en" value="' + esc(f.en) + '" placeholder="Rowida Alahmari"></label></div>' +
    '<div class="idc-row"><label>المسمى بالعربي<input type="text" data-k="tar" value="' + esc(f.tar) + '"></label><label>المسمى بالإنجليزي<input type="text" dir="ltr" data-k="ten" value="' + esc(f.ten) + '" placeholder="HR Specialist"></label></div>' +
    '<div class="idc-row"><label>الرقم الوظيفي<input type="text" dir="ltr" data-k="no" value="' + esc(f.no) + '"></label><label>الصورة<div class="idc-av"><button type="button" data-av="f">رمز امرأة</button><button type="button" data-av="m">رمز رجل</button><button type="button" data-av="p">صورة شخصية…</button></div></label></div>' +
    '<input type="file" id="idcPh" accept="image/*" hidden>' +
    '<div class="idc-h">يتعبّى الاسم والمسمى والرقم من بيانات الموظف. الاسم والمسمى بالإنجليزي يُحفظان لكل موظف في هذا المتصفح بعد أول تعبئة.</div>' +
    '<div class="idc-b"><div class="idc-a" style="justify-content:flex-start"><button class="btn ghost sm" id="idcAdd">إضافة للدفعة</button><button class="btn ghost sm" id="idcAll">PDF لكل بطاقات الدفعة</button></div><ul id="idcQ"></ul></div>' +
    '</div><div class="idc-p"><canvas id="idcCv" width="638" height="1011"></canvas><small>5.4 × 8.56 سم</small><div class="idc-a"><button class="btn sm" data-x="png">تحميل PNG</button><button class="btn ghost sm" data-x="pdf">تحميل PDF</button><button class="btn ghost sm" data-x="print">طباعة</button></div></div></div>';
  var draw = function(){ load().then(function(){ paint($('#idcCv', el), ST.f, ST.photo, 1.6); avBtns(); }).catch(function(e){ toast(e.message); }); };
  function avBtns(){ Array.prototype.forEach.call(el.querySelectorAll('[data-av]'), function(b){ var a = b.getAttribute('data-av'); b.classList.toggle('on', ST.photo ? a === 'p' : a === ST.f.av); }); }
  Array.prototype.forEach.call(el.querySelectorAll('[data-k]'), function(i){ i.oninput = function(){ ST.f[i.getAttribute('data-k')] = i.value; if(/en|ten/.test(i.getAttribute('data-k'))) remember(); draw(); }; });
  $('#idcEmp', el).onchange = function(){
    var v = this.value.trim(), e = ST.emps.filter(function(x){ return label(x) === v; })[0] || ST.emps.filter(function(x){ return x.name === v || String(x.employee_id) === v; })[0];
    if(!e) return; fromEmp(e); mount(el, { emps:ST.emps }); $('#idcEmp', el).value = label(e);
  };
  Array.prototype.forEach.call(el.querySelectorAll('[data-av]'), function(b){ b.onclick = function(){ var a = b.getAttribute('data-av'); if(a === 'p') return $('#idcPh', el).click(); ST.photo = null; ST.f.av = a; draw(); }; });
  $('#idcPh', el).onchange = function(){ var file = this.files && this.files[0]; if(!file) return; var u = URL.createObjectURL(file); img(u).then(function(i){ ST.photo = i; draw(); }); };
  Array.prototype.forEach.call(el.querySelectorAll('[data-x]'), function(b){ b.onclick = function(){ act(b.getAttribute('data-x')); }; });
  $('#idcAdd', el).onclick = function(){ if(!ST.f.ar && !ST.f.en) return toast('عبّي بيانات البطاقة أولًا'); ST.batch.push({ f:JSON.parse(JSON.stringify(ST.f)), photo:ST.photo }); queue(); };
  $('#idcAll', el).onclick = function(){ if(!ST.batch.length) return toast('أضف بطاقة واحدة على الأقل للدفعة'); pdf(ST.batch, 'بطاقات-الموظفين.pdf'); };
  function queue(){ var q = $('#idcQ', el); if(!q) return; q.innerHTML = ST.batch.map(function(b, i){ return '<li>' + esc(b.f.ar || b.f.en) + '<button type="button" data-rm="' + i + '" title="إزالة">×</button></li>'; }).join(''); Array.prototype.forEach.call(q.querySelectorAll('[data-rm]'), function(x){ x.onclick = function(){ ST.batch.splice(+x.getAttribute('data-rm'), 1); queue(); }; }); }
  queue(); draw();
}
function toast(m){ var S = window.__SITE__; if(S && S.toast) return S.toast(m); if(window.toast) return window.toast(m); alert(m); }
function fname(f){ return 'بطاقة-' + String(f.ar || f.en || 'موظف').replace(/[\\\/:*?"<>|]+/g, '').trim() + (f.no ? '-' + f.no : ''); }
function big(f, photo){ return paint(document.createElement('canvas'), f, photo, 2); }   /* 1276 × 2022 = 600 dpi */
function loadJs(u){ return new Promise(function(ok, no){ if(window.jspdf) return ok(); var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = function(){ no(new Error('تعذّر تحميل مكتبة PDF — تحقق من الاتصال بالإنترنت')); }; document.head.appendChild(s); }); }
function pdf(list, name){
  return Promise.all([load(), loadJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')]).then(function(){
    var doc = new window.jspdf.jsPDF({ unit:'mm', format:[54, 85.6], orientation:'portrait', compress:true });
    list.forEach(function(b, i){ if(i) doc.addPage([54, 85.6], 'portrait'); doc.addImage(big(b.f, b.photo).toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, 54, 85.6); });
    doc.save(name);
  }).catch(function(e){ toast(e.message); });
}
function act(a){
  var f = ST.f;
  if(a === 'png') return load().then(function(){ big(f, ST.photo).toBlob(function(b){ var x = document.createElement('a'); x.href = URL.createObjectURL(b); x.download = fname(f) + '.png'; document.body.appendChild(x); x.click(); setTimeout(function(){ URL.revokeObjectURL(x.href); x.remove(); }, 1500); }, 'image/png'); });
  if(a === 'pdf') return pdf([{ f:f, photo:ST.photo }], fname(f) + '.pdf');
  if(a === 'print') return load().then(function(){
    var u = big(f, ST.photo).toDataURL('image/png'), fr = document.createElement('iframe');
    fr.style.cssText = 'position:fixed;width:0;height:0;border:0;inset-inline-start:-9999px'; document.body.appendChild(fr);
    var d = fr.contentDocument; d.open(); d.write('<!doctype html><html><head><style>@page{size:54mm 85.6mm;margin:0}html,body{margin:0}img{display:block;width:54mm;height:85.6mm}</style></head><body><img src="' + u + '"></body></html>'); d.close();
    var im = d.querySelector('img'); var go = function(){ fr.contentWindow.focus(); fr.contentWindow.print(); setTimeout(function(){ fr.remove(); }, 2000); };
    if(im.complete) setTimeout(go, 100); else im.onload = go;
  });
  return false;
}
window.IDCARD = { mount:mount, act:act, jobEn:jobEn, paint:function(cv, f, k){ return load().then(function(){ return paint(cv, f, null, k); }); } };
})();
