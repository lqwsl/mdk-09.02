export function SiteHeader() {
    const festivalTitle = "Городской фестиваль «Светлый двор»";

    return (
        <header className="site-header">
            <div className="container header-inner">
                <span className="logo-text">{festivalTitle}</span>
                <nav className="nav-links">
                    <a href="#hero">О событии</a>
                    <a href="#program">Программа</a>
                    <a href="#venue">Площадка</a>
                    <a href="#contacts">Контакты</a>
                </nav>
            </div>
        </header>
    );
}