import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Send, User, Bot, AlertCircle, Loader2, StopCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

const InterviewSession = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { topic, type, difficulty } = location.state || {};

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const messagesEndRef = useRef(null);
    const initializedRef = useRef(false);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const generateAIResponse = async (userMessage) => {
        setLoading(true);
        setError('');

        try {
            const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000';
            const response = await fetch(`${baseUrl}/api/ai/mock-interview`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    messages,
                    topic,
                    type,
                    difficulty,
                    currentMessage: userMessage
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to get response from AI');
            }

            setMessages(prev => [...prev, { sender: 'ai', text: data.text }]);
        } catch (err) {
            setError(err.message);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Redirect if no state / trigger initial ai message
    useEffect(() => {
        if (!topic) {
            navigate('/mock-interview');
            return;
        }
        if (!initializedRef.current) {
            initializedRef.current = true;
            generateAIResponse();
        }
    }, [topic, navigate]);

    const handleSend = () => {
        if (!input.trim() || loading) return;

        const userText = input;
        setInput('');
        setMessages(prev => [...prev, { sender: 'user', text: userText }]);
        generateAIResponse(userText);
    };

    const handleEndInterview = () => {
        navigate('/mock-interview/results', {
            state: { messages, topic, type, difficulty }
        });
    };

    return (
        <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <div className="bg-white dark:bg-gray-800 border-b p-4 flex items-center justify-between shadow-sm">
                <div>
                    <h1 className="font-bold text-lg">{topic} Interview</h1>
                    <p className="text-xs text-gray-500 capitalize">{type} • {difficulty}</p>
                </div>
                <Button variant="destructive" size="sm" onClick={handleEndInterview}>
                    <StopCircle className="w-4 h-4 mr-2" /> End Session
                </Button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex items-start max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mx-2 
                        ${msg.sender === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                                {msg.sender === 'user' ? <User size={18} /> : <Bot size={18} />}
                            </div>

                            <div className={`p-3 rounded-lg text-sm whitespace-pre-wrap leading-relaxed shadow-sm
                        ${msg.sender === 'user'
                                    ? 'bg-blue-600 text-white rounded-tr-none'
                                    : 'bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-tl-none'}`}>
                                {msg.text}
                            </div>
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 p-3 rounded-lg rounded-tl-none border shadow-sm mx-10">
                            <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                            <span className="text-xs text-gray-400">AI is thinking...</span>
                        </div>
                    </div>
                )}
                {error && (
                    <Alert variant="destructive" className="mx-4 mt-2">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-gray-800 border-t">
                <div className="flex gap-2 max-w-4xl mx-auto">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && !loading && handleSend()}
                        placeholder="Type your answer..."
                        disabled={loading}
                        className="flex-1"
                    />
                    <Button onClick={handleSend} disabled={!input.trim() || loading}>
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default InterviewSession;
