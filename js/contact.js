/* CONTACT FORM: sends the message without reloading the page */
(function () {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var button = document.getElementById('cfSubmit');
    var status = document.getElementById('cfStatus');
    var fields = form.querySelectorAll('input[required], textarea[required]');

    // put the same email you show in the Contact links here, for the fallback message
    var FALLBACK_EMAIL = '720hariharanoffl@gmail.com';

    function say(text, kind) {
        status.className = 'form-status ' + (kind || '');
        status.textContent = text;
    }

    function sayWithMail(prefix) {
        status.className = 'form-status err';
        status.textContent = prefix + ' You can email me directly at ';
        var a = document.createElement('a');
        a.href = 'mailto:' + FALLBACK_EMAIL;
        a.textContent = FALLBACK_EMAIL;
        status.appendChild(a);
        status.appendChild(document.createTextNode('.'));
    }

    function validate() {
        var ok = true;
        fields.forEach(function (f) {
            var good = f.value.trim() !== '' && (f.type !== 'email' || /^\S+@\S+\.\S+$/.test(f.value.trim()));
            f.classList.toggle('invalid', !good);
            if (!good) ok = false;
        });
        return ok;
    }

    fields.forEach(function (f) {
        f.addEventListener('input', function () { f.classList.remove('invalid'); });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        if (!validate()) {
            say('Please fill in your name, a valid email and a message.', 'err');
            return;
        }

        var key = form.querySelector('[name="access_key"]');
        if (!key || key.value.indexOf('YOUR_ACCESS_KEY') !== -1) {
            say('The form is not connected yet. Add your Web3Forms access key in the HTML first.', 'err');
            return;
        }

        button.disabled = true;
        button.textContent = 'Sending...';
        say('');

        var data = {};
        new FormData(form).forEach(function (value, name) { data[name] = value; });

        fetch(form.action, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(data)
        }).then(function (res) {
            return res.json().then(function (result) { return result; }, function () { return {}; });
        }).then(function (result) {
            if (result && result.success) {
                form.reset();
                say('Thanks! Your message is sent. I will reply soon.', 'ok');
            } else {
                sayWithMail('Sorry, something went wrong.');
            }
        }).catch(function () {
            sayWithMail('Could not send. Check your internet.');
        }).then(function () {
            button.disabled = false;
            button.textContent = 'Send message';
        });
    });
})();