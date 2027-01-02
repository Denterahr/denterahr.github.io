/* docs module styles
   The look follows the company's own Word forms: the official letter paper (assets/letterhead.jpg, a full A4 picture with
   the logo, watermark and footer) behind the text, its margins (4.75 cm top, 3.75 cm bottom, 2 cm sides), the Sakkal Majalla
   typeface (Noto Naskh Arabic where it is not installed), black text and plain black-ruled tables. */
var DOC_FONT = 'Sakkal Majalla';
var LH_URL = (function(){ try{ return new URL('assets/letterhead.jpg', document.baseURI).href; }catch(e){ return 'assets/letterhead.jpg'; } })();
var DOC_FF = "'Sakkal Majalla','Noto Naskh Arabic','Traditional Arabic','Times New Roman',serif";
window.DOC_CSS = "@page{size:A4;margin:0}html,body{margin:0;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:" + DOC_FF + ";color:#000;font-size:15px;line-height:1.7}" +
".dx-page{width:794px;background:#fff;color:#000;font-family:" + DOC_FF + ";font-size:15px;line-height:1.7;box-sizing:border-box;position:relative}" +
".dx-page:has(>.dx-lh){background:#fff url('" + LH_URL + "') top center/794px 1123px repeat-y}.dx-pgsp{display:block;pointer-events:none;user-select:none}tr.dx-pgsp td{border:0!important;padding:0!important;background:transparent!important}" +
".dx-lh,.lhh{height:180px;padding:0;overflow:hidden}.dx-lh img,.lhh img{display:none}" +
".dx-body{padding:0 76px 10px}" +
".dx-lf,.lhf{height:142px;margin:0;padding:0;overflow:hidden;border:0}.dx-lf>*,.lhf>*{display:none}" +
".dx-body h1{font-size:22px;color:#000;text-align:center;margin:6px 0 4px;line-height:1.5}.dx-body h2{font-size:19px;color:#000;text-align:center;margin:6px 0 4px;line-height:1.5}.dx-body h3{font-size:16px;color:#000;margin:10px 0 4px}" +
".dx-body p{margin:4px 0}.dx-body ul,.dx-body ol{margin:4px 0;padding-inline-start:24px}.dx-body li{margin:2px 0}" +
".dx-body table.t{width:100%;border-collapse:collapse;margin:8px 0}.dx-body tr,.dx-body tr:hover,.dx-body tbody tr:hover{background:transparent!important}.dx-body table.t.nb td,.dx-body table.t.nb th{border-color:transparent}.dx-body table.t td,.dx-body table.t th{border:1px solid #000;padding:2px 7px;line-height:1.45;vertical-align:middle;white-space:normal}" +
".dx-body td.l,.dx-body th.l{background:#F2F2F2;color:#000;font-weight:700}.dx-body td.l2,.dx-body th.l2{background:#F2F2F2;color:#000;font-weight:700}" +
".dx-body .bar{background:#F2F2F2;color:#000;font-weight:700;text-align:center;padding:3px 10px;margin:10px 0 6px;border:1px solid #000}" +
".dx-body .sub{color:#333;font-size:13px}.dx-body .ctr{text-align:center}.dx-body .sm{font-size:13px}.dx-body .box{background:transparent;border:1px solid #000;padding:6px 12px;margin:6px 0}" +
".dx-body hr{border:0;border-top:1px solid #999;margin:10px 0}.dx-body img{max-width:100%}" +
".dx-body .vv.empty{display:inline-block;min-width:96px;border-bottom:1px dotted #555;vertical-align:baseline}.dx-body .vv.area{display:block;white-space:pre-wrap;min-height:62px;border-bottom:1px dotted #555}.dx-body .vv.area.empty{min-width:0}" +
".dx-body .vv{font-weight:600;color:#111}.dx-body .cb{font-size:16px;line-height:1}" +
".dx-body table.sr td{text-align:center;width:33%;vertical-align:bottom}.dx-body .sgw{display:inline-block;vertical-align:middle}.dx-body .sgw img.sg{height:68px;width:auto;max-width:210px;vertical-align:middle}.dx-body .sgw img.sg.st{height:132px;max-width:150px}.dx-body .sst{display:inline-flex;align-items:center;position:relative;vertical-align:middle}.dx-body .sst .sgst.on{position:relative;margin-inline-start:-72px;mix-blend-mode:multiply}.dx-body .sst img.sg.st{transform:rotate(-9deg);opacity:.92}.dx-body .sgb{display:inline-block;width:170px;height:68px}.dx-body .sgb.stamp{width:132px;height:120px}" +
".pt{width:100%;border-collapse:collapse;-webkit-print-color-adjust:exact;print-color-adjust:exact}.pt>tbody>tr>td,.pt>thead>tr>td,.pt>tfoot>tr>td{padding:0;border:0}.sph{height:180px}.spf{height:142px}.phx{position:fixed;top:0;left:0;width:210mm;height:297mm;z-index:0}.pt{position:relative;z-index:1}.phx img{width:210mm;height:297mm;display:block}.pfx{display:none}.dx-body table.t tr{page-break-inside:avoid}.dx-body .keep,.dx-body table.jds,.dx-body table.sr,.dx-body .jdb li{page-break-inside:avoid;break-inside:avoid}.dx-body .bar,.dx-body h1,.dx-body h2,.dx-body h3,.dx-body h4{page-break-after:avoid;break-after:avoid}";
var WSF_CSS = ".dx-body .wsf{margin:0 -8mm 0 1mm}.dx-body .wsf,.dx-body h2.wsf-h{font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,Arial,sans-serif}.dx-body h2.wsf-h{font-size:27px;font-weight:800;color:#292C87;margin:0 0 6.9mm;line-height:1.25;word-spacing:3px}.dx-body table.wsf-t{width:158.9mm;margin:0 13.4mm 0 4.7mm;border-collapse:separate;border-spacing:0;table-layout:fixed}.dx-body table.wsf-t td,.dx-body table.wsf-s td{border:0;padding:0;background:none}.dx-body table.wsf-t td{vertical-align:top;padding-bottom:4.4mm}.dx-body table.wsf-t td.wl{width:54.9mm}.dx-body table.wsf-t td.wg{width:5.4mm}.dx-body table.wsf-t td.wv,.dx-body table.wsf-t td.wc{width:98.6mm}.dx-body td.wl>div{height:10mm;margin-top:1.2mm;padding:0 2.5mm;box-sizing:border-box;background:#16A0B0;color:#fff;font-weight:700;font-size:13px;line-height:10mm;white-space:nowrap}.dx-body td.wv>div{height:12.4mm;padding:0 3mm;box-sizing:border-box;background:#DBE6EF;font-size:14px;line-height:12.4mm;white-space:nowrap}.dx-body table.wsf-t tr.wsr td{padding-top:2.5mm;padding-bottom:0}.dx-body tr.wsr td.wl>div{height:17.6mm;margin-top:0;padding:2.8mm 2.5mm 0;line-height:6mm}.dx-body td.wc p{display:flex;align-items:flex-start;gap:2mm;margin:0;padding:.5mm 0 0;height:9.9mm;box-sizing:border-box;line-height:5.2mm;color:#292C87;font-weight:700;font-size:12.5px}.dx-body td.wc p>span:not(.cb){display:block}.dx-body td.wc .cb{position:relative;display:block;flex:none;width:5.2mm;height:5.2mm;background:#DBE6EF;color:transparent;font-size:14px;line-height:5.2mm;text-align:center;overflow:hidden}.dx-body td.wc .cb.on::after{content:'\\2713';position:absolute;inset:0;color:#292C87;font-weight:700}.dx-body .wsf .vv.empty{border:0;background:none;min-width:0}.dx-body td.wc .wo{width:77.7mm;height:8.8mm;margin-top:-.1mm;padding:0 3mm;box-sizing:border-box;background:#DBE6EF;line-height:8.8mm;font-size:14px}.dx-body table.wsf-s{width:100%;margin:36.4mm 0 0;border-collapse:separate;border-spacing:0;table-layout:fixed}.dx-body table.wsf-s td{text-align:center;vertical-align:bottom}.dx-body table.wsf-s td.wg{width:6.3mm}.dx-body tr.wsl td{color:#292C87;font-weight:700;font-size:12.5px;line-height:1.3;padding-bottom:5.6mm;white-space:nowrap}.dx-body table.wsf-s td.wb{width:54.8mm;height:12.9mm;background:#DBE6EF;vertical-align:middle;position:relative}.dx-body td.wb .sgw,.dx-body td.wb .sgb{display:block;width:100%;height:12.9mm;margin:0;padding:0;border:0;text-align:center;line-height:12.9mm;overflow:visible}.dx-body td.wb .sgw img{vertical-align:middle}.dx-body td.wb .sig,.dx-body td.wb .slot{display:flex;align-items:center;justify-content:center;width:100%;height:12.9mm;min-width:0;min-height:0;margin:0;box-sizing:border-box;border-radius:0;overflow:visible;line-height:12.9mm}.dx-body td.wb .sig{border:1px dashed rgba(22,160,176,.6);background:transparent}.dx-body td.wb .sig.on,.dx-body td.wb .slot.on{border-color:transparent;background:none}.dx-body td.wb .slot:not(.on){border:2px dashed #e0a100;background:#fff7e0}.dx-body td.wb .sig img,.dx-body td.wb .sgw img.sg,.dx-body td.wb .slot img{height:12.9mm;max-height:12.9mm;width:auto;max-width:100%}.dx-body td.wb .sst{display:block;position:relative;width:100%;height:12.9mm}.dx-body td.wb .sst .sig.stamp,.dx-body td.wb .sst .sgw.sgst,.dx-body td.wb .sst .sgb.stamp{position:absolute;left:50%;top:auto;bottom:0;transform:translateX(-50%);z-index:2;margin:0!important;width:auto;height:auto;display:block;line-height:1}.dx-body td.wb .sst .sig.stamp:not(.on){width:30mm;height:30mm;border-radius:50%;line-height:30mm;background:rgba(12,184,205,.06)}.dx-body td.wb .sst .sig.stamp img,.dx-body td.wb .sst .sgw.sgst img.sg.st{height:132px;max-height:none;max-width:150px;width:auto}.dx-body td.wb .sst .sig.stamp[style*='--st'] img,.dx-body td.wb .sst .sgw.sgst[style*='--st'] img.sg.st{height:var(--st);max-width:calc(var(--st) * 1.15)}";
window.DOC_CSS += WSF_CSS;
/* the document's own page/body rules are for the printed copy only, never the site */
window.DX_CSS = window.DOC_CSS.replace(/@page\{[^}]*\}/g, '').replace(/(^|\})(?:(?:html,)?body\{[^}]*\})+/g, '$1') +
".dx{--dxb:var(--border,#DEE5E9)}.dx-top{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px}.dx-search{flex:1;min-width:220px;max-width:380px}.dx-search input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--ink);font-size:13px}" +
".dx-tabs{display:flex;gap:6px;border-bottom:1px solid var(--border);margin-bottom:12px}.dx-tabs button{background:none;border:0;border-bottom:3px solid transparent;padding:9px 14px;font-weight:700;font-size:13px;color:var(--ink-soft);cursor:pointer;font-family:inherit}.dx-tabs button.on{color:var(--brand-ink);border-bottom-color:var(--accent)}" +
".dx-chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.dx-chip{background:var(--surface);border:1px solid var(--border);border-radius:999px;padding:6px 13px;font-size:12.5px;font-weight:600;color:var(--ink-soft);cursor:pointer;font-family:inherit}.dx-chip i{font-style:normal;background:var(--surface-alt);border-radius:999px;padding:0 7px;margin-inline-start:4px;font-size:11px}.dx-chip.on{background:var(--primary);border-color:var(--primary);color:var(--on-primary,#fff)}.dx-chip.on i{background:rgba(255,255,255,.2)}.dx-bt2{display:flex;gap:6px;margin-bottom:8px}.dx-bt2 input{flex:1;min-width:0}.dx-bl{border:1px solid var(--border);border-radius:10px;max-height:300px;overflow:auto;background:var(--surface-alt)}.dx-bi{display:flex;gap:10px;align-items:center;padding:7px 11px;border-bottom:1px solid var(--border);cursor:pointer}.dx-bi:last-child{border-bottom:0}.dx-bi span{display:flex;flex-direction:column;line-height:1.4}.dx-bi small{color:var(--ink-soft);font-size:11.5px}.dx-bman{margin-top:10px}.dx-bman summary{cursor:pointer;font-size:13px;font-weight:600}.dx-bman textarea{width:100%;margin-top:6px;box-sizing:border-box;font:inherit;font-size:13px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--ink)}.dx-bout{display:grid;gap:5px;margin-top:12px;font-size:13px}.dx-bout label{display:flex;gap:8px;align-items:center;cursor:pointer}.dx-gdn{font-style:normal;display:inline-block;min-width:18px;padding:0 5px;border-radius:999px;background:var(--danger-solid,#B4423C);color:#fff;font-size:11px;line-height:18px;text-align:center}.dx-gdn.ok{background:var(--ok,#25735E)}.dx-chip.soon{border-style:dashed}.dx-chip.soon i{background:var(--surface-alt);color:var(--ink-faint,var(--ink-soft))}.dx-soon{border:1px dashed var(--border);border-radius:14px;padding:36px 20px;text-align:center;background:var(--surface);color:var(--ink-soft)}.dx-soon b{display:block;font-size:17px;color:var(--ink);margin-bottom:8px}.dx-soon span{display:inline-block;background:var(--primary);color:var(--on-primary,#fff);border-radius:999px;padding:2px 12px;font-size:12px;font-weight:700}.dx-soon p{margin:12px 0 0;font-size:13.5px}" +
".dx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:12px}.dx-card{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:10px;box-shadow:var(--shadow);min-width:0}" +
".dx-card{display:grid;grid-template-columns:40px 1fr}.dx-ci{width:40px;height:40px;border-radius:10px;background:var(--accent-soft);color:var(--accent-ink);display:flex;align-items:center;justify-content:center}.dx-cb{min-width:0;padding-inline-start:10px}.dx-cb h4{margin:0 0 2px;font-size:14px;line-height:1.5;color:var(--ink)}.dx-en{font-size:11.5px;color:var(--ink-faint);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}.dx-ca{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap}.dx-move{font:inherit;font-size:12px;height:30px;padding:0 8px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--ink-soft);max-width:170px;cursor:pointer}" +
".dx-tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}.dx-tags span{background:var(--surface-alt);border-radius:999px;padding:2px 9px;font-size:11px;color:var(--ink-soft)}.dx-tags .mod{background:var(--warn-soft);color:var(--warn)}.dx-empty{padding:28px;text-align:center;color:var(--ink-soft);background:var(--surface);border:1px dashed var(--border);border-radius:10px;font-size:13px}.dx-note{margin-top:16px;font-size:12px;color:var(--ink-faint)}.danger-txt{color:var(--danger)!important}" +
".dx-bar{display:flex;gap:12px;align-items:center;flex-wrap:wrap;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:12px;box-shadow:var(--shadow)}.dx-bt{font-size:14px;flex:1;min-width:160px}.dx-nl{margin-top:8px;align-items:center}.dx-nl>span{font-size:12px;color:var(--ink-soft)}.dx-nl .dx-st{margin:0;flex:0 0 auto}.dx-nl .dx-st button{padding:5px 12px}.dx-arn{margin-top:8px}.dx-arn label i{font-style:normal;font-size:11px;color:var(--ink-faint);font-weight:400}.dx-arn .dx-row{gap:6px}.dx-arn input{flex:1;min-width:0}.dx-nm{display:flex;align-items:center;gap:8px;min-width:0}.dx-nm span{font-size:12px;color:var(--ink-faint);white-space:nowrap}.dx-nm input{flex:1;min-width:120px;max-width:420px;height:32px;padding:0 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit;font-size:14px;font-weight:600}.dx-nm input:focus{outline:2px solid var(--accent);outline-offset:1px}.dx-bt em{font-style:normal;background:var(--warn-soft);color:var(--warn);font-size:11px;border-radius:999px;padding:2px 9px;margin-inline-start:8px}" +
".dx-seg{display:inline-flex;border:1px solid var(--border);border-radius:8px;overflow:hidden}.dx-seg button{border:0;background:var(--surface);padding:8px 14px;font-weight:700;font-size:12.5px;cursor:pointer;color:var(--ink-soft);font-family:inherit}.dx-seg button.on{background:var(--primary);color:var(--on-primary,#fff)}.dx-acts{margin-inline-start:auto}.dx-lhc{font-size:12.5px;color:var(--ink-soft);display:inline-flex;gap:6px;align-items:center}.dx-lhc select{padding:6px;border-radius:6px;border:1px solid var(--border);background:var(--surface);color:var(--ink);font-size:12px}" +
".dx-main{display:grid;grid-template-columns:320px minmax(0,1fr);gap:14px;align-items:start}.dx-side{position:sticky;top:70px;max-height:calc(100vh - 90px);overflow:auto;display:flex;flex-direction:column;gap:12px}.dx-sp{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:12px 13px}.dx-sp h5,.dx-h5{margin:0 0 8px;font-size:13px;color:var(--brand-ink)}.dx-row{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}.dx-row h5{margin:0}" +
".dx-sp input,.dx-sp textarea,.dx-sp select,.dx-mc input[type=text],.dx-mc input:not([type]),.dx-mc select,.dx-pc input,.dx-pc select,.dx-meta input:not([type=checkbox]),.dx-meta select,.dx-f input,.dx-f select{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:7px;border:1px solid var(--border);background:var(--surface);color:var(--ink);font-size:13px;font-family:inherit}" +
".dx-f{margin-bottom:9px}.dx-f label{display:block;font-size:12px;font-weight:600;color:var(--ink-soft);margin-bottom:4px}.dx-h{font-size:12px;color:var(--ink-faint);line-height:1.8;margin-top:6px}.dx-h.err{color:var(--danger)}.dx-ol{margin:0;padding-inline-start:18px;font-size:12.5px;line-height:1.9;color:var(--ink-soft)}" +
".dx-sgs{display:grid;gap:6px}.dx-sg{display:flex;justify-content:space-between;align-items:center;border:1px dashed var(--accent);background:var(--accent-soft);border-radius:8px;padding:7px 10px;font-size:12.5px;cursor:pointer;color:var(--accent-ink);font-family:inherit}.dx-sg i{font-style:normal;font-size:11px}.dx-sg.done{border-style:solid;background:var(--ok-soft);color:var(--ok)}.dx-sg.done i:after{content:' ✓'}" +
".dx-stage{min-width:0}.dx-scroll{background:#B7BFCB;border-radius:10px;padding:14px 10px;overflow:auto;display:flex;justify-content:center}.dx-page{box-shadow:0 2px 14px rgba(0,0,0,.25);min-height:1123px;flex:none;display:flex;flex-direction:column}.dx-page .dx-body{flex:1}" +
".dx-tools{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:8px;margin-bottom:10px;display:flex;flex-direction:column;gap:7px;position:sticky;top:60px;z-index:5;box-shadow:var(--shadow)}.dx-tr{display:flex;gap:5px;flex-wrap:wrap;align-items:center}.dx-tr i{width:1px;height:20px;background:var(--border);margin:0 3px}" +
".dx-tb{min-width:32px;height:32px;padding:0 8px;border-radius:6px;border:1px solid var(--border);background:var(--surface);color:var(--ink);cursor:pointer;font-size:13px;font-family:inherit}.dx-tb:hover{border-color:var(--accent);background:var(--accent-soft)}.dx-tb.wide{font-weight:600;font-size:12.5px}.dx-tr select{height:32px;border-radius:6px;border:1px solid var(--border);background:var(--surface);color:var(--ink);font-size:12.5px;padding:0 6px;font-family:inherit}.dx-tbt{display:inline-flex;gap:4px;margin-inline-start:6px}.dx-tbt[hidden]{display:none}" +
".dx-pw{position:relative}.dx-pop{position:absolute;top:36px;inset-inline-start:0;z-index:20;background:var(--surface);border:1px solid var(--border);border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.2);padding:10px;width:330px;max-width:80vw}.dx-pop[hidden]{display:none}.dx-pg{display:grid;grid-template-columns:1fr 1fr;gap:5px;max-height:230px;overflow:auto;margin-bottom:8px}.dx-pg.c1{grid-template-columns:1fr}.dx-pg button{padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface-alt);cursor:pointer;font-size:12px;color:var(--ink);font-family:inherit;text-align:start}.dx-pg button:hover{border-color:var(--accent)}.dx-pg label{font-size:12.5px;display:flex;gap:6px;align-items:center}.dx-pc{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.dx-pc label{font-size:12px;display:flex;gap:4px;align-items:center}.dx-pc input[type=number]{width:60px}" +
".dx-body .v:not(.vv){display:inline-block;background:#E4F0FF;color:#0B4FB3;border:1px solid #9CC4F5;border-radius:6px;padding:0 8px;font-size:12px;line-height:1.7;cursor:pointer;user-select:all}.dx-body .v:not(.vv)[data-t=d]::before{content:'📅 '}.dx-body .vv{cursor:pointer}.dx-body .vv.empty{background:rgba(12,184,205,.09)}" +
".dx-body .sig{display:inline-block;width:170px;height:68px;vertical-align:middle;border:1.5px dashed #0CB8CD;border-radius:6px;background:rgba(12,184,205,.07);position:relative;cursor:pointer;text-align:center;line-height:66px;font-size:10px;color:#0A6F7A;overflow:hidden}.dx-body .sig:empty::before{content:attr(data-role)}.dx-body .sig.stamp{width:124px;height:124px;line-height:122px;border-radius:50%}.dx-body .sig.on{border-color:transparent;background:none;width:auto;min-width:60px;height:auto;min-height:68px;line-height:1}.dx-body .sig img{height:68px;width:auto;max-width:210px;vertical-align:middle}.dx-body .cb{cursor:pointer}" +
".dx-exp .dx-body .sig,.dx-exp .dx-body .v{all:unset}.dx-exp.dx-page{min-height:0;box-shadow:none}.dx-exp .dx-body .vv.empty{display:inline-block;min-width:96px;border-bottom:1px dotted #555}.dx-exp .dx-body .vv{font-weight:600}.dx-exp .dx-body .vv.area{display:block;white-space:pre-wrap}" +
".dx-modal{position:fixed;inset:0;background:var(--overlay,rgba(15,20,25,.55));z-index:300;display:flex;align-items:center;justify-content:center;padding:14px}.dx-mb{background:var(--surface);color:var(--ink);border-radius:12px;width:480px;max-width:100%;max-height:92vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.4)}.dx-mb.wide{width:720px}.dx-mh{display:flex;justify-content:space-between;align-items:center;padding:13px 16px;border-bottom:1px solid var(--border)}.dx-x{border:0;background:none;font-size:24px;cursor:pointer;color:var(--ink-soft);line-height:1}.dx-mc{padding:14px 16px;overflow:auto}" +
".dx-st{display:flex;gap:6px;margin-bottom:12px}.dx-st button{flex:1;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--surface);font-weight:700;font-size:12.5px;cursor:pointer;color:var(--ink-soft);font-family:inherit}.dx-st button.on{background:var(--primary);border-color:var(--primary);color:var(--on-primary,#fff)}.dx-cv{width:100%;height:auto;border:1.5px dashed var(--accent);border-radius:8px;background:#fff;touch-action:none;cursor:crosshair;margin-bottom:8px;aspect-ratio:640/220}" +
".dx-sl{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin-bottom:10px}.dx-si{border:1px solid var(--border);border-radius:9px;background:#fff;padding:8px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;font-family:inherit;color:#111}.dx-si img{max-width:100%;height:54px;object-fit:contain}.dx-si small{color:#666;font-size:11px}.dx-au{font-size:11.5px;display:flex;gap:4px;align-items:center}.dx-prev img{max-width:100%;max-height:100px;margin-top:8px;background:#fff;border:1px solid var(--border);border-radius:6px;padding:4px}.dx-meta{display:grid;gap:7px;margin:10px 0}.dx-meta label,.dx-sv{font-size:12.5px;display:flex;gap:6px;align-items:center;margin:8px 0}.dx-ok{margin-top:10px}" +
".file-drop.on{border-color:var(--accent);background:var(--accent-soft)}.dx-guide{display:grid;gap:12px}.dx-guide>div{display:grid;grid-template-columns:34px 1fr;column-gap:12px;align-items:start}.dx-guide b{grid-row:1/3;width:30px;height:30px;border-radius:50%;background:var(--primary);color:var(--on-primary,#fff);display:flex;align-items:center;justify-content:center}.dx-guide h5{margin:0;font-size:13.5px}.dx-guide p{margin:2px 0 0;font-size:12.5px;line-height:1.9;color:var(--ink-soft)}" +
".dx-toast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,20px);background:var(--ink,#171A33);color:var(--bg,#fff);padding:10px 18px;border-radius:10px;font-size:13px;opacity:0;pointer-events:none;transition:all .25s;z-index:400;max-width:90vw}.dx-toast.show{opacity:1;transform:translate(-50%,0)}.dx-toast.err{background:var(--danger-solid,#B23A34);color:#fff}" +
"@media (max-width:1000px){.dx-main{grid-template-columns:minmax(0,1fr)}.dx-side{position:static;max-height:none}.dx-acts{margin-inline-start:0}.dx-grid{grid-template-columns:1fr}}" +
"@media print{body>*:not(.dx-printroot){display:none!important}}";
window.DX_CSS += ".dx-lib{display:grid;grid-template-columns:250px minmax(0,1fr);gap:16px;align-items:start}" +
".dx-nav{position:sticky;top:70px;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:10px;box-shadow:var(--shadow);display:flex;flex-direction:column;gap:3px}" +
".dx-nh{font-size:11.5px;font-weight:700;color:var(--ink-faint,var(--ink-soft));padding:8px 8px 4px;letter-spacing:.2px}.dx-nh:not(:first-child){margin-top:8px;border-top:1px solid var(--border);padding-top:12px}" +
".dx-ni{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;border-radius:10px;padding:8px;cursor:pointer;font-family:inherit;color:var(--ink);text-align:start;transition:background .15s}" +
".dx-ni:hover{background:var(--surface-alt)}.dx-ni .dx-nic{width:34px;height:34px;flex:none;border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--cc);background:color-mix(in srgb,var(--cc) 14%,transparent)}" +
".dx-ni .dx-nt{flex:1;font-size:13.5px;font-weight:600;line-height:1.4}.dx-ni i{font-style:normal;font-size:11.5px;font-weight:700;min-width:24px;text-align:center;border-radius:999px;padding:1px 8px;background:var(--surface-alt);color:var(--ink-soft)}" +
".dx-ni.on{background:color-mix(in srgb,var(--cc) 12%,var(--surface));box-shadow:inset 3px 0 0 var(--cc)}[dir=rtl] .dx-ni.on{box-shadow:inset -3px 0 0 var(--cc)}.dx-ni.on .dx-nt{color:var(--cc)}.dx-ni.on i{background:var(--cc);color:#fff}" +
".dx-ni.soon .dx-nt{color:var(--ink-soft)}.dx-ni.soon .dx-nic{filter:grayscale(.35);opacity:.8}.dx-ni.soon i{background:none;border:1px dashed var(--border);color:var(--ink-faint,var(--ink-soft));font-weight:600}" +
".dx-pane{min-width:0}.dx-ph{display:flex;align-items:center;gap:14px;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px 16px;margin-bottom:12px;box-shadow:var(--shadow);--cc:var(--accent)}" +
".dx-ph h3{margin:0;font-size:17px;color:var(--ink)}.dx-ph p{margin:2px 0 0;font-size:12.5px;color:var(--ink-soft)}.dx-pic{width:46px;height:46px;flex:none;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;background:var(--cc)}.dx-pic svg{width:24px;height:24px}" +
".dx-lib .dx-grid{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}.dx-lib .dx-card{border-radius:12px;transition:transform .15s,box-shadow .15s,border-color .15s;position:relative;overflow:hidden}" +
".dx-lib .dx-card::before{content:'';position:absolute;inset-block:0;inset-inline-start:0;width:4px;background:var(--cc)}.dx-lib .dx-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--cc) 45%,var(--border));box-shadow:0 8px 24px rgba(0,0,0,.12)}" +
".dx-lib .dx-ci{color:var(--cc);background:color-mix(in srgb,var(--cc) 14%,transparent)}.dx-lib .dx-cb h4{font-size:14.5px}" +
".dx-lib .dx-soon{display:flex;flex-direction:column;align-items:center;gap:6px;padding:46px 20px;border-radius:14px}.dx-lib .dx-soon .dx-sic{padding:0;width:64px;height:64px;border-radius:18px;display:flex;align-items:center;justify-content:center;color:var(--cc);background:color-mix(in srgb,var(--cc) 14%,transparent);margin-bottom:6px}.dx-sic svg{width:32px;height:32px}" +
".dx-lib .dx-soon .dx-sb{display:inline-block;background:var(--cc);color:#fff;border-radius:999px;padding:2px 14px;font-size:12px;font-weight:700}" +
"@media (max-width:900px){.dx-lib{grid-template-columns:minmax(0,1fr)}.dx-nav{position:static;flex-direction:row;overflow-x:auto;padding:8px;gap:6px}.dx-nh{display:none}.dx-ni{width:auto;flex:none;white-space:nowrap;padding:6px 10px}.dx-ni .dx-nic{width:28px;height:28px}.dx-lib .dx-grid{grid-template-columns:1fr}}";
window.DX_CSS += ".dx-tb.on{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink)}.dx-clr{display:inline-flex;align-items:center;justify-content:center;position:relative;overflow:hidden}.dx-clr input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;border:0;padding:0}.dx-tr select{max-width:150px}.dx-tools .dx-tbt{display:contents}.dx-tools .dx-tbt[hidden]{display:none}#dxFree.on{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink)}.dx-body[contenteditable=true]{outline:none;cursor:text}.dx-body[contenteditable=true] table.t.nb td,.dx-body[contenteditable=true] table.t.nb th{border:1px dashed rgba(0,0,0,.18)}.dx-body .pgb{border-top:1px dashed #9aa;margin:10px 0;height:0}";
window.DX_CSS += ".dx-tags span.st-p{background:var(--warn-soft);color:var(--warn)}.dx-tags span.st-s{background:var(--ok-soft);color:var(--ok)}.dx-tags span.st-x{background:var(--surface-alt);color:var(--ink-faint)}" +
".dx-tabs button i{font-style:normal;background:var(--warn);color:var(--surface,#fff);border-radius:10px;padding:0 6px;font-size:11px;margin-inline-start:4px}" +
".dx-rq{display:grid;gap:10px}.dx-rq label.dx-l{font-size:12.5px;font-weight:600;display:block;margin-bottom:4px}.dx-rq input[type=text],.dx-rq input[type=tel],.dx-rq select,.dx-rq textarea{width:100%;box-sizing:border-box;font-family:inherit;font-size:13px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--ink)}" +
".dx-rq .dx-ck{display:flex;flex-wrap:wrap;gap:6px}.dx-rq .dx-ck label{display:flex;gap:6px;align-items:center;border:1px solid var(--border);border-radius:8px;padding:6px 10px;font-size:12.5px;cursor:pointer}.dx-rq .dx-ck label.done{opacity:.55}" +
".dx-body .sig.stamp.on img{height:132px;max-width:150px}.dx-body .sig.stamp[style*='--st']{width:var(--st);height:var(--st);line-height:var(--st)}.dx-body .sig.stamp.on[style*='--st']{width:auto;height:auto}.dx-body .sig.stamp.on[style*='--st'] img{height:var(--st);max-width:calc(var(--st) * 1.15)}.dx-body .sig.stamp[data-al]{display:block;margin-top:6px;margin-bottom:6px;width:var(--st,124px)}.dx-body .sig.stamp.on[data-al]{width:max-content}.dx-body .sig.stamp[data-al=r]{margin-left:auto;margin-right:0}.dx-body .sig.stamp[data-al=l]{margin-right:auto;margin-left:0}.dx-body .sig.stamp[data-al=c]{margin-left:auto;margin-right:auto}.dx-body .sig.stamp[data-ov]{position:relative;z-index:2;margin-top:calc(var(--st,132px) * -.55)}.dx-body .sig.stamp.on[data-ov]{mix-blend-mode:multiply;overflow:visible}.dx-body .sig.stamp.on[data-ov] img{transform:rotate(-9deg);opacity:.92}.dx-body .sig.stamp.sel{outline:2px solid #0CB8CD;outline-offset:3px}.dx-body .sgw.sgst[style*='--st'] img.sg.st{height:var(--st);max-width:calc(var(--st) * 1.15)}.dx-body .sgw.sgst[style*='--st'] .sgb.stamp{width:var(--st);height:var(--st)}.dx-body .sgw.sgst[data-al]{display:table;margin-top:6px;margin-bottom:6px}.dx-body .sgw.sgst[data-al=r]{margin-left:auto;margin-right:0}.dx-body .sgw.sgst[data-al=l]{margin-right:auto;margin-left:0}.dx-body .sgw.sgst[data-al=c]{margin-left:auto;margin-right:auto}.dx-body .sgw.sgst[data-ov]{position:relative;z-index:2;margin-top:calc(var(--st,132px) * -.55)}.dx-body .sgw.sgst.on[data-ov]{mix-blend-mode:multiply}.dx-body .sgw.sgst.on[data-ov] img.sg.st{transform:rotate(-9deg);opacity:.92}.dx-stc .dx-stl{display:block;font-size:12.5px;color:var(--ink-soft);margin:8px 0 4px}.dx-stc .dx-stl b{color:var(--ink)}.dx-stc input[type=range]{width:100%;accent-color:#0CB8CD}.dx-stc select{width:100%}.dx-stk{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;margin-top:10px;line-height:1.6;cursor:pointer}.dx-body td.ctr>.sig{width:120px;height:46px;line-height:44px}.dx-body td.ctr>.sig.on{width:auto;height:auto;min-height:46px;line-height:1}.dx-body td.ctr>.sig img{height:46px;max-width:150px}.dx-body td.ctr>.sgw img.sg{height:46px;max-width:150px}.dx-body td.ctr>.sgw .sgb{width:120px;height:46px}.dx-body td.ctr>.sig.stamp{width:80px;height:80px;line-height:78px}.dx-body td.ctr>.sig.stamp.on img{height:80px;max-width:130px}.dx-body td.ctr>.sgw img.sg.st{height:80px;max-width:130px}.dx-body td.ctr>.sgw .sgb.stamp{width:80px;height:70px}.dx-body .sst .sig.stamp{margin-inline-start:6px}.dx-body .sst .sig.stamp.on{position:relative;margin-inline-start:-72px;background:none;border-color:transparent;overflow:visible;mix-blend-mode:multiply}.dx-body .sst .sig.stamp.on img{transform:rotate(-9deg);opacity:.92}" +
".dx-dt{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:7px;border:1px solid var(--border);background:var(--surface);color:var(--ink);font-size:13px;font-family:inherit;text-align:start;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:6px}.dx-dt em{font-style:normal;color:var(--ink-faint)}.dx-dt svg{flex:none;opacity:.7}" +
".dx-cal{position:fixed;z-index:420;background:var(--surface);color:var(--ink);border:1px solid var(--border);border-radius:12px;box-shadow:0 18px 48px rgba(0,0,0,.28);padding:10px;width:300px;font-size:13px}" +
".dx-cal .dx-st{margin-bottom:8px}.dx-cal .ch{display:flex;gap:4px;align-items:center;margin-bottom:6px}.dx-cal .ch select{flex:1;font-family:inherit;font-size:12.5px;padding:5px;border:1px solid var(--border);border-radius:7px;background:var(--surface);color:var(--ink)}" +
".dx-cal .nv{width:30px;height:30px;border:1px solid var(--border);border-radius:7px;background:var(--surface);color:var(--ink);cursor:pointer;font-size:16px;line-height:1}" +
".dx-cal .cg{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}.dx-cal .cg b{font-size:10.5px;color:var(--ink-faint);font-weight:600;padding:3px 0}" +
".dx-cal .cg button{border:0;background:none;border-radius:7px;padding:4px 0;cursor:pointer;font-family:inherit;font-size:13px;color:var(--ink);line-height:1.2}.dx-cal .cg button small{display:block;font-size:9px;color:var(--ink-faint)}" +
".dx-cal .cg button:hover{background:var(--surface-alt)}.dx-cal .cg button.td{outline:1.5px solid var(--accent)}.dx-cal .cg button.sl{background:var(--primary);color:var(--on-primary,#fff)}.dx-cal .cg button.sl small{color:#dfe3ff}" +
".dx-cal .cf{display:flex;gap:6px;justify-content:space-between;margin-top:8px}.dx-cal .cf button{font-family:inherit}" +
".dx-si.stp img{height:80px}" +
".dx-link{display:flex;gap:6px}.dx-link input{flex:1;direction:ltr;text-align:left;font-family:monospace;font-size:12px}.btn.wa{background:#1fa855;border-color:#1fa855;color:#fff}";
window.DX_CSS += WSF_CSS; /* again after the editor's own signature rules */
/* Dentera — المستندات الرسمية (official documents module). Loaded after index.html; needs window.__SITE__ and window.DENTERA_DOCS (docs-data.js). */
(function(){
'use strict';
var LSK = 'dnt_docs_v1';
var CATS = { emp:'التوظيف والعقود', ack:'الإقرارات', disc:'الانضباط والعهد', fin:'الخصومات', file:'الملفات والتهيئة', priv:'الامتيازات السريرية', jd:'الأوصاف الوظيفية', cons:'خطابات الجامعات', mine:'قوالبي' };
var SOON = { salary:'تعريف الراتب', comp:'الشكاوى والإفادات', eval:'التقييمات السنوية والتجريبية' };
/* how each section looks in the library: colour, icon (an SVG path) and one line on what it holds */
var CMETA = {
  emp:{ c:'#2F6FED', i:'M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 13h18', d:'العروض الوظيفية، المباشرة، تغيير الحالة وتحويل الراتب' },
  ack:{ c:'#0E9F8E', i:'M9 12l2 2 4-4M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6z', d:'إقرارات السرية والإفصاح والمخالصة والإفادات' },
  disc:{ c:'#E0732B', i:'M12 9v4M12 17h.01M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', d:'الإنذارات واستلام العهد' },
  fin:{ c:'#B4489B', i:'M19 5L5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', d:'اعتماد خصومات الخطط العلاجية' },
  file:{ c:'#6B5BD6', i:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', d:'قوائم التحقق وبرامج التهيئة للموظف الجديد' },
  priv:{ c:'#0CA5C9', i:'M12 2v20M2 12h20', d:'نماذج الامتيازات السريرية' },
  jd:{ c:'#3C8D3F', i:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01', d:'الوصف الوظيفي لكل مسمى' },
  cons:{ c:'#C2410C', i:'M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5', d:'خطابات التدريب للجامعات' },
  mine:{ c:'#64748B', i:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z', d:'القوالب التي رفعتها أو أنشأتها' },
  salary:{ c:'#2F6FED', i:'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', d:'خطابات تعريف بالراتب للبنوك والجهات' },
  comp:{ c:'#E0732B', i:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', d:'تقديم الشكاوى ونماذج الإفادات' },
  card:{ c:'#6B5BD6', i:'M3 5h18v14H3zM7 9h4M7 13h6', d:'البطاقة الوظيفية للموظف' },
  eval:{ c:'#0E9F8E', i:'M12 17.3l-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z', d:'نماذج التقييم السنوي وتقييم فترة التجربة' }
};
function cIco(c){ var m = CMETA[c] || CMETA.mine; return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + m.i + '"/></svg>'; }
var ROLES = ['الموظف','المتقدم للوظيفة','مدير الموارد البشرية','المدير العام','المدير المالي','الطبيب المعالج','المسؤول المباشر','مدير القسم','المقابِل','المدير الطبي','الطبيب المتقدم','لجنة الاعتماد والامتيازات','الشاهد','المُستلم'];
var STD = ['الاسم','رقم الهوية','رقم الموظف','الجنسية','المسمى الوظيفي','القسم','الفرع','رقم الجوال','البريد الإلكتروني','الجنس','تاريخ المباشرة','الراتب الأساسي','بدل السكن','بدل النقل','بدل الإعاشة','الراتب الإجمالي','اسم البنك','رقم الحساب','التاريخ|d'];
var DB = { over:{}, custom:{}, sigs:[], saved:[] };
var ST = { q:'', cat:'emp', tab:'lib', cur:null, mode:'fill', html:'', dirty:false, emp:'', vals:{}, cbs:{}, sig:{}, lh:true, tplMeta:null, savedId:null };
var SITE = null, LOADED = false, rng = null, libs = {};

function $(s, r){ return (r || document).querySelector(s); }
function $$(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
function uid(){ return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function load(){
  if(LOADED) return; LOADED = true;
  try{ var j = JSON.parse(localStorage.getItem(LSK) || '{}'); ['over','custom'].forEach(function(k){ if(j[k]) DB[k] = j[k]; }); ['sigs','saved'].forEach(function(k){ if(j[k]) DB[k] = j[k]; }); if(j.cal) DB.cal = j.cal; if(j.dirs) DB.dirs = j.dirs; if(j.arNames) DB.arNames = j.arNames; if(j.nameLang) DB.nameLang = j.nameLang; if(j.drive) DB.drive = j.drive; }catch(e){}
}
function save(){
  try{ localStorage.setItem(LSK, JSON.stringify(DB)); return true; }
  catch(e){ toast('تعذّر الحفظ: مساحة المتصفح ممتلئة. صدّر نسخة احتياطية واحذف بعض النسخ المحفوظة.', 'err'); return false; }
}
function toast(msg, kind){
  var t = $('#dxToast'); if(!t){ t = document.createElement('div'); t.id = 'dxToast'; document.body.appendChild(t); }
  t.className = 'dx-toast show' + (kind === 'err' ? ' err' : ''); t.textContent = msg;
  clearTimeout(toast.h); toast.h = setTimeout(function(){ t.className = 'dx-toast'; }, kind === 'err' ? 5200 : 2600);
}
function loadScript(u){
  if(libs[u]) return libs[u];
  return libs[u] = new Promise(function(ok, no){ var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = function(){ delete libs[u]; no(new Error('تعذّر تحميل المكتبة — تحقق من الاتصال بالإنترنت')); }; document.head.appendChild(s); });
}
function download(name, blob){
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
/* a date value is ISO "yyyy-mm-dd", plus "@h" when it is to be shown in the Hijri (Umm al-Qura) calendar */
var HF = null;
function hParts(iso){
  if(!HF) HF = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day:'numeric', month:'numeric', year:'numeric', timeZone:'UTC' });
  var o = {}; HF.formatToParts(new Date(iso + 'T00:00:00Z')).forEach(function(p){ if(p.type === 'day') o.d = +p.value; else if(p.type === 'month') o.m = +p.value; else if(p.type === 'year') o.y = parseInt(p.value, 10); });
  return o;
}
function isoAdd(iso, n){ var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function hToIso(y, m){ /* first day of Hijri month y/m */
  var iso = new Date(Date.UTC(2000, 0, 1) + Math.round(((y - 1420) * 12 + (m - 9)) * 29.530588 - 23) * 864e5).toISOString().slice(0, 10);
  for(var i = 0; i < 40; i++){ var p = hParts(iso), diff = ((y - p.y) * 12 + (m - p.m)) * 30 + (1 - p.d); if(!diff) return iso; iso = isoAdd(iso, diff); }
  return iso;
}
function p2(n){ return (n < 10 ? '0' : '') + n; }
function isD(t){ return t === 'd' || t === 'h' || t === 'g'; }
function fmtDate(s, f){ /* f: 'h' force Hijri digits only, 'g' force Gregorian digits only */
  var m = /^(\d{4})-(\d{2})-(\d{2})(@h)?/.exec(String(s || ''));
  if(!m) return String(s == null ? '' : s);
  if(f === 'h'){ var hh = hParts(m[1] + '-' + m[2] + '-' + m[3]); return hh.y + '/' + p2(hh.m) + '/' + p2(hh.d); }
  if(f === 'g' || !m[4]) return m[3] + '/' + m[2] + '/' + m[1];
  var h = hParts(m[1] + '-' + m[2] + '-' + m[3]), ltr = ST.cur && dirOf(ST.cur) === 'ltr';
  return p2(h.d) + '/' + p2(h.m) + '/' + h.y + (ltr ? ' AH' : ' هـ');
}
function today(){ var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function docName(){ var t = getTpl(ST.cur); return String(ST.name || '').trim() || (t ? t.t : 'مستند'); }
/* file name of a single export: a name you typed is used as it is; else the template title and the person's name */
function outName(blankSuffix){ var own = String(ST.name || '').trim(); if(own) return fname(own); var t = getTpl(ST.cur); return fname(t.t + (blankSuffix || (ST.vals['الاسم'] ? ' - ' + ST.vals['الاسم'] : ''))); }
function savedTitle(sv){ var t = getTpl(sv.tpl); return sv.name || sv.title || (t && t.t) || '—'; }
function fname(s){ return String(s || 'document').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80); }

/* ---------- macros: {{name|t}} [[sig role]] [[stamp]] [[cb text]] [[sigrow a|b|c]] ---------- */
function chip(n, t){ return '<span class="v" data-v="' + esc(n) + '"' + (t ? ' data-t="' + t + '"' : '') + ' contenteditable="false">' + esc(n) + '</span>'; }
/* one stamp box: size in mm (--st on the box), alignment on its own line (data-al r/c/l), lifted over the signature above (data-ov) */
var MMPX = 96 / 25.4, ST_MM = 35;
function stMM(el){ var v = parseFloat((el.style.getPropertyValue('--st') || '').trim()); return v ? Math.round(v / MMPX) : ST_MM; }
function stampCtlHTML(el, title){
  var mm = stMM(el), al = el.getAttribute('data-al') || '', inRow = !!el.closest('.sst');
  return '<div class="dx-sp dx-stc"><h5>' + esc(title) + '</h5>' +
    '<label class="dx-stl">الحجم: <b class="dx-stv">' + mm + ' mm</b></label><input type="range" class="dx-str" min="20" max="60" step="1" value="' + mm + '">' +
    (inRow ? '<div class="dx-h">هذا الختم بجانب توقيع ويتداخل معه تلقائيًا.</div>' :
      '<label class="dx-stl">المحاذاة</label><select class="dx-sta"><option value="">مع السطر</option><option value="r"' + (al === 'r' ? ' selected' : '') + '>يمين</option><option value="c"' + (al === 'c' ? ' selected' : '') + '>وسط</option><option value="l"' + (al === 'l' ? ' selected' : '') + '>يسار</option></select>' +
      '<label class="dx-stk"><input type="checkbox" class="dx-sto"' + (el.hasAttribute('data-ov') ? ' checked' : '') + '> رفعه ليتداخل مع التوقيع فوقه (كالختم الحقيقي)</label>') +
    '<div class="btn-row" style="margin-top:8px"><button type="button" class="btn ghost sm" data-st0>الحجم الافتراضي</button><button type="button" class="btn ghost sm danger-txt" data-stx>حذف المربع</button></div></div>';
}
function wireStampCtl(box, el, after, del){
  var r = $('.dx-str', box), a = $('.dx-sta', box), o = $('.dx-sto', box), v = $('.dx-stv', box);
  r.oninput = function(){ el.style.setProperty('--st', (r.value * MMPX).toFixed(1) + 'px'); v.textContent = r.value + ' mm'; after(); };
  if(a) a.onchange = function(){ if(a.value) el.setAttribute('data-al', a.value); else el.removeAttribute('data-al'); after(); };
  if(o) o.onchange = function(){ if(o.checked){ el.setAttribute('data-ov', '1'); if(!el.getAttribute('data-al')){ el.setAttribute('data-al', 'c'); if(a) a.value = 'c'; } } else el.removeAttribute('data-ov'); after(); };
  $('[data-st0]', box).onclick = function(){ el.style.removeProperty('--st'); if(!el.getAttribute('style')) el.removeAttribute('style'); r.value = ST_MM; v.textContent = ST_MM + ' mm'; after(); };
  $('[data-stx]', box).onclick = function(){ if(confirm('حذف مربع الختم من ' + (ST.mode === 'edit' ? 'القالب' : 'هذه النسخة') + '؟')) del(); };
}
function sigBox(role, stamp){ return '<span class="sig' + (stamp ? ' stamp' : '') + '" data-role="' + esc(role) + '" contenteditable="false"></span>'; }
function sigOf(r){ r = r.trim(); return /\*$/.test(r) ? '<span class="sst" contenteditable="false">' + sigBox(r.replace(/\*$/, '').trim()) + sigBox('الختم', true) + '</span>' : sigBox(r); }
function expand(h){
  h = String(h || '');
  h = h.replace(/\[\[sigrow ([^\]]+)\]\]/g, function(_, r){
    var rs = r.split('|');
    return '<table class="t sr"><tbody><tr>' + rs.map(function(x){ x = x.trim(); var nm = x.replace(/\*$/, '').trim(); return '<td><b>' + esc(nm) + '</b><br>' + sigOf(x) + '<br><small>التاريخ: ' + chip('تاريخ ' + nm, 'd') + '</small></td>'; }).join('') + '</tr></tbody></table>';
  });
  h = h.replace(/\[\[sig ([^\]]+)\]\]/g, function(_, r){ return sigOf(r); });
  h = h.replace(/\[\[stamp\]\]/g, sigBox('الختم', true));
  h = h.replace(/\[\[cb ?([^\]]*)\]\]/g, function(_, t){ return '<span class="cb" contenteditable="false">☐</span>' + (t ? ' ' + t : ''); });
  h = h.replace(/\{\{([^}|]+)(?:\|([a-z]))?\}\}/g, function(_, n, t){ return chip(n.trim(), t); });
  return h;
}
var BUILTIN = {}; var ORDER = [];
function reg(){
  (window.DENTERA_DOCS || []).forEach(function(t){ BUILTIN[t.id] = t; ORDER.push(t.id); });
}
function allIds(){ return ORDER.concat(Object.keys(DB.custom)); }
function getTpl(id){ return DB.custom[id] ? DB.custom[id] : BUILTIN[id]; }
function tplHtml(id){
  if(DB.over[id] != null) return DB.over[id];
  var t = DB.custom[id]; if(t) return t.html;
  return expand(BUILTIN[id].h);
}
function isMine(id){ return !!DB.custom[id]; }
/* the section a template is listed in: a template you made stays in «قوالبي» until you move it to a section */
function catOf(id){ var t = getTpl(id); if(!t) return 'mine'; if(!isMine(id)) return t.cat; return (t.cat && t.cat !== 'mine' && CATS[t.cat]) ? t.cat : 'mine'; }
function varsOf(html){
  var d = document.createElement('div'); d.innerHTML = html; var seen = {}, out = [];
  $$('.v', d).forEach(function(e){ var n = e.getAttribute('data-v'); if(!seen[n]){ seen[n] = 1; out.push({ n:n, t:e.getAttribute('data-t') || '' }); } });
  return { vars:out, sigs:$$('.sig', d).length };
}

/* ---------- employees ---------- */
var MAP = [
  [/^(الاسم|اسم الموظف|اسم المتدرب|الاسم الرباعي|اسم المتقدم|اسم المرشح|Name)$/, 'name'], [/^(رقم الهوية|رقم الهوية \/ الإقامة|الهوية|رقم الإقامة|ID No|ID Number)$/, 'national_id'], [/^(رقم الموظف|الرقم الوظيفي|Employee No\.?)$/, 'employee_id'], [/^(SCFHS Reg\. No\.|رقم التصنيف المهني|رقم التسجيل المهني)$/, 'scfhs'],
  [/^(الجنسية|Nationality)$/, 'nationality'], [/^(المسمى الوظيفي|المهنة|الوظيفة|Job Title)$/, 'job_title'], [/^(الفرع|اسم الفرع)$/, 'branch'], [/^(القسم|الإدارة|الإدارة \/ القسم|Department)$/, 'department'],
  [/^(رقم الجوال|رقم الهاتف|الجوال|رقم الموبايل)$/, 'mobile'], [/^(البريد الإلكتروني|الإيميل)$/, 'email'], [/^الجنس$/, 'gender'], [/^تاريخ الميلاد$/, 'dob'], [/^(تاريخ المباشرة|تاريخ بداية العمل|تاريخ التعيين)$/, 'start'],
  [/^(الراتب الأساسي|الحالي - أساسي)$/, 'basic'], [/^(بدل السكن|الحالي - سكن)$/, 'housing'], [/^(بدل النقل|الحالي - مواصلات)$/, 'transport'], [/^بدل الإعاشة$/, 'food'], [/^(الراتب الإجمالي|الحالي - إجمالي)$/, 'total'],
  [/^(اسم البنك|البنك)$/, 'bank'], [/^(رقم الحساب|رقم الآيبان|الآيبان)$/, 'account']
];
/* ---------- Arabic names for autofill: a saved correction, else a dictionary of Arabic names, else a phonetic spelling ---------- */
var AR_DICT = (function(){
  var src =
    'mohammed,mohammad,muhammad,mohamed,muhammed,muhammd,mohamad,mohd,md=محمد|ahmed,ahmad=أحمد|ali=علي|omar,umar=عمر|othman,osman,uthman=عثمان|' +
    'abdullah,abdallah=عبدالله|abdulrahman,abdulrhman,abdelrahman,abdurrahman=عبدالرحمن|abdulaziz,abdelaziz=عبدالعزيز|abdulmajeed,abdulmajid=عبدالمجيد|' +
    'abdulkarim,abdulkareem=عبدالكريم|abdulhamid,abdulhameed=عبدالحميد|abdulatif,abdullatif,abdulateef=عبداللطيف|abdulelah,abdulilah=عبدالإله|' +
    'abdulrahim,abdulraheem=عبدالرحيم|abdulsttar,abdulsattar=عبدالستار|abdulhade,abdulhadi,abduhadi=عبدالهادي|abdulmalik=عبدالملك|abdulmohsen,abdulmuhsin=عبدالمحسن|' +
    'abdulwahab=عبدالوهاب|abdulkhaliq=عبدالخالق|abdulqader,abdulkader=عبدالقادر|abdulsalam=عبدالسلام|abdulhakim=عبدالحكيم|abdulghani=عبدالغني|abdulbari=عبدالباري|' +
    'abdo,abdu=عبده|abdul=عبد|abd=عبد|allah=الله|' +
    'saeed,said,saed=سعيد|saad,sa\'ad=سعد|saud,saood=سعود|salem,salim=سالم|saleh,salih=صالح|sultan=سلطان|sulaiman,sulaiman,suliman,sulayman=سليمان|' +
    'yahya,yhya,yahyah=يحيى|ibrahim,ebrahim=إبراهيم|ismail,esmail=إسماعيل|ishaq=إسحاق|yousif,yousef,yusuf,youssef=يوسف|musa,mousa=موسى|issa,eisa,isa=عيسى|' +
    'khalid,khaled=خالد|faisal,faysal=فيصل|fahad,fahd=فهد|nasser,nasir,naser=ناصر|waleed,walid=وليد|amer,amir,ameer=عامر|ayed=عايض|awad,awadh=عوض|' +
    'mushabbab,mushabab=مشبب|mesfer,misfer=مسفر|mubark,mubarak=مبارك|mansour,mansoor=منصور|mahmood,mahmoud,mahmud=محمود|mostafa,mustafa,moustafa=مصطفى|' +
    'hussein,hussain,husain,hussen,hossain=حسين|hasan,hassan=حسن|hamid,hamed=حامد|hamad=حمد|hamdan=حمدان|majed,majid=ماجد|nawaf=نواف|turki=تركي|' +
    'bandar,bander=بندر|thamer,thamir=ثامر|dhafer,dhafir,zafer=ظافر|qassim,qasim,gassim=قاسم|jabir,jaber=جابر|jalal=جلال|habib=حبيب|adel,adil=عادل|' +
    'ammar=عمار|yasser,yasir,yaser=ياسر|yasin,yaseen,yassin=ياسين|ziad,ziyad=زياد|ayman=أيمن|tawfiq,tawfeeq,tawfik=توفيق|amin,ameen=أمين|aslam=أسلم|' +
    'assad,asaad,asad=أسعد|abbas=عباس|fikri=فكري|ghaith,ghaeth=غيث|imran,emran=عمران|ridwan,redwan=رضوان|tahseen,taseen=تحسين|diaa,diya=ضياء|' +
    'raid,raed=رائد|ganem,ghanem,ghanim=غانم|manea,mnea,mane=مانع|nahar=نهار|shaiban,shayban=شيبان|ghalfan=غلفان|marhanja=مرحنجة|dawod,dawood,dawud=داود|' +
    'malik,malek=مالك|karim,kareem=كريم|rakib=رقيب|basha,pasha=باشا|fawas,fawaz=فواز|awn,aoun=عون|dheer=ظهير|shuwa=شوعة|mejbah=مصباح|' +
    'mushaer,mshaer=مشاعر|murae=مرعي|delem,dalaim=دليم|shulayyil,shuwayl=شويل|' +
    'gamal,jamal=جمال|magdy,majdi=مجدي|amr=عمرو|elsayed,alsayed,sayed=السيد|islam=إسلام|din,deen,eldin,aldein=الدين|el=ال|' +
    'norah,noura,nora,nourah=نورة|nouf,nuf=نوف|nada=ندى|reem,rim=ريم|rima,reema=ريما|rahaf=رهف|remas,rimas=ريماس|salma=سلمى|shahad=شهد|shams=شمس|' +
    'sara,sarah=سارة|asmaa,asma=أسماء|amal=أمل|maha=مها|hind=هند|haya=هيا|hams=همس|ghada=غادة|ghadeer,ghadir=غدير|ghaday=غدي|najwa=نجوى|wejdan,wijdan=وجدان|' +
    'wasan,wasn=وسن|wajan,wajn=وجن|rowida,rowaida,ruwaida=رويدة|lujani,lujain,lujayn=لجين|alhanoof,hanoof,alhanouf,hanouf=الهنوف|ferdoas,ferdous,firdaws=فردوس|' +
    'saja=سجى|shumukh,shumookh=شموخ|shouq,shoug=شوق|atheer,athir=أثير|ruba=ربى|rasha=رشا|rawan=روان|sawsan=سوسن|shaden=شادن|rand=رند|dhuha,doha,duha=ضحى|' +
    'melaf=ملاف|aber,abeer=عبير|fifi=فيفي|naseem,nasim=نسيم|manasik=مناسك|sabrah,sabra=صبرة|morsalien=مرسلين|anita=أنيتا|' +
    'bin,ben,ibn=بن|bint=بنت|abu,abou=أبو|um,umm=أم|' +
    'asiri,aseri,alasiri=عسيري|shahrani=شهراني|qahtani=قحطاني|maliki=مالكي|masri=مصري|daghriri=دغريري|abumelha=أبوملحة|jahid=جاهد|ullah=الله|' +
    'alqahtani,alqhtani,algahtani=القحطاني|alshahrani,alsharani=الشهراني|alshehri,alshehry,alshihri=الشهري|alahmari,alahmary=الأحمري|alqarni,algarni=القرني|' +
    'alwadai,alwadi,alwadaee=الوادعي|alamri,alamry=العمري|aljarie,aljari=الجارعي|almoghamer=المغامر|alotaibi,alotaiby,alutaibi=العتيبي|alzaedi,alzaidi=الزائدي|' +
    'alghamdi,alghamdy=الغامدي|aldahmsh=الدهمش|alsumran=السمران|almuzher=المزهر|albishri,albeshri=البشري|alhifthi=الحفظي|almathami=المثامي|alomar=العمر|' +
    'almaqbol,almaqbool=المقبول|alhaizaey,alhaizai=الحيزعي|alhendi,alhindi=الهندي|alalyani=العلياني|alshareef,alsharif=الشريف|alhogban=الحقبان|alamoudi,alamodi=العمودي|' +
    'alzaydani,alzaidani=الزيداني|almalki=المالكي|alharbi=الحربي|aldosari,aldossary=الدوسري|alzahrani=الزهراني|alasmari=الأسمري|alshamrani=الشمراني|alyami=اليامي|' +
    'almutairi=المطيري|alanazi=العنزي|alshammari=الشمري|alsubaie=السبيعي|alhamdan=الحمدان|algahtani=القحطاني|alkhaldi=الخالدي|alsaeed=السعيد|alali=العلي|' +
    'alabdullah=العبدالله|alahmad=الأحمد|almohammed=المحمد|alhassan=الحسن|alhussain=الحسين|alfaifi=الفيفي|almadkhali=المدخلي|alnajjar=النجار|alzahrany=الزهراني|' +
    'fadhli,alfadhli=فضلي|john=جون|matthew,mathew=ماثيو|dianne,diane=ديان|mary=ماري|maria=ماريا|joan=جوان|laurence,lawrence=لورنس|eden=إيدن|beatriz=بياتريس|abigail=أبيجيل|' +
    'jennifer=جينيفر|jessica=جيسيكا|michael=مايكل|richard=ريتشارد|robin=روبن|rachel=راشيل|grace=جريس|rose=روز|joy=جوي|love=لوف|princess=برنسيس|melody=ميلودي|antonio=أنطونيو|' +
    'hussam,husam,hosam=حسام|aboud,abboud=عبود|tajjar,tujjar=تجار|fadhillah,fadilah,fadhila=فضيلة|khatimah=خاتمة|awadah=عواضة|husnul=حسن|nurul=نور|' +
    'al=ال';
  var d = {};
  src.split('|').forEach(function(p){ var kv = p.split('='); if(kv.length < 2) return; kv[0].split(',').forEach(function(k){ k = k.trim(); if(k) d[k] = kv[1]; }); });
  return d;
})();
/* a name the dictionary does not know, spelled by sound */
function arPhon(w){
  w = w.toLowerCase().replace(/[^a-z']/g, ''); if(!w) return '';
  if(w.length > 3 && /^(al|el)/.test(w) && !/^(ali|ale|alo|ala|ell|eli|ela)/.test(w)) return 'ال' + arWord(w.slice(2));
  var DI = [['sh','ش'],['kh','خ'],['gh','غ'],['th','ث'],['dh','ذ'],['ch','تش'],['ph','ف'],['ck','ك'],['qu','كو'],['oo','و'],['ou','و'],['ee','ي'],['ie','ي'],['ei','ي'],['ay','اي'],['ai','اي'],['ey','ي'],['aa','ا'],['ll','ل'],['ss','س'],['nn','ن'],['mm','م'],['rr','ر'],['tt','ت'],['pp','ب'],['bb','ب'],['dd','د'],['ff','ف']];
  var C = { b:'ب', c:'ك', d:'د', f:'ف', g:'ج', h:'ه', j:'ج', k:'ك', l:'ل', m:'م', n:'ن', p:'ب', q:'ق', r:'ر', s:'س', t:'ت', v:'ف', w:'و', x:'كس', y:'ي', z:'ز', "'":'ع' };
  var out = '', i = 0, n = w.length;
  if(/^[aeiou]/.test(w)){ var f = w.charAt(0); out = (f === 'o' || f === 'u') ? 'أو' : (f === 'i' || f === 'e') && /^(e[aeiou]|i)/.test(w) ? 'إ' : 'أ'; i = 1; }
  while(i < n){
    var two = w.substr(i, 2), hit = null;
    for(var k = 0; k < DI.length; k++) if(DI[k][0] === two){ hit = DI[k][1]; break; }
    if(hit){ out += hit; i += 2; continue; }
    var ch = w.charAt(i), last = i === n - 1;
    if(ch === 'c' && /[eiy]/.test(w.charAt(i + 1))) out += 'س';
    else if(ch === 'a') out += last ? 'ا' : (/[aeiou]/.test(w.charAt(i - 1)) ? '' : 'ا');
    else if(ch === 'e') out += last ? (n > 3 ? '' : 'ي') : 'ي';
    else if(ch === 'i') out += 'ي';
    else if(ch === 'o' || ch === 'u') out += 'و';
    else if(ch === 'h' && i > 0 && !/[aeiou]/.test(w.charAt(i + 1) || '')) out += last ? 'ه' : '';
    else out += C[ch] || '';
    i++;
  }
  return out.replace(/(.)\1+/g, '$1');
}
function arWord(w){
  var k = w.toLowerCase().replace(/[^a-z']/g, ''); if(!k) return '';
  if(AR_DICT[k]) return AR_DICT[k];
  var m = /^(abdul|abdel|abd)(.+)$/.exec(k); if(m && AR_DICT[m[2]]) return 'عبد' + AR_DICT[m[2]].replace(/^ال/, 'ال');
  if(/^(al|el)/.test(k) && AR_DICT[k.slice(2)]){ var b = AR_DICT[k.slice(2)]; return /^ال/.test(b) ? b : 'ال' + b; }
  return arPhon(k);
}
function arAuto(name){
  var s = String(name || '').trim(); if(!s || /[\u0600-\u06FF]/.test(s)) return s;
  s = s.replace(/([a-z])al[\s\-]+(din|deen)\b/ig, '$1 aldin');
  var parts = s.split(/[\s\-]+/).filter(function(t){ return t && !/^[a-z]\.?$/i.test(t) && !/^(jr|sr)\.?$/i.test(t); }), out = [];
  for(var i = 0; i < parts.length; i++){
    var t = parts[i].toLowerCase().replace(/\./g, '');
    if((t === 'al' || t === 'el') && parts[i + 1]){ var nx = arWord(parts[i + 1]); out.push(/^ال/.test(nx) ? nx : 'ال' + nx); i++; continue; }
    if((t === 'abdul' || t === 'abd' || t === 'abdel') && parts[i + 1]){ var jn = 'abdul' + parts[i + 1].toLowerCase().replace(/[^a-z]/g, ''); if(AR_DICT[jn]){ out.push(AR_DICT[jn]); i++; continue; } var nn = arWord(parts[i + 1]); out.push('عبد' + (/^ال/.test(nn) || nn === 'الله' ? nn : 'ال' + nn)); i++; continue; }
    if(t === 'abu' && parts[i + 1]){ out.push('أبو' + arWord(parts[i + 1])); i++; continue; }
    var a = arWord(t); if(a) out.push(a);
  }
  return out.join(' ').replace(/\s+/g, ' ').trim();
}
function arKey(e){ return String(e.national_id || '').trim() || nmKey(e.name); }
function arName(e){ var c = (DB.arNames || {})[arKey(e)]; return c || arAuto(e.name); }
/* the language of names in autofill: your choice, else the document's direction */
function nameLang(){ return DB.nameLang || (dirOf(ST.cur) === 'ltr' ? 'en' : 'ar'); }
function empList(){
  var D = null; try{ D = SITE && SITE.getDATA && SITE.getDATA(); }catch(e){}
  if(!D) return [];
  var out = []; ['employees','other_contracts'].forEach(function(k){ (D[k] || []).forEach(function(r){ if(r && r.name) out.push(r); }); });
  return out;
}
function nmKey(s){ return String(s || '').replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase(); }
function scfhsOf(e){
  var D = null; try{ D = SITE && SITE.getDATA && SITE.getDATA(); }catch(x){}
  if(!D) return '';
  var id = String(e.national_id || '').trim(), nm = nmKey(e.name), hit = '';
  ['clinical_staff', 'doctors_docs', 'doctors_master'].some(function(k){
    return (D[k] || []).some(function(r){
      var no = r && (r.classification_no || r.scfhs_no); if(!no || no === 'N/A') return false;
      if((id && String(r.national_id || '').trim() === id) || (nm && nmKey(r.name) === nm)){ hit = String(no); return true; }
      return false;
    });
  });
  return hit;
}
function empVal(e, f, vn){
  if(f === 'scfhs') return scfhsOf(e);
  if(f === 'name' && e.name && nameLang() === 'ar' && !/^[A-Za-z\s]+$/.test(vn || '')) return arName(e);
  var v = e[f]; if(v == null && f === 'basic' && e.salary != null) v = e.salary;
  if(v == null || v === '') return '';
  if(f === 'start' || f === 'dob') return /^\d{4}-/.test(v) ? v : '';
  return String(v);
}
function fillFromEmp(e){
  $$('#dxBody .v').forEach(function(el){
    var n = el.getAttribute('data-v'), t = el.getAttribute('data-t');
    for(var i = 0; i < MAP.length; i++) if(MAP[i][0].test(n)){ var v = empVal(e, MAP[i][1], n); if(v !== '' || !ST.vals[n]) ST.vals[n] = v; break; }
  });
}

/* ---------- styles ---------- */
function css(){
  if($('#dxCss')) return;
  var s = document.createElement('style'); s.id = 'dxCss';
  s.textContent = window.DX_CSS || '';
  document.head.appendChild(s);
}

/* ---------- library ---------- */
function icoDoc(c){ return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6" stroke-linecap="round"/></svg>'; }
function render(){
  load(); css(); if(!ORDER.length && !Object.keys(BUILTIN).length) reg();
  var v = $('#view'); if(!v) return;
  if(ST.cur) return renderWS();
  var ids = allIds(), q = ST.q.trim();
  var cnt = {}; ids.forEach(function(id){ var c = catOf(id); cnt[c] = (cnt[c] || 0) + 1; });
  var cats = Object.keys(CATS).filter(function(c){ return cnt[c]; });
  if(!(CATS[ST.cat] && cnt[ST.cat]) && !SOON[ST.cat] && ST.cat !== 'card') ST.cat = cats[0] || 'emp';
  function navBtn(c, soon){ var m = CMETA[c] || CMETA.mine; return '<button class="dx-ni' + (ST.cat === c && !q ? ' on' : '') + (soon ? ' soon' : '') + '" data-cat="' + c + '" style="--cc:' + m.c + '"><span class="dx-nic">' + cIco(c) + '</span><span class="dx-nt">' + (soon ? SOON[c] : c === 'card' ? 'البطاقة الوظيفية' : CATS[c]) + '</span><i>' + (soon ? 'قريبًا' : c === 'card' ? 'جديد' : cnt[c]) + '</i></button>'; }
  var chips = '<nav class="dx-nav"><div class="dx-nh">أقسام المستندات</div>' + cats.map(function(c){ return navBtn(c); }).join('') + (window.IDCARD ? '<div class="dx-nh">أدوات</div>' + navBtn('card') : '') + '<div class="dx-nh">قريبًا</div>' + Object.keys(SOON).map(function(c){ return navBtn(c, true); }).join('') + '</nav>';
  var list = ids.filter(function(id){
    var t = getTpl(id), c = catOf(id);
    if(q) return (t.t + ' ' + (t.en || '')).toLowerCase().indexOf(q.toLowerCase()) >= 0;
    return c === ST.cat;
  });
  var cards = list.map(function(id){
    var t = getTpl(id), info = varsOf(tplHtml(id)), mod = DB.over[id] != null && !isMine(id), cc = catOf(id), cm = CMETA[cc] || CMETA.mine;
    return '<div class="dx-card" style="--cc:' + cm.c + '"><div class="dx-ci">' + cIco(cc) + '</div><div class="dx-cb"><h4>' + esc(t.t) + '</h4><div class="dx-en" dir="ltr">' + esc(t.en || '') + '</div>' +
      '<div class="dx-tags">' + (q || (isMine(id) && cc !== 'mine') ? '<span>' + esc(q ? CATS[cc] : 'من قوالبي') + '</span>' : '') + '<span>' + info.vars.length + ' متغيّر</span><span>' + info.sigs + ' توقيع</span>' + (mod ? '<span class="mod">معدّل</span>' : '') + '</div></div>' +
      '<div class="dx-ca"><button class="btn sm" data-a="fill" data-id="' + id + '">تعبئة وتصدير</button><button class="btn ghost sm" data-a="edit" data-id="' + id + '">تعديل القالب</button>' +
      '<button class="btn ghost sm" data-a="blank" data-id="' + id + '" title="تحميل نسخة فارغة بصيغة Word">Word</button>' +
      (isMine(id) ? '<select class="dx-move" data-id="' + id + '" aria-label="نقل القالب إلى قسم" title="نقل القالب إلى القسم المناسب"><option value="">نقل إلى قسم…</option>' +
        Object.keys(CATS).filter(function(k){ return k !== cc; }).map(function(k){ return '<option value="' + k + '">' + esc(k === 'mine' ? 'قوالبي (بدون قسم)' : CATS[k]) + '</option>'; }).join('') + '</select>' +
        '<button class="btn ghost sm danger-txt" data-a="del" data-id="' + id + '" title="حذف القالب">حذف</button>' : (mod ? '<button class="btn ghost sm" data-a="reset" data-id="' + id + '" title="استعادة النسخة الأصلية">استعادة</button>' : '')) + '</div></div>';
  }).join('');
  var saved = DB.saved.slice().reverse().map(function(s){
    var t = getTpl(s.tpl);
    return '<div class="dx-card"><div class="dx-ci">' + icoDoc() + '</div><div class="dx-cb"><h4>' + esc(savedTitle(s)) + '</h4><div class="dx-en">' + esc(s.who || '') + '</div><div class="dx-tags"><span>' + esc(new Date(s.at).toLocaleString('ar-SA-u-nu-latn', { dateStyle:'medium', timeStyle:'short' })) + '</span></div></div><div class="dx-ca"><button class="btn sm" data-a="open" data-id="' + s.id + '">فتح</button><button class="btn ghost sm" data-a="ren" data-id="' + s.id + '" title="تغيير اسم هذه النسخة">إعادة تسمية</button><button class="btn ghost sm danger-txt" data-a="rm" data-id="' + s.id + '">حذف</button></div></div>';
  }).join('');
  v.innerHTML = '<div class="dx">' +
    '<div class="dx-top"><div class="dx-search"><input id="dxQ" type="search" placeholder="ابحث عن مستند…" value="' + esc(ST.q) + '"></div><div class="btn-row">' +
      '<button class="btn sm" id="dxUp">رفع قالب (Word / HTML)</button><button class="btn ghost sm" id="dxNew">قالب جديد فارغ</button><button class="btn ghost sm" id="dxSigs">التواقيع والأختام</button>' +
      '<button class="btn ghost sm" id="dxBk">نسخة احتياطية</button><button class="btn ghost sm" id="dxGd" title="نسخ تلقائي للمستندات الموقّعة إلى Google Drive">Google Drive' + gdBadge() + '</button><button class="btn ghost sm" id="dxHelp">دليل الاستخدام</button></div></div>' +
    '<div class="dx-tabs"><button class="' + (ST.tab === 'lib' ? 'on' : '') + '" data-tab="lib">القوالب (' + ids.length + ')</button><button class="' + (ST.tab === 'saved' ? 'on' : '') + '" data-tab="saved">النسخ المحفوظة (' + DB.saved.length + ')</button><button class="' + (ST.tab === 'req' ? 'on' : '') + '" data-tab="req">طلبات التوقيع' + (REQ.signedNew ? '<i>' + REQ.signedNew + '</i>' : '') + '</button></div>' +
    (ST.tab === 'req' ? reqListHTML() : ST.tab === 'lib' ? '<div class="dx-lib">' + chips + '<div class="dx-pane">' + paneHead(q, list.length) + (!q && ST.cat === 'card' ? '<div id="dxCard"></div>' : !q && SOON[ST.cat] ? '<div class="dx-soon" style="--cc:' + CMETA[ST.cat].c + '"><span class="dx-sic">' + cIco(ST.cat) + '</span><b>' + SOON[ST.cat] + '</b><span class="dx-sb">قريبًا</span><p>هذا القسم قيد الإعداد، وستُضاف نماذجه فور اعتمادها.</p></div>' : cards ? '<div class="dx-grid">' + cards + '</div>' : '<div class="dx-empty">لا توجد نتائج مطابقة لـ «' + esc(q) + '».</div>') + '</div></div>'
      : (saved ? '<div class="dx-grid">' + saved + '</div>' : '<div class="dx-empty">لا توجد نسخ محفوظة بعد. افتح أي مستند، عبّئ بياناته ثم اضغط «حفظ نسخة».</div>')) +
    '<div class="dx-note">القوالب والتواقيع المرفوعة تُحفظ في هذا المتصفح فقط. لنقلها إلى جهاز آخر استخدم «نسخة احتياطية».</div></div>';
  $('#dxQ').addEventListener('input', function(e){ ST.q = e.target.value; var p = e.target.selectionStart; render(); var n = $('#dxQ'); n.focus(); try{ n.setSelectionRange(p, p); }catch(x){} });
  $$('.dx-ni').forEach(function(b){ b.onclick = function(){ ST.cat = b.getAttribute('data-cat'); ST.q = ''; render(); }; });
  $$('.dx-tabs button').forEach(function(b){ b.onclick = function(){ ST.tab = b.getAttribute('data-tab'); render(); }; });
  $$('[data-a]', v).forEach(function(b){ b.onclick = function(){ libAct(b.getAttribute('data-a'), b.getAttribute('data-id')); }; });
  $$('.dx-move', v).forEach(function(sel){ sel.onchange = function(){ moveTpl(sel.getAttribute('data-id'), sel.value); }; });
  if(ST.tab === 'req'){ REQ.signedNew = 0; wireReqList(v); }
  if($('#dxCard') && window.IDCARD){ window.IDCARD.mount($('#dxCard'), { emps:empList(), emp:ST.cardEmp || null }); ST.cardEmp = null; }
  reqWatch();
  $('#dxUp').onclick = uploadDlg; $('#dxNew').onclick = newTpl; $('#dxSigs').onclick = function(){ sigLib(); }; $('#dxBk').onclick = backupDlg; $('#dxGd').onclick = gdDlg; $('#dxHelp').onclick = helpDlg;
}
function paneHead(q, n){
  if(q) return '<div class="dx-ph"><span class="dx-pic">' + cIco('mine') + '</span><div><h3>نتائج البحث</h3><p>' + n + ' مستند يطابق «' + esc(q) + '» في كل الأقسام</p></div></div>';
  var c = ST.cat, m = CMETA[c] || CMETA.mine, soon = !!SOON[c];
  return '<div class="dx-ph" style="--cc:' + m.c + '"><span class="dx-pic">' + cIco(c) + '</span><div><h3>' + (soon ? SOON[c] : c === 'card' ? 'البطاقة الوظيفية' : CATS[c]) + '</h3><p>' + m.d + (soon || c === 'card' ? (c === 'card' ? ' · بتصميم دنتيرا المعتمد، مقاس 5.4 × 8.56 سم' : '') : ' · ' + n + ' مستند') + '</p></div></div>';
}
function libAct(a, id){
  if(a === 'fill' || a === 'edit') return openTpl(id, a === 'edit' ? 'edit' : 'fill');
  if(a === 'blank') return exportWord(id, true);
  if(a === 'del'){ if(confirm('حذف هذا القالب نهائيًا؟')){ delete DB.custom[id]; delete DB.over[id]; save(); render(); } return; }
  if(a === 'reset'){ if(confirm('استعادة النسخة الأصلية؟ سيُحذف تعديلك على هذا القالب.')){ delete DB.over[id]; save(); render(); toast('تمت استعادة الأصل'); } return; }
  if(a === 'ren'){ var sv = DB.saved.filter(function(x){ return x.id === id; })[0]; if(!sv) return;
    var nn = window.prompt('الاسم الجديد لهذه النسخة (اتركه فارغًا للرجوع لاسم القالب):', savedTitle(sv)); if(nn === null) return;
    nn = nn.trim(); var tt = getTpl(sv.tpl); if(nn && !(tt && nn === tt.t && !sv.name)) sv.name = nn.slice(0, 80); else delete sv.name;
    save(); render(); toast('تمت إعادة التسمية'); return; }
  if(a === 'rm'){ if(confirm('حذف هذه النسخة المحفوظة؟')){ DB.saved = DB.saved.filter(function(s){ return s.id !== id; }); save(); render(); } return; }
  if(a === 'open'){ var s = DB.saved.filter(function(x){ return x.id === id; })[0]; if(!s) return; if(!getTpl(s.tpl)) return toast('القالب الأصلي لهذه النسخة محذوف', 'err'); openTpl(s.tpl, 'fill', s); }
}
function moveTpl(id, cat){
  var t = DB.custom[id]; if(!t || !cat || !CATS[cat]) return;
  t.cat = cat; save(); render();
  toast('نُقل «' + t.t + '» إلى ' + (cat === 'mine' ? 'قوالبي' : '«' + CATS[cat] + '»'));
}
function newTpl(){
  var name = window.prompt('اسم القالب الجديد:', 'قالب جديد'); if(!name) return;
  var id = uid(); DB.custom[id] = { id:id, cat:(CATS[ST.cat] ? ST.cat : 'mine'), t:name.trim(), en:'', dir:'rtl', html:'<h2 style="text-align:center">' + esc(name.trim()) + '</h2><p>اكتب نص المستند هنا، ثم أدرج المتغيرات ومربعات التوقيع من الشريط أعلاه.</p><p>الاسم: ' + chip('الاسم') + '</p><p>التاريخ: ' + chip('التاريخ', 'd') + '</p>' };
  save(); openTpl(id, 'edit');
}

/* ---------- workspace ---------- */
function logoSrc(){ var i = $('.brand-card img'); return i ? i.src : ''; }
function openTpl(id, mode, sv){
  ST.cur = id; ST.mode = mode; ST.dirty = false; ST.emp = ''; ST.empRec = null;
  ST.html = sv ? sv.html : tplHtml(id); ST.vals = sv ? JSON.parse(JSON.stringify(sv.vals || {})) : {}; ST.cbs = sv ? JSON.parse(JSON.stringify(sv.cbs || {})) : {}; ST.sig = sv ? JSON.parse(JSON.stringify(sv.sig || {})) : {};
  ST.savedId = sv ? sv.id : null; ST.name = sv && sv.name ? sv.name : ''; ST.free = false; ST.lh = sv && sv.lh === false ? false : true;
  if(!sv) autoSigs();
  render(); window.scrollTo(0, 0);
}
function autoSigs(){
  var d = document.createElement('div'); d.innerHTML = ST.html;
  $$('.sig', d).forEach(function(el, i){ var r = el.getAttribute('data-role'); var s = DB.sigs.filter(function(x){ return x.auto && x.role === r; })[0]; if(s) ST.sig[i] = s.img; });
}
function dirOf(id){ var t = getTpl(id); return (DB.dirs && DB.dirs[id]) || (t && t.dir) || 'rtl'; }
var FOOT = '<div class="dx-lf-l"><span dir="ltr" style="color:#0CB8CD">dentera.com.sa</span><span>الرقم المجاني</span><b dir="ltr">800 30 12345</b></div><div class="dx-lf-c"><span dir="ltr" style="color:#0CB8CD">@dentera_sa</span></div><div class="dx-lf-r"><b style="color:#0CB8CD;font-weight:500">أبها - خميس مشيط</b></div>';
function pageHTML(inner, edit){
  return (ST.lh ? '<div class="dx-lh"><img src="' + logoSrc() + '" alt="Dentera"></div>' : '') +
    '<div class="dx-body" id="dxBody"' + (edit ? ' contenteditable="true" spellcheck="false"' : '') + '>' + inner + '</div>' + (ST.lh ? '<div class="dx-lf">' + FOOT + '</div>' : '');
}
function renderWS(){
  var v = $('#view'), t = getTpl(ST.cur), edit = ST.mode === 'edit';
  v.innerHTML = '<div class="dx dx-ws"><div class="dx-bar"><button class="btn ghost sm" id="dxBack">← المستندات</button><div class="dx-bt">' + (edit ? '<b>' + esc(t.t) + '</b>' : '<label class="dx-nm" title="اسم هذه النسخة عند الحفظ والتصدير والإرسال، ولا يغيّر القالب"><span>اسم المستند</span><input id="dxName" maxlength="80" value="' + esc(ST.name || '') + '" placeholder="' + esc(t.t) + '"></label>') + (ST.dirty ? '<em>غير محفوظ</em>' : '') + '</div>' +
    '<div class="dx-seg"><button class="' + (!edit ? 'on' : '') + '" data-m="fill">تعبئة وتصدير</button><button class="' + (edit ? 'on' : '') + '" data-m="edit">تعديل القالب</button></div>' +
    '<div class="btn-row dx-acts">' + (edit
      ? '<button class="btn sm" id="dxSaveT">حفظ القالب</button>' + (isMine(ST.cur) ? '' : '<button class="btn ghost sm" id="dxRst">استعادة الأصل</button>') + '<label class="dx-lhc"><select id="dxDir"><option value="rtl">اتجاه: عربي (يمين ← يسار)</option><option value="ltr">اتجاه: English (LTR)</option></select></label>'
      : '<button class="btn ghost sm' + (ST.free ? ' on' : '') + '" id="dxFree" title="تعديل نص هذه النسخة فقط بحرية، دون تغيير القالب">' + (ST.free ? '✓ إنهاء تعديل النص' : '✎ تعديل النص بحرية') + '</button><button class="btn sm" id="dxPdf">تحميل PDF</button><button class="btn sm" id="dxDoc">تحميل Word</button><button class="btn ghost sm" id="dxPrint">طباعة</button><button class="btn ghost sm" id="dxSaveI">حفظ نسخة</button><button class="btn ghost sm" id="dxBatch" title="تعبئة النموذج لعدة أشخاص دفعة واحدة">تعبئة جماعية</button><button class="btn sm wa" id="dxSend">إرسال للتوقيع</button>') +
    '<label class="dx-lhc"><input type="checkbox" id="dxLh"' + (ST.lh ? ' checked' : '') + '> ترويسة دنتيرا</label></div></div>' +
    '<div class="dx-main"><aside class="dx-side" id="dxSide"></aside><section class="dx-stage">' + ((edit || ST.free) ? toolbarHTML() : '') + '<div class="dx-scroll" id="dxScroll"><div class="dx-page" id="dxPage" dir="' + dirOf(ST.cur) + '">' + pageHTML(ST.html, edit || ST.free) + '</div></div></section></div></div>';
  $('#dxBack').onclick = function(){ if(edit && ST.dirty && !confirm('لديك تعديلات غير محفوظة على القالب. هل تريد تجاهلها؟')) return; ST.cur = null; ST.dirty = false; render(); window.scrollTo(0, 0); };
  $$('.dx-seg button').forEach(function(b){ b.onclick = function(){ var m = b.getAttribute('data-m'); if(m === ST.mode) return; if(edit || ST.free) ST.html = serialize(); ST.free = false; ST.mode = m; ST.sig = ST.sig || {}; renderWS(); }; });
  $('#dxLh').onchange = function(e){ if(edit || ST.free) ST.html = serialize(); ST.lh = e.target.checked; renderWS(); };
  var nmI = $('#dxName'); if(nmI) nmI.addEventListener('input', function(){ ST.name = nmI.value; });
  fit(); if(edit) wireEdit(); else { wireFill(); if(ST.free) wireFree(); var fr = $('#dxFree'); if(fr) fr.onclick = function(){ if(ST.free) ST.html = serialize(); ST.free = !ST.free; renderWS(); if(ST.free) toast('اكتب وعدّل في الصفحة مباشرة. التعديل لهذه النسخة فقط، والقالب يبقى كما هو.'); }; }
  var dd = $('#dxDir'); if(dd){ dd.value = dirOf(ST.cur); dd.onchange = function(){ DB.dirs = DB.dirs || {}; DB.dirs[ST.cur] = dd.value; $('#dxPage').setAttribute('dir', dd.value); ST.dirty = true; }; }
}
function fit(){
  var sc = $('#dxScroll'), pg = $('#dxPage'); if(!sc || !pg) return;
  var w = sc.clientWidth - 20, z = Math.min(1, w / 794); pg.style.zoom = z < 1 ? z.toFixed(3) : '';
  paginate();
}
window.addEventListener('resize', function(){ if(ST.cur) fit(); });
/* On screen the official paper repeats every A4 sheet (1123px). Whatever would cross a sheet's bottom margin
   (the footer) or start in it moves down to the next sheet's top margin, so text and tables never sit on the logos.
   Spacers carry the class dx-pgsp and are dropped when the page is saved or exported. */
var PG_H = 1123, PG_T = 180, PG_B = 142, pgT = null;
function paginateSoon(){ clearTimeout(pgT); pgT = setTimeout(paginate, 120); }
function paginate(){
  var pg = $('#dxPage'), body = $('#dxBody'); if(!pg || !body) return;
  $$('.dx-pgsp', body).forEach(function(e){ e.remove(); });
  pg.style.minHeight = '';
  if(!ST.lh) return;
  var z = pg.getBoundingClientRect().width / 794 || 1;
  function top(n){ return (n.getBoundingClientRect().top - pg.getBoundingClientRect().top) / z; }
  function bot(n){ return (n.getBoundingClientRect().bottom - pg.getBoundingClientRect().top) / z; }
  /* the units that may not be cut: rows of tables, items of lists, other blocks whole */
  function units(el){
    var out = [];
    Array.prototype.forEach.call(el.children, function(c){
      if(c.classList.contains('dx-pgsp')) return;
      var tag = c.tagName;
      if(tag === 'TABLE' && !c.classList.contains('sr') && !c.classList.contains('jds')) $$(':scope > tbody > tr, :scope > thead > tr, :scope > tr', c).forEach(function(r){ out.push(r); });
      else if((tag === 'UL' || tag === 'OL') && !c.classList.contains('keep')) $$(':scope > li', c).forEach(function(li){ out.push(li); });
      else if(tag === 'DIV' && !c.classList.contains('keep') && !c.classList.contains('bar') && !c.classList.contains('box') && !c.classList.contains('dx-stw') && c.children.length && bot(c) - top(c) > PG_H - PG_T - PG_B) out = out.concat(units(c));
      else out.push(c);
    });
    return out;
  }
  var room = PG_H - PG_T - PG_B, list = units(body);
  for(var i = 0; i < list.length; i++){
    var u = list[i], t = top(u), b = bot(u), p = Math.floor(t / PG_H), zEnd = p * PG_H + PG_H - PG_B, nStart = (p + 1) * PG_H + PG_T;
    var inHead = t - p * PG_H < PG_T - 1 && p > 0;
    if(!(b > zEnd + 1 || t > zEnd - 1 || inHead)) continue;
    if(b - t > room && !inHead && t < zEnd - 40) continue;   /* taller than a sheet: leave it to run on */
    var to = inHead ? p * PG_H + PG_T : nStart;
    /* a heading or bar right before goes down with what it introduces */
    var prev = list[i - 1], mv = u;
    if(prev && !inHead && /^(H[1-4])$/.test(prev.tagName) || (prev && prev.classList && prev.classList.contains('bar') && !inHead)) mv = prev;
    var h = Math.max(0, to - top(mv)); if(h < 1) continue;
    var sp;
    if(mv.tagName === 'TR'){ sp = document.createElement('tr'); sp.className = 'dx-pgsp'; sp.setAttribute('contenteditable', 'false'); var td = document.createElement('td'); td.colSpan = 99; td.style.height = h + 'px'; sp.appendChild(td); }
    else if(mv.tagName === 'LI'){ sp = document.createElement('li'); sp.className = 'dx-pgsp'; sp.setAttribute('contenteditable', 'false'); sp.style.cssText = 'list-style:none;height:' + h + 'px;margin:0'; }
    else { sp = document.createElement('div'); sp.className = 'dx-pgsp'; sp.setAttribute('contenteditable', 'false'); sp.style.height = h + 'px'; }
    mv.parentNode.insertBefore(sp, mv);
  }
  var end = bot(body) + PG_B, n = Math.max(1, Math.ceil((end - 2) / PG_H));
  pg.style.minHeight = n * PG_H + 'px';
}

/* ----- fill mode ----- */
function uniqueVars(){ var seen = {}, out = []; $$('#dxBody .v').forEach(function(e){ var n = e.getAttribute('data-v'); if(!seen[n]){ seen[n] = 1; out.push({ n:n, t:e.getAttribute('data-t') || '' }); } }); return out; }
function paint(){
  var body = $('#dxBody'); if(!body) return;
  $$('.v', body).forEach(function(el){
    var n = el.getAttribute('data-v'), t = el.getAttribute('data-t'), val = ST.vals[n];
    if(val == null || val === ''){ el.className = 'v vv empty' + (t === 'a' ? ' area' : ''); el.innerHTML = '&nbsp;'; }
    else { el.className = 'v vv' + (t === 'a' ? ' area' : ''); el.textContent = isD(t) ? fmtDate(val, t) : val; }
    el.title = n;
  });
  $$('.cb', body).forEach(function(el, i){ el.textContent = ST.cbs[i] ? '☑' : '☐'; el.classList.toggle('on', !!ST.cbs[i]); });
  $$('.sig', body).forEach(function(el, i){ var s = ST.sig[i]; el.innerHTML = s ? '<img src="' + s + '" alt="">' : ''; el.classList.toggle('on', !!s); });
  var side = $$('.dx-sg', $('#dxSide')); $$('.sig', body).forEach(function(el, i){ if(side[i]) side[i].classList.toggle('done', !!ST.sig[i]); });
  paginateSoon();
}
function wireFill(){
  var vs = uniqueVars(), side = $('#dxSide'), emps = empList();
  var ops = emps.map(function(e, i){ return '<option value="' + esc(e.name + ' — ' + (e.employee_id || '')) + '" label="' + esc(arName(e)) + '"></option>'; }).join('');
  var fields = vs.map(function(x, i){
    var val = ST.vals[x.n] || '';
    var inp = x.t === 'a' ? '<textarea rows="3" data-n="' + esc(x.n) + '">' + esc(val) + '</textarea>' : isD(x.t) ? '<button type="button" class="dx-dt" data-n="' + esc(x.n) + '">' + (val ? esc(fmtDate(val)) : '<em>اختر التاريخ</em>') + ICAL + '</button>' : '<input type="text" data-n="' + esc(x.n) + '" value="' + esc(val) + '">';
    return '<div class="dx-f"><label>' + esc(x.n) + '</label>' + inp + '</div>';
  }).join('');
  var sg = $$('#dxBody .sig').map(function(el, i){ return '<button class="dx-sg" data-i="' + i + '"><span>' + esc(el.getAttribute('data-role')) + '</span><i>' + (el.classList.contains('stamp') ? 'ختم' : 'توقيع') + '</i></button>'; }).join('');
  side.innerHTML = '<div class="dx-sp"><h5>تعبئة تلقائية من بيانات الموظفين</h5>' + (emps.length ? '<input id="dxEmp" list="dxEmpL" placeholder="ابحث باسم الموظف أو رقمه…" value="' + esc(ST.emp) + '" autocomplete="off"><datalist id="dxEmpL">' + ops + '</datalist>' +
      '<div class="dx-row dx-nl"><span>الاسم في المستند</span><div class="dx-st"><button type="button" data-l="ar" class="' + (nameLang() === 'ar' ? 'on' : '') + '">عربي</button><button type="button" data-l="en" class="' + (nameLang() === 'en' ? 'on' : '') + '">English</button></div></div>' +
      (ST.empRec && nameLang() === 'ar' ? '<div class="dx-f dx-arn"><label>الاسم بالعربي' + ((DB.arNames || {})[arKey(ST.empRec)] ? ' <i>مصحّح</i>' : ' <i>تحويل تلقائي — راجعه</i>') + '</label><div class="dx-row"><input id="dxArN" value="' + esc(arName(ST.empRec)) + '"><button type="button" class="btn ghost sm" id="dxArS" title="يُحفظ لهذا الموظف ويُستخدم تلقائيًا في كل المستندات">حفظ التصحيح</button></div></div>' : '') +
      '<div class="dx-h">يُعبّأ ما يطابق أسماء المتغيرات (الاسم، رقم الهوية، المسمى…). وتبقى جميع الحقول قابلة للتعديل.</div>' : '<div class="dx-h">بيانات الموظفين غير محمّلة؛ عبّئ الحقول يدويًا.</div>') + '</div>' +
    '<div class="dx-sp"><div class="dx-row"><h5>بيانات المستند (' + vs.length + ')</h5><button class="btn ghost sm" id="dxToday">تواريخ اليوم</button></div>' + (fields || '<div class="dx-h">لا توجد متغيرات في هذا القالب. يمكنك إضافتها من «تعديل القالب».</div>') + '</div>' +
    (sg ? '<div class="dx-sp"><h5>التواقيع والأختام (' + $$('#dxBody .sig').length + ')</h5><div class="dx-sgs">' + sg + '</div><div class="dx-h">اضغط على مربع التوقيع داخل الصفحة أو على الزر لاختيار توقيع محفوظ أو رسمه أو رفع صورته.</div></div>' : '') +
    '<div id="dxStFill"></div>' +
    '<div class="dx-sp"><button class="btn ghost sm" id="dxAddSt">+ إضافة مربع ختم لهذا المستند</button><div class="dx-h">يُضاف في آخر المستند لهذه النسخة فقط، ثم اضغط عليه لاختيار الختم.</div></div>' +
    '<div class="dx-sp"><button class="btn ghost sm" id="dxClr">مسح البيانات المعبأة</button></div>';
  paint();
  $$('[data-n]', side).forEach(function(i){ if(i.classList.contains('dx-dt')) i.onclick = function(){ datePick(i); }; else i.addEventListener('input', function(){ ST.vals[i.getAttribute('data-n')] = i.value; paint(); }); });
  var emp = $('#dxEmp'); if(emp) emp.addEventListener('change', function(){
    var q = emp.value.trim(), m = emps.filter(function(e){ return (e.name + ' — ' + (e.employee_id || '')) === q; })[0];
    if(!m && q){ var qk = nmKey(q), c = emps.filter(function(e){ return e.name.indexOf(q) > -1 || e.name.toLowerCase().indexOf(q.toLowerCase()) > -1 || (/[\u0600-\u06FF]/.test(q) && nmKey(arName(e)).indexOf(qk) > -1) || String(e.employee_id || '') === q || String(e.national_id || '') === q; }); if(c.length === 1) m = c[0]; else if(c.length > 1){ toast('يوجد أكثر من موظف مطابق — اختر من القائمة'); return; } }
    if(!m) return; emp.value = m.name + ' — ' + (m.employee_id || '');
    ST.emp = emp.value; ST.empRec = m; fillFromEmp(m); wireFill(); toast('تمت التعبئة من بيانات: ' + (nameLang() === 'ar' ? arName(m) : m.name));
  });
  $$('.dx-nl button', side).forEach(function(b){ b.onclick = function(){ DB.nameLang = b.getAttribute('data-l'); save(); if(ST.empRec) fillFromEmp(ST.empRec); wireFill(); }; });
  var arS = $('#dxArS'); if(arS) arS.onclick = function(){
    var v = $('#dxArN').value.replace(/\s+/g, ' ').trim(), k = arKey(ST.empRec); DB.arNames = DB.arNames || {};
    if(!v || v === arAuto(ST.empRec.name)) delete DB.arNames[k]; else DB.arNames[k] = v;
    save(); fillFromEmp(ST.empRec); wireFill(); toast(v ? 'حُفظ الاسم العربي لهذا الموظف، ويُستخدم تلقائيًا في كل المستندات' : 'رجع للتحويل التلقائي');
  };
  $('#dxToday').onclick = function(){ vs.forEach(function(x){ if(isD(x.t) && !ST.vals[x.n]) ST.vals[x.n] = today() + (DB.cal === 'h' ? '@h' : ''); }); wireFill(); };
  $('#dxClr').onclick = function(){ if(confirm('مسح كل البيانات والتواقيع المعبأة في هذه الصفحة؟')){ ST.vals = {}; ST.cbs = {}; ST.sig = {}; ST.emp = ''; ST.empRec = null; wireFill(); } };
  $$('.dx-sg', side).forEach(function(b){ b.onclick = function(){ sigPick(+b.getAttribute('data-i')); }; });
  var stf = $('#dxStFill'), sts = $$('#dxBody .sig.stamp');
  if(stf) sts.forEach(function(el, k){
    var i = $$('#dxBody .sig').indexOf(el), d = document.createElement('div');
    d.innerHTML = stampCtlHTML(el, sts.length > 1 ? 'الختم ' + (k + 1) : 'حجم الختم ومكانه'); stf.appendChild(d);
    wireStampCtl(d, el, function(){ ST.html = serialize(); paginateSoon(); }, function(){
      var w = el.closest('.dx-stw'); (w && w.querySelectorAll('.sig').length === 1 ? w : el).remove();
      var ns = {}; Object.keys(ST.sig || {}).forEach(function(x){ x = +x; if(x < i) ns[x] = ST.sig[x]; else if(x > i) ns[x - 1] = ST.sig[x]; }); ST.sig = ns;
      ST.html = serialize(); wireFill(); toast('حُذف مربع الختم من هذه النسخة');
    });
  });
  $('#dxAddSt').onclick = function(){
    syncFree();
    ST.html += '<div class="dx-stw" style="text-align:' + (dirOf(ST.cur) === 'ltr' ? 'right' : 'left') + ';margin-top:12px">' + sigBox(STAMP, true) + '</div>';
    var n = $$('#dxBody .sig').length, au = DB.sigs.filter(function(x){ return x.auto && isStamp(x); })[0];
    if(au) ST.sig[n] = au.img;
    renderWS(); var b = $$('#dxBody .sig')[n]; if(b) b.scrollIntoView({ block:'center', behavior:'smooth' });
    if(!au) sigPick(n);
  };
  $('#dxPage').onclick = function(e){
    var el = e.target.closest ? e.target.closest('.v,.cb,.sig') : null; if(!el) return;
    var body = $('#dxBody');
    if(el.classList.contains('cb')){ var i = $$('.cb', body).indexOf(el); ST.cbs[i] = !ST.cbs[i]; paint(); }
    else if(el.classList.contains('sig')) sigPick($$('.sig', body).indexOf(el));
    else { var n = el.getAttribute('data-v'), f = $$('[data-n]', side).filter(function(x){ return x.getAttribute('data-n') === n; })[0]; if(f){ f.scrollIntoView({ block:'center', behavior:'smooth' }); if(f.classList.contains('dx-dt')) datePick(f); else f.focus(); } }
  };
  $('#dxPdf').onclick = exportPdf; $('#dxDoc').onclick = function(){ exportWord(ST.cur, false); }; $('#dxPrint').onclick = function(){ printDoc(); }; $('#dxBatch').onclick = batchDlg; $('#dxSaveI').onclick = saveInstance; $('#dxSend').onclick = sendDlg;
}
function syncFree(){ if(ST.free && ST.mode !== 'edit' && $('#dxBody')) ST.html = serialize(); }
function saveInstance(){ syncFree();
  var t = getTpl(ST.cur), who = ST.vals['الاسم'] || ST.vals['اسم الموظف'] || ST.emp.split(' — ')[0] || '';
  var rec = { id:ST.savedId || uid(), tpl:ST.cur, title:t.t, name:String(ST.name || '').trim(), who:who, at:Date.now(), html:ST.html, vals:ST.vals, cbs:ST.cbs, sig:ST.sig, lh:ST.lh };
  if(!rec.name) delete rec.name;
  var i = DB.saved.map(function(s){ return s.id; }).indexOf(rec.id); if(i >= 0) DB.saved[i] = rec; else DB.saved.push(rec);
  ST.savedId = rec.id; if(save()) toast('تم حفظ النسخة في «النسخ المحفوظة»');
  var ns = Object.keys(rec.sig || {}).filter(function(k){ return rec.sig[k]; }).length;
  if(ns) gdQueue({ k:'s:' + rec.id + ':' + ns, kind:'saved', id:rec.id });
}

/* ----- batch fill: the same form for many people at once ----- */
function peopleList(){
  var D = null; try{ D = SITE && SITE.getDATA && SITE.getDATA(); }catch(e){}
  var out = [], seen = {};
  function add(r, kind){ if(!r || !r.name) return; var k = String(r.national_id || '').trim() || nmKey(r.name); if(seen[k]) return; seen[k] = 1; out.push({ r:r, kind:kind }); }
  empList().forEach(function(r){ add(r, 'موظف'); });
  if(D) (D.doctors_master || []).forEach(function(r){ add(r, 'طبيب'); });
  return out;
}
function valsFor(base, e){
  var v = JSON.parse(JSON.stringify(base || {}));
  varsOf(ST.html).vars.forEach(function(x){
    var n = x.n || x;
    for(var i = 0; i < MAP.length; i++) if(MAP[i][0].test(n)){ var val = empVal(e, MAP[i][1], n); if(val !== '') v[n] = val; else if(MAP[i][1] === 'name' || MAP[i][1] === 'national_id' || MAP[i][1] === 'employee_id') v[n] = ''; break; }
  });
  return v;
}
function parseManual(txt){
  return String(txt || '').split(/\n+/).map(function(l){ l = l.trim(); if(!l) return null; var p = l.split(/\s*[—\-,،|\t]\s*/); var id = '', nm = [];
    p.forEach(function(x){ if(/^\d{6,}$/.test(x.replace(/\s/g, ''))) id = x.replace(/\s/g, ''); else if(x) nm.push(x); });
    return { name:nm.join(' '), national_id:id };
  }).filter(function(x){ return x && x.name; });
}
function batchDlg(){ syncFree();
  var all = peopleList(), t = getTpl(ST.cur), sel = {};
  var m = modal('تعبئة جماعية — ' + t.t,
    '<div class="dx-h" style="margin-bottom:10px">اختر الأشخاص، وستُعبأ بياناتهم (الاسم، الهوية، الرقم الوظيفي، المسمى…) تلقائياً في نسخة مستقلة لكل شخص. أما بقية الحقول (التواريخ، التواقيع، الختم…) فتؤخذ كما عبأتها الآن في النموذج.</div>' +
    '<div class="dx-bt2"><input id="bxQ" type="search" placeholder="ابحث بالاسم أو الرقم أو القسم…" autocomplete="off"><button type="button" class="btn ghost sm" id="bxAll">تحديد الظاهر</button><button type="button" class="btn ghost sm" id="bxNone">إلغاء التحديد</button></div>' +
    '<div class="dx-bl" id="bxL"></div>' +
    '<details class="dx-bman"><summary>إضافة أسماء يدوياً (غير موجودة في البيانات)</summary><textarea id="bxM" rows="3" placeholder="اسم الشخص — رقم الهوية&#10;سطر لكل شخص"></textarea></details>' +
    '<div class="dx-bout"><b>المخرجات</b>' +
      '<label><input type="radio" name="bxO" value="pdf1" checked> ملف PDF واحد (صفحات مستقلة لكل شخص)</label>' +
      '<label><input type="radio" name="bxO" value="pdfz"> ملفات PDF منفصلة (ملف مضغوط ZIP)</label>' +
      '<label><input type="radio" name="bxO" value="docz"> ملفات Word منفصلة (ملف مضغوط ZIP)</label>' +
      '<label><input type="radio" name="bxO" value="print"> طباعة الكل مرة واحدة</label>' +
      '<label><input type="radio" name="bxO" value="save"> حفظ كل نسخة في «النسخ المحفوظة»</label></div>' +
    '<div class="dx-row" style="margin-top:12px"><span class="dx-h" id="bxN"></span><button type="button" class="btn sm" id="bxGo">إنشاء النسخ</button></div>', true);
  function key(p){ return String(p.r.national_id || '') + '|' + p.r.name; }
  function list(){
    var q = nmKey($('#bxQ', m).value);
    var rows = all.filter(function(p){ return !q || nmKey([p.r.name, p.r.employee_id, p.r.national_id, p.r.job_title, p.r.department, p.r.branch].join(' ')).indexOf(q) > -1; });
    $('#bxL', m).innerHTML = rows.length ? rows.slice(0, 400).map(function(p){ var k = key(p);
      return '<label class="dx-bi"><input type="checkbox" data-k="' + esc(k) + '"' + (sel[k] ? ' checked' : '') + '><span><b>' + esc(p.r.name) + '</b><small>' + esc([p.kind, p.r.employee_id, p.r.job_title || p.r.specialty, p.r.department || p.r.branch].filter(Boolean).join(' · ')) + '</small></span></label>'; }).join('')
      : '<div class="dx-h" style="padding:14px">' + (all.length ? 'لا توجد نتائج.' : 'لا توجد بيانات موظفين محمّلة. يمكنك إضافة الأسماء يدوياً بالأسفل.') + '</div>';
    $$('#bxL input', m).forEach(function(c){ c.onchange = function(){ if(c.checked) sel[c.getAttribute('data-k')] = 1; else delete sel[c.getAttribute('data-k')]; count(); }; });
    m.__rows = rows; count();
  }
  function picked(){ var out = all.filter(function(p){ return sel[key(p)]; }).map(function(p){ return p.r; }); return out.concat(parseManual($('#bxM', m).value)); }
  function count(){ var n = picked().length; $('#bxN', m).textContent = n ? 'سيتم إنشاء ' + n + ' نسخة' : 'لم يتم اختيار أحد بعد'; }
  $('#bxQ', m).addEventListener('input', list);
  $('#bxM', m).addEventListener('input', count);
  $('#bxAll', m).onclick = function(){ (m.__rows || []).slice(0, 400).forEach(function(p){ sel[key(p)] = 1; }); list(); };
  $('#bxNone', m).onclick = function(){ sel = {}; list(); };
  $('#bxGo', m).onclick = function(){
    var ppl = picked(); if(!ppl.length) return toast('اختر شخصاً واحداً على الأقل', 'err');
    var out = ($('input[name="bxO"]:checked', m) || {}).value || 'pdf1', go = $('#bxGo', m);
    var items = ppl.map(function(e){ var v = valsFor(ST.vals, e); return { who:e.name, vals:v, body:docBody(ST.html, v, ST.cbs, ST.sig, false, false) }; });
    var dir = dirOf(ST.cur), base = docName();
    function busy(on, txt){ go.disabled = on; go.textContent = on ? (txt || 'جاري التجهيز…') : 'إنشاء النسخ'; }
    function fail(e){ busy(false); toast((e && e.message) || 'تعذّر إنشاء النسخ', 'err'); }
    if(out === 'save'){
      var bn = String(ST.name || '').trim(); items.forEach(function(it){ DB.saved.push({ id:uid(), tpl:ST.cur, title:t.t, name:bn ? bn + ' - ' + it.who : undefined, who:it.who, at:Date.now(), html:ST.html, vals:it.vals, cbs:ST.cbs, sig:ST.sig, lh:ST.lh }); });
      if(save()){ toast('تم حفظ ' + items.length + ' نسخة في «النسخ المحفوظة»'); m.close(); } return;
    }
    if(out === 'print'){ printDoc(items.map(function(it){ return it.body; })); m.close(); return; }
    busy(true);
    if(out === 'pdf1'){
      pdfMake(items.map(function(it){ return it.body; }), dir, ST.lh, function(i, n){ busy(true, 'جاري التجهيز ' + (i + 1) + ' / ' + n); }).then(function(pdf){
        pdf.save(fname(base + ' - ' + items.length + ' نسخة') + '.pdf'); toast('تم تحميل ملف PDF يحتوي ' + items.length + ' نسخة'); m.close();
      }).catch(fail); return;
    }
    var names = {};
    function nm(it, ext){ var b = fname(base + ' - ' + (it.who || 'نسخة')), n = b, i = 2; while(names[n]) n = b + ' (' + (i++) + ')'; names[n] = 1; return n + ext; }
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js').then(function(){
      var z = new window.JSZip(), chain = Promise.resolve();
      if(out === 'pdfz') items.forEach(function(it, i){ chain = chain.then(function(){ busy(true, 'جاري التجهيز ' + (i + 1) + ' / ' + items.length); return pdfMake([it.body], dir, ST.lh); }).then(function(pdf){ z.file(nm(it, '.pdf'), pdf.output('blob')); }); });
      else chain = new Promise(function(res){ logoData(res); }).then(function(logo){
        var c2 = Promise.resolve();
        items.forEach(function(it, i){ c2 = c2.then(function(){ busy(true, 'جاري التجهيز ' + (i + 1) + ' / ' + items.length); return buildDocx(it.body, dir, t.t, ST.lh, logo); }).then(function(b){ z.file(nm(it, '.docx'), b); }); });
        return c2;
      });
      return chain.then(function(){ return z.generateAsync({ type:'blob' }); }).then(function(b){ download(fname(base + ' - ' + items.length + ' نسخة') + '.zip', b); toast('تم تحميل ' + items.length + ' ملف في ملف مضغوط'); m.close(); });
    }).catch(fail);
  };
  list();
}

/* ----- edit mode ----- */
function B(c, l, t){ return '<button type="button" class="dx-tb" data-c="' + c + '" title="' + t + '">' + l + '</button>'; }
var FONTS = [['', 'الخط'], ["'Sakkal Majalla','Noto Naskh Arabic',serif", 'Sakkal Majalla'], ["'Noto Naskh Arabic',serif", 'نسخ'], ["'IBM Plex Sans Arabic',sans-serif", 'IBM Plex'], ['Arial,sans-serif', 'Arial'], ["'Times New Roman',serif", 'Times New Roman'], ['Calibri,Candara,sans-serif', 'Calibri']];
var SIZES = [10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 28, 32];
function toolbarHTML(){
  return '<div class="dx-tools"><div class="dx-tr">' +
    B('undo','↶','تراجع (Ctrl+Z)') + B('redo','↷','إعادة (Ctrl+Y)') + '<i></i>' +
    '<select id="dxFont" title="نوع الخط">' + FONTS.map(function(f){ return '<option value="' + esc(f[0]) + '">' + f[1] + '</option>'; }).join('') + '</select>' +
    '<select id="dxSize" title="حجم الخط"><option value="">الحجم</option>' + SIZES.map(function(s){ return '<option value="' + s + '">' + s + '</option>'; }).join('') + '</select>' +
    '<select id="dxBlock" title="نوع الفقرة"><option value="">النمط</option><option value="p">نص عادي</option><option value="h1">عنوان 1</option><option value="h2">عنوان 2</option><option value="h3">عنوان 3</option></select><i></i>' +
    B('bold','<b>B</b>','عريض (Ctrl+B)') + B('italic','<em>I</em>','مائل (Ctrl+I)') + B('underline','<u>U</u>','تسطير (Ctrl+U)') + B('strikeThrough','<s>S</s>','يتوسطه خط') +
    '<label class="dx-tb dx-clr" title="لون النص"><span style="border-bottom:3px solid #c00">A</span><input type="color" id="dxFg" value="#cc0000"></label>' +
    '<label class="dx-tb dx-clr" title="تظليل النص"><span style="background:#ff0">ab</span><input type="color" id="dxBg" value="#ffff00"></label>' +
    B('removeFormat','⌫ت','مسح التنسيق') + '<i></i>' +
    B('justifyRight','☰→','محاذاة لليمين') + B('justifyCenter','☰','توسيط') + B('justifyLeft','←☰','محاذاة لليسار') + B('justifyFull','☷','ضبط') +
    '<select id="dxLine" title="تباعد الأسطر"><option value="">التباعد</option><option>1</option><option>1.15</option><option>1.3</option><option>1.5</option><option>1.75</option><option>2</option></select>' +
    B('dirRtl','ع⇠','فقرة من اليمين لليسار') + B('dirLtr','⇢E','فقرة من اليسار لليمين') + '<i></i>' +
    B('insertUnorderedList','• ≡','قائمة نقطية') + B('insertOrderedList','1.≡','قائمة مرقمة') + B('outdent','⇤','إنقاص المسافة البادئة') + B('indent','⇥','زيادة المسافة البادئة') + '<i></i>' +
    B('table','⊞','إدراج جدول') + B('hr','—','خط فاصل') + B('pgbr','⤓ص','فاصل صفحة') +
    '<span class="dx-tbt" id="dxTblOps" hidden><i></i>' + B('rowA','+ صف','إضافة صف') + B('colA','+ عمود','إضافة عمود') + B('rowD','− صف','حذف الصف') + B('colD','− عمود','حذف العمود') + B('merge','⇔ دمج','دمج الخلية مع التي بعدها') +
    '<label class="dx-tb dx-clr" title="تظليل الخلية"><span>▦</span><input type="color" id="dxCell" value="#f2f2f2"></label>' + B('cellClr','▢','إزالة تظليل الخلية') + B('tblBd','⊟','إظهار/إخفاء حدود الجدول') + B('tblDel','✕ جدول','حذف الجدول') + '</span></div>' +
    '<div class="dx-tr"><div class="dx-pw"><button type="button" class="dx-tb wide" id="dxVarB">إدراج متغيّر ▾</button><div class="dx-pop" id="dxVarP" hidden></div></div>' +
    '<select id="dxRole" title="دور الموقّع">' + ROLES.map(function(r, i){ return '<option>' + (i + 1) + '. ' + r + '</option>'; }).join('') + '</select>' +
    '<button type="button" class="dx-tb wide" data-c="sigbox">✍ مربع توقيع</button><div class="dx-pw"><button type="button" class="dx-tb wide" id="dxSrB">سطر توقيعات ▾</button><div class="dx-pop" id="dxSrP" hidden></div></div><button type="button" class="dx-tb wide" data-c="stamp">⬭ مربع ختم</button><i></i>' +
    '<button type="button" class="dx-tb wide" data-c="tovar" title="حدّد نصًا داخل المستند ثم اضغط">⇢ تحويل المحدد إلى متغيّر</button><div class="dx-pw"><button type="button" class="dx-tb wide" id="dxTbB">جدول ▾</button><div class="dx-pop" id="dxTbP" hidden></div></div></div></div>';
}
function roleSel(){ var s = $('#dxRole'); return s ? s.value.replace(/^\d+\.\s*/, '') : 'الموظف'; }
function restoreSel(){
  var b = $('#dxBody'); if(!b) return;
  b.focus();
  if(rng){ var s = window.getSelection(); s.removeAllRanges(); s.addRange(rng); }
}
function ins(h){ restoreSel(); document.execCommand('insertHTML', false, h + '&nbsp;'); mark(); }
function mark(){ if(!ST.dirty){ ST.dirty = true; var bt = $('.dx-bt'); if(bt && !$('.dx-bt em')) bt.insertAdjacentHTML('beforeend', '<em>غير محفوظ</em>'); } }
function serialize(){
  var b = $('#dxBody'); if(!b) return ST.html;
  var c = b.cloneNode(true);
  $$('.dx-pgsp', c).forEach(function(e){ e.remove(); });
  $$('.sig', c).forEach(function(e){ e.innerHTML = ''; e.className = e.className.replace(/\b(on|sel)\b/g, '').replace(/\s+/g, ' ').trim(); });
  $$('.v', c).forEach(function(e){ e.textContent = e.getAttribute('data-v'); e.className = 'v'; e.removeAttribute('title'); });
  $$('.cb', c).forEach(function(e){ e.textContent = '☐'; });
  return c.innerHTML;
}
function inCell(){ var s = window.getSelection(); if(!s.rangeCount) return null; var n = s.getRangeAt(0).startContainer; n = n.nodeType === 3 ? n.parentNode : n; var td = n.closest ? n.closest('td,th') : null; return td && $('#dxBody').contains(td) ? td : null; }
function tblOp(c){
  restoreSel(); var td = inCell(); if(!td) return toast('ضع المؤشر داخل خلية جدول أولًا', 'err');
  var tr = td.parentNode, tb = tr.parentNode, idx = Array.prototype.indexOf.call(tr.children, td);
  if(c === 'rowA'){ var n = tr.cloneNode(true); $$('td,th', n).forEach(function(x){ x.innerHTML = '&nbsp;'; }); tr.parentNode.insertBefore(n, tr.nextSibling); }
  if(c === 'rowD'){ if(tb.children.length > 1) tr.remove(); else tb.closest('table').remove(); }
  if(c === 'colA'){ $$('tr', tb.closest('table')).forEach(function(r){ var x = r.children[idx]; if(x){ var n = x.cloneNode(false); n.innerHTML = '&nbsp;'; r.insertBefore(n, x.nextSibling); } }); }
  if(c === 'colD'){ var tab = tb.closest('table'); if(tr.children.length > 1) $$('tr', tab).forEach(function(r){ if(r.children[idx]) r.children[idx].remove(); }); else tab.remove(); }
  if(c === 'merge'){ var nx = td.nextElementSibling; if(!nx) return toast('لا توجد خلية بعدها في نفس الصف', 'err'); var a = td.innerHTML.replace(/^(&nbsp;|\s)+$/, ''), b2 = nx.innerHTML.replace(/^(&nbsp;|\s)+$/, ''); td.innerHTML = a + (a && b2 ? ' ' : '') + b2 || '&nbsp;'; td.colSpan = (td.colSpan || 1) + (nx.colSpan || 1); nx.remove(); }
  if(c === 'cellClr'){ td.style.background = ''; td.classList.remove('l', 'l2'); if(!td.getAttribute('style')) td.removeAttribute('style'); }
  if(c === 'tblBd'){ var tt = td.closest('table'); tt.classList.toggle('nb'); }
  if(c === 'tblDel'){ if(confirm('حذف الجدول كاملًا؟')) td.closest('table').remove(); else return; }
  mark();
}
/* the paragraphs (or cells) the selection touches */
function blocks(){
  var body = $('#dxBody'), s = window.getSelection(); if(!body || !s.rangeCount) return [];
  var r = s.getRangeAt(0), out = [], B_ = 'P,H1,H2,H3,H4,LI,TD,TH,DIV';
  function up(n){ n = n && n.nodeType === 3 ? n.parentNode : n; while(n && n !== body && B_.split(',').indexOf(n.tagName) < 0) n = n.parentNode; return n && n !== body ? n : null; }
  $$('p,h1,h2,h3,h4,li,td,th', body).forEach(function(b){ if(r.intersectsNode(b) && !$('p,h1,h2,h3,h4,li,table', b)) out.push(b); });
  if(!out.length){ var one = up(r.startContainer); if(one) out.push(one); }
  if(!out.length){ document.execCommand('formatBlock', false, '<p>'); var p2 = up(window.getSelection().getRangeAt(0).startContainer); if(p2) out.push(p2); }
  return out;
}
/* font size / font family on the selected text: let the browser mark it with <font>, then turn that into a styled span */
function styleSel(prop, val){
  restoreSel(); var body = $('#dxBody'), s = window.getSelection(); if(!s.rangeCount) return;
  if(s.isCollapsed){ blocks().forEach(function(b){ b.style[prop] = val; }); mark(); return; }
  document.execCommand('styleWithCSS', false, false);
  document.execCommand(prop === 'fontSize' ? 'fontSize' : 'fontName', false, prop === 'fontSize' ? '7' : '__dxf__');
  document.execCommand('styleWithCSS', false, true);
  $$(prop === 'fontSize' ? 'font[size="7"]' : 'font[face="__dxf__"]', body).forEach(function(f){
    var sp = document.createElement('span'); sp.style[prop] = val; if(f.color) sp.style.color = f.color;
    while(f.firstChild) sp.appendChild(f.firstChild); f.parentNode.replaceChild(sp, f);
    $$('span', sp).forEach(function(x){ x.style[prop] = ''; if(!x.getAttribute('style')) x.removeAttribute('style'); });
  });
  $$('span[style*="xxx-large"]', body).forEach(function(x){ x.style.fontSize = val; });
  mark();
}
/* pasted text keeps bold, italic, underline, alignment, colours and tables, nothing else */
function cleanPaste(html){
  var d = document.createElement('div'); d.innerHTML = html;
  $$('script,style,link,meta,iframe,object,embed,form,input,button,textarea,select,svg,canvas,title,xml', d).forEach(function(e){ e.remove(); });
  var KEEP = /^(font-weight|font-style|text-decoration|text-decoration-line|text-align|color|background-color|font-size|direction)$/;
  $$('*', d).slice().reverse().forEach(function(e){
    if(e.tagName === 'FONT' || e.tagName === 'A' || /^O:|^W:|^V:/.test(e.tagName) || !/^(P|H[1-6]|TABLE|THEAD|TBODY|TFOOT|TR|TD|TH|UL|OL|LI|B|STRONG|I|EM|U|S|STRIKE|BR|HR|SPAN|DIV|SUP|SUB|COL|COLGROUP)$/.test(e.tagName)){ while(e.firstChild) e.parentNode.insertBefore(e.firstChild, e); e.remove(); return; }
    var st = (e.getAttribute('style') || '').split(';').map(function(x){ var p = x.split(':'); return [String(p[0] || '').trim().toLowerCase(), p.slice(1).join(':').trim()]; }).filter(function(p){ return KEEP.test(p[0]) && p[1] && !/mso-|windowtext|expression|url\(/i.test(p[1]); }).map(function(p){ return p[0] + ':' + p[1]; }).join(';');
    var cs = e.getAttribute('colspan'), rs = e.getAttribute('rowspan'), dr = e.getAttribute('dir');
    Array.prototype.slice.call(e.attributes).forEach(function(a){ e.removeAttribute(a.name); });
    if(st) e.setAttribute('style', st); if(cs) e.setAttribute('colspan', cs); if(rs) e.setAttribute('rowspan', rs); if(dr) e.setAttribute('dir', dr);
    if(e.tagName === 'TABLE') e.className = 't';
  });
  return d.innerHTML;
}
var TSTATE = ['bold', 'italic', 'underline', 'strikeThrough', 'justifyRight', 'justifyCenter', 'justifyLeft', 'justifyFull', 'insertUnorderedList', 'insertOrderedList'];
function toolState(){
  var body = $('#dxBody'), s = window.getSelection(); if(!body || !$('.dx-tools') || !s.rangeCount || !body.contains(s.anchorNode)) return;
  var ch = selChips(), only = ch.length && !selTxt();
  TSTATE.forEach(function(c){ var b = $('.dx-tb[data-c="' + c + '"]'); if(!b) return; if(only && /^(bold|italic|underline|strikeThrough)$/.test(c)) return b.classList.toggle('on', !willOn(c, ch)); try{ b.classList.toggle('on', document.queryCommandState(c)); }catch(e){} });
  var n = s.anchorNode.nodeType === 3 ? s.anchorNode.parentNode : s.anchorNode, cs = getComputedStyle(n), sz = $('#dxSize'), bl = $('#dxBlock');
  if(sz){ var px_ = Math.round(parseFloat(cs.fontSize)); sz.value = SIZES.indexOf(px_) > -1 ? String(px_) : ''; }
  if(bl){ var h = n.closest('h1,h2,h3,p'); bl.value = h && body.contains(h) ? h.tagName.toLowerCase() : ''; }
}
/* the formatting bar and the editable page: used by «تعديل القالب» and by free editing of one filled copy */
function wireTools(onChange){
  var body = $('#dxBody'); if(!body) return;
  try{ document.execCommand('styleWithCSS', false, true); document.execCommand('defaultParagraphSeparator', false, 'p'); }catch(e){}
  $$('.dx-tb[data-c]').forEach(function(b){ b.addEventListener('mousedown', function(e){ e.preventDefault(); }); b.onclick = function(){ editCmd(b.getAttribute('data-c')); toolState(); }; });
  body.addEventListener('input', onChange);
  body.addEventListener('keydown', function(e){ if(!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return; var m = { b:'bold', i:'italic', u:'underline' }[String(e.key).toLowerCase()] || { KeyB:'bold', KeyI:'italic', KeyU:'underline' }[e.code]; if(!m) return; e.preventDefault(); fmtToggle(m); toolState(); onChange(); });
  body.addEventListener('keyup', function(){ tblShow(); toolState(); }); body.addEventListener('mouseup', function(){ tblShow(); toolState(); });
  body.addEventListener('paste', function(e){
    e.preventDefault(); var cd = e.clipboardData || window.clipboardData, h = cd.getData('text/html'), t = cd.getData('text/plain');
    if(h && !e.shiftKey) document.execCommand('insertHTML', false, cleanPaste(h)); else document.execCommand('insertText', false, t);
    onChange();
  });
  var f = $('#dxFont'), z = $('#dxSize'), bk = $('#dxBlock'), ln = $('#dxLine');
  f.onchange = function(){ if(f.value) styleSel('fontFamily', f.value); f.value = ''; onChange(); };
  z.onchange = function(){ if(z.value) styleSel('fontSize', z.value + 'px'); onChange(); };
  bk.onchange = function(){ if(bk.value){ restoreSel(); document.execCommand('formatBlock', false, '<' + bk.value + '>'); mark(); } onChange(); };
  ln.onchange = function(){ if(ln.value){ restoreSel(); blocks().forEach(function(b){ b.style.lineHeight = ln.value; }); mark(); } ln.value = ''; onChange(); };
  $('#dxFg').onchange = function(e){ restoreSel(); var ch = selChips(); if(selTxt()) document.execCommand('foreColor', false, e.target.value); chipFmt(ch, 'color', true, e.target.value); mark(); onChange(); };
  $('#dxBg').onchange = function(e){ restoreSel(); var ch = selChips(); if(selTxt() && !document.execCommand('hiliteColor', false, e.target.value)) document.execCommand('backColor', false, e.target.value); chipFmt(ch, 'bg', true, e.target.value); mark(); onChange(); };
  $('#dxCell').onchange = function(e){ restoreSel(); var td = inCell(); if(!td) return toast('ضع المؤشر داخل خلية جدول أولًا', 'err'); td.style.background = e.target.value; mark(); onChange(); };
  $('#dxVarB').onmousedown = function(e){ e.preventDefault(); }; $('#dxSrB').onmousedown = function(e){ e.preventDefault(); }; $('#dxTbB').onmousedown = function(e){ e.preventDefault(); };
  var vp = $('#dxVarP');
  vp.innerHTML = '<div class="dx-pg">' + STD.map(function(s){ var p = s.split('|'); return '<button type="button" data-n="' + esc(p[0]) + '" data-t="' + (p[1] || '') + '">' + esc(p[0]) + '</button>'; }).join('') + '</div><div class="dx-pc"><input id="dxVN" placeholder="اسم متغيّر جديد…"><select id="dxVT"><option value="">نص</option><option value="d">تاريخ</option><option value="a">نص طويل</option></select><button type="button" class="btn sm" id="dxVA">إدراج</button></div>';
  $('#dxVarB').onclick = function(){ popToggle('dxVarP'); };
  $$('.dx-pg button', vp).forEach(function(b){ b.onmousedown = function(e){ e.preventDefault(); }; b.onclick = function(){ ins(chip(b.getAttribute('data-n'), b.getAttribute('data-t'))); popToggle(); onChange(); }; });
  $('#dxVA').onclick = function(){ var n = $('#dxVN').value.trim(); if(!n) return; ins(chip(n, $('#dxVT').value)); $('#dxVN').value = ''; popToggle(); onChange(); };
  var sp = $('#dxSrP');
  sp.innerHTML = '<div class="dx-pg c1">' + ROLES.map(function(r){ return '<label><input type="checkbox" value="' + esc(r) + '"> ' + esc(r) + '</label>'; }).join('') + '</div><div class="dx-pc"><button type="button" class="btn sm" id="dxSrA">إدراج السطر</button></div>';
  $('#dxSrB').onclick = function(){ popToggle('dxSrP'); };
  $('#dxSrA').onclick = function(){ var r = $$('input:checked', sp).map(function(x){ return x.value; }); if(!r.length) return toast('اختر دورًا واحدًا على الأقل', 'err'); ins(expand('[[sigrow ' + r.join('|') + ']]')); $$('input', sp).forEach(function(x){ x.checked = false; }); popToggle(); onChange(); };
  var tp = $('#dxTbP');
  tp.innerHTML = '<div class="dx-pc"><label>صفوف <input id="dxTr" type="number" min="1" max="30" value="3"></label><label>أعمدة <input id="dxTc" type="number" min="1" max="8" value="2"></label><button type="button" class="btn sm" id="dxTa">إدراج</button></div>';
  $('#dxTbB').onclick = function(){ popToggle('dxTbP'); };
  $('#dxTa').onclick = function(){ var r = +$('#dxTr').value || 2, c = +$('#dxTc').value || 2, h = '<table class="t"><tbody>'; for(var i = 0; i < r; i++){ h += '<tr>'; for(var j = 0; j < c; j++) h += '<td>&nbsp;</td>'; h += '</tr>'; } ins(h + '</tbody></table><p><br></p>'); popToggle(); onChange(); };
}
function popToggle(id){ ['dxVarP','dxSrP','dxTbP'].forEach(function(x){ var p = $('#' + x); if(p) p.hidden = x !== id ? true : !p.hidden; }); }
function wireEdit(){
  var side = $('#dxSide'), body = $('#dxBody');
  body.addEventListener('input', paginateSoon);
  side.innerHTML = '<div class="dx-sp"><h5>كيف أعدّل القالب؟</h5><ol class="dx-ol"><li>اكتب أو عدّل النص مباشرة في الصفحة، واستخدم شريط الأدوات للتنسيق والجداول.</li><li><b>إدراج متغيّر</b>: ضع المؤشر حيث تريد خانة (مثل الاسم أو التاريخ) ثم اختر المتغيّر؛ سيظهر كشريحة زرقاء تُعبّأ لاحقًا.</li><li>حدّد نصًا ثم <b>تحويل المحدد إلى متغيّر</b> لتحويل أي خانة نقطية إلى حقل قابل للتعبئة.</li><li><b>مربع توقيع / سطر توقيعات / مربع ختم</b>: اختر الدور أولًا (الموظف، المدير العام…).</li><li>اضغط <b>حفظ القالب</b>. ثم افتح «تعبئة وتصدير» لتعبئة البيانات وتحميل PDF أو Word.</li></ol></div><div class="dx-sp"><h5>لرفع قالب جديد</h5><div class="dx-h">من صفحة المستندات اضغط «رفع قالب (Word / HTML)»، ثم عدّله هنا وأدرج المتغيّرات.</div></div>';
  wireTools(mark);
  side.insertAdjacentHTML('afterbegin', '<div id="dxStSel"></div>');
  body.addEventListener('click', function(e){
    var st = e.target.closest && e.target.closest('.sig.stamp'); if(!st || !body.contains(st)) return;
    $$('.sig.sel', body).forEach(function(x){ x.classList.remove('sel'); }); st.classList.add('sel');
    var box = $('#dxStSel'); box.innerHTML = stampCtlHTML(st, 'مربع الختم المحدد');
    wireStampCtl(box, st, function(){ mark(); paginateSoon(); }, function(){ st.remove(); box.innerHTML = ''; mark(); paginateSoon(); });
    box.scrollIntoView({ block:'nearest', behavior:'smooth' });
  });
  $('#dxSaveT').onclick = saveTpl; var rs = $('#dxRst'); if(rs) rs.onclick = function(){ if(confirm('استعادة النسخة الأصلية لهذا القالب؟ سيُفقد تعديلك.')){ delete DB.over[ST.cur]; if(DB.dirs) delete DB.dirs[ST.cur]; save(); ST.html = tplHtml(ST.cur); ST.dirty = false; renderWS(); toast('تمت استعادة الأصل'); } };
}
/* free editing of this filled copy only: the template stays as it is */
var freeT = null;
function wireFree(){
  $('#dxBody').addEventListener('input', paginateSoon);
  wireTools(function(){ clearTimeout(freeT); freeT = setTimeout(function(){ ST.html = serialize(); }, 250); });
  $('#dxBody').addEventListener('blur', function(){ ST.html = serialize(); });
}
/* filled-in fields are locked spans (contenteditable=false) with their own weight and colour, so the browser's
   formatting cannot reach them: the format is written on the field itself, and kept with the copy or the template */
function selChips(){
  var body = $('#dxBody'), s = window.getSelection(); if(!body || !s.rangeCount) return [];
  var r = s.getRangeAt(0), n = r.startContainer.nodeType === 3 ? r.startContainer.parentNode : r.startContainer, own = n.closest ? n.closest('.v') : null;
  var out = $$('.v', body).filter(function(e){ return r.intersectsNode(e) && (!r.collapsed || e === own); });
  if(own && body.contains(own) && out.indexOf(own) < 0) out.push(own);
  return out;
}
/* the selected text outside the fields */
function selTxt(){ var s = window.getSelection(); if(!s.rangeCount) return 0; var f = s.getRangeAt(0).cloneContents(); $$('.v', f).forEach(function(e){ e.remove(); }); return f.textContent.replace(/\s/g, '').length; }
function decoOf(e){ return (e.style.textDecorationLine || e.style.textDecoration || '').split(/\s+/).filter(function(x){ return x === 'underline' || x === 'line-through'; }); }
function chipFmt(ch, c, on, val){
  ch.forEach(function(e){
    if(c === 'bold') e.style.fontWeight = on ? '700' : '400';
    else if(c === 'italic') e.style.fontStyle = on ? 'italic' : 'normal';
    else if(c === 'underline' || c === 'strikeThrough'){
      var t = c === 'underline' ? 'underline' : 'line-through', d = decoOf(e).filter(function(x){ return x !== t; });
      if(on) d.push(t); e.style.textDecoration = ''; e.style.textDecorationLine = d.length ? d.join(' ') : 'none';
    }
    else if(c === 'color') e.style.color = val;
    else if(c === 'bg') e.style.backgroundColor = val;
    else if(c === 'clear') ['fontWeight', 'fontStyle', 'textDecoration', 'textDecorationLine', 'color', 'backgroundColor', 'fontSize', 'fontFamily'].forEach(function(k){ e.style[k] = ''; });
    if(!e.getAttribute('style')) e.removeAttribute('style');
  });
}
/* the state a toggle button leads to: a selection made only of fields reads its state from the fields */
function willOn(c, ch){
  var only = ch.length && !selTxt();
  if(!only){ try{ return !document.queryCommandState(c); }catch(e){ return true; } }
  return !ch.every(function(e){ var cs = getComputedStyle(e); return c === 'bold' ? (+cs.fontWeight >= 700 || cs.fontWeight === 'bold') : c === 'italic' ? cs.fontStyle === 'italic' : decoOf(e).indexOf(c === 'underline' ? 'underline' : 'line-through') > -1; });
}
function fmtToggle(c){
  restoreSel(); var ch = selChips(), on = willOn(c, ch), txt = selTxt();
  if(txt){ var st; try{ st = document.queryCommandState(c); }catch(e){ st = !on; } if(st !== on) document.execCommand(c, false, null); }
  chipFmt(ch, c, on); mark();
}
function selCh(){
  if(!$('#dxBody')) return;
  var s = window.getSelection(); if(s.rangeCount && $('#dxBody').contains(s.anchorNode)) rng = s.getRangeAt(0).cloneRange();
}
function tblShow(){ var o = $('#dxTblOps'); if(o) o.hidden = !inCell(); }
function editCmd(c){
  if(c === 'bold' || c === 'italic' || c === 'underline' || c === 'strikeThrough') return fmtToggle(c);
  if(c === 'undo' || c === 'redo' || /^justify/.test(c) || /^insert/.test(c)){ restoreSel(); document.execCommand(c, false, null); mark(); return; }
  if(c === 'p' || c === 'h1' || c === 'h2' || c === 'h3'){ restoreSel(); document.execCommand('formatBlock', false, '<' + c + '>'); mark(); return; }
  if(c === 'indent' || c === 'outdent'){ restoreSel(); document.execCommand(c, false, null); mark(); return; }
  if(c === 'removeFormat'){ restoreSel(); chipFmt(selChips(), 'clear'); document.execCommand('removeFormat', false, null); blocks().forEach(function(b){ ['lineHeight', 'fontSize', 'fontFamily', 'color', 'backgroundColor'].forEach(function(p){ b.style[p] = ''; }); if(!b.getAttribute('style')) b.removeAttribute('style'); }); mark(); return; }
  if(c === 'dirRtl' || c === 'dirLtr'){ restoreSel(); blocks().forEach(function(b){ b.setAttribute('dir', c === 'dirRtl' ? 'rtl' : 'ltr'); b.style.textAlign = c === 'dirRtl' ? 'right' : 'left'; }); mark(); return; }
  if(c === 'pgbr') return ins('<div class="pgb" style="break-after:page;page-break-after:always"></div>');
  if(c === 'merge' || c === 'cellClr' || c === 'tblBd' || c === 'tblDel') return tblOp(c);
  if(c === 'hr') return ins('<hr>');
  if(c === 'table') return popToggle('dxTbP');
  if(c === 'sigbox') return ins(sigBox(roleSel()));
  if(c === 'stamp') return ins(sigBox('الختم', true));
  if(/^(row|col)[AD]$/.test(c)) return tblOp(c);
  if(c === 'tovar'){
    restoreSel(); var s = window.getSelection(); var t = s.toString().replace(/\s+/g, ' ').trim().replace(/[.…_:]+$/g, '');
    if(!t || t.length > 40) return toast('حدّد كلمة أو عبارة قصيرة (حتى 40 حرفًا) لتتحول إلى متغيّر', 'err');
    document.execCommand('insertHTML', false, chip(t) + '&nbsp;'); mark();
  }
}
function saveTpl(){
  var h = serialize(); ST.html = h;
  if(isMine(ST.cur)) DB.custom[ST.cur].html = h; else DB.over[ST.cur] = h;
  if(save()){ ST.dirty = false; var e = $('.dx-bt em'); if(e) e.remove(); toast('تم حفظ القالب'); }
}
/* ---------- real .docx export (WordprocessingML written by hand + JSZip) ---------- */
var PX = 15; /* twips per css px at 96dpi */
function xe(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function hx(c){ var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(c || ''); if(!m || (m[4] != null && +m[4] === 0)) return null; return [1, 2, 3].map(function(i){ return ('0' + (+m[i]).toString(16)).slice(-2); }).join('').toUpperCase(); }
function px(v){ var n = parseFloat(v); return isNaN(n) ? 0 : n; }
function dImg(src){ var m = /^data:image\/(png|jpeg|jpg|gif);base64,(.+)$/i.exec(src || ''); return m ? { ext:m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase(), b64:m[2] } : null; }
function relId(ctx, src){
  var d = dImg(src); if(!d) return null;
  for(var i = 0; i < ctx.media.length; i++) if(ctx.media[i].src === src) return ctx.media[i].id;
  var id = 'rIm' + (ctx.media.length + 1); ctx.media.push({ id:id, src:src, ext:d.ext, b64:d.b64, name:'image' + (ctx.media.length + 1) + '.' + d.ext }); return id;
}
function drawing(id, w, h, n){
  var cx = Math.round(w * 9525), cy = Math.round(h * 9525);
  return '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + n + '" name="Picture ' + n + '"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="' + n + '" name="p' + n + '"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="' + id + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
}
function rpr(cs, txt, rtlPara){
  /* the company's own forms are set in Sakkal Majalla, which runs small: one css px becomes 1.875 half-points (15px -> 14pt) */
  var fn = xe(String(cs.fontFamily || '').split(',')[0].replace(/["']/g, '').trim() || DOC_FONT);
  var s = '<w:rPr><w:rFonts w:ascii="' + fn + '" w:hAnsi="' + fn + '" w:cs="' + fn + '"/>';
  if(px(cs.fontWeight) >= 600 || cs.fontWeight === 'bold') s += '<w:b/><w:bCs/>';
  if(cs.fontStyle === 'italic') s += '<w:i/><w:iCs/>';
  var c = hx(cs.color); if(c) s += '<w:color w:val="' + c + '"/>';
  var z = Math.max(10, Math.round(px(cs.fontSize) * 1.875)); s += '<w:sz w:val="' + z + '"/><w:szCs w:val="' + z + '"/>';
  var td = cs.textDecorationLine || cs.textDecoration || '';
  if(td.indexOf('underline') > -1 || cs.borderBottomStyle === 'dotted') s += '<w:u w:val="' + (cs.borderBottomStyle === 'dotted' || td.indexOf('dotted') > -1 ? 'dotted' : 'single') + '"/>';
  if(cs.verticalAlign === 'super') s += '<w:vertAlign w:val="superscript"/>'; else if(cs.verticalAlign === 'sub') s += '<w:vertAlign w:val="subscript"/>';
  if(rtlPara && /[\u0590-\u08FF\uFB1D-\uFEFF]/.test(txt)) s += '<w:rtl/>';
  return s + '</w:rPr>';
}
function inlineXml(src, ctx, rtl){
  var items = [];
  function walk(n){
    if(n.nodeType === 3){ if(/pre/.test(getComputedStyle(n.parentNode).whiteSpace)){ n.nodeValue.split(/\r?\n/).forEach(function(ln, i){ if(i) items.push({ br:1 }); if(ln) items.push({ t:ln, el:n.parentNode, raw:1 }); }); return; } var t = n.nodeValue.replace(/[ \t\r\n\f]+/g, ' '); if(t) items.push({ t:t, el:n.parentNode }); return; }
    if(n.nodeType !== 1) return;
    var cs = getComputedStyle(n); if(cs.display === 'none') return;
    if(n.classList && n.classList.contains('pgb')){ flush(); out += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'; return; }
    if(n.tagName === 'BR'){ items.push({ br:1 }); return; }
    if(n.tagName === 'IMG'){ var r = n.getBoundingClientRect(); items.push({ img:n, w:r.width || px(n.getAttribute('width')), h:r.height || px(n.getAttribute('height')) }); return; }
    if(n.classList && n.classList.contains('sgw') && !n.querySelector('img')){ items.push({ blank:1 }); return; }
    if(n.classList && n.classList.contains('vv') && n.classList.contains('empty')){ items.push({ t:'\u00A0'.repeat(n.classList.contains('area') ? 60 : 16), el:n, raw:1 }); if(n.classList.contains('area')) items.push({ br:1 }, { t:'\u00A0'.repeat(60), el:n, raw:1 }); return; }
    Array.prototype.forEach.call(n.childNodes, walk);
  }
  if(Array.isArray(src)) src.forEach(walk); else Array.prototype.forEach.call(src.childNodes, walk);
  var f = -1, l = -1; items.forEach(function(it, i){ if(it.t != null && !it.raw){ if(f < 0) f = i; l = i; } });
  if(f > -1) items[f].t = items[f].t.replace(/^ /, ''); if(l > -1) items[l].t = items[l].t.replace(/ $/, '');
  var out = '';
  items.forEach(function(it){
    if(it.br) out += '<w:r><w:br/></w:r>';
    else if(it.blank) out += '<w:r><w:br/><w:br/></w:r>';
    else if(it.img){ var id = relId(ctx, it.img.getAttribute('src')); if(id && it.w && it.h) out += drawing(id, it.w, it.h, ++ctx.n); }
    else if(it.t){ var cs = getComputedStyle(it.el); out += '<w:r>' + rpr(cs, it.t, rtl) + '<w:t xml:space="preserve">' + xe(it.t) + '</w:t></w:r>'; }
  });
  return out;
}
function ppr(el, rtl, extra){
  var cs = getComputedStyle(el), s = '<w:pPr>' + (extra && extra.keep ? '<w:keepNext/>' : '');
  var tc = /^(TD|TH)$/.test(el.tagName), bg = tc ? null : hx(cs.backgroundColor), bt = !tc && cs.borderBottomStyle !== 'none' && px(cs.borderBottomWidth) > 0, tt = !tc && cs.borderTopStyle !== 'none' && px(cs.borderTopWidth) > 0;
  if(bt || tt){ var col = hx(cs.borderBottomColor) || '999999'; s += '<w:pBdr>' + (tt ? '<w:top w:val="single" w:sz="6" w:space="1" w:color="' + (hx(cs.borderTopColor) || col) + '"/>' : '') + (bt ? '<w:bottom w:val="single" w:sz="6" w:space="1" w:color="' + col + '"/>' : '') + '</w:pBdr>'; }
  if(bg && bg !== 'FFFFFF') s += '<w:shd w:val="clear" w:color="auto" w:fill="' + bg + '"/>';
  if(rtl) s += '<w:bidi/>';
  var mt = Math.round(px(cs.marginTop) * PX), mb = Math.round(px(cs.marginBottom) * PX), fs = px(cs.fontSize) || 13.5, lh = cs.lineHeight === 'normal' ? 1.2 : px(cs.lineHeight) / fs;
  if(extra && extra.cell){ mt = Math.min(mt, 60); mb = Math.min(mb, 60); }
  s += '<w:spacing w:before="' + mt + '" w:after="' + mb + '" w:line="' + Math.max(240, Math.min(420, Math.round(lh * 240))) + '" w:lineRule="auto"/>';
  if(extra && extra.ind) s += '<w:ind w:left="' + extra.ind + '" w:hanging="' + (extra.hang || 0) + '"/>';
  var ta = cs.textAlign, jc = '';
  if(ta === 'center') jc = 'center'; else if(ta === 'justify') jc = 'both';
  else if(ta === 'left') jc = rtl ? 'end' : 'start'; else if(ta === 'right') jc = rtl ? 'start' : 'end';
  else if(ta === 'end') jc = 'end';
  if(jc && jc !== 'start') s += '<w:jc w:val="' + jc + '"/>';
  return s + '</w:pPr>';
}
function isBlockEl(n){
  if(n.nodeType !== 1 || n.tagName === 'IMG') return false;
  var d = getComputedStyle(n).display; return d === 'block' || d === 'list-item' || d === 'table' || d === 'flex' || d === 'grid' || /^(P|H[1-6]|UL|OL|TABLE|DIV|HR|LI)$/.test(n.tagName);
}
function blocksXml(el, ctx, cell){
  var out = '', inl = [];
  var rtl = getComputedStyle(el).direction === 'rtl';
  function flush(){
    if(!inl.length) return;
    var only = inl.every(function(n){ return n.nodeType === 3 && !/\S/.test(n.nodeValue); }), nodes = inl; inl = []; if(only) return;
    out += '<w:p>' + ppr(el, rtl, { cell:cell }) + inlineXml(nodes, ctx, rtl) + '</w:p>';
  }
  Array.prototype.forEach.call(el.childNodes, function(n){
    if(n.nodeType === 3){ inl.push(n); return; }
    if(n.nodeType !== 1) return;
    var cs = getComputedStyle(n); if(cs.display === 'none') return;
    if(!isBlockEl(n)){ inl.push(n); return; }
    flush();
    var tg = n.tagName, nrtl = cs.direction === 'rtl';
    if(cs.pageBreakBefore === 'always' || cs.breakBefore === 'page') out += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
    if(tg === 'TABLE') out += tableXml(n, ctx, cell);
    else if(tg === 'HR') out += '<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="BBBBBB"/></w:pBdr><w:spacing w:before="60" w:after="60"/></w:pPr></w:p>';
    else if(tg === 'UL' || tg === 'OL'){
      var k = 0; Array.prototype.forEach.call(n.children, function(li){
        if(li.tagName !== 'LI') return; k++;
        var lcs = getComputedStyle(li), none = getComputedStyle(n).listStyleType === 'none';
        var mark = none ? '' : (tg === 'OL' ? k + '.' : '\u2022');
        out += '<w:p>' + ppr(li, nrtl, { ind:none ? 0 : 420, hang:none ? 0 : 300, cell:cell }) + (mark ? '<w:r>' + rpr(lcs, 'x', nrtl).replace('<w:rtl/>', '') + '<w:t>' + mark + '</w:t></w:r><w:r><w:tab/></w:r>' : '') + inlineXml(li, ctx, nrtl) + '</w:p>';
      });
    }
    else if(Array.prototype.some.call(n.childNodes, isBlockEl)) out += blocksXml(n, ctx, cell);
    else { var body = inlineXml(n, ctx, nrtl); out += '<w:p>' + ppr(n, nrtl, { cell:cell, keep:/^H[1-6]$/.test(tg) }) + body + '</w:p>'; }
  });
  flush();
  return out;
}
function tableXml(t, ctx, nested){
  var cs = getComputedStyle(t), rtl = cs.direction === 'rtl', tr = t.getBoundingClientRect(), W = tr.width || 1;
  var cells = Array.prototype.slice.call(t.querySelectorAll('td,th')).filter(function(c){ return c.closest('table') === t; });
  var cuts = [0, Math.round(W)];
  cells.forEach(function(c){ var r = c.getBoundingClientRect(), s = rtl ? tr.right - r.right : r.left - tr.left; [s, s + r.width].forEach(function(v){ v = Math.round(v); if(!cuts.some(function(x){ return Math.abs(x - v) < 3; })) cuts.push(v); }); });
  cuts.sort(function(a, b){ return a - b; });
  var grid = ''; for(var i = 1; i < cuts.length; i++) grid += '<w:gridCol w:w="' + Math.round((cuts[i] - cuts[i - 1]) * PX) + '"/>';
  function idx(v){ v = Math.round(v); var best = 0; cuts.forEach(function(x, i){ if(Math.abs(x - v) < Math.abs(cuts[best] - v)) best = i; }); return best; }
  var rows = '';
  Array.prototype.forEach.call(t.rows, function(r){
    if(r.closest('table') !== t) return;
    var tcs = '';
    Array.prototype.forEach.call(r.cells, function(c){
      var rc = c.getBoundingClientRect(), s = rtl ? tr.right - rc.right : rc.left - tr.left, a = idx(s), b = idx(s + rc.width), span = Math.max(1, b - a);
      var ccs = getComputedStyle(c), bg = hx(ccs.backgroundColor), bd = '';
      var sty = ccs.borderTopStyle !== 'none' ? ccs.borderTopStyle : ccs.borderRightStyle, wd = px(ccs.borderTopWidth) || px(ccs.borderRightWidth), col = hx(ccs.borderTopColor) || hx(ccs.borderRightColor) || (/,\s*0\)$/.test(ccs.borderTopColor) || /,\s*0\)$/.test(ccs.borderBottomColor) ? 'FFFFFF' : '141480');
      ['top', 'left', 'bottom', 'right'].forEach(function(sd){ bd += sty === 'none' || !wd ? '<w:' + sd + ' w:val="nil"/>' : '<w:' + sd + ' w:val="single" w:sz="' + Math.max(4, Math.round(wd * 6)) + '" w:space="0" w:color="' + col + '"/>'; });
      var va = ccs.verticalAlign === 'middle' ? 'center' : (ccs.verticalAlign === 'bottom' ? 'bottom' : 'top');
      var inner = blocksXml(c, ctx, true); if(!inner || /<\/w:tbl>$/.test(inner)) inner += '<w:p/>';
      tcs += '<w:tc><w:tcPr><w:tcW w:w="' + Math.round((cuts[b] - cuts[a]) * PX) + '" w:type="dxa"/>' + (span > 1 ? '<w:gridSpan w:val="' + span + '"/>' : '') + '<w:tcBorders>' + bd + '</w:tcBorders>' + (bg && bg !== 'FFFFFF' ? '<w:shd w:val="clear" w:color="auto" w:fill="' + bg + '"/>' : '') + '<w:tcMar><w:top w:w="50" w:type="dxa"/><w:left w:w="110" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="110" w:type="dxa"/></w:tcMar><w:vAlign w:val="' + va + '"/></w:tcPr>' + inner + '</w:tc>';
    });
    if(tcs) rows += '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + tcs + '</w:tr>';
  });
  var mb = Math.max(40, Math.round(px(cs.marginBottom) * PX));
  return '<w:tbl><w:tblPr><w:tblW w:w="' + Math.round(W * PX) + '" w:type="dxa"/>' + (rtl ? '<w:bidiVisual/>' : '') + '<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="110" w:type="dxa"/><w:right w:w="110" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + grid + '</w:tblGrid>' + rows + '</w:tbl>' +
    (nested ? '' : '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="' + Math.min(mb, 400) + '" w:lineRule="exact"/></w:pPr></w:p>');
}
function footXml(ctx){
  function cell(w, lines, jc){ return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/><w:tcBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/></w:tcBorders><w:vAlign w:val="bottom"/></w:tcPr>' + lines.map(function(l){ return '<w:p><w:pPr><w:bidi/><w:spacing w:before="0" w:after="0"/><w:jc w:val="' + jc + '"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>' + (l[2] ? '<w:b/>' : '') + '<w:color w:val="' + l[1] + '"/><w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr><w:t xml:space="preserve">' + xe(l[0]) + '</w:t></w:r></w:p>'; }).join('') + '</w:tc>'; }
  var tw = 11906 - 1320, a = Math.round(tw * .34), b = Math.round(tw * .32), c = tw - a - b;
  return '<w:p><w:pPr><w:pBdr><w:top w:val="single" w:sz="18" w:space="4" w:color="0CB8CD"/></w:pBdr><w:spacing w:before="0" w:after="0" w:line="40" w:lineRule="exact"/></w:pPr></w:p>' +
    '<w:tbl><w:tblPr><w:tblW w:w="' + tw + '" w:type="dxa"/><w:bidiVisual/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid><w:gridCol w:w="' + a + '"/><w:gridCol w:w="' + b + '"/><w:gridCol w:w="' + c + '"/></w:tblGrid><w:tr>' +
    cell(a, [['أبها - خميس مشيط', '0CB8CD', 0]], 'start') + cell(b, [['@dentera_sa', '0CB8CD', 0]], 'center') + cell(c, [['dentera.com.sa', '0CB8CD', 0], ['الرقم المجاني', '8A8FA6', 0], ['800 30 12345', '141480', 1]], 'end') + '</w:tr></w:tbl><w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr></w:p>';
}
var NSD = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
function buildDocx(bodyHtml, dir, title, lh, logo){
  return loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js').then(function(){ return document.fonts ? document.fonts.ready : 0; }).then(function(){
    var host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-12000px;top:0;width:794px;background:#fff;z-index:-1';
    host.innerHTML = '<div class="dx-page dx-exp" dir="' + dir + '"><div class="dx-body">' + bodyHtml + '</div></div>';
    document.body.appendChild(host);
    return Promise.all($$('img', host).map(function(i){ return i.complete ? 1 : new Promise(function(r){ i.onload = i.onerror = r; }); })).then(function(){
      var ctx = { media:[], n:0 }, body = $('.dx-body', host), rtl = dir === 'rtl', xml;
      try{ xml = blocksXml(body, ctx, false); } finally { host.remove(); }
      /* the official letter paper: one full A4 picture behind the text on every page, as in the company's own Word forms */
      var logoId = lh ? relId(ctx, logo) : null, hdr = '';
      if(logoId) hdr = '<w:hdr ' + NSD + '><w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:rPr><w:noProof/></w:rPr><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251658240" behindDoc="1" locked="1" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV><wp:extent cx="7560000" cy="10692000"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/><wp:docPr id="900" name="Letterhead"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="900" name="Letterhead"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="' + logoId + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="7560000" cy="10692000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing></w:r></w:p></w:hdr>';
      var ftr = lh ? '<w:ftr ' + NSD + '><w:p/></w:ftr>' : '';
      /* margins of the official paper: 4.75 cm top, 3.75 cm bottom, 2 cm each side */
      var sect = '<w:sectPr>' + (lh ? '<w:headerReference w:type="default" r:id="rIdH"/><w:footerReference w:type="default" r:id="rIdF"/>' : '') + '<w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="' + (lh ? 2694 : 900) + '" w:right="' + (lh ? 1134 : 660) + '" w:bottom="' + (lh ? 2126 : 900) + '" w:left="' + (lh ? 1134 : 660) + '" w:header="709" w:footer="709" w:gutter="0"/>' + (rtl ? '<w:bidi/>' : '') + '</w:sectPr>';
      var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ' + NSD + '><w:body>' + xml + sect + '</w:body></w:document>';
      var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' + (lh ? '<Relationship Id="rIdH" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/><Relationship Id="rIdF" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>' : '') + ctx.media.map(function(m){ return '<Relationship Id="' + m.id + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/' + m.name + '"/>'; }).join('') + '</Relationships>';
      var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="' + DOC_FONT + '" w:hAnsi="' + DOC_FONT + '" w:cs="' + DOC_FONT + '" w:eastAsia="' + DOC_FONT + '"/><w:sz w:val="28"/><w:szCs w:val="28"/><w:lang w:val="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style><w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style></w:styles>';
      var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="gif" ContentType="image/gif"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' + (lh ? '<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>' : '') + '</Types>';
      var z = new window.JSZip();
      z.file('[Content_Types].xml', ct);
      z.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
      z.file('word/document.xml', doc); z.file('word/styles.xml', styles); z.file('word/_rels/document.xml.rels', rels);
      if(lh){ z.file('word/header1.xml', hdr || ('<w:hdr ' + NSD + '><w:p/></w:hdr>')); z.file('word/footer1.xml', ftr); z.file('word/_rels/header1.xml.rels', rels.replace(/<Relationship Id="rId[SHF]"[^>]*>/g, '')); }
      ctx.media.forEach(function(m){ z.file('word/media/' + m.name, m.b64, { base64:true }); });
      return z.generateAsync({ type:'blob', mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression:'DEFLATE' });
    });
  });
}
function exportWord(id, blank){
  if(!blank) syncFree();
  load(); var t = getTpl(id), dir = dirOf(id);
  var html = blank ? tplHtml(id) : ST.html, lh = blank ? true : ST.lh;
  var body = blank ? docBody(html, {}, {}, {}, true, false) : docBody(html, ST.vals, ST.cbs, ST.sig, false, false);
  logoData(function(logo){
    buildDocx(body, dir, t.t, lh, logo).then(function(blob){
      download((blank ? fname(t.t + ' - نموذج فارغ') : outName()) + '.docx', blob);
      toast('تم تحميل ملف Word (.docx)');
    }).catch(function(e){ toast((e && e.message) || 'تعذّر إنشاء ملف Word', 'err'); });
  });
}

/* ---------- modal ---------- */
function modal(title, html, wide){
  var m = document.createElement('div'); m.className = 'dx-modal';
  m.innerHTML = '<div class="dx-mb' + (wide ? ' wide' : '') + '"><div class="dx-mh"><b>' + esc(title) + '</b><button type="button" class="dx-x" aria-label="إغلاق">×</button></div><div class="dx-mc">' + html + '</div></div>';
  document.body.appendChild(m);
  function close(){ m.remove(); document.removeEventListener('keydown', k); }
  function k(e){ if(e.key === 'Escape') close(); }
  document.addEventListener('keydown', k);
  $('.dx-x', m).onclick = close; m.addEventListener('mousedown', function(e){ if(e.target === m) close(); });
  m.close = close; return m;
}

/* ---------- calendar (Gregorian / Hijri Umm al-Qura) ---------- */
var ICAL = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke-linecap="round"/></svg>';
var GM = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var HM = ['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
var WD = ['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
function datePick(btn){
  var old = $('.dx-cal'); if(old){ var same = old.dataFor === btn; old.close(); if(same) return; }
  var n = btn.getAttribute('data-n'), v = ST.vals[n] || '', m0 = /^(\d{4}-\d{2}-\d{2})(@h)?/.exec(v);
  var cal = m0 ? (m0[2] ? 'h' : 'g') : (DB.cal || 'g'), sel = m0 ? m0[1] : '', cur = sel || today();
  var box = document.createElement('div'); box.className = 'dx-cal'; box.dataFor = btn; box.setAttribute('dir', 'rtl'); document.body.appendChild(box);
  function first(){ if(cal === 'g') return cur.slice(0, 8) + '01'; var h = hParts(cur); return hToIso(h.y, h.m); }
  function set(val){
    if(val){ ST.vals[n] = val + (cal === 'h' ? '@h' : ''); DB.cal = cal; save(); } else delete ST.vals[n];
    btn.innerHTML = (ST.vals[n] ? esc(fmtDate(ST.vals[n])) : '<em>اختر التاريخ</em>') + ICAL; paint();
  }
  function draw(){
    var f = first(), td = today(), days = [], d = f, mo, yr;
    if(cal === 'g'){ mo = +f.slice(5, 7); yr = +f.slice(0, 4); while(+d.slice(5, 7) === mo){ days.push(d); d = isoAdd(d, 1); } }
    else { var h = hParts(f); mo = h.m; yr = h.y; while(hParts(d).m === mo){ days.push(d); d = isoAdd(d, 1); } }
    var yrs = '', y0 = cal === 'g' ? 1930 : 1350, y1 = cal === 'g' ? 2070 : 1490;
    for(var y = y1; y >= y0; y--) yrs += '<option value="' + y + '"' + (y === yr ? ' selected' : '') + '>' + y + (cal === 'h' ? ' هـ' : '') + '</option>';
    var pad = new Date(f + 'T00:00:00Z').getUTCDay(), cells = '';
    for(var i = 0; i < pad; i++) cells += '<span></span>';
    days.forEach(function(x){
      var main = cal === 'g' ? +x.slice(8) : hParts(x).d, sub = cal === 'g' ? hParts(x).d : +x.slice(8);
      cells += '<button type="button" data-d="' + x + '" class="' + (x === td ? 'td ' : '') + (x === sel ? 'sl' : '') + '">' + main + '<small>' + sub + '</small></button>';
    });
    box.innerHTML = '<div class="dx-st"><button type="button" data-c="g" class="' + (cal === 'g' ? 'on' : '') + '">ميلادي</button><button type="button" data-c="h" class="' + (cal === 'h' ? 'on' : '') + '">هجري</button></div>' +
      '<div class="ch"><button type="button" class="nv" data-s="-1" title="الشهر السابق">›</button><select data-k="m">' + (cal === 'g' ? GM : HM).map(function(x, i){ return '<option value="' + (i + 1) + '"' + (i + 1 === mo ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select><select data-k="y">' + yrs + '</select><button type="button" class="nv" data-s="1" title="الشهر التالي">‹</button></div>' +
      '<div class="cg">' + WD.map(function(w){ return '<b>' + w + '</b>'; }).join('') + cells + '</div>' +
      '<div class="cf"><button type="button" class="btn sm" data-a="t">اليوم</button>' + (ST.vals[n] ? '<button type="button" class="btn ghost sm danger-txt" data-a="x">مسح</button>' : '') + '<button type="button" class="btn ghost sm" data-a="c">إغلاق</button></div>';
    $$('.dx-st button', box).forEach(function(b){ b.onclick = function(){ cal = b.getAttribute('data-c'); DB.cal = cal; save(); if(sel) set(sel); draw(); }; });
    $$('.nv', box).forEach(function(b){ b.onclick = function(){ cur = +b.getAttribute('data-s') > 0 ? days[days.length - 1] : days[0]; cur = isoAdd(cur, +b.getAttribute('data-s')); draw(); }; });
    $$('select', box).forEach(function(s){ s.onchange = function(){
      var mm = +$('[data-k=m]', box).value, yy = +$('[data-k=y]', box).value;
      cur = cal === 'g' ? yy + '-' + p2(mm) + '-01' : hToIso(yy, mm); draw();
    }; });
    $$('.cg button', box).forEach(function(b){ b.onclick = function(){ sel = b.getAttribute('data-d'); set(sel); close(); }; });
    $('[data-a=t]', box).onclick = function(){ sel = today(); set(sel); close(); };
    var cx = $('[data-a=x]', box); if(cx) cx.onclick = function(){ sel = ''; set(''); close(); };
    $('[data-a=c]', box).onclick = close;
    place();
  }
  function place(){
    var r = btn.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    var left = Math.min(Math.max(8, r.right - w), vw - w - 8), top = r.bottom + 6; if(top + h > vh - 8) top = Math.max(8, r.top - h - 6);
    box.style.left = left + 'px'; box.style.top = top + 'px';
  }
  function out(e){ if(!box.contains(e.target) && e.target !== btn && !btn.contains(e.target)) close(); }
  function key(e){ if(e.key === 'Escape') close(); }
  function close(){ box.remove(); document.removeEventListener('mousedown', out, true); document.removeEventListener('keydown', key); window.removeEventListener('resize', close); }
  box.close = close;
  setTimeout(function(){ document.addEventListener('mousedown', out, true); }, 0);
  document.addEventListener('keydown', key); window.addEventListener('resize', close);
  draw();
}

/* ---------- signatures ---------- */
function trimCanvas(c, maxW){
  var ctx = c.getContext('2d'), w = c.width, h = c.height, d = ctx.getImageData(0, 0, w, h).data, x0 = w, y0 = h, x1 = 0, y1 = 0;
  for(var y = 0; y < h; y++) for(var x = 0; x < w; x++) if(d[(y * w + x) * 4 + 3] > 12){ if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
  if(x1 <= x0 || y1 <= y0) return null;
  x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(w - 1, x1 + 4); y1 = Math.min(h - 1, y1 + 4);
  var cw = x1 - x0 + 1, ch = y1 - y0 + 1, k = Math.min(1, (maxW || 420) / cw), o = document.createElement('canvas'); o.width = Math.round(cw * k); o.height = Math.round(ch * k);
  o.getContext('2d').drawImage(c, x0, y0, cw, ch, 0, 0, o.width, o.height);
  return o.toDataURL('image/png');
}
function imgToSig(file){
  return new Promise(function(ok, no){
    var fr = new FileReader(); fr.onerror = function(){ no(new Error('تعذّرت قراءة الملف')); };
    fr.onload = function(){
      var im = new Image(); im.onerror = function(){ no(new Error('الملف ليس صورة صالحة')); };
      im.onload = function(){
        var k = Math.min(1, 900 / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        var x = c.getContext('2d'); x.drawImage(im, 0, 0, c.width, c.height);
        var id = x.getImageData(0, 0, c.width, c.height), d = id.data, hasA = false, i;
        for(i = 3; i < d.length; i += 4) if(d[i] < 250){ hasA = true; break; }
        if(!hasA) for(i = 0; i < d.length; i += 4){
          var l = d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114;
          if(l > 232) d[i + 3] = 0; else if(l > 185) d[i + 3] = Math.round((232 - l) / 47 * 255);
        }
        x.putImageData(id, 0, 0);
        var r = trimCanvas(c, 420); r ? ok(r) : no(new Error('لم أجد توقيعًا داخل الصورة'));
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
function sigMaker(host, role, cb, withMeta, stamp){
  host.innerHTML = (stamp ? '<div class="dx-st"><button type="button" data-p="u" class="on">رفع صورة الختم</button><button type="button" data-p="d">رسم</button></div>'
      : '<div class="dx-st"><button type="button" class="on" data-p="d">رسم التوقيع</button><button type="button" data-p="u">رفع صورة التوقيع</button></div>') +
    '<div data-pn="d"' + (stamp ? ' hidden' : '') + '><canvas class="dx-cv" width="640" height="220"></canvas><div class="btn-row"><button type="button" class="btn ghost sm" data-k="clr">مسح</button></div><div class="dx-h">ارسم توقيعك بالماوس أو بإصبعك على الشاشة.</div></div>' +
    '<div data-pn="u"' + (stamp ? '' : ' hidden') + '><label class="file-drop"><input type="file" accept="image/*" hidden>' + (stamp ? 'اضغط لاختيار صورة الختم (PNG / JPG) — صوّره على ورقة بيضاء' : 'اضغط لاختيار صورة التوقيع (PNG / JPG)') + '<br><small>تُزال الخلفية البيضاء تلقائيًا ويُقصّ الهامش</small></label><div class="dx-prev"></div></div>' +
    (withMeta ? '<div class="dx-meta"><input class="dx-mn" placeholder="' + (stamp ? 'اسم الختم (مثال: ختم الشركة، ختم فرع أبها)' : 'اسم صاحب التوقيع (اختياري)') + '">' +
      (stamp ? '' : '<select class="dx-mr">' + ROLES.map(function(r){ return '<option' + (r === role ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select>') +
      '<label><input type="checkbox" class="dx-ma"' + (stamp && !DB.sigs.some(function(x){ return isStamp(x) && x.auto; }) ? ' checked' : '') + '> ' + (stamp ? 'وضعه تلقائيًا في مربعات الختم بالمستندات الجديدة' : 'تطبيقه تلقائيًا في المستندات الجديدة لهذا الدور') + '</label></div>' : '') +
    '<div class="btn-row dx-ok"><button type="button" class="btn sm" data-k="use">' + (withMeta ? (stamp ? 'حفظ الختم' : 'حفظ التوقيع') : 'استخدام') + '</button></div>';
  var cv = $('.dx-cv', host), ctx = cv.getContext('2d'), down = false, last = null, upImg = null, pane = stamp ? 'u' : 'd';
  ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0b0b66';
  function pt(e){ var r = cv.getBoundingClientRect(); return { x:(e.clientX - r.left) * cv.width / r.width, y:(e.clientY - r.top) * cv.height / r.height }; }
  cv.addEventListener('pointerdown', function(e){ down = true; last = pt(e); cv.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.arc(last.x, last.y, 2, 0, 7); ctx.fillStyle = '#0b0b66'; ctx.fill(); });
  cv.addEventListener('pointermove', function(e){ if(!down) return; var p = pt(e); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function(n){ cv.addEventListener(n, function(){ down = false; }); });
  $('[data-k=clr]', host).onclick = function(){ ctx.clearRect(0, 0, cv.width, cv.height); };
  $$('.dx-st button', host).forEach(function(b){ b.onclick = function(){ pane = b.getAttribute('data-p'); $$('.dx-st button', host).forEach(function(x){ x.classList.toggle('on', x === b); }); $$('[data-pn]', host).forEach(function(p){ p.hidden = p.getAttribute('data-pn') !== pane; }); }; });
  var fi = $('input[type=file]', host); fi.onchange = function(){ if(!fi.files[0]) return; imgToSig(fi.files[0]).then(function(u){ upImg = u; $('.dx-prev', host).innerHTML = '<img src="' + u + '" alt="">'; }, function(e){ upImg = null; $('.dx-prev', host).innerHTML = '<div class="dx-h err">' + esc(e.message) + '</div>'; }); };
  $('[data-k=use]', host).onclick = function(){
    var img = pane === 'd' ? trimCanvas(cv, 420) : upImg;
    if(!img) return toast(pane === 'd' ? 'ارسم ' + (stamp ? 'الختم' : 'التوقيع') + ' أولًا' : 'اختر صورة ' + (stamp ? 'الختم' : 'التوقيع') + ' أولًا', 'err');
    cb(img, withMeta ? { name:$('.dx-mn', host).value.trim(), role:stamp ? STAMP : $('.dx-mr', host).value, auto:$('.dx-ma', host).checked, kind:stamp ? 'stamp' : '' } : null);
  };
}
function sigPick(i){
  var el = $$('#dxBody .sig')[i]; if(!el) return;
  var role = el.getAttribute('data-role'), stp = el.classList.contains('stamp'), W = stp ? 'الختم' : 'التوقيع';
  var lib = DB.sigs.filter(function(x){ return isStamp(x) === stp; }).sort(function(a, b){ return (b.role === role) - (a.role === role); });
  var m = modal((stp ? 'الختم' : 'التوقيع') + ' — ' + role, '<div class="dx-st"><button type="button" class="on" data-t="s">' + (stp ? 'الأختام المحفوظة' : 'التواقيع المحفوظة') + ' (' + lib.length + ')</button><button type="button" data-t="n">' + (stp ? 'ختم جديد' : 'توقيع جديد') + '</button></div>' +
    '<div data-tp="s">' + (lib.length ? '<div class="dx-sl">' + lib.map(function(s){ return '<button type="button" class="dx-si' + (stp ? ' stp' : '') + '" data-id="' + s.id + '"><img src="' + s.img + '" alt=""><b>' + esc(s.name || s.role) + '</b><small>' + esc(stp ? 'ختم' : s.role) + (s.auto ? ' · تلقائي' : '') + '</small></button>'; }).join('') + '</div>' : '<div class="dx-empty">' + (stp ? 'لا توجد أختام محفوظة. ارفع صورة الختم من التبويب «ختم جديد».' : 'لا توجد تواقيع محفوظة. أنشئ توقيعًا من التبويب «توقيع جديد».') + '</div>') + (ST.sig[i] ? '<div class="btn-row"><button type="button" class="btn ghost sm danger-txt" id="dxSgDel">إزالة ' + W + ' من هذا المربع</button></div>' : '') + '</div>' +
    '<div data-tp="n" hidden><div id="dxSgMk"></div><label class="dx-sv"><input type="checkbox" id="dxSgSv"' + (stp ? ' checked' : '') + '> حفظ في ' + (stp ? 'مكتبة الأختام' : 'مكتبة التواقيع') + ' لاستخدامه لاحقًا</label></div>');
  $$('.dx-st button', m).forEach(function(b){ b.onclick = function(){ var t = b.getAttribute('data-t'); $$('.dx-st button', m).forEach(function(x){ x.classList.toggle('on', x === b); }); $$('[data-tp]', m).forEach(function(p){ p.hidden = p.getAttribute('data-tp') !== t; }); }; });
  $$('.dx-si', m).forEach(function(b){ b.onclick = function(){ var s = DB.sigs.filter(function(x){ return x.id === b.getAttribute('data-id'); })[0]; if(s){ ST.sig[i] = s.img; paint(); m.close(); } }; });
  var dl = $('#dxSgDel', m); if(dl) dl.onclick = function(){ delete ST.sig[i]; paint(); m.close(); };
  sigMaker($('#dxSgMk', m), role, function(img){
    ST.sig[i] = img;
    if($('#dxSgSv', m).checked){ DB.sigs.push({ id:uid(), name:'', role:stp ? STAMP : role, img:img, auto:stp && !DB.sigs.some(function(x){ return isStamp(x) && x.auto; }), kind:stp ? 'stamp' : '' }); save(); }
    paint(); m.close();
  }, false, stp);
}
var STAMP = 'الختم';
function isStamp(x){ return x.kind === 'stamp' || x.role === STAMP; }
function sigLib(tab){
  var kind = tab === 'stamp' ? 'stamp' : 'sig';
  var m = modal('مكتبة التواقيع والأختام', '<div class="dx-st" id="dxLT"><button type="button" data-k="sig">التواقيع</button><button type="button" data-k="stamp">الأختام</button></div><div id="dxSL"></div><h5 class="dx-h5" id="dxSH"></h5><div id="dxSM"></div>', true);
  function list(){
    var st = kind === 'stamp', items = DB.sigs.filter(function(x){ return isStamp(x) === st; });
    $$('#dxLT button', m).forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-k') === kind); b.textContent = (b.getAttribute('data-k') === 'stamp' ? 'الأختام' : 'التواقيع') + ' (' + DB.sigs.filter(function(x){ return isStamp(x) === (b.getAttribute('data-k') === 'stamp'); }).length + ')'; });
    $('#dxSL', m).innerHTML = items.length ? '<div class="dx-sl">' + items.map(function(s){ return '<div class="dx-si' + (st ? ' stp' : '') + '"><img src="' + s.img + '" alt=""><b>' + esc(s.name || (st ? 'ختم' : s.role)) + '</b><small>' + esc(st ? 'ختم' : s.role) + '</small><label class="dx-au"><input type="checkbox" data-id="' + s.id + '"' + (s.auto ? ' checked' : '') + '> تلقائي</label><button type="button" class="btn ghost sm danger-txt" data-del="' + s.id + '">حذف</button></div>'; }).join('') + '</div>' : '<div class="dx-empty">' + (st ? 'لا توجد أختام بعد. ارفع صورة ختم المنشأة أدناه.' : 'المكتبة فارغة.') + '</div>';
    $$('[data-del]', m).forEach(function(b){ b.onclick = function(){ if(confirm(st ? 'حذف هذا الختم؟' : 'حذف هذا التوقيع؟')){ DB.sigs = DB.sigs.filter(function(s){ return s.id !== b.getAttribute('data-del'); }); save(); list(); } }; });
    $$('.dx-au input', m).forEach(function(c){ c.onchange = function(){ DB.sigs.forEach(function(s){ if(s.id === c.getAttribute('data-id')) s.auto = c.checked; }); save(); }; });
    $('#dxSH', m).textContent = st ? 'إضافة ختم جديد' : 'إضافة توقيع جديد';
  }
  function mk(role){ var st = kind === 'stamp'; sigMaker($('#dxSM', m), st ? STAMP : role, function(img, meta){ DB.sigs.push({ id:uid(), name:meta.name, role:meta.role, img:img, auto:meta.auto, kind:meta.kind }); if(save()){ toast(st ? 'تمت إضافة الختم' : 'تمت إضافة التوقيع'); list(); mk(meta.role); } }, true, st); }
  $$('#dxLT button', m).forEach(function(b){ b.onclick = function(){ kind = b.getAttribute('data-k'); list(); mk('الموظف'); }; });
  list(); mk('الموظف');
}

/* ---------- export ---------- */
var TINY = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
function docBody(html, vals, cbs, sig, blank, word){
  var d = document.createElement('div'); d.innerHTML = html;
  $$('.v', d).forEach(function(el){
    var n = el.getAttribute('data-v'), t = el.getAttribute('data-t'), val = blank ? '' : (vals[n] || '');
    ['data-v', 'data-t', 'contenteditable', 'title'].forEach(function(a){ el.removeAttribute(a); });
    if(val === ''){ el.className = 'vv empty'; el.innerHTML = '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'; }
    else { el.className = 'vv' + (t === 'a' ? ' area' : ''); el.textContent = isD(t) ? fmtDate(val, t) : val; }
  });
  $$('.cb', d).forEach(function(el, i){ el.removeAttribute('contenteditable'); el.textContent = (!blank && cbs[i]) ? '☑' : '☐'; el.classList.toggle('on', !blank && !!cbs[i]); });
  $$('.sig', d).forEach(function(el, i){
    var s = !blank && sig[i], st = el.classList.contains('stamp');
    var sp = document.createElement('span'); sp.className = 'sgw' + (st ? ' sgst' + (s ? ' on' : '') : ''); sp.setAttribute('data-si', i);
    if(st){ var sv_ = el.style.getPropertyValue('--st'); if(sv_) sp.style.setProperty('--st', sv_); ['data-al', 'data-ov'].forEach(function(a){ if(el.hasAttribute(a)) sp.setAttribute(a, el.getAttribute(a)); }); }
    sp.innerHTML = s ? '<img class="sg' + (st ? ' st' : '') + '" src="' + s + '" height="' + (st ? Math.round(stMM(el) * MMPX) : 68) + '" alt="">' : (word ? '<img src="data:image/png;base64,' + TINY + '" width="' + (st ? 132 : 170) + '" height="' + (st ? 120 : 68) + '" alt="">' : '<span class="sgb' + (st ? ' stamp' : '') + '">&nbsp;</span>');
    el.parentNode.replaceChild(sp, el);
  });
  return d.innerHTML;
}
function curBody(){ syncFree(); return docBody(ST.html, ST.vals, ST.cbs, ST.sig, false, false); }
/* the official letter paper as a data URL (for Word and the printed copy); empty if the picture cannot load */
var LH_DATA = null;
function logoData(cb){
  if(LH_DATA) return cb(LH_DATA);
  var im = new Image(); im.crossOrigin = 'anonymous';
  im.onload = function(){ try{ var c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); LH_DATA = c.toDataURL('image/jpeg', .85); cb(LH_DATA); }catch(e){ cb(''); } };
  im.onerror = function(){ cb(''); }; im.src = LH_URL;
}
function lhImage(){ return new Promise(function(res){ var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function(){ res(im); }; im.onerror = function(){ res(null); }; im.src = LH_URL; }); }
function docCss(){ return window.DOC_CSS || ''; }
var PDFLIBS = ['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
/* Render one or more filled bodies into a single A4 jsPDF: each body starts on a new page, letterhead header/footer repeat on every page. */
/* a transparent pixel keeps no colour and is saved as black; PDF viewers blend that black into the edges of coloured boxes
   when they scale the page picture. Give the empty pixels white at an invisible alpha so the edges blend into paper instead. */
function clearEdge(c){
  try{ var x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height), p = d.data;
    for(var i = 3; i < p.length; i += 4) if(p[i] === 0){ p[i - 3] = p[i - 2] = p[i - 1] = 255; p[i] = 1; }
    x.putImageData(d, 0, 0); }catch(e){}
  return c;
}
function pdfMake(bodies, dir, lh, prog){
  var pdf = null, H = null, F = null;
  return Promise.all(PDFLIBS.map(loadScript).concat([document.fonts ? document.fonts.ready : 0])).then(function(){
    var rc = function(n){ return n ? window.html2canvas(n, { scale:2, backgroundColor:lh ? null : '#ffffff', useCORS:true, logging:false }) : null; };
    function mount(html){
      var host = document.createElement('div'); host.className = 'dxOff'; host.style.cssText = 'position:fixed;left:-12000px;top:0;width:794px;background:#fff;z-index:-1';
      host.innerHTML = html; document.body.appendChild(host);
      return Promise.all($$('img', host).map(function(i){ return i.complete ? 1 : new Promise(function(r){ i.onload = i.onerror = r; }); })).then(function(){ return host; });
    }
    /* the official letter paper (a full A4 picture) goes under every page; the text sits inside its margins */
    var hf = lh ? lhImage().then(function(im){ if(!im) return; var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0); try{ H = c.toDataURL('image/jpeg', .85); }catch(e){ H = null; } }) : Promise.resolve();
    pdf = new window.jspdf.jsPDF({ unit:'pt', format:'a4', compress:true });
    var first = true, chain = hf;
    bodies.forEach(function(body, bi){
      chain = chain.then(function(){
        if(prog) prog(bi, bodies.length);
        return mount('<div class="dx-page dx-exp" dir="' + dir + '" id="xB" style="background:transparent"><div class="dx-body">' + body + '</div></div>');
      }).then(function(host){
        var xb = $('#xB', host), b0 = xb.getBoundingClientRect().top;
        var keeps = $$('.keep, table.sr, table.jds, .bar, h1, h2, h3, h4', xb).map(function(n){
          var r = n.getBoundingClientRect(), bt = r.bottom, tag = n.tagName, nx = n.nextElementSibling;
          if(/^(H[1-4])$/.test(tag) || n.classList.contains('bar')){ if(nx) bt = Math.min(nx.getBoundingClientRect().bottom, nx.getBoundingClientRect().top + 48); }
          return [(r.top - b0) * 2, (bt - b0) * 2];
        });
        var brk = $$('.pgb', xb).map(function(n){ return Math.round((n.getBoundingClientRect().top - b0) * 2); });
        return rc(xb).then(function(Bd){ host.remove(); return { Bd:Bd, keeps:keeps, brk:brk }; }, function(e){ host.remove(); throw e; });
      }).then(function(o){
        var Bd = o.Bd, keeps = o.keeps, brk = o.brk || [], PW = pdf.internal.pageSize.getWidth(), PH = pdf.internal.pageSize.getHeight(), k = PW / Bd.width;
        var hh = lh ? 180 * PW / 794 : 0, fh = lh ? 142 * PW / 794 : 0, gap = lh ? 0 : 8, avail = PH - hh - fh - gap * 2, sl = Math.floor(avail / k);
        var bx = Bd.getContext('2d'), y = 0;
        function inKeep(r){ for(var i = 0; i < keeps.length; i++) if(r > keeps[i][0] && r < keeps[i][1]) return keeps[i]; return null; }
        function clear(r){ var d = bx.getImageData(0, r, Bd.width, 1).data, dark = 0, n = 0; for(var x = 0; x < d.length; x += 16){ n++; if(d[x + 3] > 40 && (d[x] < 235 || d[x + 1] < 235 || d[x + 2] < 235)) dark++; } return dark / n < 0.012; }
        while(y < Bd.height - 2){
          var end = Math.min(y + sl, Bd.height);
          var fb = brk.filter(function(b){ return b > y + 4 && b <= end; })[0];
          if(fb) end = fb; else
          if(end < Bd.height){
            var kp = inKeep(end); if(kp && kp[0] > y + sl * .3) end = Math.floor(kp[0]);
            var e = end, lim = Math.max(y + Math.floor(sl * .55), end - 220); while(e > lim && !clear(e)) e--; if(e > lim) end = e;
            kp = inKeep(end); if(kp && kp[0] > y + sl * .3) end = Math.floor(kp[0]);
          }
          var sc = document.createElement('canvas'); sc.width = Bd.width; sc.height = end - y; var sx = sc.getContext('2d'); sx.drawImage(Bd, 0, y, Bd.width, end - y, 0, 0, Bd.width, end - y);
          if(!first) pdf.addPage(); first = false;
          if(H){ pdf.addImage(H, 'JPEG', 0, 0, PW, PH, 'paper', 'FAST'); pdf.addImage(clearEdge(sc).toDataURL('image/png'), 'PNG', 0, hh, PW, sc.height * k); }
          else{ var wc = document.createElement('canvas'); wc.width = sc.width; wc.height = sc.height; var wx = wc.getContext('2d'); wx.fillStyle = '#fff'; wx.fillRect(0, 0, wc.width, wc.height); wx.drawImage(sc, 0, 0); pdf.addImage(wc.toDataURL('image/jpeg', .92), 'JPEG', 0, hh + gap, PW, sc.height * k); }
          y = end;
        }
      });
    });
    return chain.then(function(){ return pdf; });
  }).catch(function(e){ $$('.dxOff').forEach(function(h){ h.remove(); }); throw e; });
}
function exportPdf(){
  var btn = $('#dxPdf'); if(btn){ btn.disabled = true; btn.textContent = 'جاري التجهيز…'; }
  var t = getTpl(ST.cur);
  pdfMake([curBody()], dirOf(ST.cur), ST.lh).then(function(pdf){
    pdf.save(outName() + '.pdf');
    toast('تم تحميل ملف PDF');
  }).catch(function(e){ toast(e && e.message ? e.message : 'تعذّر إنشاء PDF', 'err'); })
    .then(function(){ var b = $('#dxPdf'); if(b){ b.disabled = false; b.textContent = 'تحميل PDF'; } });
}
function fullHTML(body, dir, title, lh, logo, forPrint){
  /* printed copy: the letter paper is a fixed full-page picture, which the browser repeats on every printed page */
  var paper = lh ? '<div class="phx"><img src="' + logo + '" alt=""></div>' : '';
  return '<!doctype html><html dir="' + dir + '" lang="' + (dir === 'rtl' ? 'ar' : 'en') + '"><head><meta charset="utf-8"><title>' + esc(title) + '</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;700&display=swap"><style>' + docCss() + '</style></head><body dir="' + dir + '">' +
    (forPrint ? '<table class="pt"><thead><tr><td>' + (lh ? '<div class="sph"></div>' : '') + '</td></tr></thead><tfoot><tr><td>' + (lh ? '<div class="spf"></div>' : '') + '</td></tr></tfoot><tbody><tr><td><div class="dx-body">' + body + '</div></td></tr></tbody></table>' + paper
      : (lh ? '<div class="dx-page"><div class="dx-lh"></div><div class="dx-body">' + body + '</div><div class="dx-lf"></div></div>' : '<div class="dx-body">' + body + '</div>')) + '</body></html>';
}
function printDoc(bodies){
  if(!Array.isArray(bodies)) bodies = [curBody()];
  logoData(function(logo){
    var t = getTpl(ST.cur), f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    document.body.appendChild(f); var d = f.contentWindow.document; d.open(); d.write(fullHTML(bodies.join('<div class="pgb"></div>'), dirOf(ST.cur), docName(), ST.lh, logo, true).replace('</style>', '.pgb{break-after:page;page-break-after:always;height:0}</style>')); d.close();
    f.onload = null;
    var ready = Promise.race([new Promise(function(r){ setTimeout(r, 2500); }), (d.fonts && d.fonts.ready) || Promise.resolve()]);
    ready.then(function(){ setTimeout(function(){ try{ f.contentWindow.focus(); f.contentWindow.print(); }catch(e){ toast('تعذّرت الطباعة', 'err'); } setTimeout(function(){ f.remove(); }, 4000); }, 300); });
  });
}
/* ---------- remote signing: share link + WhatsApp ----------
   A request is one Firestore document  sign/{token}  (token = 32 random characters, the only key to it).
   The admin creates it; the recipient opens  sign.html#{token}  without an account, draws the signature for
   the boxes assigned to them and sends it back. The security rules (see the rules block given with this
   feature) let a visitor read one request by its token until it expires, and only add the signatures. */
var REQ = { list:null, err:'', unsub:null, seen:{}, signedNew:0 };
function fdb(){ try{ return window.firebase && firebase.apps && firebase.apps.length ? firebase.firestore() : null; }catch(e){ return null; } }
function fuser(){ try{ return firebase.auth().currentUser; }catch(e){ return null; } }
function token(){ var a = new Uint8Array(24), c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', o = ''; crypto.getRandomValues(a); for(var i = 0; i < a.length; i++) o += c[a[i] % c.length]; return o + Date.now().toString(36).slice(-4); }
function signUrl(t){ return location.origin + location.pathname.replace(/[^\/]*$/, '') + 'sign.html#' + t; }
function waNum(s){
  var d = String(s || '').replace(/[^\d+]/g, '').replace(/^\+/, '').replace(/^00/, '');
  if(/^05\d{8}$/.test(d)) d = '966' + d.slice(1); else if(/^5\d{8}$/.test(d)) d = '966' + d;
  return /^\d{8,15}$/.test(d) ? d : '';
}
function waLink(num, text){ return 'https://wa.me/' + (num || '') + '?text=' + encodeURIComponent(text); }
function dAr(ms){ var d = new Date(ms); return isNaN(d) ? '' : d.toLocaleDateString('ar-SA-u-nu-latn-ca-gregory', { day:'numeric', month:'long', year:'numeric' }); }
function tsMs(t){ return t && t.toMillis ? t.toMillis() : (t && t.seconds ? t.seconds * 1000 : (typeof t === 'number' ? t : 0)); }
function reqMsg(name, title, url, exp){ return 'السلام عليكم' + (name ? ' ' + name : '') + '،\nنرجو مراجعة وتوقيع المستند «' + title + '» من دنتيرا عبر الرابط التالي:\n' + url + '\nالرابط صالح حتى ' + dAr(exp) + '.'; }
function reqStatus(r){ return r.status === 'signed' ? 's' : (tsMs(r.expiresAt) < Date.now() ? 'x' : 'p'); }
var SELF = /^(الموظف|الطبيب المتقدم|المتقدم للوظيفة|المتدرب|المُستلم|المستلم|Employee|Applicant)$/;
var REQ_ST = { p:'بانتظار التوقيع', s:'تم التوقيع', x:'منتهي الصلاحية' };

function sendDlg(){ syncFree();
  var db = fdb(), u = fuser();
  if(!db || !u) return toast('إرسال المستند للتوقيع يحتاج الاتصال بقاعدة البيانات وتسجيل الدخول.', 'err');
  var t = getTpl(ST.cur), boxes = $$('#dxBody .sig');
  if(!boxes.length) return toast('لا يحتوي هذا المستند على مربعات توقيع. أضفها من «تعديل القالب».', 'err');
  var name0 = ST.vals['الاسم'] || ST.vals['Name'] || ST.vals['اسم الموظف'] || ST.vals['اسم المتقدم'] || '';
  var phone0 = ST.vals['رقم الجوال'] || ST.vals['الجوال'] || '';
  if(!phone0 && ST.emp){ var e0 = empList().filter(function(e){ return (e.name + ' — ' + (e.employee_id || '')) === ST.emp; })[0]; if(e0 && e0.mobile) phone0 = e0.mobile; }
  /* the recipient signs only for themself (employee / applicant); approvals and the stamp stay with the admin */
  var mine = boxes.map(function(b, i){ return i; }).filter(function(i){ return !boxes[i].classList.contains('stamp'); });
  if(!mine.length) return toast('لا يحتوي هذا المستند على مربع توقيع للمستلم.', 'err');
  var pick = mine.filter(function(i){ return SELF.test(boxes[i].getAttribute('data-role')); });
  if(!pick.length) pick = [mine[0]];
  var m = modal('إرسال للتوقيع — ' + t.t, '<div class="dx-rq" id="dxRq">' +
    '<div><label class="dx-l">خانة المستلم (يوقّع عن نفسه فقط)</label><div class="dx-ck">' + mine.map(function(i){ var b = boxes[i]; return '<label' + (ST.sig[i] ? ' class="done" title="موقّع مسبقًا — سيُستبدل بتوقيع المستلم"' : '') + '><input type="checkbox" value="' + i + '"' + (pick.indexOf(i) > -1 ? ' checked' : '') + '> ' + esc(b.getAttribute('data-role')) + (ST.sig[i] ? ' ✓' : '') + '</label>'; }).join('') + '</div><div class="dx-h">تبقى خانات الاعتماد والختم للإدارة: بعد عودة توقيع المستلم افتح «النسخة الموقّعة» وأكملها.</div></div>' +
    '<div><label class="dx-l" for="dxRqN">اسم المستلم</label><input type="text" id="dxRqN" value="' + esc(name0) + '" placeholder="مثال: د. سارة العتيبي"></div>' +
    '<div><label class="dx-l" for="dxRqP">رقم واتساب (اختياري)</label><input type="tel" id="dxRqP" dir="ltr" value="' + esc(phone0) + '" placeholder="05xxxxxxxx أو +9665xxxxxxxx"><div class="dx-h">إذا كتبت الرقم يفتح واتساب على محادثته مباشرة والرسالة جاهزة؛ اضغط «إرسال» في واتساب.</div></div>' +
    '<div><label class="dx-l" for="dxRqD">صلاحية الرابط</label><select id="dxRqD"><option value="1">يوم واحد</option><option value="3">3 أيام</option><option value="7" selected>7 أيام</option><option value="14">14 يومًا</option><option value="30">30 يومًا</option></select></div>' +
    '<div class="dx-h">يستطيع أي شخص لديه الرابط فتح المستند وبياناته حتى انتهاء الصلاحية، فأرسله للمستلم فقط. بعد التوقيع يصلك في «طلبات التوقيع».</div>' +
    '<div class="btn-row"><button type="button" class="btn sm" id="dxRqGo">إنشاء رابط التوقيع</button></div><div id="dxRqOut"></div></div>');
  $('#dxRqGo', m).onclick = function(){
    var slots = $$('.dx-ck input:checked', m).map(function(x){ return +x.value; });
    if(!slots.length) return toast('اختر مربع توقيع واحدًا على الأقل', 'err');
    var to = $('#dxRqN', m).value.trim(), ph = $('#dxRqP', m).value.trim(), num = waNum(ph), days = +$('#dxRqD', m).value;
    if(ph && !num) return toast('رقم الجوال غير صحيح. اكتبه مثل 0551234567 أو ‎+966551234567', 'err');
    var go = $('#dxRqGo', m); go.disabled = true; go.textContent = 'جاري الإنشاء…';
    if(!ST.savedId) saveInstance();
    var tk = token(), exp = Date.now() + days * 864e5, sigKeep = {};
    Object.keys(ST.sig).forEach(function(k){ if(ST.sig[k] && slots.indexOf(+k) < 0) sigKeep[k] = ST.sig[k]; });
    var rec = { v:1, tpl:ST.cur, title:docName(), dir:dirOf(ST.cur), lh:!!ST.lh, foot:FOOT,
      body:docBody(ST.html, ST.vals, ST.cbs, sigKeep, false, false), html:ST.html, vals:ST.vals, cbs:ST.cbs, sig:sigKeep,
      slotKeys:slots.map(String), roles:slots.map(function(i){ return boxes[i].getAttribute('data-role'); }), to:{ name:to, phone:num },
      status:'pending', createdAt:firebase.firestore.FieldValue.serverTimestamp(), expiresAt:firebase.firestore.Timestamp.fromMillis(exp), createdBy:u.uid, savedId:ST.savedId || '' };
    db.collection('sign').doc(tk).set(rec).then(function(){
      var url = signUrl(tk), msg = reqMsg(to, docName(), url, exp);
      $('#dxRqOut', m).innerHTML = '<div class="status success">تم إنشاء رابط التوقيع.</div><div class="dx-link" style="margin-top:8px"><input type="text" readonly value="' + esc(url) + '"><button type="button" class="btn ghost sm" id="dxRqC">نسخ الرابط</button></div>' +
        '<div class="btn-row" style="margin-top:8px"><a class="btn sm wa" target="_blank" rel="noopener" href="' + esc(waLink(num, msg)) + '">' + (num ? 'إرسال عبر واتساب إلى ' + esc(ph) : 'مشاركة عبر واتساب') + '</a>' + (navigator.share ? '<button type="button" class="btn ghost sm" id="dxRqS">مشاركة…</button>' : '') + '</div>';
      $('#dxRqC', m).onclick = function(){ copyTxt(url); };
      var sh = $('#dxRqS', m); if(sh) sh.onclick = function(){ navigator.share({ title:docName(), text:msg }).catch(function(){}); };
      go.hidden = true;
    }).catch(function(e){
      go.disabled = false; go.textContent = 'إنشاء رابط التوقيع';
      $('#dxRqOut', m).innerHTML = '<div class="status error">' + esc(reqErr(e)) + '</div>';
    });
  };
}
function reqErr(e){
  var c = e && e.code || '';
  if(c === 'permission-denied') return 'قاعدة البيانات رفضت الطلب. أضف قواعد «sign» إلى Firestore Rules (من إعدادات Firebase) ثم أعد المحاولة.';
  if(/too large|exceeds the maximum/i.test(e && e.message || '')) return 'المستند كبير جدًا للإرسال (أكثر من 1 ميغابايت). قلّل التواقيع أو الصور المضافة.';
  return 'تعذّر إنشاء الرابط: ' + (e && e.message ? e.message : e);
}
function copyTxt(s){
  (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(function(){ toast('تم نسخ الرابط'); }, function(){ window.prompt('انسخ الرابط:', s); });
}
function reqWatch(){
  if(REQ.unsub) return; var db = fdb(), u = fuser(); if(!db || !u) return;
  REQ.unsub = db.collection('sign').orderBy('createdAt', 'desc').limit(200).onSnapshot(function(snap){
    var first = REQ.list === null; REQ.err = '';
    REQ.list = snap.docs.map(function(d){ var x = d.data(); x.id = d.id; return x; });
    REQ.list.forEach(function(r){
      if(r.status === 'signed' && REQ.seen[r.id] === 'pending' && !first){ REQ.signedNew++; toast('وقّع ' + (r.signerName || (r.to && r.to.name) || 'المستلم') + ' على «' + r.title + '»'); }
      if(r.status === 'signed') gdQueue({ k:'r:' + r.id, kind:'req', id:r.id }, true);
      REQ.seen[r.id] = r.status;
    });
    gdFlush();
    if(!ST.cur && SITE && SITE.state && SITE.state.tab === 'docs') render();
  }, function(e){ REQ.err = reqErr(e); REQ.list = REQ.list || []; REQ.unsub = null; if(!ST.cur && ST.tab === 'req') render(); });
}
function reqListHTML(){
  if(!fdb() || !fuser()) return '<div class="dx-empty">طلبات التوقيع تحتاج الاتصال بقاعدة البيانات وتسجيل الدخول.</div>';
  if(REQ.err) return '<div class="status error">' + esc(REQ.err) + '</div>';
  if(REQ.list === null) return '<div class="dx-empty">جاري التحميل…</div>';
  if(!REQ.list.length) return '<div class="dx-empty">لا توجد طلبات توقيع بعد. افتح أي مستند ← «تعبئة وتصدير» ← «إرسال للتوقيع».</div>';
  return '<div class="dx-grid">' + REQ.list.map(function(r){
    var st = reqStatus(r), to = r.to || {};
    return '<div class="dx-card"><div class="dx-ci">' + icoDoc() + '</div><div class="dx-cb"><h4>' + esc(r.title) + '</h4><div class="dx-en">' + esc((r.signerName || to.name || '—') + ' · ' + (r.roles || []).join('، ')) + '</div>' +
      '<div class="dx-tags"><span class="st-' + st + '">' + REQ_ST[st] + '</span><span>' + (st === 's' ? 'وُقّع ' + esc(dAr(tsMs(r.signedAt))) : 'أُرسل ' + esc(dAr(tsMs(r.createdAt)))) + '</span>' + (st === 'p' ? '<span>ينتهي ' + esc(dAr(tsMs(r.expiresAt))) + '</span>' : '') + '</div></div>' +
      '<div class="dx-ca">' + (st === 's' ? '<button class="btn sm" data-r="open" data-id="' + r.id + '">فتح النسخة الموقّعة</button>' : '') +
      (st === 'p' ? '<button class="btn sm wa" data-r="wa" data-id="' + r.id + '">واتساب</button><button class="btn ghost sm" data-r="copy" data-id="' + r.id + '">نسخ الرابط</button>' : '') +
      '<button class="btn ghost sm danger-txt" data-r="del" data-id="' + r.id + '">حذف</button></div></div>';
  }).join('') + '</div>';
}
function wireReqList(v){
  $$('[data-r]', v).forEach(function(b){ b.onclick = function(){
    var r = (REQ.list || []).filter(function(x){ return x.id === b.getAttribute('data-id'); })[0], a = b.getAttribute('data-r'); if(!r) return;
    if(a === 'copy') return copyTxt(signUrl(r.id));
    if(a === 'wa'){ var to = r.to || {}; return window.open(waLink(to.phone, reqMsg(to.name, r.title, signUrl(r.id), tsMs(r.expiresAt))), '_blank', 'noopener'); }
    if(a === 'del'){ if(confirm('حذف طلب التوقيع؟ سيتوقف الرابط عن العمل.' + (r.status === 'signed' ? ' افتح النسخة الموقّعة أولًا إن لم تحفظها.' : ''))) fdb().collection('sign').doc(r.id).delete().then(function(){ toast('تم حذف الطلب'); }, function(e){ toast(reqErr(e), 'err'); }); return; }
    if(a === 'open') openSigned(r);
  }; });
}
function openSigned(r){
  if(!getTpl(r.tpl)) return toast('القالب الأصلي لهذا المستند غير موجود في هذا المتصفح', 'err');
  var sig = Object.assign({}, r.sig || {}, r.signed || {});
  var rec = { id:r.savedId || uid(), tpl:r.tpl, title:r.title, who:r.signerName || (r.to && r.to.name) || '', at:Date.now(), html:r.html, vals:r.vals || {}, cbs:r.cbs || {}, sig:sig, lh:r.lh !== false };
  var i = DB.saved.map(function(s){ return s.id; }).indexOf(rec.id);
  if(i >= 0){ var old = DB.saved[i]; Object.keys(old.sig || {}).forEach(function(k){ if(!rec.sig[k]) rec.sig[k] = old.sig[k]; }); DB.saved[i] = rec; } else DB.saved.push(rec);
  save(); openTpl(r.tpl, 'fill', rec); toast('تم وضع التوقيع وحفظ النسخة في «النسخ المحفوظة»');
}

/* ---------- Google Drive: an automatic PDF copy of every signed document ----------
   Google Identity Services (token model, scope drive.file: the site sees only the folders and files it creates).
   Folders: <root>/<category>/<person>/<title - person - date>.pdf . Items wait in a queue (localStorage) until
   Drive is connected in this browser; the access token lives one hour and is never stored. */
var GD = { tok:null, exp:0, busy:false, err:'' };
var GD_ROOT = 'Dentera HR — المستندات الموقعة';
function gdCfg(){ var c = DB.drive = DB.drive || {}; c.cid = c.cid || ''; c.root = c.root || GD_ROOT; c.fid = c.fid || {}; c.q = c.q || []; c.done = c.done || {}; if(c.on == null) c.on = false; return c; }
function gdReady(){ return !!GD.tok && Date.now() < GD.exp - 60000; }
function gdBadge(){ var c = DB.drive; var n = c && c.on && c.q ? c.q.length : 0; return n ? ' <i class="dx-gdn">' + n + '</i>' : (c && c.on ? ' <i class="dx-gdn ok">✓</i>' : ''); }
function gdAuth(){
  var c = gdCfg(); if(!c.cid) return Promise.reject(new Error('أدخل «معرّف عميل OAuth» أولًا'));
  return loadScript('https://accounts.google.com/gsi/client').then(function(){
    return new Promise(function(ok, no){
      var tc = window.google.accounts.oauth2.initTokenClient({ client_id:c.cid, scope:'https://www.googleapis.com/auth/drive.file',
        callback:function(r){ if(!r || r.error) return no(new Error((r && (r.error_description || r.error)) || 'رُفض الإذن')); GD.tok = r.access_token; GD.exp = Date.now() + (+r.expires_in || 3600) * 1000; ok(); },
        error_callback:function(e){ no(new Error(e && e.type === 'popup_closed' ? 'أُغلقت نافذة Google قبل إكمال الربط' : (e && (e.message || e.type)) || 'تعذّر الربط')); } });
      tc.requestAccessToken({ prompt:'' });
    });
  });
}
function gdApi(url, opt){
  opt = opt || {}; opt.headers = Object.assign({ Authorization:'Bearer ' + GD.tok }, opt.headers || {});
  return fetch(url, opt).then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ if(!r.ok){ if(r.status === 401) GD.tok = null; throw new Error((j.error && j.error.message) || ('Drive ' + r.status)); } return j; }); });
}
function gdQ(s){ return String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }
function gdFolder(path){
  var c = gdCfg(), parent = 'root', chain = Promise.resolve();
  path.forEach(function(name, i){
    chain = chain.then(function(){
      var key = path.slice(0, i + 1).join('/'); if(c.fid[key]){ parent = c.fid[key]; return; }
      var q = "name='" + gdQ(name) + "' and mimeType='application/vnd.google-apps.folder' and '" + parent + "' in parents and trashed=false";
      return gdApi('https://www.googleapis.com/drive/v3/files?fields=files(id)&q=' + encodeURIComponent(q)).then(function(j){
        if(j.files && j.files[0]) return j.files[0].id;
        return gdApi('https://www.googleapis.com/drive/v3/files?fields=id', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ name:name, mimeType:'application/vnd.google-apps.folder', parents:[parent] }) }).then(function(f){ return f.id; });
      }).then(function(id){ c.fid[key] = id; parent = id; });
    });
  });
  return chain.then(function(){ return parent; });
}
function gdRec(it){
  if(it.kind === 'saved') return DB.saved.filter(function(s){ return s.id === it.id; })[0] || null;
  var r = (REQ.list || []).filter(function(x){ return x.id === it.id; })[0]; if(!r) return null;
  return { tpl:r.tpl, title:r.title, who:r.signerName || (r.to && r.to.name) || '', at:tsMs(r.signedAt) || Date.now(), html:r.html, vals:r.vals || {}, cbs:r.cbs || {}, sig:Object.assign({}, r.sig || {}, r.signed || {}), lh:r.lh !== false, dir:r.dir };
}
function gdCatName(rec){ var t = getTpl(rec.tpl); return t ? (CATS[catOf(rec.tpl)] || 'مستندات أخرى') : 'مستندات أخرى'; }
function gdUpload(it){
  var c = gdCfg(), rec = gdRec(it); if(!rec) return Promise.resolve(it.kind === 'req' && !REQ.list ? 'wait' : 'gone');
  var who = rec.who || rec.vals['الاسم'] || 'بدون اسم', d = new Date(rec.at || Date.now());
  var name = fname((rec.name || rec.title || 'مستند') + ' - ' + who + ' - ' + d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate())) + '.pdf';
  var body = docBody(rec.html, rec.vals || {}, rec.cbs || {}, rec.sig || {}, false, false), dir = rec.dir || (getTpl(rec.tpl) ? dirOf(rec.tpl) : 'rtl');
  return Promise.all([pdfMake([body], dir, rec.lh !== false), gdFolder([c.root, gdCatName(rec), fname(who)])]).then(function(a){
    var fd = new FormData();
    fd.append('metadata', new Blob([JSON.stringify({ name:name, parents:[a[1]], mimeType:'application/pdf', description:'نسخة موقّعة — Dentera HR' })], { type:'application/json' }));
    fd.append('file', a[0].output('blob'), name);
    return gdApi('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink', { method:'POST', body:fd });
  });
}
function gdQueue(it, quiet){
  var c = gdCfg(); if(!c.on || c.done[it.k] || c.q.some(function(x){ return x.k === it.k; })) return;
  c.q.push(it); save(); if(!quiet) gdFlush();
}
function gdFlush(){
  var c = gdCfg(); if(!c.on || GD.busy || !c.q.length) return Promise.resolve();
  if(!gdReady()){ return Promise.resolve(); }
  GD.busy = true; GD.err = ''; var n = 0;
  function next(){
    var it = c.q[0]; if(!it) return Promise.resolve();
    return gdUpload(it).then(function(f){ if(f === 'wait') return; c.q.shift(); if(f !== 'gone'){ c.done[it.k] = (f && f.id) || 1; n++; } save(); return next(); });
  }
  return next().then(function(){ if(n) toast('تم رفع ' + n + ' نسخة موقّعة إلى Google Drive'); }, function(e){ GD.err = (e && e.message) || 'تعذّر الرفع'; toast('Google Drive: ' + GD.err, 'err'); })
    .then(function(){ GD.busy = false; var b = $('#dxGd'); if(b) b.innerHTML = 'Google Drive' + gdBadge(); var m = $('#gdSt'); if(m) m.innerHTML = gdStatus(); });
}
function gdStatus(){
  var c = gdCfg();
  return '<div class="status ' + (gdReady() ? 'success' : 'info') + '">' + (gdReady() ? 'متصل بـ Google Drive في هذا المتصفح.' : 'غير متصل حاليًا — اضغط «ربط Google Drive» (الربط يبقى ساعة واحدة لكل جلسة).') +
    ' بانتظار الرفع: <b>' + c.q.length + '</b> · تم رفعه: <b>' + Object.keys(c.done).length + '</b>' + (GD.err ? '<br>آخر خطأ: ' + esc(GD.err) : '') + '</div>';
}
function gdDlg(){
  var c = gdCfg();
  var m = modal('نسخ المستندات الموقّعة إلى Google Drive',
    '<div class="dx-h" style="margin-bottom:10px">عند تفعيله تُرفع نسخة PDF من كل مستند موقّع (طلبات التوقيع المكتملة، وأي نسخة محفوظة فيها توقيع) إلى Google Drive داخل مجلدات مرتبة:<br><b dir="auto">' + esc(c.root) + ' / الفئة / اسم الشخص</b></div>' +
    '<div id="gdSt">' + gdStatus() + '</div>' +
    '<label class="dx-sv" style="margin:10px 0"><input type="checkbox" id="gdOn"' + (c.on ? ' checked' : '') + '> تفعيل النسخ التلقائي</label>' +
    '<div class="dx-f"><label>معرّف عميل OAuth (Client ID)</label><input type="text" id="gdCid" dir="ltr" placeholder="xxxxxxxx.apps.googleusercontent.com" value="' + esc(c.cid) + '"></div>' +
    '<div class="dx-f"><label>اسم المجلد الرئيسي في Drive</label><input type="text" id="gdRoot" value="' + esc(c.root) + '"></div>' +
    '<div class="btn-row" style="margin-top:12px"><button class="btn sm" id="gdCon">ربط Google Drive ورفع المعلّق</button><button class="btn ghost sm" id="gdAll">إضافة كل النسخ الموقّعة السابقة</button></div>' +
    '<details class="dx-bman"><summary>كيف أحصل على معرّف العميل؟ (مرة واحدة فقط)</summary><ol class="dx-h" style="line-height:1.9;padding-inline-start:18px">' +
      '<li>افتح console.cloud.google.com واختر مشروع <b dir="ltr">dentera-hr</b> (نفس مشروع Firebase).</li>' +
      '<li>من «APIs &amp; Services» ← «Library» فعّل <b dir="ltr">Google Drive API</b>.</li>' +
      '<li>من «OAuth consent screen» اختر Internal إن كان الحساب Workspace، أو External وأضف بريدك ضمن Test users.</li>' +
      '<li>من «Credentials» ← «Create credentials» ← «OAuth client ID» ← النوع <b dir="ltr">Web application</b>، وفي «Authorized JavaScript origins» أضف <b dir="ltr">' + esc(location.origin) + '</b>.</li>' +
      '<li>انسخ الـ Client ID والصقه هنا. لا تحتاج أي كلمة مرور أو مفتاح سري.</li></ol></details>', true);
  function keep(){ c.cid = $('#gdCid', m).value.trim(); c.root = $('#gdRoot', m).value.trim() || GD_ROOT; c.on = $('#gdOn', m).checked; save(); var b = $('#dxGd'); if(b) b.innerHTML = 'Google Drive' + gdBadge(); }
  $('#gdOn', m).onchange = keep; $('#gdCid', m).onchange = keep; $('#gdRoot', m).onchange = function(){ var old = c.root; keep(); if(old !== c.root) c.fid = {}; save(); };
  $('#gdAll', m).onclick = function(){
    keep(); if(!c.on) return toast('فعّل النسخ التلقائي أولًا', 'err');
    var before = c.q.length;
    DB.saved.forEach(function(s){ var ns = Object.keys(s.sig || {}).filter(function(k){ return s.sig[k]; }).length; if(ns) gdQueue({ k:'s:' + s.id + ':' + ns, kind:'saved', id:s.id }, true); });
    (REQ.list || []).forEach(function(r){ if(r.status === 'signed') gdQueue({ k:'r:' + r.id, kind:'req', id:r.id }, true); });
    toast('أُضيفت ' + (c.q.length - before) + ' نسخة إلى قائمة الرفع'); $('#gdSt', m).innerHTML = gdStatus(); var b = $('#dxGd'); if(b) b.innerHTML = 'Google Drive' + gdBadge();
  };
  $('#gdCon', m).onclick = function(){
    keep(); if(!c.on){ c.on = true; $('#gdOn', m).checked = true; save(); }
    var b = this; b.disabled = true;
    gdAuth().then(function(){ $('#gdSt', m).innerHTML = gdStatus(); b.textContent = 'جاري الرفع…'; return gdFlush(); })
      .catch(function(e){ GD.err = e.message; toast(e.message, 'err'); })
      .then(function(){ b.disabled = false; b.textContent = 'ربط Google Drive ورفع المعلّق'; $('#gdSt', m).innerHTML = gdStatus(); });
  };
}

/* ---------- upload / backup / help ---------- */
var OK_TAG = /^(P|H[1-6]|TABLE|THEAD|TBODY|TFOOT|TR|TD|TH|UL|OL|LI|B|STRONG|I|EM|U|BR|HR|IMG|SPAN|DIV|SUP|SUB|COL|COLGROUP|CAPTION)$/;
function clean(node){
  $$('script,style,link,meta,iframe,object,embed,form,input,button,textarea,select,svg,canvas', node).forEach(function(e){ e.remove(); });
  $$('*', node).slice().reverse().forEach(function(e){
    if(!OK_TAG.test(e.tagName)){ while(e.firstChild) e.parentNode.insertBefore(e.firstChild, e); e.remove(); return; }
    var keepA = e.tagName === 'IMG' ? { src:1, width:1, height:1 } : (e.tagName === 'TD' || e.tagName === 'TH' ? { colspan:1, rowspan:1, 'data-v':1 } : { 'data-v':1, 'data-t':1, 'data-role':1, contenteditable:1 });
    var al = /text-align:\s*(right|left|center|justify)/i.exec(e.getAttribute('style') || '');
    Array.prototype.slice.call(e.attributes).forEach(function(a){ if(!keepA[a.name] && a.name !== 'class') e.removeAttribute(a.name); });
    var cl = e.getAttribute('class') || ''; if(!/^(v|sig|cb|t|sr|stamp|vv|l|bar|ttl|sub)( |$)/.test(cl)) e.removeAttribute('class');
    if(al) e.setAttribute('style', 'text-align:' + al[1].toLowerCase());
    if(e.tagName === 'IMG' && !/^data:image\//i.test(e.getAttribute('src') || '')) e.remove();
  });
}
function dotsToVars(root){
  var n = 0, w, list = [], t;
  $$('td,th', root).forEach(function(td){
    var tx = td.textContent.replace(/\u00A0/g, ' ');
    if(!/^[\s.…_·]{3,}$/.test(tx) || $('.v', td)) return;
    var pv = td.previousElementSibling, lb = pv ? pv.textContent.replace(/\s+/g, ' ').replace(/[:：.…_·\s]+$/, '').trim() : '';
    if(!lb || lb.length > 34) lb = 'حقل ' + (++n);
    td.innerHTML = chip(lb);
  });
  w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while((t = w.nextNode())) if(/[.…_·]{5,}|…{2,}/.test(t.nodeValue) && !(t.parentNode.closest && t.parentNode.closest('.v'))) list.push(t);
  list.forEach(function(tn){
    var s = tn.nodeValue.replace(/…/g, '...'), h = s.replace(/([\u0600-\u06FFA-Za-z][^:：\n]{0,34}?)\s*([:：])\s*[.…_·\s]{5,}/g, function(_, l, c){ l = l.trim(); return esc(l) + c + ' ' + chip(l); });
    h = h.replace(/(?:^|[^"=>])([.…_·]{6,})/g, function(m, d){ return m.replace(d, chip('حقل ' + (++n))); });
    if(h === esc(s)) return;
    var sp = document.createElement('span'); sp.innerHTML = h; tn.parentNode.replaceChild(sp, tn); while(sp.firstChild) sp.parentNode.insertBefore(sp.firstChild, sp); sp.remove();
  });
}
function addCustom(name, html, dir){
  var id = uid(); DB.custom[id] = { id:id, cat:(CATS[ST.cat] ? ST.cat : 'mine'), t:name, en:'', dir:dir || 'rtl', html:html }; save(); return id;
}
function uploadDlg(){
  var m = modal('رفع قالب جديد', '<label class="file-drop" id="dxDrop"><input type="file" id="dxFile" accept=".docx,.html,.htm,.json" hidden>اسحب الملف هنا أو اضغط للاختيار<br><small>Word (.docx) · HTML · نسخة احتياطية (.json)</small></label>' +
    '<div class="dx-f"><label>اسم القالب</label><input id="dxUn" placeholder="يؤخذ من اسم الملف"></div><div class="dx-f"><label>اتجاه النص</label><select id="dxUd"><option value="rtl">عربي (يمين ← يسار)</option><option value="ltr">English (LTR)</option></select></div><label class="dx-sv"><input type="checkbox" id="dxUv" checked> تحويل الخانات النقطية (….. أو _____) تلقائيًا إلى متغيّرات</label><div id="dxUm"></div>');
  var fi = $('#dxFile', m), dr = $('#dxDrop', m);
  ['dragover', 'dragenter'].forEach(function(n){ dr.addEventListener(n, function(e){ e.preventDefault(); dr.classList.add('on'); }); });
  ['dragleave', 'drop'].forEach(function(n){ dr.addEventListener(n, function(e){ e.preventDefault(); dr.classList.remove('on'); }); });
  dr.addEventListener('drop', function(e){ if(e.dataTransfer.files[0]) go(e.dataTransfer.files[0]); });
  fi.onchange = function(){ if(fi.files[0]) go(fi.files[0]); };
  function msg(h, c){ $('#dxUm', m).innerHTML = '<div class="status ' + (c || 'info') + '">' + h + '</div>'; }
  function done(html, file){
    var d = document.createElement('div'); d.innerHTML = html; clean(d); $$('table', d).forEach(function(t){ t.className = 't'; });
    if($('#dxUv', m).checked) dotsToVars(d);
    var nm = $('#dxUn', m).value.trim() || file.name.replace(/\.[^.]+$/, ''), id = addCustom(nm, d.innerHTML, $('#dxUd', m).value);
    m.close(); toast('تم رفع القالب — عدّله وأدرج المتغيّرات ثم احفظه'); openTpl(id, 'edit');
  }
  function go(f){
    var ext = (f.name.split('.').pop() || '').toLowerCase();
    if(ext === 'json'){ var r = new FileReader(); r.onload = function(){ importBk(r.result, true); m.close(); }; r.readAsText(f); return; }
    if(ext === 'doc'){ return msg('صيغة .doc القديمة غير مدعومة. افتح الملف في Word واحفظه بصيغة .docx ثم ارفعه.', 'error'); }
    if(ext === 'html' || ext === 'htm'){ var r2 = new FileReader(); r2.onload = function(){ var p = new DOMParser().parseFromString(r2.result, 'text/html'); done(p.body.innerHTML, f); }; r2.readAsText(f); return; }
    if(ext !== 'docx') return msg('الصيغ المدعومة: ‎.docx ‎.html ‎.json', 'error');
    msg('جاري التحويل…');
    Promise.all([loadScript('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js'), f.arrayBuffer()]).then(function(r){ return window.mammoth.convertToHtml({ arrayBuffer:r[1] }); })
      .then(function(res){ done(res.value, f); }).catch(function(e){ msg('تعذّر تحويل الملف: ' + esc(e && e.message ? e.message : e), 'error'); });
  }
}
function backupDlg(){
  var m = modal('نسخة احتياطية', '<p class="dx-h">تشمل: تعديلاتك على القوالب، القوالب المرفوعة، مكتبة التواقيع، والنسخ المحفوظة. استخدمها لنقل عملك إلى متصفح أو جهاز آخر.</p><div class="btn-row"><button class="btn sm" id="dxBe">تصدير نسخة (JSON)</button><label class="btn ghost sm" style="cursor:pointer">استيراد نسخة<input type="file" id="dxBi" accept=".json" hidden></label></div><div id="dxBm"></div>');
  $('#dxBe', m).onclick = function(){ download('dentera-documents-backup-' + today() + '.json', new Blob([JSON.stringify({ app:'dentera-docs', v:1, over:DB.over, custom:DB.custom, dirs:DB.dirs || {}, arNames:DB.arNames || {}, sigs:DB.sigs, saved:DB.saved })], { type:'application/json' })); };
  $('#dxBi', m).onchange = function(e){ var f = e.target.files[0]; if(!f) return; var r = new FileReader(); r.onload = function(){ importBk(r.result); m.close(); }; r.readAsText(f); };
}
function importBk(txt){
  try{
    var j = JSON.parse(txt); if(j.app !== 'dentera-docs') throw new Error('x');
    Object.keys(j.over || {}).forEach(function(k){ DB.over[k] = j.over[k]; }); Object.keys(j.custom || {}).forEach(function(k){ DB.custom[k] = j.custom[k]; });
    DB.dirs = Object.assign(DB.dirs || {}, j.dirs || {}); DB.arNames = Object.assign(DB.arNames || {}, j.arNames || {});
    [['sigs'], ['saved']].forEach(function(p){ var k = p[0], have = {}; DB[k].forEach(function(x){ have[x.id] = 1; }); (j[k] || []).forEach(function(x){ if(!have[x.id]) DB[k].push(x); }); });
    if(save()){ toast('تم استيراد النسخة الاحتياطية'); render(); }
  }catch(e){ toast('الملف ليس نسخة احتياطية صالحة', 'err'); }
}
function helpDlg(){
  modal('دليل الاستخدام', '<div class="dx-guide"><div><b>1</b><h5>تعبئة مستند وتحميله</h5><p>اختر المستند ← «تعبئة وتصدير». اختر موظفًا لتعبئة بياناته تلقائيًا أو اكتب الحقول يدويًا، اضغط على مربعات التوقيع لاختيار توقيع محفوظ أو رسمه أو رفعه، ثم حمّل PDF أو Word أو اطبع.</p></div>' +
    '<div><b>2</b><h5>تعديل قالب</h5><p>«تعديل القالب» يفتح المحرر: شريط الأدوات للتنسيق والجداول، «إدراج متغيّر» لإضافة خانات قابلة للتعبئة (تظهر كشرائح زرقاء)، و«مربع توقيع / سطر توقيعات / مربع ختم» بعد اختيار الدور. لا تنس «حفظ القالب».</p></div>' +
    '<div><b>3</b><h5>رفع قالب جديد</h5><p>«رفع قالب (Word / HTML)» يحوّل ملف Word إلى قالب قابل للتعديل، ويحوّل الخانات النقطية إلى متغيّرات. بعد الرفع أدرج بقية المتغيّرات والتواقيع ثم احفظ.</p></div>' +
    '<div><b>4</b><h5>التواقيع والأختام</h5><p>«التواقيع والأختام»: في تبويب التواقيع ارسم التوقيع أو ارفع صورته واختر الدور (مثل المدير العام). وفي تبويب الأختام ارفع صورة الختم (تُزال الخلفية البيضاء تلقائيًا). فعّل «تلقائي» ليُوضع في كل مستند جديد. ولإضافة ختم لمستند لا يحتوي مربع ختم اضغط «إضافة مربع ختم لهذا المستند». التواريخ تُختار من التقويم (ميلادي أو هجري) بالضغط على خانة التاريخ.</p></div>' +
    '<div><b>5</b><h5>إرسال مستند للتوقيع عن بُعد</h5><p>من «تعبئة وتصدير» اضغط «إرسال للتوقيع»، واختر خانة المستلم (يوقّع عن نفسه فقط)، واكتب رقم واتساب إن أردت. ينشأ رابط آمن مؤقت: انسخه أو أرسله عبر واتساب مباشرة. عند توقيعه يظهر في تبويب «طلبات التوقيع»؛ افتح «النسخة الموقّعة» وأكمل توقيعات الاعتماد والختم.</p></div>' +
    '<div><b>6</b><h5>أين تُحفظ بياناتي؟</h5><p>في هذا المتصفح فقط. استخدم «نسخة احتياطية» للنقل بين الأجهزة أو للاحتفاظ بنسخة آمنة.</p></div></div>', true);
}

/* ---------- commands from the SHAMIND assistant: open a document, fill it for an employee, export it ---------- */
window.DOCS_API = {
  list: function(){ if(!ORDER.length) reg(); load(); return allIds().map(function(id){ var t = getTpl(id); return { id:id, t:t.t, en:t.en || '', cat:catOf(id) }; }); },
  soon: function(){ return SOON; },
  emps: function(){ return empList(); },
  current: function(){ return ST.cur && getTpl(ST.cur) ? { id:ST.cur, t:getTpl(ST.cur).t, mode:ST.mode, emp:ST.emp } : null; },
  /* o: { emp: employee record or name, today: true to date every empty date field today } */
  open: function(id, o){
    o = o || {}; if(!getTpl(id)) return null;
    if(SITE && SITE.goTab){ try{ SITE.goTab('docs'); }catch(e){} }
    openTpl(id, 'fill');
    var m = o.emp;
    if(m && typeof m === 'string'){ var k = nmKey(m); m = empList().filter(function(e){ return nmKey(e.name) === k; })[0] || null; }
    if(m){ fillFromEmp(m); ST.emp = m.name + ' — ' + (m.employee_id || ''); }
    var vs = uniqueVars();
    if(o.today) vs.forEach(function(x){ if(isD(x.t) && !ST.vals[x.n]) ST.vals[x.n] = today() + (DB.cal === 'h' ? '@h' : ''); });
    renderWS();
    return { t:getTpl(id).t, emp:m ? m.name : '', vars:vs.length, filled:vs.filter(function(x){ return ST.vals[x.n]; }).length, missing:vs.filter(function(x){ return !ST.vals[x.n]; }).map(function(x){ return x.n; }) };
  },
  /* the ID card builder, filled from an employee record when one is given */
  card: function(emp){
    if(SITE && SITE.goTab){ try{ SITE.goTab('docs'); }catch(e){} }
    if(emp && typeof emp === 'string'){ var k = nmKey(emp); emp = empList().filter(function(e){ return nmKey(e.name) === k; })[0] || null; }
    ST.cur = null; ST.tab = 'lib'; ST.q = ''; ST.cat = 'card'; ST.cardEmp = emp || null; render();
    return !!window.IDCARD;
  },
  cardOpen: function(){ return ST.cat === 'card' && ST.tab === 'lib' && !ST.cur && !!$('#dxCard'); },
  act: function(a){
    if(!ST.cur || ST.mode !== 'fill') return false;
    if(a === 'pdf') exportPdf(); else if(a === 'word') exportWord(ST.cur, false); else if(a === 'print') printDoc(); else if(a === 'save') saveInstance(); else if(a === 'send') sendDlg(); else return false;
    return true;
  }
};
/* ---------- boot ---------- */
function init(){
  if(!window.__SITE__ || !window.__SITE__.RENDERERS) return false;
  SITE = window.__SITE__; load(); reg(); document.addEventListener('selectionchange', selCh);
  SITE.RENDERERS.docs = function(){ ST.cur = ST.cur && getTpl(ST.cur) ? ST.cur : null; render(); };
  if(SITE.state && SITE.state.tab === 'docs' && SITE.goTab) try{ SITE.goTab('docs', true); }catch(e){}
  return true;
}
var tries = 0; (function t(){ if(init() || ++tries > 60) return; setTimeout(t, 150); })();
})();
