import { useState } from "react";
import { SiteHeader } from "./components/SiteHeader";
import { HeroSection } from "./components/HeroSection";
import { Section } from "./components/Section";
import { EventList } from "./components/EventList";
import { VisitCounter } from "./components/VisitCounter";
import { SavedPlaces } from "./components/SavedPlaces";
import { RegistrationForm } from "./components/RegistrationForm";
import type { RegistrationItem } from "./components/RegistrationForm";
import { RegistrationList } from "./components/RegistrationList";
import { VenueSection } from "./components/VenueSection";
import { SiteFooter } from "./components/SiteFooter";
import { festivalEvents } from "./data/events";
import "./App.css";

export default function App() {
    const [registrations, setRegistrations] = useState<RegistrationItem[]>([]);
    const [nextRegistrationId, setNextRegistrationId] = useState(1);

    function handleAddRegistration(newData: Omit<RegistrationItem, "id">) {
        const createdItem: RegistrationItem = {
            ...newData,
            id: nextRegistrationId
        };

        setRegistrations((current) => [...current, createdItem]);
        setNextRegistrationId((current) => current + 1);
    }

    return (
        <>
            <SiteHeader />
            <main>
                <HeroSection />
                <Section id="program" title="Программа фестиваля">
                    <EventList events={festivalEvents} />
                </Section>
                <Section id="visits" title="Счётчик посещений">
                    <VisitCounter />
                </Section>
                <Section id="places" title="Сохранённые площадки">
                    <SavedPlaces />
                </Section>
                <Section id="registration" title="Регистрация на мероприятие">
                    <RegistrationForm
                        events={festivalEvents}
                        onAddRegistration={handleAddRegistration}
                    />
                    <RegistrationList registrations={registrations} />
                </Section>
                <VenueSection />
            </main>
            <SiteFooter />
        </>
    );
}