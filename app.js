function showForm(formId) {
    let forms = document.querySelectorAll('.form');
    forms.forEach(form => form.classList.remove('active'));

    document.getElementById(formId).classList.add('active');

    let buttons = document.querySelectorAll('.tabs button');
    buttons.forEach(btn => btn.classList.remove('active'));

    event.target.classList.add('active');
}