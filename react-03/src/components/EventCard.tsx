import { useState } from "react";
import type { FestivalEvent } from "../data/events";

type EventCardProps = {
    event: FestivalEvent;
};

export function EventCard({ event }: EventCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);

    function toggleDetails() {
        setIsExpanded((current) => !current);
    }

    function toggleFavorite() {
        setIsFavorite((current) => !current);
    }

    return (
        <article className="event-card">
            <h3>{event.title}</h3>
            <p className="event-meta">
                {event.date} · {event.location}
            </p>
            <p className={event.registrationOpen ? "status-open" : "status-closed"}>
                {event.registrationOpen ? "Регистрация открыта" : "Места закончились"}
            </p>

            <div className="card-actions">
                <button type="button" onClick={toggleDetails}>
                    {isExpanded ? "Скрыть описание" : "Подробнее"}
                </button>
                <button type="button" onClick={toggleFavorite}>
                    {isFavorite ? "В избранном" : "В избранное"}
                </button>
            </div>

            {isExpanded && <p className="event-description">{event.description}</p>}
        </article>
    );
}