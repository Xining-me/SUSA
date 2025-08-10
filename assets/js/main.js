
document.addEventListener('DOMContentLoaded', function(){
  const navLinks = document.querySelectorAll('.nav a');
  const path = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path || (href === 'index.html' && (path === '' || path === 'index.html'))){
      a.style.background = 'linear-gradient(90deg, rgba(11,102,195,0.12), rgba(58,160,255,0.06))';
      a.style.borderColor = 'rgba(11,102,195,0.14)';
    }
  });

  // form local storage handling for register page
  const regForm = document.getElementById('regForm');
  if(regForm){
    const FORM_KEY = 'siaas_regs_v2';
    function load(){ try{ return JSON.parse(localStorage.getItem(FORM_KEY)||'[]')}catch(e){return []} }
    function save(obj){ const a=load(); a.push(obj); localStorage.setItem(FORM_KEY, JSON.stringify(a)); }
    regForm.addEventListener('submit', function(e){
      e.preventDefault();
      const fd = new FormData(regForm); const obj={_ts:new Date().toISOString()};
      fd.forEach((v,k)=>obj[k]=v);
      save(obj);
      const st = document.getElementById('formStatus'); if(st) st.textContent='已保存（本地）。如配置远程提交请在代码中设置 action。';
      regForm.reset();
    });
    const exp = document.getElementById('exportBtn');
    if(exp){ exp.addEventListener('click', function(){
      const arr = load(); if(!arr.length){ alert('无本地报名数据'); return; }
      const keys = Object.keys(arr[0]); const csv = [keys.join(',')].concat(arr.map(r=>keys.map(k=>`"${(r[k]||'').toString().replace(/"/g,'""')}"`).join(','))).join('\n');
      const blob = new Blob([csv],{type:'text/csv'}); const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='registrations.csv'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    })}
  }
});
