import { SiteHeader } from "./components/SiteHeader";
import { HeroSection } from "./components/HeroSection";
import { Section } from "./components/Section";
import { EventList } from "./components/EventList";
import { VenueSection } from "./components/VenueSection";
import { SiteFooter } from "./components/SiteFooter";
import { festivalEvents } from "./data/events";
import "./App.css";

export default function App() {
    return (
        <>
            <SiteHeader />
            <main>
                <HeroSection />
                <Section id="program" title="Программа фестиваля">
                    <EventList events={festivalEvents} />
                </Section>
                <VenueSection />
            </main>
            <SiteFooter />
        </>
    );
}