import { useState } from "react";

type SavedPlace = {
    id: number;
    title: string;
};

const availablePlaces: SavedPlace[] = [
    { id: 1, title: "Главная сцена" },
    { id: 2, title: "Лекторий" },
    { id: 3, title: "Творческая мастерская" },
    { id: 4, title: "Открытый амфитеатр" }
];

export function SavedPlaces() {
    const [savedPlaces, setSavedPlaces] = useState<SavedPlace[]>([]);

    function addPlace(place: SavedPlace) {
        setSavedPlaces((current) => {
            const alreadySaved = current.some((item) => item.id === place.id);
            if (alreadySaved) {
                return current;
            }
            return [...current, place];
        });
    }

    function removePlace(placeId: number) {
        setSavedPlaces((current) => current.filter((item) => item.id !== placeId));
    }

    return (
        <div className="saved-places">
            <div className="place-buttons">
                {availablePlaces.map((place) => (
                    <button key={place.id} type="button" onClick={() => addPlace(place)}>
                        + {place.title}
                    </button>
                ))}
            </div>

            {savedPlaces.length === 0 ? (
                <p>Список сохранённых площадок пока пуст.</p>
            ) : (
                <ul className="saved-list">
                    {savedPlaces.map((item) => (
                        <li key={item.id} className="saved-item">
                            <span>{item.title}</span>
                            <button type="button" onClick={() => removePlace(item.id)}>
                                Удалить
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}