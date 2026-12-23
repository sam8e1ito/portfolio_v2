import { Header } from "./components/Header";
import { HeroSection } from "./components/Sections/Hero/HeroSection";

export default function App() {
    return (
        <>
            <Header />
            <main>
                <HeroSection />
                <h2>Main</h2>
            </main>
        </>
    );
}
