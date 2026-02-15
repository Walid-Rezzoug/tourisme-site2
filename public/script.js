document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize OpenStreetMap
    initMap();

    // 2. Add scroll effect to navbar
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.padding = '10px 0';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.8)';
            nav.style.padding = '0';
        }
    });

    // 3. Simple Animation for SWOT items (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.swot-item, .card').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.6s ease-out';
        observer.observe(item);
    });

    // 4. Animate Charts on scroll
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.bar');
                bars.forEach(bar => {
                    const height = bar.style.height;
                    bar.style.height = '0';
                    setTimeout(() => {
                        bar.style.height = height;
                    }, 100);
                });
                chartObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const positionChart = document.getElementById('position-chart');
    if (positionChart) chartObserver.observe(positionChart);


});

function initMap() {
    // Coordinates for Tlemcen, Algeria
    const tlemcenCoords = [34.8817, -1.3167];

    // Create map centered at Tlemcen
    const map = L.map('map').setView(tlemcenCoords, 13);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Add markers for key locations
    const locations = [
        { name: "Grande Mosquée de Tlemcen", coords: [34.8824, -1.3142] },
        { name: "Palais El Mechouar", coords: [34.8810, -1.3155] },
        { name: "Plateau Lalla Setti", coords: [34.8690, -1.3200] },
        { name: "Mansourah", coords: [34.8695, -1.3392] }
    ];

    locations.forEach(loc => {
        L.marker(loc.coords).addTo(map)
            .bindPopup(`<b>${loc.name}</b>`);
    });
}
