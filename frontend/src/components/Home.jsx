import React, { useEffect } from "react";
import Navbar from "./shared/Navbar";
import HeroSection from "./HeroSection";
import CategoryCarousel from "./CategoryCarousel";
import LatestJobs from "./LatestJobs";
import Footer from "./shared/Footer";
import LatestJobCards from "./LatestJobCards";
import useGetAllJobs from "@/hooks/useGetAllJobs";



const Home = () => {
  useGetAllJobs()
  return (
    <div>
      <Navbar />
      <HeroSection />
      <CategoryCarousel />
      <LatestJobs /> 
       <LatestJobCards />
       <Footer />
    </div>
  );
};

export default Home;
