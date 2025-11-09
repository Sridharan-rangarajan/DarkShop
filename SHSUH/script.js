// ===== Section Navigation =====
const navLinks = document.querySelectorAll('.nav-links a, .btn[data-section]');
const sections = document.querySelectorAll('.section');

navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = link.dataset.section;
        sections.forEach(sec => {
            if(sec.id === target) {
                sec.classList.add('active');
            } else {
                sec.classList.remove('active');
            }
        });
    });
});

// ===== Review Form =====
const reviewForm = document.getElementById('review-form');
const reviewList = document.getElementById('reviews-list');

reviewForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('reviewer').value;
    const text = document.getElementById('review-text').value;

    if(name && text){
        const div = document.createElement('div');
        div.className = 'review-card';
        div.innerHTML = `<strong>${name}</strong><p>${text}</p>`;
        reviewList.appendChild(div);
        reviewForm.reset();
    }
});
