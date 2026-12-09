export function HeroSection() {
    const eventName = "Городской фестиваль «Светлый двор»";
    const eventDate = "18 июля 2026 года, с 12:00 до 22:00";
    const description =
        "Весь день на открытом воздухе: акустическая музыка, творческие мастер-классы, книжный обмен и уютные встречи.";

    return (
        <section id="hero" className="hero-section">
            <div className="container">
                <p className="event-date">{eventDate}</p>
                <h1>{eventName}</h1>
                <p className="hero-description">{description}</p>
                <div className="hero-banner">
                    <img
                        src="https://placehold.co/900x340/e9eef5/1f2937?text=Festival+Park"
                        alt="Площадка городского фестиваля в парке"
                        className="hero-image"
                    />
                </div>
            </div>
        </section>
    );
}