import { GithubSvg } from "./github-svg";
import { LinkedInSvg } from "./linkedin-svg";

export function Footer() {
    return (
        <footer className="h-[50px] flex-[0]">
            <a href="https://www.linkedin.com/in/-cichy/" className="m-[5px]" target="_blank" rel="noreferrer">
                {" "}
                <LinkedInSvg width={30} height={30} className="inline align-baseline" />
            </a>
            <a href="https://github.com/garvik" className="m-[5px]" target="_blank" rel="noreferrer">
                <GithubSvg width={30} height={30} className="inline align-baseline" />
            </a>
        </footer>
    );
}
