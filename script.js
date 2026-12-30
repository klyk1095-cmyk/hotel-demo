/* ==================== Grand Center — Standard — CONFIG ==================== */
const CONFIG = {
  hotel: {
    name: "Отель Гранд Центр",
    phone: "+7 495 000-00-00",
    email: "book@grandcenter.ru",
    address: "ул. Центральная, д. 25, центр города"
  },
  rooms: [
    {
      id: 1,
      name: "Стандарт",
      category: "Одноместный",
      price: 3500,
      currency: "₽",
      per: "за ночь",
      capacity: 1,
      size: "18 м²",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      description: "Уютный номер с одной кроватью, рабочим столом и бесплатным Wi-Fi."
    },
    {
      id: 2,
      name: "Комфорт",
      category: "Двухместный",
      price: 5000,
      currency: "₽",
      per: "за ночь",
      capacity: 2,
      size: "26 м²",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef1e179d5?auto=format&fit=crop&w=800&q=80",
      description: "Просторный номер с кроватью king-size, зоной отдыха и современной сантехникой."
    },
    {
      id: 3,
      name: "Люкс",
      category: "Семейный",
      price: 9000,
      currency: "₽",
      per: "за ночь",
      capacity: 4,
      size: "45 м²",
      image: "https://images.unsplash.com/photo-1578675139720-396141583768?auto=format&fit=crop&w=800&q=80",
      description: "Апартаменты с отдельной гостиной, спальней и панорамным видом на город."
    }
  ]
};

const roomsGrid = document.getElementById('roomsGrid');
const modalRoomSelect = document.getElementById('modalRoomSelect');

function renderRooms() {
  roomsGrid.innerHTML = CONFIG.rooms.map(r => `
    <article class="room-card">
      <div class="room-img">
        <div class="room-tag">${r.category}</div>
        <div class="photo-emoji">🏨</div>
      </div>
      <div class="room-body">
        <h3>${r.name}</h3>
        <div class="room-capacity">
          <span><i class="fas fa-users"></i> до ${r.capacity} чел.</span>
          <span><i class="fas fa-expand-arrows-alt"></i> ${r.size}</span>
        </div>
        <p class="room-desc">${r.description}</p>
        <div class="room-price">${r.price} <span style="font-size:1rem;opacity:0.7;">${r.currency} · ${r.per}</span></div>
        <div class="room-actions">
          <button class="btn btn-accent" onclick="selectRoom(${r.id})">Забронировать от ${r.price} ${r.currency}</button>
        </div>
      </div>
    </article>
  `).join('');

  modalRoomSelect.innerHTML = '<option value="">Выберите номер…</option>' +
    CONFIG.rooms.map(r => `<option value="${r.id}">${r.name} — ${r.price} ${r.currency}</option>`).join('');
}

function selectRoom(id) {
  modalRoomSelect.value = id;
  openBooking();
}

function openBooking() {
  const modal = document.getElementById('bookingModal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBooking() {
  document.getElementById('bookingModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBooking(); });

document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = Object.fromEntries(fd);
  alert(`Спасибо, ${data.name}! Ваша заявка на бронирование принята. Мы свяжемся по телефону ${data.phone}.`);
  closeBooking();
  e.target.reset();
});

renderRooms();

// Мобильное меню
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('navMenu');
toggle.addEventListener('click', () => {
  menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
});

// Активная навигация
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = window.scrollY;
    if (top >= sec.offsetTop - 120 && top < sec.offsetTop + sec.offsetHeight) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});