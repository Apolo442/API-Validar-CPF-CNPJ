export function normalizeDigits(value = '') {
    return String(value).replace(/\D+/g, '');
}

/* Função que vai normalizar o ID Númerico usando REGEX.
 Ex: CPF: 123.456.789-00 => 12345678900 */