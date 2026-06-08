document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  if(!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if(!name || !email || !message){
      alert('Bitte alle Felder ausfüllen.');
      return;
    }

    const subject = encodeURIComponent('Kontaktformular von ' + name);
    const body = encodeURIComponent('Name: ' + name + '\nE-Mail: ' + email + '\n\n' + message);
    // Öffnet das Standard-Mailprogramm
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
});
