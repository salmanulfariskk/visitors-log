import React from "react";
import Visitors from "../components/Visitors";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-200">
      <h1 className="text-center text-black text-2xl font-semibold pt-8">
        Add Visitors and List
      </h1>

      <div className="flex justify-end px-6">
        <button className="p-2 bg-blue-600 text-white rounded-md mt-4 hover:bg-blue-700 transition-all">
          Add Visitor
        </button>
      </div>

      <Visitors />
    </div>
  );
};

export default App;
