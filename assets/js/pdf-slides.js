(function () {
  if (window.__pdfSlidesInit || !window['pdfjs-dist/build/pdf']) return;
  window.__pdfSlidesInit = true;

  var pdfjsLib = window['pdfjs-dist/build/pdf'];
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  function initViewer(el) {
    var canvas = el.querySelector('.pdf-slides-canvas');
    var ctx = canvas.getContext('2d');
    var numEl = el.querySelector('.pdf-slides-num');
    var countEl = el.querySelector('.pdf-slides-count');
    var state = { doc: null, page: 1, rendering: false, pending: null };

    function render(num) {
      state.rendering = true;
      state.doc.getPage(num).then(function (page) {
        var viewport = page.getViewport({ scale: 2 });
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        page.render({ canvasContext: ctx, viewport: viewport }).promise.then(function () {
          state.rendering = false;
          if (state.pending !== null) {
            render(state.pending);
            state.pending = null;
          }
        });
      });
      numEl.textContent = num;
    }

    function go(delta) {
      if (!state.doc) return;
      var next = state.page + delta;
      if (next < 1 || next > state.doc.numPages) return;
      state.page = next;
      if (state.rendering) state.pending = next; else render(next);
    }

    el.querySelector('.pdf-slides-prev').addEventListener('click', function () { go(-1); });
    el.querySelector('.pdf-slides-next').addEventListener('click', function () { go(1); });
    el.go = go;

    pdfjsLib.getDocument(el.getAttribute('data-src')).promise.then(function (doc) {
      state.doc = doc;
      countEl.textContent = doc.numPages;
      render(state.page);
    });
  }

  function start() {
    var viewers = document.querySelectorAll('.pdf-slides');
    viewers.forEach(initViewer);
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
      var delta = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
      if (delta && viewers.length) viewers[0].go(delta);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
