import React from "react";

const Spinner = ({content}) => {
  return (
    <div className="flex items-center justify-center h-screen flex-col">
      <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin">
        
      </div>
      <span className="text-2xl font-bold">{
          content
        }</span>
    </div>
  );
};

export default Spinner;