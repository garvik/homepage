function Hand() {
    return <span className="animate-hand">👋</span>;
}

export function Main() {
    return (
        <main className="w-full max-w-160 px-8 text-lg leading-relaxed">
            <p className="mb-0 text-3xl">
                <Hand /> Hi, I&apos;m
            </p>
            <h1 className="mb-8 text-[5rem] leading-none font-bold tracking-tight text-secondary sm:text-9xl">Mike</h1>
            <p>
                Full-stack developer. Likes to experiment with new tech. Cares about little details, optimizations,
                stuff that makes everyday use a little bit better. Mechanical keyboard enthusiast ⌨️.{" "}
                <i>If you can&apos;t hear it from the other side of the room, it&apos;s not clicky enough.</i>
            </p>
            <p>
                Currently working as an architect on a browser-based ERP used by over 100 companies. Tech stack includes
                ASP.NET Core MVC, React, AngularJS, and various Azure services.
            </p>
        </main>
    );
}
