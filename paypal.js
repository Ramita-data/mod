const PAYPAL_CLIENT_ID = 'AWN094Iq1_otcV6ViOemcrZXO1rTfjOgjbng3r3EOOXZwkhTGlJNX-Pd1aLVaws_wbSpSlanDei1pXTP';

const script = document.createElement('script');
script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=USD`;
script.onload = () => {
    paypal.Buttons({
        createOrder: (data, actions) => {
            return actions.order.create({
                purchase_units: [{ amount: { value: '10.00' } }]
            });
        },
        onApprove: (data, actions) => {
            return actions.order.capture().then(details => {
                alert('Payment successful! Premium plants unlocked and ads removed.');
                premiumUnlocked = true;
                document.getElementById('paypal-button-container').style.display = 'none';
                removeAds();
            });
        }
    }).render('#paypal-button-container');
};
document.body.appendChild(script);
