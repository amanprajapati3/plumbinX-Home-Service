import StatsBar from "../../common/Stats";
import About from "../../homesection/Aboutus";
import Banner from "../../homesection/Banner";
import Blog from "../../homesection/Blog";
import CtaBanner from "../../homesection/CTABanner";
import HowWeWork from "../../homesection/HowweWork";
import Service from "../../homesection/Services";
import Testimonial from "../../homesection/Testimonial";

export default function HomeSection(){
    return(
        <>
        <Banner/>
        <About/>
        <Service limit={4} showViewAll/>
        <HowWeWork/>
        <Testimonial/>
        <Blog limit={4} showViewAll/>
        <StatsBar/>
        <CtaBanner/>
        </>
    )
}