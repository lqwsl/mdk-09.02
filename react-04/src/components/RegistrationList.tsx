import type { RegistrationItem } from "./RegistrationForm";

type RegistrationListProps = {
    registrations: RegistrationItem[];
};

export function RegistrationList({ registrations }: RegistrationListProps) {
    if (registrations.length === 0) {
        return <p>Заявок пока нет. Заполните форму выше, чтобы записаться на событие.</p>;
    }

    return (
        <div className="registration-list">
            <h3>Отправленные заявки ({registrations.length})</h3>
            <ul>
                {registrations.map((item) => (
                    <li key={item.id} className="registration-card">
                        <strong>{item.participantName}</strong> ({item.email})
                        <div>Мероприятие: {item.eventTitle}</div>
                        <div>Формат: {item.format === "offline" ? "Очно" : "Онлайн"}</div>
                    </li>
                ))}
            </ul>
        </div>
    );
}