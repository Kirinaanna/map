import ErrorRepository from './Map.js';

describe('ErrorRepository', () => {
    let errorRepo;

    beforeEach(() => {
        errorRepo = new ErrorRepository();
    });

    describe('Constructor', () => {
        test('должен создавать экземпляр класса ErrorRepository', () => {
            expect(errorRepo).toBeInstanceOf(ErrorRepository);
        });

        test('должен инициализировать коллекцию Map с кодами ошибок', () => {
            expect(errorRepo.errors).toBeInstanceOf(Map);
            expect(errorRepo.errors.size).toBe(10);
        });

        test('должен содержать все предопределенные коды ошибок', () => {
            const expectedCodes = [
                'ERR_001', 'ERR_002', 'ERR_003', 'ERR_004', 'ERR_005',
                'ERR_006', 'ERR_007', 'ERR_008', 'ERR_009', 'ERR_010'
            ];

            expectedCodes.forEach(code => {
                expect(errorRepo.errors.has(code)).toBe(true);
            });
        });

        test('должен содержать правильные описания для каждого кода ошибки', () => {
            expect(errorRepo.errors.get('ERR_001')).toBe('Деление на ноль недопустимо');
            expect(errorRepo.errors.get('ERR_002')).toBe('Несоответствие типов данных');
            expect(errorRepo.errors.get('ERR_003')).toBe('Элемент не найден');
            expect(errorRepo.errors.get('ERR_004')).toBe('Недостаточно прав доступа');
            expect(errorRepo.errors.get('ERR_005')).toBe('Превышен лимит попыток');
            expect(errorRepo.errors.get('ERR_006')).toBe('Некорректный формат данных');
            expect(errorRepo.errors.get('ERR_007')).toBe('Соединение с сервером потеряно');
            expect(errorRepo.errors.get('ERR_008')).toBe('Файл не существует');
            expect(errorRepo.errors.get('ERR_009')).toBe('Недостаточно памяти');
            expect(errorRepo.errors.get('ERR_010')).toBe('Операция отменена пользователем');
        });
    });

    describe('translate method', () => {
        test('должен возвращать правильное описание для существующего кода ERR_001', () => {
            const result = errorRepo.translate('ERR_001');
            expect(result).toBe('Деление на ноль недопустимо');
        });

        test('должен возвращать правильное описание для существующего кода ERR_002', () => {
            const result = errorRepo.translate('ERR_002');
            expect(result).toBe('Несоответствие типов данных');
        });

        test('должен возвращать правильное описание для существующего кода ERR_003', () => {
            const result = errorRepo.translate('ERR_003');
            expect(result).toBe('Элемент не найден');
        });

        test('должен возвращать правильное описание для существующего кода ERR_004', () => {
            const result = errorRepo.translate('ERR_004');
            expect(result).toBe('Недостаточно прав доступа');
        });

        test('должен возвращать правильное описание для существующего кода ERR_005', () => {
            const result = errorRepo.translate('ERR_005');
            expect(result).toBe('Превышен лимит попыток');
        });

        test('должен возвращать правильное описание для существующего кода ERR_006', () => {
            const result = errorRepo.translate('ERR_006');
            expect(result).toBe('Некорректный формат данных');
        });

        test('должен возвращать правильное описание для существующего кода ERR_007', () => {
            const result = errorRepo.translate('ERR_007');
            expect(result).toBe('Соединение с сервером потеряно');
        });

        test('должен возвращать правильное описание для существующего кода ERR_008', () => {
            const result = errorRepo.translate('ERR_008');
            expect(result).toBe('Файл не существует');
        });

        test('должен возвращать правильное описание для существующего кода ERR_009', () => {
            const result = errorRepo.translate('ERR_009');
            expect(result).toBe('Недостаточно памяти');
        });

        test('должен возвращать правильное описание для существующего кода ERR_010', () => {
            const result = errorRepo.translate('ERR_010');
            expect(result).toBe('Операция отменена пользователем');
        });

        test('должен возвращать "Unknown error" для несуществующего кода', () => {
            const result = errorRepo.translate('ERR_999');
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для пустой строки', () => {
            const result = errorRepo.translate('');
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для null', () => {
            const result = errorRepo.translate(null);
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для undefined', () => {
            const result = errorRepo.translate(undefined);
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для числового кода', () => {
            const result = errorRepo.translate(123);
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для кода с неправильным форматом', () => {
            const result = errorRepo.translate('ERROR_001');
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для кода в нижнем регистре', () => {
            const result = errorRepo.translate('err_001');
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для кода с пробелами', () => {
            const result = errorRepo.translate(' ERR_001 ');
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для объекта', () => {
            const result = errorRepo.translate({});
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для массива', () => {
            const result = errorRepo.translate([]);
            expect(result).toBe('Unknown error');
        });

        test('должен возвращать "Unknown error" для булевого значения', () => {
            const result = errorRepo.translate(true);
            expect(result).toBe('Unknown error');
        });
    });

    describe('Edge cases and error handling', () => {
        test('метод translate должен быть функцией', () => {
            expect(typeof errorRepo.translate).toBe('function');
        });

        test('метод translate должен принимать один аргумент', () => {
            expect(errorRepo.translate.length).toBe(1);
        });

        test('метод translate должен работать без аргументов', () => {
            const result = errorRepo.translate();
            expect(result).toBe('Unknown error');
        });

        test('метод translate должен работать с несколькими аргументами (игнорировать лишние)', () => {
            const result = errorRepo.translate('ERR_001', 'extra', 'args');
            expect(result).toBe('Деление на ноль недопустимо');
        });
    });
});
