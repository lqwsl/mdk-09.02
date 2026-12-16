import { useState } from "react";

export function VisitCounter() {
    const [visits, setVisits] = useState(0);

    function increaseVisits() {
        setVisits((current) => current + 1);
    }

    function decreaseVisits() {
        setVisits((current) => (current > 0 ? current - 1 : 0));
    }

    function resetVisits() {
        setVisits(0);
    }

    return (
        <div className="counter-box">
            <p className="counter-value">Отмечено посещений: {visits}</p>
            <div className="counter-actions">
                <button type="button" onClick={increaseVisits}>
                    +1
                </button>
                <button type="button" onClick={decreaseVisits} disabled={visits === 0}>
                    -1
                </button>
                <button type="button" onClick={resetVisits}>
                    Сбросить
                </button>
            </div>
        </div>
    );
}