import { BrowserRouter as Router } from "react-router-dom";
import Home from "./pages/home";
const App = () => {
  return (
    <Router>
      <div style={{ backgroundColor: "#1c1c1c" }}>
        <Home />
      </div>
    </Router>
  );
};

export default App;
