import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import Home from "./pages/Home";
import History from "./pages/History";
import Acharyas from "./pages/Acharyas";
import LatestUpdates from "./components/LatestUpdates";
import UpdateDetail from "./components/UpdateDetail";
import Management from "./pages/Management";
import Contactus from "./pages/Contactus";
// import About from "./pages/About";
// import Courses from "./pages/Courses";
// import Gallery from "./pages/Gallery";
// import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/acharyas" element={<Acharyas />} />
          <Route path="/management" element={<Management/>}/>
          <Route path="/contact-us" element={<Contactus/>} />
          <Route path="/latest-updates" element={<LatestUpdates />} />
          <Route path="/latest-updates/:id" element={<UpdateDetail />} />
          {/* <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/gallery" element={<Gallery />} />
          */}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
