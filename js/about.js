/* ABOUT: words light up as you scroll */
(function () {
    var statement = document.getElementById('aboutStatement');
    if (!statement) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return; // everything stays fully visible

    var fullText = statement.textContent.replace(/\s+/g, ' ').trim();
    var words = [];

    function wrap(node, highlight) {
        var frag = document.createDocumentFragment();
        // split but keep the spaces, so punctuation stays glued to its word
        node.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(' '));
                return;
            }
            var span = document.createElement('span');
            span.className = 'word' + (highlight ? ' hl' : '');
            span.textContent = part;
            span.setAttribute('aria-hidden', 'true');
            frag.appendChild(span);
            words.push(span);
        });
        return frag;
    }

    Array.prototype.slice.call(statement.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
            statement.replaceChild(wrap(n, false), n);
        } else if (n.nodeName === 'MARK') {
            n.replaceChild(wrap(n.firstChild, true), n.firstChild);
        }
    });

    statement.setAttribute('aria-label', fullText);
    document.documentElement.classList.add('js-reveal');

    function update() {
        var rect = statement.getBoundingClientRect();
        var vh = window.innerHeight;
        // 0 when the block's top enters the screen (90% down), 1 when its bottom reaches 75% down
        var progress = (vh * 0.9 - rect.top) / (rect.height + vh * 0.15);
        progress = Math.max(0, Math.min(1, progress));
        var litCount = Math.round(progress * words.length);
        words.forEach(function (w, i) {
            w.classList.toggle('lit', i < litCount);
        });
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
