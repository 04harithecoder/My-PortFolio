/* RESUME CARD: tilts toward the cursor, and the button shows a tick after clicking */
(function () {
    var card = document.getElementById('idCard');
    var btn = document.getElementById('idBtn');
    if (!card) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var MAX = 12; // maximum tilt in degrees

    if (!reduce) {
        card.addEventListener('pointermove', function (e) {
            if (e.pointerType === 'touch') return;
            var r = card.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width;   // 0 to 1
            var y = (e.clientY - r.top) / r.height;   // 0 to 1
            card.classList.add('is-tilting');
            card.style.setProperty('--px', x.toFixed(3));
            card.style.setProperty('--py', y.toFixed(3));
            card.style.setProperty('--ry', ((x - 0.5) * 2 * MAX).toFixed(2) + 'deg');
            card.style.setProperty('--rx', ((0.5 - y) * 2 * MAX).toFixed(2) + 'deg');
        });

        card.addEventListener('pointerleave', function () {
            card.classList.remove('is-tilting');
            card.style.setProperty('--px', '0.5');
            card.style.setProperty('--py', '0.5');
            card.style.setProperty('--ry', '0deg');
            card.style.setProperty('--rx', '0deg');
        });
    }

    if (btn) {
        btn.addEventListener('click', function () {
            btn.classList.add('done');
            setTimeout(function () { btn.classList.remove('done'); }, 2000);
        });
    }
})();
