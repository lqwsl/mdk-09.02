export type FestivalEvent = {
    id: number;
    title: string;
    date: string;
    location: string;
    description: string;
    registrationOpen: boolean;
};

export const festivalEvents: FestivalEvent[] = [
    {
        id: 1,
        title: "Открытие и утренний акустический сет",
        date: "18 июля, 12:00",
        location: "Главная сцена",
        description: "Спокойная живая музыка и знакомство с площадками фестиваля.",
        registrationOpen: true
    },
    {
        id: 2,
        title: "Мастер-класс по городской фотографии",
        date: "18 июля, 14:30",
        location: "Лекторий",
        description: "Практическое занятие по работе со светом и композицией.",
        registrationOpen: true
    },
    {
        id: 3,
        title: "Создание керамической посуды",
        date: "18 июля, 16:30",
        location: "Творческая мастерская",
        description: "Лепка и роспись изделий для новичков, все материалы выдаются на месте.",
        registrationOpen: false
    },
    {
        id: 4,
        title: "Вечерний концерт и кинопоказ",
        date: "18 июля, 19:30",
        location: "Открытый амфитеатр",
        description: "Выступления местных групп и показ короткометражного кино.",
        registrationOpen: true
    }
];