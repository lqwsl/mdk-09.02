export function ProgramSection() {
    return (
        <section id="program" className="section">
            <div className="container">
                <h2>Программа фестиваля</h2>
                <div className="program-list">
                    <article className="program-card">
                        <h3>Открытие и утренний акустический сет</h3>
                        <p className="event-time">12:00 – 14:00</p>
                        <p>Спокойная живая музыка и знакомство с площадками фестиваля.</p>
                    </article>

                    <article className="program-card">
                        <h3>Мастер-классы по графике и керамике</h3>
                        <p className="event-time">14:30 – 17:30</p>
                        <p>Практические занятия для новичков с готовыми материалами на месте.</p>
                    </article>

                    <article className="program-card">
                        <h3>Вечерний концерт и кинопоказ</h3>
                        <p className="event-time">18:30 – 21:30</p>
                        <p>Выступления местных групп и просмотр короткометражного кино под открытым небом.</p>
                    </article>
                </div>
            </div>
        </section>
    );
}