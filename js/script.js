// Çankaya Kartalları Spor Kulübü - JavaScript Dosyası

// Mobil hamburger menü: butona basınca menüyü aç/kapat
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    // Ekran okuyuculara menünün açık/kapalı olduğunu bildir
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
}

// "Takımlarımız" açılır menüsü: mobilde tıklayınca açılıp kapansın
// (masaüstünde zaten CSS ile fare üzerine gelince / Tab ile odaklanınca açılıyor,
// bu kod sadece mobil tıklama için gerekli)
const dropdownLinks = document.querySelectorAll('.dropdown-parent > a');

dropdownLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    // Sadece mobil genişlikte (640px ve altı) devreye girsin
    if (window.innerWidth <= 640) {
      e.preventDefault(); // "#" adresine gitmesini engelle
      const parent = link.parentElement;
      const isOpen = parent.classList.toggle('open');
      link.setAttribute('aria-expanded', isOpen);
    }
  });
});