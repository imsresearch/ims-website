import React from "react";
import { Helmet } from "react-helmet";
import TopHeader from "../../components/TopHeader";
import LowerHeader from "../../components/LowerHeader";
import JournalFooter from "../../components/JournalFooter";

import "../../styles/publish-with-us.css";

export default function PublishWithUs() {
    return (
        <div className="pubdep-apps-page">
            <Helmet>
                <title>Publish with us | IMS</title>
                <meta name="application-name" content="Publishing Department Applications | IMS" />
                <meta name="description" content="Information about how to publish with the IMS Publishing Department." />
            </Helmet>

            <TopHeader />
            <LowerHeader />

            <section className="publish-layout">
                {/* content */}
                <main className="publish-content">
                    <h1 id="main">Publishing with the IMS</h1>
                    <ol className="publish-section-box">
                        <h2>Submitting</h2>
                        <li className="publish-main-li">
                            Post your manuscript to <a href="https://discord.com/channels/1461415682586574850/1461421415361286362">the drafts channel</a> in the <a href="https://discord.gg/rBJfNtpSQu">main server</a>
                            <ul>
                                <li>This is so that institute members can see initial drafts and the development of ideas</li>
                            </ul>
                        </li>
                        <li className="publish-main-li" style={{paddingBottom: 0}}>Send your manuscript document in <a href="https://discord.com/channels/1477760554465624217/1512581534610362568">#manuscript-submissions</a></li>
                        <div className="publish-ping-choice-box">
                            <span className="publish-main-li">
                                Submissions to the journal
                                <hr className="small-hr" style={{marginBottom: "12px"}}/>
                                <strong>Ping</strong> the @Journal Coordinator
                            </span>
                            <span className="publish-main-li">
                                Submissions to the Substack
                                <hr className="small-hr" style={{marginBottom: "12px"}}/>
                                <strong>Ping</strong> the @Press Coordinator
                            </span>
                        </div>
                        <ul>
                            <li style={{listStyleType: "disclosure-closed"}}><p><b>Please only submit .docx, .txt, or other text-based documents.</b></p></li>
                        </ul>
                        <li className="publish-main-li">Begin working with your assigned editors in the assigned private channel</li>
                    </ol>

                    <hr className="big-hr"/>

                    <ul className="publish-section-box">
                        <h2>Publishing places</h2>
                        <li className="publish-main-li">
                            The IMS website: <a href="https://imsresearch.pages.dev/#articles">https://imsresearch.pages.dev/#articles</a>
                        </li>
                        <li className="publish-main-li">
                            The Substack page: <a href="https://imsresearch.substack.com">https://imsresearch.substack.com</a>
                        </li>
                        <li className="publish-main-li">
                            The IMS database: <a href="https://github.com/imsresearch/imsresearch.github.io/tree/main/public/database">https://github.com/imsresearch/imsresearch.github.io/tree/main/public/database</a>
                        </li>
                    </ul>
                </main>
            </section>

            <JournalFooter />
        </div>
    );
}
