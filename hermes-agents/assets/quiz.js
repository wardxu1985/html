/* Hermes 多智能体课程 · 测验组件 quiz.js
 * 用法：
 *   <div class="quiz" data-n="1">
 *     <p class="q-num">01</p>
 *     <p class="q-text">题干</p>
 *     <div class="opt-list">
 *       <button class="opt">选项 A</button>         正确项加 data-correct="1"
 *       <button class="opt">选项 B</button>
 *     </div>
 *     <p class="feedback"></p>
 *     <div class="why">解释</div>
 *   </div>
 * 行为：选项随机打乱；点对显示解释；点错即时标红并允许重试；自动更新进度。
 */
(function () {
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function updateProgress() {
    var bar = document.querySelector('.quiz-progress');
    if (!bar) return;
    var all = document.querySelectorAll('.quiz');
    var done = document.querySelectorAll('.quiz.done');
    bar.textContent = done.length + ' / ' + all.length + ' 已答对';
    if (done.length === all.length) bar.textContent += '，这一课过关。';
  }

  function setup(box) {
    var list = box.querySelector('.opt-list');
    var opts = Array.prototype.slice.call(box.querySelectorAll('.opt'));
    if (!list || !opts.length) return;

    // 打乱显示顺序，避免靠位置猜
    shuffle(opts).forEach(function (o) { list.appendChild(o); });

    var fb = box.querySelector('.feedback');

    opts.forEach(function (opt) {
      opt.type = 'button';
      opt.addEventListener('click', function () {
        if (box.classList.contains('done') || opt.disabled) return;
        if (opt.getAttribute('data-correct') === '1') {
          box.classList.add('done');
          opts.forEach(function (o) { o.disabled = true; });
          opt.classList.add('correct');
          if (fb) fb.textContent = '答对了。';
          updateProgress();
        } else {
          opt.classList.add('wrong');
          opt.disabled = true;
          if (fb) fb.textContent = '不是这个，再试一次。';
          window.setTimeout(function () { opt.classList.remove('wrong'); }, 400);
        }
      });
    });
  }

  function init() {
    document.querySelectorAll('.quiz').forEach(setup);
    updateProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
