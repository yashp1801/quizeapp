import React from "react";
import { useState } from "react";
import data from "./data";

const App = () => {
  const [optionSelected, setOptionSelected] = useState(null);
  const [currScore, setCurrScore] = useState(0);
  const [questionsCount, setQuestionsCount] = useState(0);

  const currentQuestion = data[questionsCount];

  const handleClick = () => {
    if (currentQuestion.answer === optionSelected) {
      setCurrScore(currScore + 1);
      setQuestionsCount(questionsCount + 1);
      setOptionSelected(null);
    } else {
      setQuestionsCount(questionsCount + 1);
      setOptionSelected(null);
    }
  };
  if (questionsCount === data.length) {
    return (
      <div>
        <h1>Quiz Complete! 🎉</h1>
        <p>
          Your score is {currScore} out of {data.length}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="quizewrapper">
        <div className="container">
          <h1>{currentQuestion.question}</h1>
          <div>
            {currentQuestion.options.map((item) => {
              return (
                <button
                  onClick={() => setOptionSelected(item.option)}
                  key={item.id}
                >
                  {item.option}
                </button>
              );
            })}
          </div>
          {optionSelected && (
            <button onClick={() => handleClick()}>Next</button>
          )}
        </div>
        {questionsCount === 4 ? (
          <h1>Quiz Done! Your score is {currScore} </h1>
        ) : (
          ""
        )}
      </div>
    </>
  );
};

export default App;
