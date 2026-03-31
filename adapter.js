import express from 'express';

const app = express();
app.use(express.json());

// Example message builder
function buildMessage(eventType, object) {
    return `Event: ${eventType}, Data: ${JSON.stringify(object)}`;
}

app.post('/creem-webhook', async (req, res) => {
    res.sendStatus(200); // acknowledge immediately

    const { eventType, object } = req.body;

    const message = buildMessage(eventType, object);

    try {
        await fetch('http://127.0.0.1:18789/hooks/agent', {
            method: 'POST',
            headers: {
                'x-openclaw-token': 'your-secret',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message,
                wakeMode: 'now',
                deliver: true,
                channel: 'telegram'
            })
        });
    } catch (err) {
        console.error('Error forwarding to OpenClaw:', err);
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});