"use client";
import Image from "next/image";
import styles from "./page.module.css";

import { useState } from "react";

function Square({value, onSquareClick, highlight}: {value: string | null, onSquareClick: () => void, highlight: boolean}){
  return <button onClick={onSquareClick} className={styles.square}>{highlight ? <b>{value}</b> : value}</button>
}

function Board({xIsNext, squares, onPlay}: {xIsNext: boolean, squares: Array<string | null>, onPlay: (nextSquares: Array<string | null>) => void}){

  
  function handleClick(i: number) {
    if (squares[i] || calculateWinner(squares)){
      return;
    }
    const newSquare = squares.slice();
    newSquare[i] = xIsNext ? "X" : "O";
    onPlay(newSquare);
  }
  
  const winner = calculateWinner(squares);
  const status = winner != null ? `Winner: ${squares[winner[0]]}` : `Next player: ${xIsNext ? "X" : "O"}`;
  const board: React.JSX.Element[] = [0, 1, 2].map((column_value, column_idx) => {
    return (
      <div className={styles.board_row} key={column_value}>
        {[1, 2, 3].map((row_value, row_idx) => {
          const id: number = column_value * 3 + row_value;
          return <Square key={id} value={squares[id - 1]} onSquareClick={() => handleClick(id - 1)} highlight={winner ? winner.includes(id - 1) : false} />
        })}
      </div>
    );
  });

  return (
    <>
      <div className={styles.status}>{status}</div>
      {board}
    </>
  );
}

function calculateWinner(squares: Array<string | null>): number[] | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  for(let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return lines[i];
    };
  }

  return null;
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares: Array<string | null>) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    const lastMoveIndex = move > 0 ? squares.findIndex((value, idx) => value !== history[move - 1][idx]) : 1;
    const description = move > 0 ? `Go to move #${move}: ${move % 2 === 1 ? "X" : "O"} in (${Math.floor(lastMoveIndex / 3)}, ${lastMoveIndex % 3})` : "Go to game Start";
    return (
      <li key={move}>
          {(history.length - 1) === move ?
            <p>You are at move #{move}</p>
            :
            <button onClick={() => jumpTo(move)}>{description}</button>
          }
      </li>
    )
  })

  return (
    <div className={styles.game}>
      <div className={styles.board}>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
      </div>
      <div className={styles.info}>
        <ol>{moves}</ol>
      </div>
    </div>
  )
}