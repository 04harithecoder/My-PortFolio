/* LOADER */
(function () {
    var root = document.documentElement;
    var loader = document.getElementById('loader');
    if (!loader || !root.classList.contains('is-loading')) return;

    var stepsText = [
        'Compiling the styles',
        'Loading the projects',
        'Warming up the neon',
        'Almost ready'
    ];
    var STEP_MS = 450;

    var list = document.getElementById('loaderSteps');
    var title = document.getElementById('loaderTitle');
    var startTime = performance.now();
    var done = false;

    var ticker = setInterval(function () {
        title.textContent = 'Loading ' + ((performance.now() - startTime) / 1000).toFixed(1) + 's';
    }, 100);

    function finish() {
        if (done) return;
        done = true;
        clearInterval(ticker);
        title.textContent = 'Loaded in ' + ((performance.now() - startTime) / 1000).toFixed(1) + 's';
        loader.classList.add('finished');
        setTimeout(function () {
            loader.classList.add('leaving');
            setTimeout(function () {
                root.classList.remove('is-loading');
                try { sessionStorage.setItem('loaderSeen', '1'); } catch (e) { }
            }, 500);
        }, 600);
    }

    var pageLoaded = new Promise(function (resolve) {
        if (document.readyState === 'complete') resolve();
        else window.addEventListener('load', resolve);
    });

    var i = 0;
    var current = null;
    function nextStep() {
        if (done) return;
        if (current) current.classList.add('done');
        if (i < stepsText.length) {
            current = document.createElement('li');
            current.textContent = stepsText[i++];
            list.appendChild(current);
            setTimeout(nextStep, STEP_MS);
        } else {
            pageLoaded.then(finish);
        }
    }
    setTimeout(nextStep, 300);

    /* clicking or tapping the loader skips it */
    loader.addEventListener('click', finish);
})();
