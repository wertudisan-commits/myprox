const ProxyChain = require('proxy-chain');

// Задаем логин и пароль по умолчанию, если они не указаны в настройках Render
const PROXY_USER = process.env.PROXY_USER || 'admin';
const PROXY_PASS = process.env.PROXY_PASS || 'secret123';
// Render автоматически назначает порт через process.env.PORT
const PORT = process.env.PORT || 8000;

const server = new ProxyChain.Server({
    port: PORT,
    // Эта функция проверяет авторизацию при каждом запросе
    prepareRequestFunction: ({ request, username, password }) => {
        if (username !== PROXY_USER || password !== PROXY_PASS) {
            console.log(`[!] Неудачная попытка входа. User: ${username}`);
            return {
                requestAuthentication: true,
                failMsg: 'Доступ запрещен. Неверный логин или пароль.',
            };
        }
        
        console.log(`[+] Успешное подключение к: ${request.url}`);
        return {
            requestAuthentication: false,
        };
    },
});

server.listen(() => {
    console.log(`Прокси-сервер запущен на порту ${server.port}`);
    console.log(`Для подключения используйте логин: ${PROXY_USER} и ваш пароль.`);
});

// Обработка ошибок, чтобы сервер не упал при сбое
server.on('error', (err) => {
    console.error('Ошибка сервера:', err);
});
