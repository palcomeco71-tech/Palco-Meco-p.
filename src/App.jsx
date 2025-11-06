import "bootstrap/dist/css/bootstrap.min.css";
import "./Components/Css/Navigation.css";
import "./App.css";

import Attendee from "./pages/Attendee";
import Conference from "./pages/Conference";
import Payments from "./pages/Payment";
import Records from "./pages/Records";
import Registration from "./pages/Registration";
import Session from "./pages/Session";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App-Content">
      <BrowserRouter>
        <Navigation />
        <Routes>
           <Route path="/attendees" element={<Attendee />} />
          <Route path="/conferences" element={<Conference />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/records" element={<Records />} />
          <Route path="/registrations" element={<Registration />} />
          <Route path="/sessions" element={<Session />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;