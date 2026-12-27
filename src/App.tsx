import { Header } from "./components/Header";
import { HeroSection } from "./components/Sections/Hero";
import { StackSection } from "./components/Sections/Stack";

export default function App() {
    return (
        <>
            <Header />
            <main>
                <HeroSection />

                <hr />

                <StackSection />
            </main>
        </>
    );
}
