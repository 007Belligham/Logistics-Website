// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        // Simple overlay style for mobile
        if(navLinks.style.display === 'flex') {
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(10, 37, 64, 0.98)';
            navLinks.style.flexDirection = 'column';
            navLinks.style.padding = '2rem';
            navLinks.style.textAlign = 'center';
        }
    });
}

// Tracking Simulation
const trackBtn = document.getElementById('trackBtn');
if (trackBtn) {
    trackBtn.addEventListener('click', () => {
        const input = document.getElementById('trackingInput').value;
        const resultDiv = document.getElementById('trackingResult');
        const loadingDiv = document.getElementById('loading');

        if (!input) {
            alert('Please enter a tracking number');
            return;
        }

        // Show loading
        resultDiv.style.display = 'none';
        loadingDiv.style.display = 'block';

        // Simulate API call
        setTimeout(() => {
            loadingDiv.style.display = 'none';
            resultDiv.style.display = 'block';
            
            // Randomize status for demo if different ID
            if (input !== 'SWIFT-123') {
                document.getElementById('statusText').innerText = 'Delivered';
                document.getElementById('routeText').innerText = 'Los Angeles > Tokyo';
                // You would update the timeline dynamically here in a real app
            }
        }, 1500);
    });
}
