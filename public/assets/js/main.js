/* main.js - small frontend interactions. No backend, nothing is stored. */
(function () {
  'use strict';
  var PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="100%" height="100%" fill="#dfe6ef"/><text x="50%" y="50%" text-anchor="middle" fill="#667085" font-family="sans-serif" font-size="22">Image unavailable offline</text></svg>');

  // Broken external images fall back to a neutral placeholder so layouts stay intact.
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (img.tagName === 'IMG' && img.src !== PLACEHOLDER) { img.src = PLACEHOLDER; img.classList.add('img-missing'); }
  }, true);

  function demoAlert(msg) {
    var main = document.querySelector('main');
    if (!main) return;
    var old = main.querySelector('.js-demo-alert');
    if (old) old.remove();
    var box = document.createElement('div');
    box.className = 'alert alert-info alert-dismissible js-demo-alert m-3';
    box.setAttribute('role', 'status');
    box.textContent = msg + ' ';
    var close = document.createElement('button');
    close.type = 'button'; close.className = 'btn-close'; close.setAttribute('data-bs-dismiss', 'alert'); close.setAttribute('aria-label', 'Close');
    box.appendChild(close);
    main.insertBefore(box, main.firstChild);
    box.scrollIntoView({ block: 'nearest' });
  }

  // Form validation (Bootstrap) with optional redirect: data-next, and demo message: data-demo-msg.
  document.querySelectorAll('form.needs-validation').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      form.querySelectorAll('[data-match-field]').forEach(function (inp) {
        var other = form.querySelector('[name="' + inp.dataset.matchField + '"]');
        inp.setCustomValidity(other && inp.value !== other.value ? 'Passwords do not match' : '');
      });
      var method = (form.getAttribute('method') || '').toLowerCase();
      if (!form.checkValidity()) { e.preventDefault(); e.stopPropagation(); form.classList.add('was-validated'); return; }
      form.classList.add('was-validated');
      if (method === 'get' && form.getAttribute('action')) return; // real GET navigation (hotel booking form)
      e.preventDefault();
      var next = form.dataset.next, msg = form.dataset.demoMsg;
      var modal = form.closest('.modal');
      if (modal) bootstrap.Modal.getInstance(modal).hide();
      if (next) { window.location.href = next; return; }
      if (msg) demoAlert(msg);
    });
  });

  // Buttons that only show a demonstration message.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-demo-alert]');
    if (b) demoAlert(b.dataset.demoAlert);
    if (e.target.closest('[data-print]')) window.print();
  });

  // Table search and filters (tables with an id).
  function filterTable(table) {
    var q = (document.querySelector('[data-table-search="#' + table.id + '"]') || {}).value || '';
    q = q.toLowerCase();
    var sel = document.querySelector('[data-table-filter="#' + table.id + '"]');
    var col = sel ? parseInt(sel.dataset.col, 10) : -1, val = sel ? sel.value : '';
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      var ok = tr.textContent.toLowerCase().indexOf(q) > -1;
      if (ok && val && col > -1) ok = tr.cells[col].textContent.trim() === val;
      tr.hidden = !ok;
    });
  }
  document.querySelectorAll('[data-table-search],[data-table-filter]').forEach(function (c) {
    var t = document.querySelector(c.dataset.tableSearch || c.dataset.tableFilter);
    if (t) c.addEventListener(c.tagName === 'SELECT' ? 'change' : 'input', function () { filterTable(t); });
  });

  // Card filters (destinations, packages, hotels).
  document.querySelectorAll('[data-filter-form]').forEach(function (form) {
    var grid = document.querySelector(form.dataset.filterForm);
    function apply() {
      var shown = 0;
      grid.querySelectorAll('[data-item]').forEach(function (it) {
        var ok = true;
        form.querySelectorAll('[data-match]').forEach(function (c) {
          if ((c.type === 'radio' || c.type === 'checkbox') && !c.checked) return;
          var key = c.name, iv = it.dataset[key] || '';
          if (c.type === 'checkbox') { if (iv.split(' ').indexOf(c.value) < 0) ok = false; return; }
          if (!c.value) return;
          if (c.dataset.match === 'eq' && iv !== c.value) ok = false;
          if (c.dataset.match === 'max' && parseFloat(iv) > parseFloat(c.value)) ok = false;
          if (c.dataset.match === 'min' && parseFloat(iv) < parseFloat(c.value)) ok = false;
        });
        it.hidden = !ok; if (ok) shown++;
      });
      var empty = grid.querySelector('[data-empty]'); if (empty) empty.hidden = shown > 0;
    }
    form.addEventListener('change', apply);
    form.addEventListener('reset', function () { setTimeout(apply, 0); });
    // Preselect from the URL (home page search sends ?destination=Goa&type=Beach).
    var params = new URLSearchParams(window.location.search);
    form.querySelectorAll('select[data-match]').forEach(function (s) {
      var p = params.get(s.name === 'category' ? 'type' : s.name);
      if (!p) return;
      Array.prototype.forEach.call(s.options, function (o) { if (o.value.toLowerCase() === p.toLowerCase()) s.value = o.value; });
    });
    apply();
  });

  // Booking form: prefill from the URL (?item=...&checkin=...&guests=...&room=...).
  var bf = document.getElementById('bookingForm');
  if (bf) {
    var qp = new URLSearchParams(window.location.search);
    var map = { item: 'item', checkin: 'checkin', checkout: 'checkout', guests: 'adults', room: 'room' };
    Object.keys(map).forEach(function (k) {
      var v = qp.get(k), el = bf.elements[map[k]];
      if (v && el) el.value = v;
    });
  }

  // Admin tables: add / edit / view / delete.
  var formModalEl = document.getElementById('formModal');
  var viewModalEl = document.getElementById('viewModal');
  var currentRow = null;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn || !formModalEl) return;
    var action = btn.dataset.action, tr = btn.closest('tr');
    if (action === 'add' || action === 'edit') {
      var form = formModalEl.querySelector('form'), single = formModalEl.dataset.single;
      form.reset(); form.classList.remove('was-validated');
      formModalEl.querySelector('.modal-title').textContent = (action === 'add' ? 'Add ' : 'Edit ') + single;
      if (action === 'edit') {
        var vals = JSON.parse(tr.dataset.vals);
        form.querySelectorAll('[data-field]').forEach(function (f, i) { f.value = vals[i] == null ? '' : vals[i]; });
      }
      bootstrap.Modal.getOrCreateInstance(formModalEl).show();
    }
    if (action === 'view' && viewModalEl) {
      var table = tr.closest('table'), labels = JSON.parse(table.dataset.labels), v = JSON.parse(tr.dataset.vals);
      var dl = viewModalEl.querySelector('[data-view-list]'); dl.textContent = '';
      labels.forEach(function (l, i) {
        var dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = l; dd.textContent = v[i]; dl.appendChild(dt); dl.appendChild(dd);
      });
      bootstrap.Modal.getOrCreateInstance(viewModalEl).show();
    }
  });
  var delModal = document.getElementById('deleteModal');
  if (delModal) {
    delModal.addEventListener('show.bs.modal', function (e) {
      currentRow = e.relatedTarget.closest('tr');
      delModal.querySelector('[data-delete-name]').textContent = e.relatedTarget.dataset.name;
    });
    delModal.querySelector('[data-delete-confirm]').addEventListener('click', function () {
      if (currentRow) { currentRow.remove(); demoAlert('Row removed from this page only. Reload to restore the sample data.'); }
    });
  }

  // Transport request: preselect vehicle from the URL and show a live base-fare estimate.
  var tf = document.getElementById('transportForm');
  if (tf) {
    var tv = tf.elements['t-vehicle'], tk = tf.elements['t-km'], est = document.getElementById('fareEst');
    var wanted = new URLSearchParams(window.location.search).get('vehicle');
    if (wanted) Array.prototype.forEach.call(tv.options, function (o) { if (o.value.toLowerCase() === wanted.toLowerCase()) tv.value = o.value; });
    var todayIso = new Date().toISOString().slice(0, 10); tf.elements['t-date'].min = todayIso;
    var calc = function () {
      var rate = parseFloat((tv.selectedOptions[0] || {}).dataset.rate || 0), km = parseFloat(tk.value) || 0;
      est.textContent = '\u20b9' + Math.round(rate * km).toLocaleString('en-IN');
    };
    tv.addEventListener('change', calc); tk.addEventListener('input', calc); calc();
  }
})();
