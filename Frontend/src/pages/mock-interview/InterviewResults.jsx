import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Home, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const InterviewResults = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { messages, topic, type, difficulty } = location.state || { messages: [] };

    const userMessages = messages.filter(m => m.sender === 'user').length;
    const aiMessages = messages.filter(m => m.sender === 'ai').length;

    // Simple feedback analysis (mock logic for now, could be passed from AI)
    const feedback = messages.length > 4
        ? "Good job! You answered several questions. Review the chat to see detailed AI feedback on each response."
        : "The session was short. Try to answer more questions next time to get better practice.";

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex flex-col items-center justify-center">
            <Card className="w-full max-w-2xl">
                <CardHeader className="text-center border-b bg-white dark:bg-gray-800 rounded-t-xl">
                    <div className="mx-auto bg-green-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <CardTitle className="text-2xl">Session Completed</CardTitle>
                    <p className="text-gray-500">{topic} • {type} • {difficulty}</p>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                    <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <p className="text-3xl font-bold text-blue-600">{userMessages}</p>
                            <p className="text-sm text-gray-500">Your Responses</p>
                        </div>
                        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                            <p className="text-3xl font-bold text-purple-600">{aiMessages}</p>
                            <p className="text-sm text-gray-500">AI Questions/Feedback</p>
                        </div>
                    </div>

                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                        <h3 className="font-semibold mb-2">Overall Feedback</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                            {feedback}
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <Button variant="outline" className="flex-1" onClick={() => navigate('/mock-interview')}>
                            <Home className="w-4 h-4 mr-2" /> Back to Home
                        </Button>
                        <Button className="flex-1" onClick={() => navigate('/mock-interview/session', { state: { topic, type, difficulty } })}>
                            <RotateCcw className="w-4 h-4 mr-2" /> Start New Session
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default InterviewResults;
