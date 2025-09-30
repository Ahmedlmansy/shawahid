import React from "react";
import Header from "../components/Header";
import Slider from "../components/Slider";
import About from "../components/About";
import Servies from "../components/Servies";
import LatestProjects from "../components/latestProjects";
import CustomerOpinions from "../components/CustomerOpinions";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <header>
        <Header />
      </header>
      <div className="">
        <Slider />
      </div>
      <div className="about">
        <About />
      </div>
      <div className="servies">
        <Servies />
      </div>
      <div className="latestProjects">
        <LatestProjects />
      </div>
      <div className="CustomerOpinions">
        <CustomerOpinions />
        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  );
}
