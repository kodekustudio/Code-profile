import Hero from '../components/Hero';
import Features from '../components/Features';
import SuitableFor from '../components/SuitableFor';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';

export default function LandingPage() {
    return (
        <>
            <Hero />
            <Features />
            <SuitableFor />
            <Pricing />
            <FAQ />
        </>
    );
}
