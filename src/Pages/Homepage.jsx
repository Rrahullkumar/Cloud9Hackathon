import FeaturesSection from "../Components/HomeComponent/FeaturesSection.jsx";
import Footer from "../Components/HomeComponent/Footer.jsx";
import Hero from "../Components/HomeComponent/Hero.jsx";

function Homepage(){
    return(
        <>
            {/* Hero Section - Fixed in viewport */}
            <div className="sticky top-0 h-screen z-0">
                <Hero/>
            </div>
            
            {/* Features Section - Slides up over Hero */}
            <div className="relative z-10 bg-[#0a0a0a] rounded-t-3xl  shadow-2xl">
                <FeaturesSection/>
            </div>

            <Footer/>
        </>
    )
}

export default Homepage;
