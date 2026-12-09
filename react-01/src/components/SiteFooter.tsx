export function SiteFooter() {
    const email = "hello@cityfestival.example";
    const phone = "+7 (900) 123-45-67";

    return (
        <footer id="contacts" className="site-footer">
            <div className="container">
                <h2>Контакты организаторов</h2>
                <p>Команда городских культурных инициатив «Светлый двор».</p>
                <p>Почта: {email} · Телефон: {phone}</p>
            </div>
        </footer>
    );
}