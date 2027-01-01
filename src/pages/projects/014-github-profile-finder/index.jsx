import { useState } from "react";
import {
    FiArrowRight,
    FiAlertCircle,
    FiBriefcase,
    FiCalendar,
    FiCode,
    FiExternalLink,
    FiGitBranch,
    FiGithub,
    FiLink,
    FiMapPin,
    FiSearch,
    FiStar,
    FiUsers,
} from "react-icons/fi";
import heroArtwork from "./images/github-discovery-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import { getGitHubProfile, getTopRepositories } from "./githubApi";
import styles from "./styles.module.css";

const formatCount = (value = 0) => new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
}).format(value);

const formatJoinDate = (date) => new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
}).format(new Date(date));

const GitHubProfileFinder = () => {
    const [username, setUsername] = useState("");
    const [profile, setProfile] = useState(null);
    const [repositories, setRepositories] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (event) => {
        event.preventDefault();
        const searchTerm = username.trim();
        if (!searchTerm) {
            setError("Enter a GitHub username to search.");
            return;
        }

        setIsLoading(true);
        setError("");
        setProfile(null);
        setRepositories([]);

        try {
            const [profileData, repositoryData] = await Promise.all([
                getGitHubProfile(searchTerm),
                getTopRepositories(searchTerm),
            ]);
            setProfile(profileData);
            setRepositories(repositoryData.items || []);
        } catch (requestError) {
            if (requestError.response?.status === 404) {
                setError("We could not find that GitHub username. Check it and try again.");
            } else if (requestError.response?.status === 403) {
                setError("GitHub's request limit was reached. Please wait a little and try again.");
            } else if (requestError.response?.status === 422) {
                setError("That search could not be processed. Check the username and try again.");
            } else if (requestError.request) {
                setError("Could not reach GitHub. Check your connection and try again.");
            } else {
                setError("The profile could not be loaded. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const websiteUrl = profile?.blog
        ? (/^https?:\/\//i.test(profile.blog) ? profile.blog : `https://${profile.blog}`)
        : "";

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiGithub /> MINI PROJECT 14 <span className={styles.heroDot} /> DEVELOPER DISCOVERY</p>
                        <h1 className={styles.title}>Every profile has a <span>story to explore.</span></h1>
                        <p className={styles.intro}>Look up a GitHub username and get a quick read on their work, community, and standout repositories.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#github-workspace">Find a profile <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiUsers /> People and projects</span><span><FiStar /> Starred work</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>PROFILE EXPLORER</span><span><i /> PUBLIC DATA</span></div><img className={styles.heroImage} src={heroArtwork} alt="A profile card connected to orbiting repository tiles" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiGithub /></span><span><strong>Discover the work behind the handle</strong><small>Profiles, activity, and repositories</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="Axios requests profile and repository data from the GitHub REST API. Controlled input, async loading and error state, and conditional rendering update the interface as each username is searched."
                    concepts={["Shared Axios instance", "REST API requests", "Async state and error handling", "Conditional rendering"]}
                />

                <section className={styles.workspace} id="github-workspace" aria-label="GitHub profile finder">
                    <form className={styles.searchPanel} onSubmit={handleSearch}>
                        <div className={styles.panelHeading}>
                            <span className={styles.icon}><FiGithub aria-hidden="true" /></span>
                            <div>
                                <p className={styles.cardEyebrow}>SEARCH GITHUB</p>
                                <h2 className={styles.cardTitle}>Whose profile do you want to find?</h2>
                            </div>
                        </div>
                        <label className={styles.usernameField}>
                            <span className={styles.visuallyHidden}>GitHub username</span>
                            <FiSearch aria-hidden="true" />
                            <input
                                type="search"
                                value={username}
                                onChange={(event) => setUsername(event.target.value)}
                                placeholder="For example, octocat"
                                autoComplete="off"
                                disabled={isLoading}
                            />
                        </label>
                        <button className={styles.searchButton} type="submit" disabled={isLoading} aria-busy={isLoading}>
                            {isLoading ? <><span className={styles.spinner} aria-hidden="true" /> Searching...</> : <><FiSearch aria-hidden="true" /> Find profile</>}
                        </button>
                        {error && <p className={styles.error} role="alert"><FiAlertCircle aria-hidden="true" /> {error}</p>}
                    </form>

                    {profile ? (
                        <div className={styles.results} aria-live="polite">
                            <section className={styles.profileCard} aria-labelledby="github-profile-name">
                                <div className={styles.profileTop}>
                                    <img className={styles.avatar} src={profile.avatar_url} alt={`${profile.login}'s GitHub avatar`} />
                                    <div className={styles.profileInfo}>
                                        <div className={styles.profileTitleRow}>
                                            <div>
                                                <p className={styles.cardEyebrow}>GITHUB PROFILE</p>
                                                <h2 className={styles.profileName} id="github-profile-name">{profile.name || profile.login}</h2>
                                                <p className={styles.login}>@{profile.login}</p>
                                            </div>
                                            <a className={styles.profileLink} href={profile.html_url} target="_blank" rel="noreferrer">
                                                View profile <FiExternalLink aria-hidden="true" />
                                            </a>
                                        </div>
                                        {profile.bio && <p className={styles.bio}>{profile.bio}</p>}
                                        <div className={styles.profileMeta}>
                                            {profile.location && <span><FiMapPin aria-hidden="true" /> {profile.location}</span>}
                                            {profile.company && <span><FiBriefcase aria-hidden="true" /> {profile.company}</span>}
                                            {websiteUrl && <a href={websiteUrl} target="_blank" rel="noreferrer"><FiLink aria-hidden="true" /> {profile.blog} <FiExternalLink aria-hidden="true" /></a>}
                                            {profile.created_at && <span><FiCalendar aria-hidden="true" /> Joined {formatJoinDate(profile.created_at)}</span>}
                                        </div>
                                    </div>
                                </div>

                                <dl className={styles.stats}>
                                    <div className={styles.stat}><dt><FiCode aria-hidden="true" /> Public repositories</dt><dd>{formatCount(profile.public_repos)}</dd></div>
                                    <div className={styles.stat}><dt><FiUsers aria-hidden="true" /> Followers</dt><dd>{formatCount(profile.followers)}</dd></div>
                                    <div className={styles.stat}><dt><FiUsers aria-hidden="true" /> Following</dt><dd>{formatCount(profile.following)}</dd></div>
                                </dl>
                            </section>

                            <section className={styles.repositories} aria-labelledby="top-repositories-title">
                                <div className={styles.sectionHeading}>
                                    <div>
                                        <p className={styles.cardEyebrow}>POPULAR WORK</p>
                                        <h2 className={styles.cardTitle} id="top-repositories-title">Top repositories</h2>
                                    </div>
                                    <span className={styles.resultCount}>{repositories.length} shown</span>
                                </div>
                                {repositories.length ? (
                                    <ul className={styles.repoGrid} role="list">
                                        {repositories.map((repository) => (
                                            <li className={styles.repoCard} key={repository.id}>
                                                <h3><a href={repository.html_url} target="_blank" rel="noreferrer">{repository.name}<FiExternalLink aria-hidden="true" /></a></h3>
                                                <p className={styles.repoDescription}>{repository.description || "No description provided."}</p>
                                                <div className={styles.repoMeta}>
                                                    {repository.language && <span><i className={styles.languageDot} aria-hidden="true" />{repository.language}</span>}
                                                    <span><FiStar aria-hidden="true" /> {formatCount(repository.stargazers_count)}</span>
                                                    <span><FiGitBranch aria-hidden="true" /> {formatCount(repository.forks_count)}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className={styles.noRepositories}>This profile has no public repositories to show.</p>
                                )}
                            </section>
                        </div>
                    ) : (
                        <section className={styles.emptyState} aria-live="polite">
                            <span className={styles.emptyIcon}><FiGithub aria-hidden="true" /></span>
                            <h2>Search for a GitHub profile</h2>
                            <p>Enter a username to see public profile details and top repositories.</p>
                        </section>
                    )}
                </section>
            </main>
        </div>
    );
};

export default GitHubProfileFinder;