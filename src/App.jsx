import React from "react";
import { initialData } from "./data";
import CommentsSection from "./components/CommentsSection";
import "./index.css"; // tumhara CSS

const App = () => {
  return (
    <main className="app">
      <div className="container">
        <CommentsSection initialData={initialData} />
      </div>
    </main>
  );
};

export default App;
