import React, { useState, useMemo, useCallback } from 'react';
import { DiagnosisStep, EntrepreneurType, Question, DiagnosisResult } from './types';
import { QUESTIONS } from './constants';
import LandingPage from './components/LandingPage';
import Quiz from './components/Quiz';
import LoadingResults from './components/LoadingResults';
import ResultCard from './components/ResultCard';

const App: React.FC = () => {
  const [step, setStep] = useState<DiagnosisStep>('LANDING');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [scores, setScores] = useState<Record<EntrepreneurType, number>>({
    [EntrepreneurType.A]: 0,
    [EntrepreneurType.B]: 0,
    [EntrepreneurType.C]: 0,
    [EntrepreneurType.D]: 0,
  });

  // Fisher-Yates shuffle algorithm
  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const handleStart = useCallback(() => {
    setShuffledQuestions(shuffleArray(QUESTIONS));
    setScores({
      [EntrepreneurType.A]: 0,
      [EntrepreneurType.B]: 0,
      [EntrepreneurType.C]: 0,
      [EntrepreneurType.D]: 0,
    });
    setCurrentQuestionIndex(0);
    setStep('QUIZ');
  }, []);

  const handleAnswer = useCallback((isYes: boolean) => {
    if (isYes) {
      const currentQ = shuffledQuestions[currentQuestionIndex];
      setScores(prev => ({
        ...prev,
        [currentQ.type]: prev[currentQ.type] + 1
      }));
    }

    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('LOADING');
    }
  }, [currentQuestionIndex, shuffledQuestions]);

  const calculateResult = useMemo((): DiagnosisResult => {
    let maxScore = -1;
    const maxTypes: EntrepreneurType[] = [];

    // Find max score
    (Object.values(scores) as number[]).forEach(score => {
      if (score > maxScore) maxScore = score;
    });

    // Find types with max score
    (Object.keys(scores) as EntrepreneurType[]).forEach(type => {
      if (scores[type] === maxScore) {
        maxTypes.push(type);
      }
    });

    // If tie, define primary and secondary (Hybrid)
    // Priority just to have a deterministic "Primary" for UI display: A > B > C > D
    // The content will show Primary, but add a tag for Hybrid if applicable.
    const primaryType = maxTypes[0];
    const isHybrid = maxTypes.length > 1;
    const secondaryType = isHybrid ? maxTypes[1] : undefined;

    return {
      primaryType,
      secondaryType,
      isHybrid,
      scores
    };
  }, [scores]);

  const renderContent = () => {
    switch (step) {
      case 'LANDING':
        return <LandingPage onStart={handleStart} />;
      case 'QUIZ':
        return (
          <Quiz 
            currentQuestion={shuffledQuestions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={shuffledQuestions.length}
            onAnswer={handleAnswer}
          />
        );
      case 'LOADING':
        return <LoadingResults onComplete={() => setStep('RESULT')} />;
      case 'RESULT':
        return <ResultCard result={calculateResult} onRetry={handleStart} />;
      default:
        return null;
    }
  };

  return (
    <div className="font-sans text-stone-200 bg-black min-h-screen">
      {renderContent()}
    </div>
  );
};

export default App;