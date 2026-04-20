$(document).ready(function () {
    // Получаем элементы
    let nameInput = $('#name-input');
    let phoneInput = $('#phone-input');
    let addContactBtn = $('#add-contact-btn');
    let searchInput = $('#search-input');
    let searchBtn = $('#search-btn');
    let showAllBtn = $('#show-all-btn');
    let contactCounter = $('#contact-counter');
    let contactsList = $('#contacts-list');
    let clearAllBtn = $('#clear-all-btn');

    // Функция обновления счётчика
    function updateCounter() {
        let count = $('#contacts-list .contact-item').length;
        contactCounter.text(`Всего контактов: ${count}`);
    }

    // Добавление контакта
    addContactBtn.click(function () {
        let name = nameInput.val().trim();
        let phone = phoneInput.val().trim();

        if (name === '' || phone === '') {
            alert('Заполните оба поля!');
            return;
        }

        let newContact = $('<li>')
            .addClass('contact-item')
            .html(`
                <div class="contact-info">
                    <div class="contact-name">${name}</div>
                    <div class="contact-phone">${phone}</div>
                </div>
                <div class="contact-actions">
                    <button class="delete-btn">Удалить</button>
                </div>
            `);

        contactsList.append(newContact);

        nameInput.val('');
        phoneInput.val('');

        updateCounter();
    });

    // Удаление контакта через делегирование
    contactsList.on('click', '.delete-btn', function () {
        let confirmed = confirm('Вы уверены?');

        if (!confirmed) {
            return;
        }

        $(this).closest('.contact-item').remove();
        updateCounter();
    });

    // Очистка всего списка
    clearAllBtn.click(function () {
        let confirmed = confirm('Вы уверены, что хотите удалить все контакты?');

        if (!confirmed) {
            return;
        }

        contactsList.empty();
        updateCounter();
    });

    // Поиск контактов
    searchBtn.click(function () {
        let searchText = searchInput.val().trim().toLowerCase();

        $('#contacts-list .contact-item').each(function () {
            let name = $(this).find('.contact-name').text().toLowerCase();
            let phone = $(this).find('.contact-phone').text().toLowerCase();

            if (name.includes(searchText) || phone.includes(searchText)) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });

    // Показать все контакты
    showAllBtn.click(function () {
        $('#contacts-list .contact-item').show();
        searchInput.val('');
    });
});