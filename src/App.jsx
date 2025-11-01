import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import Blog from "./pages/Blog"

const App = () => {
  return (
    <Routes>
     <Route path="/" element={<Layout/>}>
     <Route path="/" element={<Home/>}/>
      <Route path="/blog" element={<Blog/>}/>
     </Route>
     <Route path="*" element={<NotFound/>}/>
    </Routes>
  );
};

export default App;
