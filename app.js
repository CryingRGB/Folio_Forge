const KEY = 'ff_min_state';
function esc(text) {

  if (text == null) {
    return "";
  }


  let str = String(text);
  let safeText = "";


  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (char === "&") {
      safeText += "&amp;";
    } else if (char === "<") {
      safeText += "&lt;";
    } else if (char === ">") {
      safeText += "&gt;";
    } else if (char === '"') {
      safeText += "&quot;";
    } else if (char === "'") {
      safeText += "&#39;";
    } else {
      safeText += char;
    }
  }

  return safeText;
}
const getState = () => JSON.parse(localStorage.getItem(KEY) || '{"user":null,"sl":[],"me":null}');
const setState = st => localStorage.setItem(KEY, JSON.stringify(st));

const q = new URLSearchParams(location.search);
let st = getState();

if (q.get('logout')) {
  st.user = null;
  setState(st);
} else if (q.get('demo') === 'student') {
  st.user = { name: 'Ananya Verma', role: 'student', org: 'IIIT Lucknow' };
  st.me = st.me || { name: 'Ananya Verma', head: 'Frontend & UI Developer', org: 'IIIT Lucknow', cat: 'Web', location: 'Lucknow, India', email: 'ananya@iiitl.ac.in', website: '', bio: '', skills: 'HTML, CSS, JavaScript', proj1Title: '', proj1Link: '', proj1Desc: '', proj2Title: '', proj2Link: '', proj2Desc: '', exp: '', edu: 'B.Tech CSE — IIIT Lucknow (2022 – 2026)' };
  setState(st);
} else if (q.get('demo') === 'recruiter') {
  st.user = { name: 'Vikram Nair', role: 'recruiter' };
  setState(st);
}

const page = document.body.dataset.page;
if (page !== 'auth' && !st.user) location.href = 'index.html';
if (page === 'auth' && st.user) location.href = st.user.role === 'student' ? 'me.html' : 'discover.html';

if (st.user) {
  document.body.classList.remove('theme-student', 'theme-recruiter');
  document.body.classList.add(st.user.role === 'student' ? 'theme-student' : 'theme-recruiter');
  const nameBadge = document.getElementById('nav-user-name');
  if (nameBadge) nameBadge.textContent = st.user.name;
}

function fillResumeDOM(data) {
  if (!data) return;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = (val || '').trim(); };
  set('pv-name', data.name);
  set('pv-head', data.head);
  set('pv-contact', [data.org, data.location, data.email, data.website].map(v => (v || '').trim()).filter(Boolean).join(' • '));
  set('pv-bio', data.bio);
  set('pv-exp', data.exp);
  set('pv-edu', data.edu);

  const skillsEl = document.getElementById('pv-skills');
  if (skillsEl) {
    skillsEl.innerHTML = (data.skills || '').split(',').map(s => s.trim()).filter(Boolean)
      .map(s => `<span class="tag">${esc(s)}</span>`).join('');
  }

  const projEl = document.getElementById('pv-projects');
  if (projEl) {
    const items = [
      { t: data.proj1Title, d: data.proj1Desc, l: data.proj1Link },
      { t: data.proj2Title, d: data.proj2Desc, l: data.proj2Link }
    ].filter(p => (p.t || '').trim() || (p.d || '').trim());
    projEl.innerHTML = items.map(p => `
      <div>
        ${p.t ? `<strong>${esc(p.t.trim())}</strong>` : ''}
        ${p.d ? `<p style="margin:4px 0;">${esc(p.d.trim())}</p>` : ''}
        ${p.l ? `<span class="muted" style="font-size:13px;">${esc(p.l.trim())}</span>` : ''}
      </div>
    `).join('');
  }
}

if (page === 'auth') {
  ['login-form', 'signup-form'].forEach(id => {
    document.getElementById(id).onsubmit = e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      const cur = getState();
      const name = (f.name || f.email.split('@')[0]).trim();
      cur.user = { name, role: f.role };
      if (f.role === 'student' && !cur.me) {
        cur.me = { name, org: (f.org || '').trim(), email: f.email.trim(), cat: 'Web' };
      }
      setState(cur);
      location.href = f.role === 'student' ? 'me.html' : 'discover.html';
    };
  });
}

if (page === 'me') {
  const form = document.getElementById('profile-form');
  const saved = st.me || { name: st.user.name, org: st.user.org || '', cat: 'Web' };
  Object.keys(saved).forEach(k => { if (form.elements[k]) form.elements[k].value = saved[k]; });
  fillResumeDOM(saved);

  form.oninput = () => fillResumeDOM(Object.fromEntries(new FormData(form)));
  form.onsubmit = e => {
    e.preventDefault();
    const cur = getState();
    cur.me = Object.fromEntries(new FormData(form));
    setState(cur);
    document.getElementById('save-status').textContent = 'Resume saved!';
  };
  document.getElementById('clear-profile-btn').onclick = () => {
    form.reset();
    form.name.value = st.user.name;
    const cur = getState();
    cur.me = Object.fromEntries(new FormData(form));
    setState(cur);
    fillResumeDOM(cur.me);
  };
}

if (page === 'discover') {
  document.querySelectorAll('[data-sl]').forEach(cb => {
    cb.checked = st.sl.includes(cb.dataset.sl);
    cb.onchange = () => {
      const cur = getState();
      cur.sl = cb.checked ? [...new Set([...cur.sl, cb.dataset.sl])] : cur.sl.filter(x => x !== cb.dataset.sl);
      setState(cur);
    };
  });
  document.getElementById('search-input').oninput = e => {
    const term = e.target.value.trim().toLowerCase();
    document.querySelectorAll('.student-card').forEach(c => {
      c.hidden = Boolean(term && !c.textContent.toLowerCase().includes(term));
    });
  };
}

if (page === 'shortlist') {
  const sync = () => {
    const cur = getState();
    let count = 0;
    document.querySelectorAll('.sl-item').forEach(row => {
      const show = cur.sl.includes(row.dataset.id);
      row.hidden = !show;
      if (show) count++;
    });
    document.getElementById('sl-empty').hidden = count > 0;
  };
  document.querySelectorAll('[data-remove]').forEach(btn => {
    btn.onclick = () => {
      const cur = getState();
      cur.sl = cur.sl.filter(x => x !== btn.dataset.remove);
      setState(cur);
      sync();
    };
  });
  sync();
}

if (page === 'profile') {
  const id = q.get('id') || (st.user.role === 'student' ? 'me' : 'p1');
  const target = document.getElementById('res-' + id) || document.getElementById('res-p1');
  target.hidden = false;
  if (id === 'me') fillResumeDOM(st.me || { name: st.user.name });
}

if (page === 'jobs') {
  const form = document.getElementById('add-opp-form');
  if (form) {
    form.onsubmit = e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const card = document.createElement('article');
      card.className = 'card opp-row opp-card';
      card.dataset.type = d.type;
      card.innerHTML = `
        <div>
          <strong><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.title)} &#8599;</a></strong>
          <div class="muted" style="font-size:13px;">${esc(d.type)} &bull; ${esc(d.org)} &bull; Deadline: ${esc(d.deadline)}</div>
          <div class="tags">${d.tags.split(',').map(t => `<span class="tag">${esc(t.trim())}</span>`).join('')}</div>
        </div>
        <div class="btn-row"><a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">Official Link</a></div>
      `;
      document.getElementById('opp-list').prepend(card);
      form.reset();
    };
  }
}
