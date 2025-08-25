import React, { useState } from "react";

function FlashCards() {
  const [selectedId, setSelectedId] = useState(null);

  function handleClick(id) {
    setSelectedId(id !== selectedId ? id : null);
  }

  const questions = [
    {
      id: 3457,
      question: "What language is React based on?",
      answer: "JavaScript",
    },
    {
      id: 7336,
      question: "What are the building blocks of React apps?",
      answer: "Components",
    },
    {
      id: 8832,
      question:
        "What's the name of the syntax we use to describe a UI in React?",
      answer: "JSX",
    },
    {
      id: 1297,
      question: "How to pass data from parent to child components?",
      answer: "Props",
    },
    {
      id: 9103,
      question: "How to give components memory?",
      answer: "useState hook",
    },
    {
      id: 2002,
      question:
        "What do we call an input element that is completely synchronised with state?",
      answer: "Controlled element",
    },
    {
      id: 2001,
      question: "What is ReactJS?",
      answer:
        "ReactJS is a JavaScript library used to build reusable components for the view layer in the MVC architecture.",
    },
    {
      id: 2003,
      question: "What is virtual DOM in React?",
      answer:
        "The Virtual DOM in React is an in-memory representation of the actual DOM.",
    },
    {
      id: 2004,
      question: "How do browsers read JSX?",
      answer:
        "The web browsers read JSX with the help of a transpiler. Transpilers are used to convert JSX into JavaScript. The transpiler used is called Babel.",
    },
    {
      id: 2005,
      question:
        "What is a key in React?",
      answer: "A key is a special string attribute you need to include when creating lists of elements in React.",
    },
  ];

  return (
    <>
      <div className="flashcards grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {questions.map((q) => (
          <div
            key={q.id}
            className={q.id === selectedId ? "selected" : ""}
            onClick={() => handleClick(q.id)}
          >
            <p>{q.id === selectedId ? q.answer : q.question}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default FlashCards;
