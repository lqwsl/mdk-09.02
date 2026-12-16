import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { FestivalEvent } from "../data/events";

export type ParticipationFormat = "offline" | "online";

export type RegistrationItem = {
    id: number;
    participantName: string;
    email: string;
    eventId: number;
    eventTitle: string;
    format: ParticipationFormat;
    agreedToRules: boolean;
};

type RegistrationFormValues = {
    participantName: string;
    email: string;
    selectedEventId: string;
    format: ParticipationFormat;
    agreedToRules: boolean;
};

type RegistrationFormProps = {
    events: FestivalEvent[];
    onAddRegistration: (registration: Omit<RegistrationItem, "id">) => void;
};

export function RegistrationForm({ events, onAddRegistration }: RegistrationFormProps) {
    const defaultEventId = events[0] ? String(events[0].id) : "";

    const initialValues: RegistrationFormValues = {
        participantName: "",
        email: "",
        selectedEventId: defaultEventId,
        format: "offline",
        agreedToRules: false
    };

    const [formValues, setFormValues] = useState<RegistrationFormValues>(initialValues);
    const [errorMessage, setErrorMessage] = useState("");

    function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
        const value = event.currentTarget.value;
        setFormValues((current) => ({
            ...current,
            participantName: value
        }));
    }

    function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
        const value = event.currentTarget.value;
        setFormValues((current) => ({
            ...current,
            email: value
        }));
    }

    function handleEventChange(event: ChangeEvent<HTMLSelectElement>) {
        const value = event.currentTarget.value;
        setFormValues((current) => ({
            ...current,
            selectedEventId: value
        }));
    }

    function handleFormatChange(event: ChangeEvent<HTMLInputElement>) {
        const value = event.currentTarget.value;
        if (value === "offline" || value === "online") {
            setFormValues((current) => ({
                ...current,
                format: value
            }));
        }
    }

    function handleAgreementChange(event: ChangeEvent<HTMLInputElement>) {
        const checked = event.currentTarget.checked;
        setFormValues((current) => ({
            ...current,
            agreedToRules: checked
        }));
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const cleanName = formValues.participantName.trim();
        const cleanEmail = formValues.email.trim();
        const chosenEventId = Number(formValues.selectedEventId);
        const chosenEvent = events.find((item) => item.id === chosenEventId);

        if (cleanName.length < 2) {
            setErrorMessage("Введите имя участника — не менее 2 символов без пробелов.");
            return;
        }

        if (cleanEmail === "") {
            setErrorMessage("Укажите электронную почту.");
            return;
        }

        if (!chosenEvent) {
            setErrorMessage("Выберите мероприятие из списка.");
            return;
        }

        if (!formValues.agreedToRules) {
            setErrorMessage("Подтвердите согласие с правилами участия.");
            return;
        }

        setErrorMessage("");
        onAddRegistration({
            participantName: cleanName,
            email: cleanEmail,
            eventId: chosenEvent.id,
            eventTitle: chosenEvent.title,
            format: formValues.format,
            agreedToRules: formValues.agreedToRules
        });

        setFormValues(initialValues);
    }

    return (
        <form className="registration-form" onSubmit={handleSubmit}>
            <div className="form-field">
                <label htmlFor="participant-name">Имя участника</label>
                <input
                    id="participant-name"
                    name="participantName"
                    type="text"
                    value={formValues.participantName}
                    onChange={handleNameChange}
                    required
                    minLength={2}
                />
            </div>

            <div className="form-field">
                <label htmlFor="participant-email">Электронная почта</label>
                <input
                    id="participant-email"
                    name="email"
                    type="email"
                    value={formValues.email}
                    onChange={handleEmailChange}
                    required
                />
            </div>

            <div className="form-field">
                <label htmlFor="event-select">Мероприятие</label>
                <select
                    id="event-select"
                    name="eventId"
                    value={formValues.selectedEventId}
                    onChange={handleEventChange}
                >
                    {events.map((eventItem) => (
                        <option key={eventItem.id} value={String(eventItem.id)}>
                            {eventItem.title} ({eventItem.date})
                        </option>
                    ))}
                </select>
            </div>

            <fieldset className="form-field">
                <legend>Формат участия</legend>
                <label className="radio-label">
                    <input
                        type="radio"
                        name="participationFormat"
                        value="offline"
                        checked={formValues.format === "offline"}
                        onChange={handleFormatChange}
                    />
                    Очно
                </label>
                <label className="radio-label">
                    <input
                        type="radio"
                        name="participationFormat"
                        value="online"
                        checked={formValues.format === "online"}
                        onChange={handleFormatChange}
                    />
                    Онлайн
                </label>
            </fieldset>

            <div className="form-field">
                <label className="checkbox-label">
                    <input
                        type="checkbox"
                        name="agreedToRules"
                        checked={formValues.agreedToRules}
                        onChange={handleAgreementChange}
                        required
                    />
                    Согласен с правилами участия
                </label>
            </div>

            {errorMessage !== "" && <p className="form-error">{errorMessage}</p>}

            <button type="submit">Отправить заявку</button>
        </form>
    );
}