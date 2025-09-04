


// QuizAppMain: Main quiz logic and UI
// Handles selection, question flow, scoring, timer, and results
// Uses localStorage
// Uses QuestionCard for rendering

import React, { useState, useEffect } from 'react';

import questionsList from './questions.json';

import { QuestionCard } from './QuestionCard';

function QuizAppMain() {

  // Persistent high score

  const [highScore, setHighScore] = useState(() => {


    const saved = localStorage.getItem('quizHighScore');
    return saved ? JSON.parse(saved) : 0;


  });

  const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard'];

  const TIMER_SECONDS = 30;

  const [allQuestions, setAllQuestions] = useState([]);

  const [difficulty, setDifficulty] = useState(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);


  const [selectedOption, setSelectedOption] = useState(null);
  const [totalScore, setTotalScore] = useState(0);
  const [showFinalResult, setShowFinalResult] = useState(false);



  const [answersByUser, setAnswersByUser] = useState([]);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);


  useEffect(() => {
    if (difficulty) {


      let filtered = questionsList.filter(q => q.difficulty === difficulty);
      setAllQuestions(filtered);



    }
  }, [difficulty]);


  useEffect(() => {


    if (showFinalResult) return;
    setTimeLeft(TIMER_SECONDS);


  }, [currentQuestion, showFinalResult]);


  useEffect(() => {
    if (showFinalResult) return;
    if (timeLeft === 0) {


      handleNextClick();
      return;


    }
    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);


    return () => clearTimeout(timer);


  }, [timeLeft, showFinalResult]);


  function handleOptionClick(optionIndex) {
    setSelectedOption(optionIndex);
  }


  function handleNextClick() {



    let answersCopy = [...answersByUser];
    answersCopy[currentQuestion] = selectedOption;
    setAnswersByUser(answersCopy);


    if (selectedOption === allQuestions[currentQuestion].answer) {
      setTotalScore(totalScore + 1);


    }
    setSelectedOption(null);
    if (currentQuestion + 1 < allQuestions.length)
      
      {
      setCurrentQuestion(currentQuestion + 1);
    } else 
      
      {
      setShowFinalResult(true);
    }
  }


  function handlePreviousClick() {
    if (currentQuestion > 0) {


      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answersByUser[currentQuestion - 1] ?? null);


    }
  }


  function handleSkipClick() {
    setSelectedOption(null);


    if (currentQuestion + 1 < allQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);


    } else 
      
      {
      setShowFinalResult(true);
    }
  }

  // Update high score in localStorage if new score is higher

  useEffect(() => 
    
    {
    if (showFinalResult && totalScore > highScore) {
      setHighScore(totalScore);


      localStorage.setItem('quizHighScore', JSON.stringify(totalScore));
    }


  }, [showFinalResult, totalScore, highScore]);


  function handleRestartClick() {
    setCurrentQuestion(0);

    setSelectedOption(null);

    setTotalScore(0);

    setShowFinalResult(false);

    setAnswersByUser([]);
  }

  if (!difficulty) {
    return (


      <div style={{ maxWidth: 420, margin: '40px auto', fontFamily: 'Inter, sans-serif', background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', padding: 32, textAlign: 'center' }}>
      
      
        <h2 style={{ marginBottom: 24, color: '#0d6efd' }}>Select Difficulty Level</h2>
        {DIFFICULTY_LEVELS.map(level => (
        
        
        
        <button
            key={level}
            onClick={() => setDifficulty(level)}
            style={{ margin: '12px', padding: '12px 28px', background: '#0d6efd', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16, cursor: 'pointer' }}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
       
       
     </button>



        ))}
      </div>


    );
  }
  if (allQuestions.length === 0) {
    return <div style={{ padding: 40 }}>No questions found for selected difficulty.</div>;
  }


  if (showFinalResult) {
    return (
      <div style={{ maxWidth: 420, margin: '40px auto', fontFamily: 'Inter, sans-serif', background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', padding: 32 }}>
      
      
      
        <h2 style={{ textAlign: 'center', color: '#0d6efd', marginBottom: 24 }}>Quiz Finished!</h2>
        <div style={{ margin: '20px 0', fontSize: 20, textAlign: 'center', fontWeight: 700 }}>You scored {totalScore} / {allQuestions.length}</div>
       
        <div style={{ margin: '10px 0', fontSize: 18, textAlign: 'center', color: '#0d6efd' }}>High Score: {highScore}</div>
       
       
        <div>
          {allQuestions.map((q, i) => (
            <div key={i} style={{ marginBottom: 20, padding: 16, borderRadius: 10, background: '#f8f9fa', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}><span style={{ color: '#0d6efd' }}>Q{i + 1}:</span> {q.question}</div>
           
           
              <div style={{ marginBottom: 4 }}>Your answer: <span style={{ color: answersByUser[i] === q.answer ? '#198754' : '#dc3545', fontWeight: 600 }}>{q.options[answersByUser[i]] || 'No answer'} {answersByUser[i] === q.answer ? '✔️' : '❌'}</span></div>
     <div>Correct answer: <span style={{ color: '#198754', fontWeight: 600 }}>{q.options[q.answer]}</span></div>
            </div>
          ))}
        </div>



        <button onClick={handleRestartClick} style={{ marginTop: 20, padding: '12px 28px', background: '#0d6efd', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>Restart Quiz</button>
      </div>
    );



  }

  let currentQ = allQuestions[currentQuestion];

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', fontFamily: 'Inter, sans-serif', background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', padding: 32 }}>
     
     
      <h2 style={{ textAlign: 'center', color: '#0d6efd', marginBottom: 24, fontWeight: 700, fontSize: 28 }}>Quiz App</h2>
     
     
      <div style={{ marginBottom: 18, textAlign: 'center', fontSize: 18, color: '#495057' }}>Question {currentQuestion + 1} of {allQuestions.length}</div>
   <div style={{ marginBottom: 12, textAlign: 'center', fontSize: 16, color: '#dc3545', fontWeight: 600 }}>Time left: {timeLeft}s</div>
      <QuestionCard


        questionText={currentQ.question}

        optionsList={currentQ.options}

        selectedOption={selectedOption}

        onOptionClick={handleOptionClick}


      />
      <div style={{ display: 'flex', gap: 12, marginTop: 32, justifyContent: 'center' }}>
        <button


          onClick={handlePreviousClick}
          disabled={currentQuestion === 0}


          style={{ padding: '12px 20px', background: currentQuestion === 0 ? '#adb5bd' : '#6c757d', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16, cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer' }}
        >Previous</button>
        <button


          onClick={handleSkipClick}
          style={{ padding: '12px 20px', background: '#ffc107', color: '#212529', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16, cursor: 'pointer' }}
        >Skip</button>
        <button



          onClick={handleNextClick}
          disabled={selectedOption === null}
         
         
          style={{ padding: '12px 28px', background: selectedOption === null ? '#adb5bd' : '#0d6efd', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16, cursor: selectedOption === null ? 'not-allowed' : 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', transition: 'background 0.2s' }}
        >
          {currentQuestion + 1 === allQuestions.length ? 'Finish' : 'Next'}
        </button>
      </div>
     
     
      <div style={{ marginTop: 32, textAlign: 'center', fontSize: 18, color: '#198754', fontWeight: 600 }}>Score: {totalScore}</div>
    </div>

    
  );
}

export default QuizAppMain
