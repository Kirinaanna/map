class ErrorRepository {
    constructor() {
        this.errors = new Map([
            ['ERR_001', 'Деление на ноль недопустимо'],
            ['ERR_002', 'Несоответствие типов данных'],
            ['ERR_003', 'Элемент не найден'],
            ['ERR_004', 'Недостаточно прав доступа'],
            ['ERR_005', 'Превышен лимит попыток']
        ]);
    }

    translate(code) {
        // Проверяем, есть ли код ошибки в коллекции
        if (this.errors.has(code)) {
            return this.errors.get(code);
        }
        return 'Unknown error';
    }
}

export default ErrorRepository;
