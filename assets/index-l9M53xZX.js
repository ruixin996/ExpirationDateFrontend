(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))a(d);new MutationObserver(d=>{for(const r of d)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function e(d){const r={};return d.integrity&&(r.integrity=d.integrity),d.referrerPolicy&&(r.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?r.credentials="include":d.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(d){if(d.ep)return;d.ep=!0;const r=e(d);fetch(d.href,r)}})();const J="http://106.12.24.108/api";async function f(n,t={}){const e=await fetch(`${J}${n}`,{headers:{"Content-Type":"application/json",...t.headers},...t}),a=await e.text();if(!e.ok)throw new Error(a||`请求失败 ${e.status}`);return a?JSON.parse(a):null}function P(n){return n==null||n===void 0?"-":n>=365?Math.floor(n/365)+"年":n>=30?Math.floor(n/30)+"个月":n+"天"}function Q(n,t,e){return[...n].sort((d,r)=>{let s="",u="";if(t==="sku")s=(d.sku||"").toLowerCase(),u=(r.sku||"").toLowerCase();else if(t==="name")s=(d.name||"").toLowerCase(),u=(r.name||"").toLowerCase();else if(t==="category")s=(d.category||"").toLowerCase(),u=(r.category||"").toLowerCase();else if(t==="shelf_life")return s=d.default_shelf_life_days??-1,u=r.default_shelf_life_days??-1,e?s-u:u-s;return s<u?e?-1:1:s>u?e?1:-1:0}).map(d=>`
    <tr class="list-row" data-id="${d.id}">
      <td>${h(d.sku||"-")}</td>
      <td>${h(d.name)}</td>
      <td>${h(d.category||"-")}</td>
      <td>${P(d.default_shelf_life_days)}</td>
      <td>
        <button class="btn btn-sm" data-action="batches" data-id="${d.id}">批次</button>
        <button class="btn btn-sm btn-danger" data-action="delete" data-id="${d.id}">删除</button>
      </td>
    </tr>
  `).join("")}function h(n){if(!n)return"";const t=document.createElement("div");return t.textContent=n,t.innerHTML}function q(){const n=localStorage.getItem("expiringReminderDays"),t=parseInt(n||"8",10);return!Number.isFinite(t)||t<1||t>365?8:t}function M(n){if(!n)return null;const t=new Date(String(n).slice(0,10)+"T00:00:00");return Number.isNaN(t.getTime())?null:t}function G(n){const t=n.getFullYear(),e=String(n.getMonth()+1).padStart(2,"0"),a=String(n.getDate()).padStart(2,"0");return`${t}-${e}-${a}`}function O(n,t){const e=M(n),a=M(t);if(!e||!a)return null;const d=a.getTime()-e.getTime();return Math.round(d/864e5)}function D(n,t){const e=M(n);return e?(e.setDate(e.getDate()+(parseInt(t,10)||0)),G(e)):null}function Y(n){const t=new Date().toISOString().slice(0,10),e=n==null?void 0:n.expiration_date,a=q();if(!e)return"normal";if(e<t)return"expired";const d=O(t,e);return d!=null&&d<=a?"expiring":"normal"}function B(n){const t=document.getElementById("product-error");t&&(t.textContent=n,t.classList.toggle("hidden",!n))}function V(n,t){return new Date().toISOString().slice(0,10),n.map(e=>{let a="";const d=Y(e);return d==="expired"?a="expired":d==="expiring"&&(a="expiring"),`
      <div class="list-item ${a}" data-id="${e.id}">
        <div class="info">
          <strong>${h(e.batch_code||"无批次号")}</strong>
          <div style="font-size:0.85rem;color:var(--text-muted)">
            生产: ${e.production_date} · 过期: ${e.expiration_date} · 数量: ${e.quantity}
          </div>
        </div>
        <div class="actions">
          <button class="btn btn-sm btn-danger" data-action="delete-batch" data-id="${e.id}">删除</button>
        </div>
      </div>
    `}).join("")}function W(n,t,e){let a=n;if(t&&t.trim()){const r=t.trim().toLowerCase();a=a.filter(s=>(s.batch_code||"").toLowerCase().includes(r)||(s.product_name||"").toLowerCase().includes(r)||(s.product_sku||"").toLowerCase().includes(r))}const d=new Date().toISOString().slice(0,10);if(e==="expired")a=a.filter(r=>r.expiration_date<d);else if(e==="expiring"){const r=D(d,q());r&&(a=a.filter(s=>s.expiration_date>=d&&s.expiration_date<=r))}else if(e==="normal"){const r=D(d,q());r?a=a.filter(s=>s.expiration_date>=d&&s.expiration_date>r):a=a.filter(s=>s.expiration_date>=d)}return a}function X(n,t,e){const a=[...n],d=(r,s)=>{let u=r[t],p=s[t];return t==="product"&&(u=(r.product_name||"")+(r.product_sku||""),p=(s.product_name||"")+(s.product_sku||"")),u==null&&(u=""),p==null&&(p=""),u<p?e?-1:1:u>p?e?1:-1:0};return a.sort(d),a}function Z(n,t){return n.map(e=>{const a=Y(e),d=a==="expired"?"expired":a==="expiring"?"expiring":"",r=t===e.id,s=P(e.product_shelf_life_days),u=a==="expired"?"过期":a==="expiring"?"即将过期":"正常",p=new Date().toISOString().slice(0,10),y=e.expiration_date?O(p,e.expiration_date):null;return`
      <tr class="batch-row ${d}" data-id="${e.id}">
        <td>${h(e.batch_code||"-")}</td>
        <td>${h(e.product_name||"-")}</td>
        <td>${e.production_date||"-"}</td>
        <td>${e.expiration_date||"-"}</td>
        <td>${y??"-"}</td>
        <td><span class="status-badge ${a}">${u}</span></td>
        <td>${e.quantity??"-"}</td>
        <td><button class="btn btn-sm" data-action="edit-batch-mgmt" data-id="${e.id}">编辑</button></td>
        <td><button class="btn btn-sm btn-danger" data-action="delete-batch-mgmt" data-id="${e.id}">删除</button></td>
      </tr>
      ${r?`
      <tr class="inline-edit-row" data-id="${e.id}">
        <td colspan="9">
          <div class="inline-edit-form">
            <div class="product-info-readonly" style="margin-bottom:0.75rem">
              <div class="form-row"><label>商品</label><div class="readonly-value">${h(e.product_name||"-")}</div></div>
              <div class="form-row"><label>类别</label><div class="readonly-value">${h(e.product_category||"-")}</div></div>
              <div class="form-row"><label>保质期</label><div class="readonly-value">${s}</div></div>
            </div>
            <form class="inline-edit-batch-form" data-id="${e.id}">
              <input type="hidden" name="expiration_date" value="${e.expiration_date}" />
              <input type="hidden" name="__orig_production_date" value="${e.production_date}" />
              <input type="hidden" name="__orig_expiration_date" value="${e.expiration_date}" />
              <input type="hidden" name="location" value="${h(e.location||"")}" />
              <div class="form-row form-row-inline">
                <div class="field">
                  <label>生产日期 *</label>
                  <input class="input-date-fixed" name="production_date" type="date" value="${e.production_date}" required />
                </div>
                <div class="field">
                  <label>数量（可选）</label>
                  <input class="input-number-fixed" name="quantity" type="number" min="0" step="1" value="${e.quantity??""}" placeholder="留空则不修改" />
                </div>
              </div>
              <div class="form-row">
                <button type="submit" class="btn btn-primary btn-sm">保存</button>
                <button type="button" class="btn btn-sm" data-action="cancel-edit-batch-mgmt" data-id="${e.id}">取消</button>
              </div>
            </form>
          </div>
        </td>
      </tr>
      `:""}
    `}).join("")}function tt(n){const t=new Date().toISOString().slice(0,10);return n.map(e=>`
      <div class="list-item ${e.expiration_date<t?"expired":"expiring"}">
        <div class="info">
          <strong>${h(e.product_name||"")}</strong>
          <div style="font-size:0.85rem;color:var(--text-muted)">
            ${e.batch_code?`批次: ${h(e.batch_code)} · `:""}
            过期: ${e.expiration_date} · 数量: ${e.quantity}
          </div>
        </div>
      </div>
    `).join("")}function et(n){return!n||!n.length?'<tr><td colspan="4" style="padding:1rem;color:var(--text-muted);text-align:center">暂无操作日志</td></tr>':n.map(t=>`
    <tr>
      <td>${h(t.created_at||"")}</td>
      <td>${h(t.action||"")}</td>
      <td>${h(t.entity_type||"")}${t.entity_id!=null?" #"+t.entity_id:""}</td>
      <td><code style="font-size:0.8rem;white-space:pre-wrap">${h(t.detail||"")}</code></td>
    </tr>
  `).join("")}let j=[],I="name",w=!0;function nt(n,t){if(!t||!t.trim())return n;const e=t.trim().toLowerCase();return n.filter(a=>(a.sku||"").toLowerCase().includes(e)||(a.name||"").toLowerCase().includes(e)||(a.category||"").toLowerCase().includes(e))}function k(){var a;const n=((a=document.getElementById("product-search"))==null?void 0:a.value)||"",t=nt(j,n),e=document.getElementById("product-list-body");e&&(e.innerHTML=t.length?Q(t,I,w):'<tr><td colspan="5" style="padding:1rem;color:var(--text-muted);text-align:center">暂无商品或未匹配</td></tr>',document.querySelectorAll("#product-sort-headers th.sortable").forEach(d=>{const r=d.dataset.sort;d.textContent={sku:"SKU",name:"名称",category:"类别",shelf_life:"保质期"}[r],I===r&&(d.textContent+=w?" ▲":" ▼")}))}async function S(){j=await f("/products"),k()}async function F(){var e;const n=parseInt(((e=document.getElementById("expiring-days"))==null?void 0:e.value)||"8",10)||8,t=await f("/batches/expiring?days="+n);document.getElementById("expiring-list").innerHTML=t.length?tt(t):'<p style="padding:1rem;color:var(--text-muted)">未来'+n+"天内无即将过期批次</p>"}async function at(){const n=await f("/logs"),t=document.getElementById("logs-body");t&&(t.innerHTML=et(n))}async function $(n){const t=await f(`/products/${n}/batches`),a=(await f("/products")).find(d=>d.id==n);document.getElementById("batch-list").innerHTML=V(t,a==null?void 0:a.name),document.getElementById("batch-product-name").textContent=(a==null?void 0:a.name)||"批次列表",document.getElementById("batch-product-id").value=n,document.getElementById("view-products").classList.add("hidden"),document.getElementById("view-batches").classList.remove("hidden")}function dt(){document.getElementById("view-batches").classList.add("hidden"),document.getElementById("view-products").classList.remove("hidden")}let C=null,E=null,z=[],L="batch_code",_=!0;function x(){var r,s;const n=((r=document.getElementById("batch-mgmt-search"))==null?void 0:r.value)||"",t=((s=document.getElementById("batch-mgmt-status"))==null?void 0:s.value)||"",e=W(z,n,t),a=X(e,L,_),d=document.getElementById("batch-mgmt-list-body");d&&(d.innerHTML=a.length?Z(a,E):'<tr><td colspan="9" style="padding:1rem;color:var(--text-muted);text-align:center">暂无批次或未匹配</td></tr>',document.querySelectorAll("#batch-sort-headers th.sortable").forEach(u=>{const p=u.dataset.sort,y={batch_code:"批次号",product:"商品",production_date:"生产日期",expiration_date:"有效期"};u.textContent=y[p]||p,L===p&&(u.textContent+=_?" ▲":" ▼")}))}async function b(n){z=await f("/batches"),n||(E=null),x(),document.getElementById("batch-mgmt-product-info").classList.add("hidden"),document.getElementById("batch-mgmt-form").classList.add("hidden"),document.getElementById("batch-mgmt-sku").value="",document.getElementById("batch-mgmt-product-id").value="",C=null}async function A(){const n=(document.getElementById("batch-mgmt-sku").value||"").trim();if(!n){H("请输入 SKU");return}try{const t=await f("/products/by-sku/"+encodeURIComponent(n));C=t,document.getElementById("batch-mgmt-product-id").value=t.id,document.getElementById("bm-sku").textContent=t.sku||"-",document.getElementById("bm-name").textContent=t.name||"-",document.getElementById("bm-category").textContent=t.category||"-",document.getElementById("bm-shelf-life").textContent=P(t.default_shelf_life_days),document.getElementById("batch-mgmt-product-info").classList.remove("hidden"),document.getElementById("batch-mgmt-form").classList.remove("hidden"),document.getElementById("batch-mgmt-form").reset(),v("")}catch(t){H(t.message||"未找到该 SKU"),document.getElementById("batch-mgmt-product-info").classList.add("hidden"),document.getElementById("batch-mgmt-form").classList.add("hidden"),C=null}}function H(n){const t=document.getElementById("query-fail-modal");t&&(t.querySelector(".modal-msg").textContent=n,t.classList.remove("hidden"))}function R(){var n;(n=document.getElementById("query-fail-modal"))==null||n.classList.add("hidden")}function v(n){const t=document.getElementById("batch-mgmt-error");t&&(t.textContent=n,t.classList.toggle("hidden",!n))}function it(){var d,r,s,u,p,y;const n=document.getElementById("app");n.innerHTML=`
    <header>
      <h1>保质期管理</h1>
      <nav>
        <button class="active" data-tab="products">商品</button>
        <button data-tab="batches">批次管理</button>
        <button data-tab="expiring">即将过期</button>
        <button data-tab="logs">操作日志</button>
      </nav>
    </header>

    <div id="view-products">
      <div class="card">
        <h2>添加商品</h2>
        <div id="product-error" class="error-msg hidden"></div>
        <form id="product-form">
          <div class="form-row">
            <label>SKU *</label>
            <input name="sku" required placeholder="商品唯一编码" />
          </div>
          <div class="form-row">
            <label>名称 *</label>
            <input name="name" required placeholder="商品名称" />
          </div>
          <div class="form-row">
            <label>类别</label>
            <input name="category" placeholder="如：饮料" />
          </div>
          <div class="form-row">
            <label>保质期</label>
            <div class="shelf-life-row">
              <input name="shelf_life_value" type="number" min="0" placeholder="如：180" />
              <select name="shelf_life_unit">
                <option value="day">天</option>
                <option value="month">月</option>
                <option value="year">年</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary">添加</button>
        </form>
      </div>
      <div class="card">
        <h2>商品列表</h2>
        <div class="list-toolbar">
          <input type="search" id="product-search" placeholder="搜索 SKU / 名称 / 类别" class="search-input" />
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr id="product-sort-headers">
                <th class="sortable" data-sort="sku">SKU</th>
                <th class="sortable" data-sort="name">名称</th>
                <th class="sortable" data-sort="category">类别</th>
                <th class="sortable" data-sort="shelf_life">保质期</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody id="product-list-body"></tbody>
          </table>
        </div>
      </div>
    </div>

    <div id="view-batches-mgmt" class="hidden">
      <div class="card">
        <h2>添加批次</h2>
        <div id="batch-mgmt-error" class="error-msg hidden"></div>
        <div class="form-row">
          <label>SKU</label>
          <div class="sku-query-row">
            <input id="batch-mgmt-sku" placeholder="输入 SKU 查询商品" />
            <button type="button" class="btn btn-primary" id="batch-mgmt-query-btn">查询</button>
          </div>
        </div>
        <div id="batch-mgmt-product-info" class="product-info-readonly hidden">
          <div class="form-row"><label>SKU</label><div class="readonly-value" id="bm-sku"></div></div>
          <div class="form-row"><label>名称</label><div class="readonly-value" id="bm-name"></div></div>
          <div class="form-row"><label>类别</label><div class="readonly-value" id="bm-category"></div></div>
          <div class="form-row"><label>保质期</label><div class="readonly-value" id="bm-shelf-life"></div></div>
        </div>
        <input type="hidden" id="batch-mgmt-product-id" />
        <form id="batch-mgmt-form" class="hidden">
          <div class="form-row">
            <label>生产日期 *</label>
            <input name="production_date" type="date" required />
          </div>
          <div class="form-row">
            <label>数量（可选）</label>
            <input type="number" name="quantity" min="0" step="1" placeholder="不填默认为 0" style="width:10rem" />
          </div>
          <div class="form-row">
            <label>提前提醒天数（可选）</label>
            <input type="number" name="reminder_days" id="batch-mgmt-reminder-days" value="8" min="1" max="365" style="width:6rem" title="用于「即将过期」查询的默认天数，默认 8 天" />
            <span style="margin-left:0.5rem;color:var(--text-muted);font-size:0.9rem">天</span>
          </div>
          <button type="submit" class="btn btn-primary">添加</button>
        </form>
      </div>
      <div class="card">
        <h2>批次列表</h2>
        <div class="list-toolbar">
          <input type="search" id="batch-mgmt-search" placeholder="搜索批次号 / 商品" class="search-input" />
          <select id="batch-mgmt-status" style="width:auto;min-width:6rem;margin-left:0.5rem">
            <option value="">全部状态</option>
            <option value="normal">正常</option>
            <option value="expiring">即将过期</option>
            <option value="expired">过期</option>
          </select>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr id="batch-sort-headers">
                <th class="sortable" data-sort="batch_code">批次号</th>
                <th class="sortable" data-sort="product">商品</th>
                <th class="sortable" data-sort="production_date">生产日期</th>
                <th class="sortable" data-sort="expiration_date">有效期</th>
                <th>离过期天数</th>
                <th>状态</th>
                <th>数量</th>
                <th>编辑</th>
                <th>删除</th>
              </tr>
            </thead>
            <tbody id="batch-mgmt-list-body"></tbody>
          </table>
        </div>
      </div>
    </div>

    <div id="view-batches" class="hidden">
      <div class="card">
        <h2 id="batch-product-name">批次列表</h2>
        <input type="hidden" id="batch-product-id" />
        <form id="batch-form">
          <div class="form-row">
            <label>生产日期 *</label>
            <input name="production_date" type="date" required />
          </div>
          <div class="form-row">
            <label>数量（可选）</label>
            <input type="number" name="quantity" min="0" step="1" placeholder="不填默认为 0" style="width:10rem" />
          </div>
          <button type="submit" class="btn btn-primary">添加批次</button>
        </form>
      </div>
      <div class="card">
        <div id="batch-list"></div>
      </div>
      <button class="btn" onclick="showProducts()">← 返回商品</button>
    </div>

    <div id="view-expiring" class="hidden">
      <div class="card">
        <h2>即将过期</h2>
        <div class="form-row">
          <label>提前提醒天数</label>
          <input type="number" id="expiring-days" value="8" min="1" max="365" style="width:6rem" title="默认 8 天" />
          <span style="margin-left:0.5rem;color:var(--text-muted);font-size:0.9rem">天</span>
        </div>
        <button type="button" class="btn btn-primary" id="expiring-refresh-btn" style="margin-bottom:1rem">查询</button>
        <div id="expiring-list"></div>
      </div>
    </div>

    <div id="view-logs" class="hidden">
      <div class="card">
        <h2>操作日志</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>时间</th>
                <th>动作</th>
                <th>对象</th>
                <th>详情</th>
              </tr>
            </thead>
            <tbody id="logs-body"></tbody>
          </table>
        </div>
      </div>
    </div>

    <div id="query-fail-modal" class="modal hidden">
      <div class="modal-content">
        <p class="modal-msg"></p>
        <button type="button" class="btn btn-primary" onclick="closeQueryFailModal()">确定</button>
      </div>
    </div>
  `,document.querySelectorAll("nav button").forEach(o=>{o.addEventListener("click",()=>{document.querySelectorAll("nav button").forEach(c=>c.classList.remove("active")),o.classList.add("active");const i=o.dataset.tab;document.getElementById("view-products").classList.add("hidden"),document.getElementById("view-batches-mgmt").classList.add("hidden"),document.getElementById("view-batches").classList.add("hidden"),document.getElementById("view-expiring").classList.add("hidden"),document.getElementById("view-logs").classList.add("hidden"),i==="products"?document.getElementById("view-products").classList.remove("hidden"):i==="batches"?(document.getElementById("view-batches-mgmt").classList.remove("hidden"),b()):i==="expiring"?(document.getElementById("view-expiring").classList.remove("hidden"),F()):i==="logs"&&(document.getElementById("view-logs").classList.remove("hidden"),at())})}),(d=document.getElementById("expiring-refresh-btn"))==null||d.addEventListener("click",F),document.getElementById("product-form").addEventListener("submit",async o=>{o.preventDefault();try{const i=new FormData(o.target),c=parseInt(i.get("shelf_life_value"),10),l=i.get("shelf_life_unit");let m=null;c>0&&(l==="day"?m=c:l==="month"?m=c*30:l==="year"&&(m=c*365));const g=(i.get("sku")||"").trim();if(!g){B("SKU 不能为空");return}await f("/products",{method:"POST",body:JSON.stringify({sku:g,name:i.get("name"),category:i.get("category")||null,default_shelf_life_days:m})}),o.target.reset(),S(),B("")}catch(i){B("添加失败："+(i.message||String(i)))}}),(r=document.getElementById("product-search"))==null||r.addEventListener("input",k),n.addEventListener("click",o=>{const i=o.target.closest("th.sortable");if(i){const c=i.dataset.sort;I===c?w=!w:(I=c,w=!0),k()}}),document.getElementById("batch-form").addEventListener("submit",async o=>{o.preventDefault();try{const i=new FormData(o.target),c=parseInt(document.getElementById("batch-product-id").value,10);await f("/batches",{method:"POST",body:JSON.stringify({product_id:c,production_date:i.get("production_date"),quantity:(()=>{const l=(i.get("quantity")??"").toString().trim();return l===""?null:Math.max(0,parseInt(l,10)||0)})()})}),o.target.reset(),$(c)}catch(i){alert("添加失败："+(i.message||i))}}),document.getElementById("batch-mgmt-query-btn").addEventListener("click",A),(s=document.getElementById("batch-mgmt-search"))==null||s.addEventListener("input",x),(u=document.getElementById("batch-mgmt-status"))==null||u.addEventListener("change",x),document.querySelectorAll("#batch-sort-headers th.sortable").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.sort;L===i?_=!_:(L=i,_=!0),x()})}),document.getElementById("batch-mgmt-sku").addEventListener("keypress",o=>{o.key==="Enter"&&(o.preventDefault(),A())});const t="expiringReminderDays";function e(o){const i=Math.max(1,Math.min(365,parseInt(o,10)||8)),c=document.getElementById("batch-mgmt-reminder-days"),l=document.getElementById("expiring-days");c&&(c.value=i),l&&(l.value=i),localStorage.setItem(t,String(i))}const a=localStorage.getItem(t);if(a){const o=parseInt(a,10);if(o>=1&&o<=365){const i=document.getElementById("batch-mgmt-reminder-days"),c=document.getElementById("expiring-days");i&&(i.value=o),c&&(c.value=o)}}(p=document.getElementById("batch-mgmt-reminder-days"))==null||p.addEventListener("change",function(){e(this.value)}),document.getElementById("batch-mgmt-form").addEventListener("submit",async o=>{o.preventDefault();try{const i=new FormData(o.target),c=parseInt(document.getElementById("batch-mgmt-product-id").value,10);if(!c){v("请先输入 SKU 查询商品");return}const l=i.get("reminder_days");l&&e(l),await f("/batches",{method:"POST",body:JSON.stringify({product_id:c,production_date:i.get("production_date"),quantity:(()=>{const g=(i.get("quantity")??"").toString().trim();return g===""?null:Math.max(0,parseInt(g,10)||0)})()})}),o.target.reset();const m=document.getElementById("batch-mgmt-reminder-days");m&&(m.value=localStorage.getItem(t)||8),b(),v("")}catch(i){v("添加失败："+(i.message||String(i)))}}),n.addEventListener("click",async o=>{const i=o.target.closest("[data-action]");if(!i)return;const c=i.dataset.action,l=parseInt(i.dataset.id,10);if(c==="batches")$(l);else if(c==="delete"){if(confirm("确定删除该商品？"))try{await f(`/products/${l}`,{method:"DELETE"}),S()}catch(m){alert(m&&m.message?m.message:"删除失败："+String(m))}}else c==="delete-batch"?confirm("确定删除该批次？")&&(await f(`/batches/${l}`,{method:"DELETE"}),$(document.getElementById("batch-product-id").value)):c==="delete-batch-mgmt"?confirm("确定删除该批次？")&&(await f(`/batches/${l}`,{method:"DELETE"}),b()):c==="edit-batch-mgmt"?(E=E===l?null:l,b(!0)):c==="cancel-edit-batch-mgmt"&&(E=null,b(!0))}),n.addEventListener("change",o=>{var K,U;const i=o.target;if(!i||i.name!=="production_date")return;const c=i.closest("form.inline-edit-batch-form");if(!c)return;const l=(K=c.querySelector('input[name="__orig_production_date"]'))==null?void 0:K.value,m=(U=c.querySelector('input[name="__orig_expiration_date"]'))==null?void 0:U.value,g=c.querySelector('input[name="expiration_date"]');if(!l||!m||!g)return;const T=O(l,m);if(T==null)return;const N=D(i.value,T);N&&(g.value=N)}),n.addEventListener("submit",async o=>{const i=o.target.closest("form.inline-edit-batch-form");if(!i)return;o.preventDefault();const c=parseInt(i.dataset.id,10);try{const l=new FormData(i);await f(`/batches/${c}`,{method:"PUT",body:JSON.stringify({production_date:l.get("production_date"),expiration_date:l.get("expiration_date"),quantity:(()=>{const m=(l.get("quantity")??"").toString().trim();return m===""?null:Math.max(0,parseInt(m,10)||0)})(),location:l.get("location")||null})}),E=null,b(),v("")}catch(l){v("保存失败："+(l.message||String(l)))}}),window.showProducts=dt,window.closeQueryFailModal=R,window.showBatchMgmtError=v,(y=document.getElementById("query-fail-modal"))==null||y.addEventListener("click",o=>{o.target.id==="query-fail-modal"&&R()}),S()}document.addEventListener("DOMContentLoaded",it);
