
// Only some pages have the form, so do nothing on the others (?.)
document.querySelector('.write-to-us form')?.addEventListener('submit', function (e) {
    e.preventDefault();

    // Replace with your business WhatsApp number, in international format, no + or spaces
    const businessNumber = '23057610230';

    const fullName = document.getElementById('full-name').value.trim();
    const whatsappNumber = document.getElementById('whatsapp-number').value.trim();
    const email = document.getElementById('email').value.trim();
    const arrivalDate = document.getElementById('arrival-date').value;
    const departureDate = document.getElementById('departure-date').value;
    const details = document.getElementById('additional-travel-details').value.trim();

    if (!fullName || !whatsappNumber || !email || !arrivalDate || !departureDate) {
        alert('Bitte füllen Sie alle Pflichtfelder aus.');
        return;
    }

    // Dates are in YYYY-MM-DD format, so they can be compared as text
    if (departureDate < arrivalDate) {
        alert('Das Abreisedatum darf nicht vor dem Anreisedatum liegen.');
        return;
    }

    const message =
        `Hallo Blaue Mauritius, ich möchte gerne meine Reise planen:\n\n` +
        `Vollständiger Name: ${fullName}\n` +
        `WhatsApp-Nummer: ${whatsappNumber}\n` +
        `E-Mail: ${email}\n` +
        `Anreisedatum: ${arrivalDate}\n` +
        `Abreisedatum: ${departureDate}\n` +
        (details ? `Weitere Angaben: ${details}\n` : '');

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${businessNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
});

// Home page: show the still picture first, fade the video in once it plays
const heroVideo = document.querySelector('.hero-video');
if (heroVideo && (heroVideo.paused || heroVideo.readyState < 3)) {
    heroVideo.classList.add('is-loading');
    heroVideo.addEventListener('playing', () => heroVideo.classList.remove('is-loading'), { once: true });
}
