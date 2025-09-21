import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import RegularLayout from "./layouts/RegularLayout";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegularLayout />}>
          <Route index path="/" element={<Home />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
