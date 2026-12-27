
function Hand() {
    return <span className="animate-hand">👋</span>;
}


export function Main() {
    return (
        <main className="grid w-full grid-cols-[1fr_min(65ch,calc(100%-64px))_1fr] gap-x-8 *:col-start-2">
            <p className="mb-0 text-[2rem] leading-[0.8] text-primary">
                <Hand />
                Hi, I&apos;m
            </p>
            <h1 className="text-[5rem] leading-[1.15] font-bold text-secondary">Mike</h1>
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
