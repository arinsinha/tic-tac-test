import React from 'react';
    import { X, Circle } from 'lucide-react';

    interface SquareProps {
      value: 'X' | 'O' | null;
      onClick: () => void;
    }

    const Square: React.FC<SquareProps> = ({ value, onClick }) => {
      const content = value === 'X' ? <X size={64} className="text-blue-600" /> : value === 'O' ? <Circle size={64} className="text-red-600" /> : null;

      return (
        <button
          className="w-32 h-32 bg-white border-4 border-gray-300 flex items-center justify-center text-5xl font-bold transition-all duration-200 hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-blue-300 rounded-lg shadow-md"
          onClick={onClick}
        >
          {content}
        </button>
      );
    };

    export default Square;
