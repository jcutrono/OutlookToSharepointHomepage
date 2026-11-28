/*
 * FileMy.Email conversion events.
 *
 * Pushes events to the dataLayer; Google Tag Manager (GTM-WMH8P2QB) forwards
 * them to GA4 and, once it exists, Google Ads. Consent is applied there.
 *
 *   install_click   a click on a Microsoft Marketplace link (link_url)
 *   begin_checkout  the first click on a Stripe Buy button on this page
 *
 * start_trial (transaction_id = the Stripe checkout session) is pushed by
 * /welcome, where Stripe sends new subscribers after checkout.
 */
(function () {
    var dl = window.dataLayer = window.dataLayer || [];

    document.addEventListener('click', function (e) {
        var link = e.target.closest && e.target.closest('a[href*="marketplace.microsoft.com"], a[href*="appsource.microsoft.com"]');
        if (link) dl.push({ event: 'install_click', link_url: link.href });
    }, true);

    // The Buy button is Stripe's iframe, so its clicks never reach this page.
    // Clicking into it moves focus there, which blurs this window: that's the click.
    var checkoutSent = false;
    window.addEventListener('blur', function () {
        setTimeout(function () {
            var el = document.activeElement;
            var inBuyButton = el && (el.tagName === 'STRIPE-BUY-BUTTON' ||
                (el.closest && el.closest('stripe-buy-button')));
            if (!checkoutSent && inBuyButton) {
                checkoutSent = true;
                dl.push({ event: 'begin_checkout' });
            }
        }, 0);
    });
})();
