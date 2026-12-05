import React from "react";
import { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

import { createGlobalStyle } from "styled-components";

import Index from "./pages/main.jsx";
import AboutUs from "./pages/about-us.jsx";

import PubDep from "./pages/pubdep/publishing-dept.jsx";
import LatestIssue from "./pages/pubdep/latest-issue.jsx";
import PublishWithUs from "./pages/pubdep/publish-with-us.jsx";
import StyleGuide from "./pages/pubdep/style-guide.jsx";
import PubDepApplications from "./pages/pubdep/pubdep-applications.jsx";
import ArticlesIndex from "./pages/pubdep/articles-index.jsx";
import GDPR from "./pages/pubdep/privacy.jsx";

import PeerReviewerCriteria from "./pages/pubdep/peer-reviewer-criteria.jsx";
import EditorChecklist from "./pages/pubdep/editor-checklist.jsx";
import TableOfArticles from "./pages/pubdep/table-of-articles.jsx";

import Events from "./pages/events/events.jsx";
import CurrentEvent from "./pages/events/current.jsx";
import PastEvent from "./pages/events/past.jsx";
import FutureEvent from "./pages/events/future.jsx";

// past events
import TSE from "./pages/events/systems-experiment.jsx";
import CIV from "./pages/events/civ-past.jsx";

// archived pages
import ArchivePages from "./pages/archive-pages.jsx";

import ARCHIVEMainWithTSE from "./pages/archive/main-with-TSE.jsx";
import ARCHIVECIV from "./pages/archive/civ.jsx";
import ARCHIVETSE from "./pages/archive/systems-event.jsx";
import ARCHIVEPublishWithUs from "./pages/archive/publish-with-us.jsx";


import NotFound from "./pages/404.jsx";

const GlobalStyles = createGlobalStyle`
    @import url('https://fonts.googleapis.com/css2?family=PT+Serif+Caption:ital@0;1&display=swap'); 
    * {
        font-family: "PT Serif Caption", serif;
        font-weight: 400;
    }
    b {
        font-weight: 600;
    }
`;

function ScrollToHash() {
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;

        const id = hash.slice(1);

        const interval = setInterval(() => {
            const element = document.getElementById(id);

            if (element) {
                element.scrollIntoView();
                clearInterval(interval);
            }
        }, 50);

        return () => clearInterval(interval);
    }, [hash]);

    return null;
}

function Debug() {
    const location = useLocation();

    console.log(location.pathname);

    return null;
}

function ImscRedirect() {
    const { imsc } = useParams();
    const [isIMSC, setIsIMSC] = useState(true);

    useEffect(() => {
        if (!imsc) {
            setIsIMSC(false);
            return;
        }

        if (!imsc.startsWith("j(") && !imsc.startsWith("s-") && !imsc.startsWith("c-")) {
            setIsIMSC(false);
            return;
        }

        if (imsc[0] === "j") {
            const editionN = imsc[2];
            window.location.href = `/database/published/journal/${editionN}/${imsc}/${imsc}.pdf`;
        } else if (imsc[0] === "s" || imsc[0] === "c") {
            window.location.href = `/database/published/substack/${imsc}/${imsc}.pdf`;
        }
        window.history.pushState({}, "", `/${imsc}`);
    }, [imsc]);

    if (!isIMSC) {
        return <NotFound />;
    }

    return null;
}

export default function App() {
    return (
        <Router>
            <GlobalStyles />
            <ScrollToHash />
            <Debug />

            <Switch>
                <Route exact path="/" component={Index} />
                <Route exact path="/about-us" component={AboutUs} />
                <Route exact path="/pubdep" component={PubDep} />

                <Route exact path="/pubdep/latest-issue" component={LatestIssue} />
                <Route exact path="/pubdep/imspd-index" component={ArticlesIndex} />
                <Route exact path="/pubdep/jobs" component={PubDepApplications} />

                <Route exact path="/pubdep/peer-review" component={PeerReviewerCriteria} />
                <Route exact path="/pubdep/editor-checklist" component={EditorChecklist} />
                <Route exact path="/pubdep/table-of-articles" component={TableOfArticles} />

                <Route exact path="/publish-with-us" component={PublishWithUs} />
                <Route exact path="/publish-with-us/style-guide" component={StyleGuide} />
                <Route exact path="/publish-with-us/your-rights" component={GDPR} />

                <Route exact path="/events" component={Events} />

                <Route exact path="/events/current" component={CurrentEvent} />
                <Route exact path="/events/future" component={FutureEvent} />
                <Route exact path="/events/past" component={PastEvent} />

                <Route exact path="/events/past/systems-experiment" component={TSE} />
                <Route exact path="/events/past/civ" component={CIV} />

                <Route exact path="/archive" component={ArchivePages} />
                <Route exact path="/archive/tse" component={ARCHIVETSE} />
                <Route exact path="/archive/civ" component={ARCHIVECIV} />
                <Route exact path="/archive/tse-main" component={ARCHIVEMainWithTSE} />
                <Route exact path="/archive/publish-with-us" component={ARCHIVEPublishWithUs} />

                <Route path="/:imsc" component={ImscRedirect} />

                <Route path="*" component={NotFound} />
            </Switch>
        </Router>
    );
}