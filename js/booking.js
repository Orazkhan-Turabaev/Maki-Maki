// booking.js – handles booking form submission and JSON export
document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('form');
  if (!form) return;

  // Load existing bookings or initialize array
  const loadBookings = () => JSON.parse(localStorage.getItem('bookingData') || '[]');
  const saveBookings = (data) => localStorage.setItem('bookingData', JSON.stringify(data));

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const booking = {
      name: document.getElementById('name')?.value || '',
      email: document.getElementById('email')?.value || '',
      datetime: document.getElementById('datetime')?.value || '',
      people: document.getElementById('select1')?.value || '',
      message: document.getElementById('message')?.value || ''
    };
    const bookings = loadBookings();
    bookings.push(booking);
    saveBookings(bookings);
    alert('Брондау сәтті сақталды!');
    form.reset();
  });

  // Show / download JSON when user clicks the button
  const viewBtn = document.getElementById('view-json');
  if (viewBtn) {
    viewBtn.addEventListener('click', function () {
      const data = loadBookings();
      if (!data.length) {
        alert('Қазіргі уақытта брондау жоқ.');
        return;
      }
      const jsonStr = JSON.stringify(data, null, 2);
      // Create a temporary textarea to show JSON
      const modal = document.createElement('div');
      modal.style.position = 'fixed';
      modal.style.top = '0';
      modal.style.left = '0';
      modal.style.width = '100%';
      modal.style.height = '100%';
      modal.style.background = 'rgba(0,0,0,0.6)';
      modal.style.display = 'flex';
      modal.style.alignItems = 'center';
      modal.style.justifyContent = 'center';
      modal.innerHTML = `
        <div style="background:#fff;padding:20px;max-width:90%;max-height:90%;overflow:auto;box-shadow:0 0 10px #000;">
          <pre style="white-space:pre-wrap;word-wrap:break-word;">${jsonStr.replace(/</g, '&lt;')}</pre>
          <button id="download-json" class="btn btn-primary mt-2">JSON жүктеп алу</button>
          <button id="close-modal" class="btn btn-secondary mt-2 ms-2">Жабу</button>
        </div>`;
      document.body.appendChild(modal);
      document.getElementById('close-modal').onclick = () => modal.remove();
      document.getElementById('download-json').onclick = () => {
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'bookings.json';
        a.click();
        URL.revokeObjectURL(url);
      };
    });
  }
});
