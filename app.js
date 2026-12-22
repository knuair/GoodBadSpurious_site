(() => {
  'use strict';
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function activateTab(tab, focus = false) {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); activateTab(tabs[next], true); }
    });
  });

  const dialog = document.getElementById('figure-dialog');
  const dialogImage = document.getElementById('dialog-image');
  let figureTrigger = null;
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    figureTrigger = button;
    dialogImage.src = button.dataset.zoom;
    dialogImage.alt = button.querySelector('img').alt;
    document.getElementById('dialog-title').textContent = 'Paper figure';
    document.getElementById('dialog-caption').textContent = button.dataset.caption;
    dialog.showModal();
    document.body.classList.add('modal-open');
  }));
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); figureTrigger?.focus(); });

  const data = RESULTS_DATA;
  const baseline = data.rows[0];
  const interventions = data.rows.slice(1);
  const select = document.getElementById('class-select');
  const signed = value => value === 0 ? '0.0' : `${value > 0 ? '+' : '−'}${Math.abs(value).toFixed(1)}`;
  select.innerHTML = data.columns.map((label, index) => `<option value="${index}">${escapeHTML(index === 0 ? 'All classes' : label)}</option>`).join('');
  function renderResults() {
    const index = Number(select.value);
    const category = index === 0 ? 'All classes' : data.columns[index];
    document.getElementById('baseline-auc').innerHTML = `${baseline.values[index].toFixed(1)}<span>%</span>`;
    document.getElementById('results-chart').innerHTML = interventions.map(row => {
      const value = row.values[index];
      const width = Math.abs(value) / 50 * 100;
      const left = value < 0 ? 50 - width : 50;
      return `<div class="chart-row"><div class="chart-label"><span class="type-tag ${row.type.toLowerCase()}">${escapeHTML(row.type)}</span><span>${escapeHTML(row.label)}<small class="feature-count">${row.feature_count === 1 ? 'Single feature' : `${row.feature_count} features`}</small></span></div><div class="bar-track" role="img" aria-label="${escapeHTML(row.label)}: ${signed(value)} percentage points for ${escapeHTML(category)}"><div class="bar ${value < 0 ? 'negative' : value === 0 ? 'zero' : ''}" style="left:${left}%;width:${width}%"></div></div><span class="bar-value">${signed(value)}</span></div>`;
    }).join('');
    document.getElementById('results-status').textContent = `${category}: baseline frame AUC ${baseline.values[index].toFixed(1)} percent. ${interventions.map(row=>`${row.label}: ${signed(row.values[index])} percentage points`).join('. ')}.`;
  }
  select.addEventListener('change', renderResults);
  renderResults();
  document.getElementById('results-table').innerHTML = `<caption>Baseline: frame AUC (%). Other rows: change in percentage points under ×−10. Source: the paper’s Table 1.</caption><thead><tr><th scope="col">Feature set</th>${data.columns.map(label=>`<th scope="col">${escapeHTML(label)}</th>`).join('')}</tr></thead><tbody>${data.rows.map((row,index)=>`<tr${index===0?' class="baseline-row"':''}><td>${escapeHTML(row.type === 'Baseline' ? 'Baseline AUC (%)' : `${row.type} · ${row.label}`)}</td>${row.values.map(value=>`<td class="${index===0?'':value<0?'delta-negative':value>0?'delta-positive':''}">${index===0?value.toFixed(1):signed(value)}</td>`).join('')}</tr>`).join('')}</tbody>`;

  const copy = document.getElementById('copy-citation');
  copy.addEventListener('click', async () => {
    const content = document.getElementById('bibtex').textContent;
    const status = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText(content);
      copy.querySelector('span').textContent = 'Copied';
      status.textContent = 'Citation copied to clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('bibtex'));
      const selection = window.getSelection();
      selection.removeAllRanges(); selection.addRange(range);
      status.textContent = 'Citation selected. Press Ctrl+C or ⌘C to copy.';
    }
  });
})();
