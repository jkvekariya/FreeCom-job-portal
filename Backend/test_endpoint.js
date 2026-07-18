const http = require('http');

http.get('http://localhost:4000/api/messages/conversations/company/bc9a4646-ea70-43a6-997b-aee30508537b', (res) => {
    let rawData = '';
    res.on('data', (chunk) => { rawData += chunk; });
    res.on('end', () => {
        try {
            console.log("RESPONSE NO HANG:", rawData);
        } catch (e) {
            console.error(e.message);
        }
    });
}).on('error', (e) => {
    console.error(`Got error: ${e.message}`);
});
