import "./App.css";
import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import News from "./Components/News";
import LoadingBar from "react-top-loading-bar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  const pageSize = 15;
  const ApiKey = process.env.REACT_APP_NEWS_APIKEY;
  const [progress, setProgress] = useState(0);

  return (
    <div>
      <Router basename="/NewsMonkey">
        <Navbar />
        <LoadingBar color="#f11946" height={2} progress={progress} />
        <Routes>
          <Route
            path="/"
            element={
              <News ApiKey={ApiKey} setProgress={setProgress} key="general" pageSize={pageSize} country="us" category="general"
              />
            }
          />

          <Route
            path="/sports"
            element={
              <News ApiKey={ApiKey} setProgress={setProgress} key="sports" pageSize={pageSize} country="us"category="sports"/>
            }
          />

          <Route
            path="/business"
            element={
              <News ApiKey={ApiKey} setProgress={setProgress} key="business" pageSize={pageSize} country="us" category="business"/>
            }
          />

          <Route
            path="/entertainment"
            element={
              <News ApiKey={ApiKey} setProgress={setProgress} key="entertainment" pageSize={pageSize} country="us" category="entertainment"/>
            }
          />

          <Route
            path="/health"
            element={
              <News ApiKey={ApiKey} setProgress={setProgress} key="health" pageSize={pageSize} country="us" category="health"/>
            }
          />

          <Route
            path="/technology"
            element={
              <News ApiKey={ApiKey} setProgress={setProgress} key="technology" pageSize={pageSize} country="us" category="technology"
              />
            }
          />

          <Route
            path="/science"
            element={
              <News ApiKey={ApiKey} setProgress={setProgress} key="science" pageSize={pageSize} country="us" category="science"
              />
            }
          />

          <Route
            path="/home"
            element={
              <News ApiKey={ApiKey} setProgress={setProgress} key="general" pageSize={pageSize} country="us" category="general"/>
            }
          />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
