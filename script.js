function openLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}
function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}
function handleLogin(e) {
    e.preventDefault();
    document.querySelector('#contact input[name="name"]').value = document.getElementById('popName').value;
    document.querySelector('#contact input[name="email"]').value = document.getElementById('popEmail').value;
    closeLoginModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}
