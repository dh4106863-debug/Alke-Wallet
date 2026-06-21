$(document).ready(function () {
    // ---- 1. INICIALIZACIÓN DE DATOS ----
    if (!localStorage.getItem('balance')) {
        localStorage.setItem('balance', '150000');
    }
    if (!localStorage.getItem('contacts')) {
        let defaultContacts = ['Juan Pérez', 'María Gómez', 'Carlos Rodríguez', 'Ana Martínez'];
        localStorage.setItem('contacts', JSON.stringify(defaultContacts));
    }
    if (!localStorage.getItem('history')) {
        let defaultHistory = [{ date: '18/06/2026', desc: 'Depósito Inicial', amount: 150000, type: 'plus' }];
        localStorage.setItem('history', JSON.stringify(defaultHistory));
    }

    let currentBalance = parseFloat(localStorage.getItem('balance'));
    $('#walletBalance').text(currentBalance.toLocaleString('es-CL'));
    $('#currentBalanceDeposit').text(currentBalance.toLocaleString('es-CL'));
    $('#currentBalanceSend').text(currentBalance.toLocaleString('es-CL'));

    // ---- 2. ANIMACIONES CON JQUERY ----
    $('#mainDashboard').hide().fadeIn(800);

    // ---- 3. VALIDACIÓN DE CREDENCIALES ----
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();
        let email = $('#email').val();
        let password = $('#password').val();

        if (email === 'user@alkemy.com' && password === '123456') {
            window.location.href = 'menu.html';
        } else {
            $('#loginError').removeClass('d-none');
        }
    });

    // ---- 4. GESTIÓN DE DEPÓSITOS ----
    $('#depositForm').on('submit', function (e) {
        e.preventDefault();
        let amount = parseFloat($('#depositAmount').val());
        if (amount > 0) {
            let balance = parseFloat(localStorage.getItem('balance')) + amount;
            localStorage.setItem('balance', balance);

            saveTransaction('Depósito de efectivo', amount, 'plus');

            // Mostrar Modal compatible con Bootstrap 4.6
            $('#modalMessage').text(`Has depositado $${amount.toLocaleString('es-CL')} correctamente.`);
            $('#successModal').modal('show');

            $('#depositAmount').val('');
            $('#currentBalanceDeposit').text(balance.toLocaleString('es-CL'));
        }
    });

    // ---- 5. AUTOCOMPLETAR Y TRANSFERENCIAS ----
    let contacts = JSON.parse(localStorage.getItem('contacts'));

    $('#searchContact').on('input', function () {
        let query = $(this).val().toLowerCase();
        let $list = $('#autocompleteList');
        $list.empty().addClass('d-none');

        if (query.length > 0) {
            let filtered = contacts.filter(c => c.toLowerCase().includes(query));
            if (filtered.length > 0) {
                $list.removeClass('d-none');
                filtered.forEach(contact => {
                    $list.append(`<li class="list-group-item item-contact">${contact}</li>`);
                });
            }
        }
    });

    $(document).on('click', '.item-contact', function () {
        $('#searchContact').val($(this).text());
        $('#autocompleteList').addClass('d-none');
    });

    $('#sendMoneyForm').on('submit', function (e) {
        e.preventDefault();
        let amount = parseFloat($('#sendAmount').val());
        let contact = $('#searchContact').val();
        let balance = parseFloat(localStorage.getItem('balance'));

        if (amount > balance) {
            alert('Fondos insuficientes para completar la transacción.');
            return;
        }

        balance -= amount;
        localStorage.setItem('balance', balance);
        saveTransaction(`Envío a ${contact}`, amount, 'minus');

        alert(`Transferencia enviada con éxito a ${contact} por un monto de $${amount}`);
        window.location.href = 'menu.html';
    });

    // ---- 6. AGREGAR NUEVO CONTACTO ----
    $('#addContactForm').on('submit', function (e) {
        e.preventDefault();
        let newContact = $('#newContactName').val().trim();
        let currentContacts = JSON.parse(localStorage.getItem('contacts'));

        if (!currentContacts.includes(newContact)) {
            currentContacts.push(newContact);
            localStorage.setItem('contacts', JSON.stringify(currentContacts));
            alert(`${newContact} ha sido añadido a tu agenda.`);
            $('#newContactName').val('');
            contacts = currentContacts;
        }
    });

    // ---- 7. HISTORIAL DE TRANSACCIONES ----
    if ($('#transactionTableBody').length > 0) {
        let history = JSON.parse(localStorage.getItem('history'));
        let $table = $('#transactionTableBody');
        $table.empty();

        history.reverse().forEach(t => {
            let badgeClass = t.type === 'plus' ? 'text-success' : 'text-danger';
            let alignClass = 'text-right';
            let prefix = t.type === 'plus' ? '+' : '-';
            $table.append(`
                <tr>
                    <td>${t.date}</td>
                    <td>${t.desc}</td>
                    <td class="${badgeClass} ${alignClass} font-weight-bold">${prefix}$${t.amount.toLocaleString('es-CL')}</td>
                </tr>
            `);
        });
    }

    function saveTransaction(desc, amount, type) {
        let history = JSON.parse(localStorage.getItem('history'));
        let today = new Date().toLocaleDateString('es-CL');
        history.push({ date: today, desc: desc, amount: amount, type: type });
        localStorage.setItem('history', JSON.stringify(history));
    }
});