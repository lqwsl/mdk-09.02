import type { FestivalEvent } from "../data/events";

type EventCardProps = {
    event: FestivalEvent;
};

export function EventCard({ event }: EventCardProps) {
    return (
        <article className="event-card">
            <h3>{event.title}</h3>
            <p className="event-meta">
                {event.date} · {event.location}
            </p>
            <p>{event.description}</p>
            <p className={event.registrationOpen ? "status-open" : "status-closed"}>
                {event.registrationOpen ? "Регистрация открыта" : "Места закончились"}
            </p>
        </article>
    );
}