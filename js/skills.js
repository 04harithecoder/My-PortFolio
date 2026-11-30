/* SKILLS: a looping 3D-style wheel. Drag, click, arrow keys, or let it drift. */
(function () {
    var wheel = document.getElementById('skillsWheel');
    if (!wheel) return;

    var items = Array.prototype.slice.call(wheel.querySelectorAll('li'));
    var n = items.length;
    if (!n) return;

    var groupEl = document.getElementById('skillsGroup');
    var countEl = document.getElementById('skillsCount');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var pos = 0;          // where the wheel is right now (can be a fraction)
    var target = 0;       // where it is heading
    var step = 88;        // pixels between two items
    var raf = null;
    var dragging = false, moved = false, startY = 0, startPos = 0;
    var hovering = false, visible = false, lastTouch = 0;
    var lastFocus = -1;

    wheel.classList.add('is-wheel');

    function readStep() {
        var v = parseFloat(getComputedStyle(wheel).getPropertyValue('--step'));
        step = v || 88;
    }

    // shortest distance around the loop, between -n/2 and n/2
    function wrap(d) {
        return ((d + n / 2) % n + n) % n - n / 2;
    }

    function render() {
        var focusIndex = ((Math.round(pos) % n) + n) % n;

        items.forEach(function (el, i) {
            var d = wrap(i - pos);
            var ad = Math.abs(d);

            if (ad > 3.7) {
                el.style.visibility = 'hidden';
                return;
            }
            el.style.visibility = 'visible';

            var scale = 1 - Math.min(ad, 3) * 0.07 + Math.max(0, 1 - ad) * 0.12;
            var opacity = Math.max(0.1, 1 - ad * 0.3);
            var blur = Math.min(8, Math.max(0, ad - 0.4) * 2.4);

            el.style.transform =
                'translate(0,-50%) translate(' + (ad * 6).toFixed(1) + 'px,' + (d * step).toFixed(1) + 'px) ' +
                'rotate(' + (-5 - d * 1.2).toFixed(2) + 'deg) scale(' + scale.toFixed(3) + ')';
            el.style.opacity = opacity.toFixed(3);
            el.style.filter = blur > 0.05 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none';
            el.style.zIndex = String(100 - Math.round(ad * 10));
            el.classList.toggle('is-focus', i === focusIndex);
        });

        if (focusIndex !== lastFocus) {
            lastFocus = focusIndex;
            if (groupEl) groupEl.textContent = items[focusIndex].getAttribute('data-group') || '';
            if (countEl) {
                var a = String(focusIndex + 1).padStart(2, '0');
                var b = String(n).padStart(2, '0');
                countEl.textContent = a + ' / ' + b;
            }
        }
    }

    function tick() {
        var diff = target - pos;
        if (reduce || Math.abs(diff) < 0.002) {
            pos = target;
            render();
            raf = null;
            return;
        }
        pos += diff * 0.14;
        render();
        raf = requestAnimationFrame(tick);
    }

    function go(t) {
        target = t;
        lastTouch = Date.now();
        if (!raf) raf = requestAnimationFrame(tick);
    }

    /* click an item to bring it to the middle */
    items.forEach(function (el, i) {
        el.addEventListener('click', function () {
            if (moved) return;
            go(Math.round(target) + wrap(i - Math.round(target)));
        });
    });

    /* mouse drag (touch screens keep normal page scrolling, and tap works instead) */
    var pressed = false, pointerId = null;

    wheel.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        pressed = true;
        pointerId = e.pointerId;
        moved = false;
        startY = e.clientY;
        startPos = pos;
    });

    wheel.addEventListener('pointermove', function (e) {
        if (!pressed) return;
        var dy = e.clientY - startY;
        if (!dragging) {
            if (Math.abs(dy) < 6) return;        // a tiny wiggle is still a click
            dragging = true;
            moved = true;
            target = pos;
            wheel.classList.add('dragging');
            wheel.setPointerCapture(pointerId);
        }
        pos = startPos - dy / step;
        target = pos;
        render();
    });

    function endDrag() {
        pressed = false;
        if (!dragging) return;
        dragging = false;
        wheel.classList.remove('dragging');
        go(Math.round(pos));
        setTimeout(function () { moved = false; }, 0);
    }
    wheel.addEventListener('pointerup', endDrag);
    wheel.addEventListener('pointercancel', endDrag);

    /* keyboard */
    wheel.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(target) + 1); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(target) - 1); }
    });

    /* gentle drift while nobody is touching it */
    wheel.addEventListener('mouseenter', function () { hovering = true; });
    wheel.addEventListener('mouseleave', function () { hovering = false; });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
        }, { threshold: 0.3 }).observe(wheel);
    } else {
        visible = true;
    }

    var AUTO_MS = 2200;
    if (!reduce) {
        setInterval(function () {
            if (!visible || hovering || dragging || document.hidden) return;
            if (Date.now() - lastTouch < 4000) return;
            target = Math.round(target) + 1;
            if (!raf) raf = requestAnimationFrame(tick);
        }, AUTO_MS);
    }

    window.addEventListener('resize', function () { readStep(); render(); });
    readStep();
    render();
})();
