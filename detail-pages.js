document.querySelectorAll('.navbar-toggler').forEach(function(toggler) {
  toggler.addEventListener('click', function() {
    var navigation = document.querySelector(this.getAttribute('data-target'));
    var isExpanded = navigation.classList.toggle('show');
    this.setAttribute('aria-expanded', isExpanded);
  });
});

var bookingTrigger = document.querySelector('#book-now');
var bookingModal = document.querySelector('#bookNowModal');
var bookingForm = document.querySelector('#bookingForm');

if (bookingTrigger && bookingModal && bookingForm) {
  var bookingStatus = bookingModal.querySelector('.booking-status');

  function closeBookingModal() {
    bookingModal.hidden = true;
    document.body.style.overflow = '';
    bookingTrigger.focus();
  }

  bookingTrigger.addEventListener('click', function() {
    bookingStatus.textContent = '';
    bookingModal.hidden = false;
    document.body.style.overflow = 'hidden';
    bookingModal.querySelector('input').focus();
  });

  bookingModal.querySelectorAll('[data-close-booking]').forEach(function(button) {
    button.addEventListener('click', closeBookingModal);
  });

  bookingModal.addEventListener('click', function(event) {
    if (event.target === bookingModal) {
      closeBookingModal();
    }
  });

  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && !bookingModal.hidden) {
      closeBookingModal();
    }
  });

  bookingForm.addEventListener('submit', function(event) {
    event.preventDefault();
    bookingStatus.textContent = 'Thank you! Your reservation booking request has been submitted.';
    bookingForm.reset();
  });
}