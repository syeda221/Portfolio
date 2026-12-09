import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";

// Home 3 Section 8 - CTA / Ready to turn marketing

const ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

export default function Section8() {
    return (
        <section
            id="contact"
            className="home-3-section-8 bg-cover pt-120 pb-120 bg-neutral-900"
            data-background="/assets/imgs/pages/bg-img-3.webp"
            style={{
                backgroundImage: "url(/assets/imgs/pages/bg-img-3.webp)",
                backgroundSize: "cover",
            }}
        >
            <div className="container">
                <div className="row g-4 align-items-center">
                    <div className="col-lg-8 mx-auto text-center">
                        <h2 className="reveal-text mb-0 text-white">
                            <RevealText>Looking for a reliable full-stack developer?</RevealText>
                        </h2>
                        <p className="text-white fz-xl py-4">
                            Whether you&apos;re a founder building a custom product or a team scaling up, let&apos;s build fast, secure software together.
                        </p>
                        <div
                            className="at-btn-group at-btn-group-transparent at_fade_anim justify-content-center"
                            data-delay=".4"
                            data-fade-from="bottom"
                            data-ease="bounce"
                        >
                            <a
                                className="at-btn-circle"
                                href="https://wa.me/923363110155?text=Hi%20Qunoot%2C%20I%27d%20like%20to%20discuss%20a%20project%20or%20opportunity%20with%20you."
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {ARROW_SVG}
                            </a>
                            <a
                                className="at-btn z-index-1"
                                href="https://wa.me/923363110155?text=Hi%20Qunoot%2C%20I%27d%20like%20to%20discuss%20a%20project%20or%20opportunity%20with%20you."
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Let&apos;s Connect
                            </a>
                            <a
                                className="at-btn-circle"
                                href="https://wa.me/923363110155?text=Hi%20Qunoot%2C%20I%27d%20like%20to%20discuss%20a%20project%20or%20opportunity%20with%20you."
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {ARROW_SVG}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
