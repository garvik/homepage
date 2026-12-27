import { GithubSvg } from "./github-svg";
import { LinkedInSvg } from "./linkedin-svg";

export function Footer() {
    return (
        <footer className="mt-4 flex gap-2">
            <a
                href="https://www.linkedin.com/in/-cichy/"
                aria-label="LinkedIn"
                className="p-1.75"
                target="_blank"
                rel="noreferrer"
            >
                <LinkedInSvg width={30} height={30} />
            </a>
            <a href="https://github.com/garvik" aria-label="GitHub" className="p-1.75" target="_blank" rel="noreferrer">
                <GithubSvg width={30} height={30} />
            </a>
        </footer>
    );
}
