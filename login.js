/**
 * Nexus Authentication Page Interactivity Engine
 */

// Function to handle switching between Login and Signup tabs
function switchTab(tabId) {
    const tabs = document.querySelectorAll('.tab');
    const forms = document.querySelectorAll('.auth-form');

    // Reset UI states
    tabs.forEach(tab => tab.classList.remove('active'));
    forms.forEach(form => form.classList.remove('active-form'));

    // Activate the selected tab
    if (tabId === 'login') {
        tabs[0].classList.add('active');
        document.getElementById('login-form').classList.add('active-form');
    } else {
        tabs[1].classList.add('active');
        document.getElementById('signup-form').classList.add('active-form');
    }
}

// Function to handle the authentication submittal event securely
function handleAuth(event, formType) {
    event.preventDefault(); // Halt default browser form submission

    // Target the specific button that was clicked inside the submitted form
    const btn = event.target.querySelector('.auth-btn');
    
    // Attempt to parse dynamic user name tracking
    if (formType === 'signup') {
        const nameInput = event.target.querySelector('input[placeholder="Full Registered Name"]');
        const streamSelect = document.getElementById('signup-stream');
        const batchSelect = document.getElementById('signup-batch');
        
        if(nameInput && nameInput.value) {
            localStorage.setItem('nexus_user_name', nameInput.value);
            
            let roleStr = "Alumni Network";
            if (batchSelect && streamSelect && streamSelect.value && batchSelect.value) {
                // Formatting: "Class of '19 • Engineering" 
                // batchSelect.value -> "2015-2019"
                const endYear = batchSelect.value.split('-')[1]; // "2019"
                const shortYear = endYear ? endYear.substring(2) : "XX"; // "19"
                roleStr = `Class of '${shortYear} • ${streamSelect.value}`;
            }
            localStorage.setItem('nexus_user_role', roleStr);
        }
    } else if (formType === 'login') {
        const emailInput = event.target.querySelector('input[type="email"]');
        if(emailInput && emailInput.value) {
            let nameExtracted = emailInput.value.split('@')[0];
            // Title case the string
            nameExtracted = nameExtracted.charAt(0).toUpperCase() + nameExtracted.slice(1).toLowerCase();
            localStorage.setItem('nexus_user_name', nameExtracted);
            localStorage.setItem('nexus_user_role', `Institutional Access`);
        }
    }

    // Store original text node inside button
    const originalContent = btn.innerHTML;

    // Simulate high-tech loading response
    btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Establishing Handshake...';
    btn.style.opacity = '0.9';
    btn.style.pointerEvents = 'none';

    // Disable input fields during processing
    const inputs = event.target.querySelectorAll('input, select');
    inputs.forEach(input => input.disabled = true);

    // Provide a cinematic timeout to simulate network payload exchange
    setTimeout(() => {
        btn.innerHTML = '<i class="ph ph-check-circle"></i> Connection Secured';
        btn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
        btn.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.5)';
        
        // Final transition to dashboard/index.html
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 800);

    }, 1800);
}
