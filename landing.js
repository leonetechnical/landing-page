/* =========================================================
   LEONE TECHNICAL SERVICES — Google Ads Landing & Thank-You JS
   - Captures lead form & redirects to thank-you.html with query params
   - Supports Google Ads conversion tracking hook on thank-you.html
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('active'));
  });

  // Landing Page Form Submission -> Redirects to thank-you.html (Triggers Google Ads conversion page)
  const adsForm = document.getElementById('adsLeadForm');
  if (adsForm) {
    adsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = encodeURIComponent(document.getElementById('leadName').value.trim());
      const phone = encodeURIComponent(document.getElementById('leadPhone').value.trim());
      const service = encodeURIComponent(document.getElementById('leadService').value);
      const area = encodeURIComponent(document.getElementById('leadArea').value.trim());
      window.location.href = `thank-you.html?name=${name}&phone=${phone}&service=${service}&area=${area}`;
    });
  }

  // Thank-You Page Summary & Instant WhatsApp Handoff
  const summaryBox = document.getElementById('leadSummary');
  if (summaryBox) {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name') || 'Valued Client';
    const phone = params.get('phone') || '';
    const service = params.get('service') || 'Technical Service';
    const area = params.get('area') || 'Dubai';
    summaryBox.innerHTML = `
      <strong>Name:</strong> ${name}<br>
      <strong>Phone:</strong> ${phone || 'Provided'}<br>
      <strong>Service:</strong> ${service}<br>
      <strong>Dubai Area:</strong> ${area}
    `;
    const waBtn = document.getElementById('tyWhatsAppBtn');
    if (waBtn) {
      const msg = encodeURIComponent(`Hello Leone Technical Services, I just submitted a request on your landing page.\nName: ${name}\nPhone: ${phone}\nService: ${service}\nArea: ${area}`);
      waBtn.href = `https://wa.me/9715856453276?text=${msg}`;
    }
  }
});
