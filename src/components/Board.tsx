import React from 'react';
    import Square from './Square';

    interface BoardProps {
      squares: ('X' | 'O' | null)[];
      onClick: (i: number) => void;
    }

    const Board: React.FC<BoardProps> = ({ squares, onClick }) => {
      const renderSquare = (i: number) => {
        return <Square value={squares[i]} onClick={() => onClick(i)} />;
      };

      return (
        <div className="grid grid-cols-3 gap-4 p-4 bg-gray-200 rounded-xl shadow-2xl">
          {Array(9).fill(null).map((_, i) => (
            <React.Fragment key={i}>
              {renderSquare(i)}
            </React.Fragment>
          ))}
        </div>
      );
    };

    export default Board;
