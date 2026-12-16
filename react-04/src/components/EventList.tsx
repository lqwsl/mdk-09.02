import type { FestivalEvent } from "../data/events";
import { EventCard } from "./EventCard";

type EventListProps = {
    events: FestivalEvent[];
};

export function EventList({ events }: EventListProps) {
    if (events.length === 0) {
        return <p>Пока нет запланированных мероприятий.</p>;
    }

    return (
        <div className="event-list">
            {events.map((eventItem) => (
                <EventCard key={eventItem.id} event={eventItem} />
            ))}
        </div>
    );
}