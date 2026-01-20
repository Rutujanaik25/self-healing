// Signup functionality
const signupForm = document.getElementById('signupForm');
if(signupForm){
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();  // Prevent the form from refreshing the page

        // Get values from the form inputs
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Save user in localStorage
        localStorage.setItem('user', JSON.stringify({name, email, password}));

        alert('Account created successfully! Please login.');
        
        // Redirect user to login page
        window.location.href = 'login.html';
    });
}
