// Render the 3 feature cards
document.addEventListener('DOMContentLoaded', () => {
  const features = [
    { img: 'assets/feature1.jpg', alt: 'Learn from the Best', title: 'Learn from the Best',
      desc: 'Access courses from top universities and industry leaders.' },
    { img: 'assets/feature2.jpg', alt: 'Learn at Your Pace', title: 'Learn at Your Pace',
      desc: 'Study when and where you want. Flexible and self-paced.' },
    { img: 'assets/feature3.jpg', alt: 'Earn Certificates', title: 'Earn Certificates',
      desc: 'Complete courses to earn shareable certificates.' }
  ];

  const grid = document.querySelector('.features-grid');
  if (!grid) return;

  grid.innerHTML = features.map(f => `
    <div class="feature-card fade-in">
      <img src="${f.img}" alt="${f.alt}" class="feature-img">
      <h3 class="feature-title">${f.title}</h3>
      <p class="feature-description">${f.desc}</p>
    </div>
  `).join('');
});
