import "./App.css";
import Navbar from "./navbar.jsx";
import Frontpage from "./frontpage.jsx";
import Page2 from "./page2.jsx";
import Page4 from "./page4.jsx";
import Footer from "./footer.jsx";
import Link from "./link.jsx";

// import Mytest from "./test.jsx";
function App() {
  return (
    <>
      {/* <Mytest /> */}
      <Link></Link>
      <div className="body min-h-screen w-full bg-green-950 ">
        <Navbar></Navbar>
        <Frontpage></Frontpage>
        <Page2 />
        <Page4></Page4>
      </div>
      <div>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
