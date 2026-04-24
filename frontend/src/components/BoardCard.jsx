import React from 'react';
import { useNavigate } from 'react-router-dom';

const BoardCard = ({ board, onDelete }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/board/${board._id}`);
  };

  return (
    <div className="card p-6 cursor-pointer hover:scale-105 transition-transform duration-200">
      <div className="flex justify-between items-start">
        <div onClick={handleClick} className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {board.title}
          </h3>
          <p className="text-sm text-gray-500">
            Created {new Date(board.createdAt).toLocaleDateString()}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(board._id);
          }}
          className="text-gray-400 hover:text-red-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default BoardCard;