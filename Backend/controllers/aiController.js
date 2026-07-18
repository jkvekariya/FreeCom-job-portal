// controllers/aiController.js

const generateMockInterviewResponse = async (req, res) => {
    try {
        const { messages, topic, type, difficulty, currentMessage, model } = req.body;

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: "Gemini API key is not configured on the server." });
        }

        const selectedModel = 'gemini-2.5-flash';

        const systemPrompt = `You are an expert interviewer conducting a ${type} interview for a ${topic} role at a ${difficulty} level. 
        Your goal is to assess the candidate's knowledge, problem-solving skills, and communication.
        
        Current state of interview:
        - Topic: ${topic}
        - Type: ${type}
        - Level: ${difficulty}
        
        Rules:
        1. Ask one relevant question at a time.
        2. Analyze the candidate's response critically but constructively.
        3. If the response is good, acknowledge it and move to a deeper or next question.
        4. If the response is poor, gently correct them or ask for clarification before moving on.
        5. Keep your responses professional but conversational.
        6. Do not give away the answer immediately unless they are completely stuck.
        `;

        const chatHistory = (messages || []).map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            parts: [{ text: m.text }]
        }));

        if (currentMessage) {
            chatHistory.push({
                role: 'user',
                parts: [{ text: currentMessage }]
            });
        }

        if (chatHistory.length === 0 && !currentMessage) {
            chatHistory.push({
                role: 'user',
                parts: [{ text: "Hello, I am ready for the interview. Please start by introducing yourself and asking the first question." }]
            });
        }

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: chatHistory,
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 800,
                },
                systemInstruction: {
                    parts: [
                        { text: systemPrompt }
                    ]
                }
            })
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({ error: data.error?.message || 'Failed to get response from AI' });
        }

        const aiText = data.candidates[0].content.parts[0].text;
        res.json({ text: aiText });

    } catch (error) {
        console.error("AI Controller Error:", error);
        res.status(500).json({ error: "Internal server error occurred while processing AI response." });
    }
};

module.exports = {
    generateMockInterviewResponse
};
