export function VenueSection() {
    const address = "Центральный городской парк, аллея Вдохновения, 12";

    return (
        <section id="venue" className="section section-alt">
            <div className="container">
                <h2>Место проведения</h2>
                <p className="venue-address">{address}</p>
                <p>
                    Фестиваль проходит на ровной парковой территории рядом с главным входом. Для гостей работают
                    велопарковка, питьевые фонтанчики, зоны отдыха и навесы от солнца.
                </p>
            </div>
        </section>
    );
}