/*
 * FileMy.Email cookie consent banner.
 *
 * Each page's <head> sets Google Consent Mode defaults before Google Tag Manager
 * loads: denied in the EEA, the UK and Switzerland, granted everywhere else. It
 * also replays a choice saved here, so a returning visitor's choice applies
 * before any tag fires.
 *
 * This banner asks once. Accept grants analytics and ad measurement, Decline
 * denies both, and either choice is saved in localStorage as fme_consent.
 * Any element with data-cookie-settings (the "Cookie settings" footer link)
 * reopens the banner so the choice can be changed.
 *
 * Stripe's checkout cookies are strictly necessary and aren't governed here.
 */
(function () {
    var KEY = 'fme_consent';

    function saved() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function apply(choice) {
        try { localStorage.setItem(KEY, choice); } catch (e) {}
        window.dataLayer = window.dataLayer || [];
        // gtag() is defined inline in each page's <head>; fall back to a direct push.
        var push = typeof window.gtag === 'function'
            ? window.gtag
            : function () { window.dataLayer.push(arguments); };
        push('consent', 'update', {
            ad_storage: choice,
            ad_user_data: choice,
            ad_personalization: choice,
            analytics_storage: choice
        });
        window.dataLayer.push({ event: 'consent_update', consent_choice: choice });
    }

    function close() {
        var bar = document.getElementById('fme-cookie-notice');
        if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    }

    function show() {
        if (document.getElementById('fme-cookie-notice')) return;

        if (!document.getElementById('fme-cookie-style')) {
            var style = document.createElement('style');
            style.id = 'fme-cookie-style';
            style.textContent =
                '#fme-cookie-notice{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;' +
                'max-width:760px;margin:0 auto;background:#fff;color:#1a1a1a;border:1px solid #e2e6ea;' +
                'border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,0.15);padding:16px 20px;' +
                "font-family:'Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif;" +
                'display:flex;align-items:center;gap:16px;flex-wrap:wrap;line-height:1.5;}' +
                '#fme-cookie-notice .fme-cn-text{flex:1;min-width:240px;font-size:0.86rem;color:#444;}' +
                '#fme-cookie-notice .fme-cn-text a{color:#1b6ec2;text-decoration:none;font-weight:600;}' +
                '#fme-cookie-notice .fme-cn-text a:hover{text-decoration:underline;}' +
                '#fme-cookie-notice .fme-cn-actions{display:flex;gap:10px;flex-shrink:0;}' +
                '#fme-cookie-notice button{border-radius:8px;padding:10px 22px;font-size:0.88rem;font-weight:600;' +
                'cursor:pointer;transition:opacity 0.2s;font-family:inherit;}' +
                '#fme-cookie-notice button:hover{opacity:0.9;}' +
                '#fme-cookie-notice button:focus-visible{outline:2px solid #1b6ec2;outline-offset:2px;}' +
                '#fme-cookie-notice .fme-cn-accept{background:linear-gradient(135deg,#1b6ec2,#0d7377);color:#fff;border:1px solid transparent;}' +
                '#fme-cookie-notice .fme-cn-decline{background:#fff;color:#1b6ec2;border:1px solid #1b6ec2;}' +
                '@media (max-width:520px){#fme-cookie-notice{flex-direction:column;align-items:stretch;}' +
                '#fme-cookie-notice .fme-cn-actions button{flex:1;padding:12px;}}';
            document.head.appendChild(style);
        }

        var bar = document.createElement('div');
        bar.id = 'fme-cookie-notice';
        bar.setAttribute('role', 'region');
        bar.setAttribute('aria-label', 'Cookie consent');

        var text = document.createElement('div');
        text.className = 'fme-cn-text';
        text.innerHTML =
            'We’d like to use cookies to measure how visitors find and use this site, ' +
            'and which of our ads bring them here (Google Analytics and Google Ads). ' +
            'Stripe’s checkout cookies are always on, because checkout needs them. ' +
            'See our <a href="/privacy#cookies">Privacy Policy</a>.';

        var actions = document.createElement('div');
        actions.className = 'fme-cn-actions';

        var decline = document.createElement('button');
        decline.type = 'button';
        decline.className = 'fme-cn-decline';
        decline.textContent = 'Decline';
        decline.addEventListener('click', function () { apply('denied'); close(); });

        var accept = document.createElement('button');
        accept.type = 'button';
        accept.className = 'fme-cn-accept';
        accept.textContent = 'Accept';
        accept.addEventListener('click', function () { apply('granted'); close(); });

        actions.appendChild(decline);
        actions.appendChild(accept);
        bar.appendChild(text);
        bar.appendChild(actions);
        document.body.appendChild(bar);
        return accept;
    }

    function init() {
        document.addEventListener('click', function (e) {
            var link = e.target.closest && e.target.closest('[data-cookie-settings]');
            if (!link) return;
            e.preventDefault();
            var accept = show();
            if (accept) accept.focus();
        });

        var choice = saved();
        if (choice !== 'granted' && choice !== 'denied') show();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
