
import { Route, Routes } from "react-router-dom";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Service } from "./components/Service";
import { Footer } from "./components/Footer";
import { Content } from "./components/Content";
import { Contact } from "./components/Contact";
import { Blog } from "./components/Blog";
import { IndexScreen } from "./components/IndexScreen";
import { Explore } from "./components/Explore";


function App() {
  return (
    <div>
       <Header/>
       
       <Routes>
          <Route path="/" element={<IndexScreen/>} />
           <Route path="/home" element={<Home/>}  />
           <Route path="/contact" element={<Contact/>} />       
           <Route path="/content" element={<Content/>}  />
           <Route path="/about" element={<About/>}  />
           <Route path="/service" element={<Service/>} />
           <Route path="/blog" Component={Blog}  />
           <Route path="/explore" Component={Explore}  />
       </Routes>
       <Footer/>
    </div>
  );
}

export default App;
