function handleSubmit() {
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;
    if (!nombre || !email || !mensaje) {
      alert('Por favor completa todos los campos.');
      return;
    }
    document.getElementById('successMsg').classList.add('visible');
    document.querySelector('.btn-submit').style.display = 'none';
  }