import React from "react";

const routeComponents = {
    Home: React.lazy(() => import("./pages/home")),
    About: React.lazy(() => import("./pages/about")),
    Projects: React.lazy(() => import("./pages/projects")),
    HelloWorld: React.lazy(() => import("./pages/projects/000-hello-world")),
    PasswordGenerator: React.lazy(
        () => import("./pages/projects/001-password-generator"),
    ),
    Accordions: React.lazy(() => import("./pages/projects/002-accordions")),
    StarRatings: React.lazy(() => import("./pages/projects/003-star-ratings")),
    CustomTabs: React.lazy(() => import("./pages/projects/004-custom-tabs")),
    Modals: React.lazy(() => import("./pages/projects/005-modals")),
    ThemeSwitcher: React.lazy(
        () => import("./pages/projects/006-theme-switcher"),
    ),
    BmiCalculator: React.lazy(
        () => import("./pages/projects/007-bmi-calculator"),
    ),
    MemoryCardFlipGame: React.lazy(
        () => import("./pages/projects/008-memory-card-flip-game"),
    ),
    PomodoroTimer: React.lazy(
        () => import("./pages/projects/009-pomodoro-countdown-timer"),
    ),
    TypingSpeedTester: React.lazy(
        () => import("./pages/projects/010-typing-speed-tester"),
    ),

    LiveMarkdownPreviewer: React.lazy(
        () => import("./pages/projects/011-live-markdown-previewer"),
    ),

    QRCodeProject: React.lazy(
        () => import("./pages/projects/012-qr-code-generator-scanner"),
    ),

    WeatherDashboard: React.lazy(
        () => import("./pages/projects/013-weather-dashboard"),
    ),
    GitHubProfileFinder: React.lazy(
        () => import("./pages/projects/014-github-profile-finder"),
    ),
    SearchAutocomplete: React.lazy(
        () => import("./pages/projects/015-search-autocomplete"),
    ),
    KanbanBoard: React.lazy(() => import("./pages/projects/016-kanban-board")),
    DiceArena: React.lazy(() => import("./pages/projects/017-dice-arena")),
    FlipLab: React.lazy(() => import("./pages/projects/018-flip-lab")),
    RockPaperScissors: React.lazy(
        () => import("./pages/projects/019-rock-paper-scissors"),
    ),
    GuessTheNumber: React.lazy(() => import("./pages/projects/020-guess-the-number")),
    Stopwatch: React.lazy(() => import("./pages/projects/021-stopwatch")),
    WordAndLetterCounter: React.lazy(() => import("./pages/projects/022-word-and-letter-counter")),
    WaveNote: React.lazy(() => import("./pages/projects/023-wavenote-audio-annotation-studio")),
    PrivacyPolicy: React.lazy(() => import("./pages/legal/privacyPolicy")),
    TermsOfUse: React.lazy(() => import("./pages/legal/termsOfUse")),
    Disclaimer: React.lazy(() => import("./pages/legal/disclaimer")),
    NotFound: React.lazy(() => import("./pages/notFound")),
};

export default routeComponents;
