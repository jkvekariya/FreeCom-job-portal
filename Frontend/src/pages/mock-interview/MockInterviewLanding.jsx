import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bot, Briefcase, User, Sparkles, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const MockInterviewLanding = () => {
    const navigate = useNavigate();
    const [topic, setTopic] = useState('');
    const [type, setType] = useState('technical');
    const [difficulty, setDifficulty] = useState('intermediate');

    const handleStart = () => {
        if (!topic) return;
        navigate('/mock-interview/session', {
            state: { topic, type, difficulty }
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 flex flex-col items-center justify-center">
            <div className="max-w-4xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center justify-center p-3 mb-6 rounded-full bg-blue-100 dark:bg-blue-900/30">
                        <Bot className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
                        AI-Powered Mock Interviews
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Master your next interview with our advanced AI interviewer. Practice real-world scenarios, get instant feedback, and boost your confidence.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        <Card className="border-2 border-blue-100 dark:border-blue-900 shadow-xl overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
                            <CardHeader>
                                <CardTitle className="text-2xl">Configure Session</CardTitle>
                                <CardDescription>Customize your interview experience</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="topic">Interview Topic / Job Role</Label>
                                    <Input
                                        id="topic"
                                        placeholder="e.g. React Developer, Project Manager, Python"
                                        value={topic}
                                        onChange={(e) => setTopic(e.target.value)}
                                        className="h-12 text-lg"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Interview Type</Label>
                                    <Select value={type} onValueChange={setType}>
                                        <SelectTrigger className="h-12">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="technical">
                                                <div className="flex items-center">
                                                    <Briefcase className="w-4 h-4 mr-2" />
                                                    Technical Interview
                                                </div>
                                            </SelectItem>
                                            <SelectItem value="behavioral">
                                                <div className="flex items-center">
                                                    <User className="w-4 h-4 mr-2" />
                                                    Behavioral (HR)
                                                </div>
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Difficulty Level</Label>
                                    <Select value={difficulty} onValueChange={setDifficulty}>
                                        <SelectTrigger className="h-12">
                                            <SelectValue placeholder="Select difficulty" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="junior">Junior / Entry Level</SelectItem>
                                            <SelectItem value="intermediate">Intermediate</SelectItem>
                                            <SelectItem value="senior">Senior / Expert</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <Button
                                    onClick={handleStart}
                                    disabled={!topic}
                                    className="w-full h-12 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                                >
                                    Start Interview <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        className="space-y-6"
                    >
                        <Card className="bg-white/50 dark:bg-gray-900/50 backdrop-blur border-none shadow-none">
                            <CardContent className="pt-6">
                                <div className="flex items-start space-x-4 mb-6">
                                    <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                        <Sparkles className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-1">AI-Powered Insights</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Receive instant, personalized feedback on your answers, including clarity, relevance, and technical accuracy.</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 mb-6">
                                    <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                                        <Briefcase className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-1">Industry Standard Questions</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Questions are curated based on current industry trends and real interview experiences.</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                                        <User className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-1">Behavioral Coaching</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Improve your soft skills and learn how to present your experiences effectively with structural guidance (STAR method).</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default MockInterviewLanding;
