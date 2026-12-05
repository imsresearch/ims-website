import React from "react";
import { Helmet } from "react-helmet";

import TopHeader from "../../components/TopHeader";
import JournalFooter from "../../components/JournalFooter";

import "../../styles/peer-reviewer-criteria.css";

export default function PeerReviewerCriteria() {
    return (
        <div className="peer-review-page">
            <Helmet>
                <title>Peer reviewer critera | IMS</title>
                <meta name="application-name" content="Peer reviewer critera | IMS" />
                <meta name="description" content="Access the peer reviewer criteria for reviewing manuscripts." />
            </Helmet>

            <TopHeader />

            <main className="peer-review-section">
                <div className="peer-review-container">
                    <h1 id="peer-review-criteria">Peer review criteria</h1>
                    <hr class="small-hr"/>
                    <p>
                        <em>
                            This criteria includes yes/no questions that you may tick off, but also required your <b>expert</b> evaluation of whether the article meets them to what degree.
                            <br/><br/>
                            You <b>do not</b> need to edit anything, just point out the issues.
                        </em>
                    </p>
                    <p>
                        <em>Ignore irrelevant criteria</em>
                    </p>
                    <hr class="big-hr"/>

                    <h2 id="research-specific">Research specific</h2>
                    <p>
                        <b>Method</b>
                    </p>
                    <ul>
                        <li>Are methods and results described in sufficient detail?</li>
                        <li>Does the method ensure reproducibility?</li>
                        <li>Are the methods, sample sizes, results, and data analysis valid?</li>
                        <li>Does the method used correctly answer the research question?</li>
                        <li>Are the study&#39;s limitations discussed and addressed?</li>
                    </ul>
                    <p>
                        <b>Accuracy</b>
                    </p>
                    <ul>
                        <li>Are all forms of bias addressed?</li>
                        <li>
                            Are the data reported accurate?
                            <ul>
                                <li>(You may check this by confirming with the author, or adding numbers up yourself)</li>
                            </ul>
                        </li>
                        <li>Is anything factually incorrect?</li>
                        <li>Is there sufficient evidence to support the hypothesis?</li>
                    </ul>

                    <hr class="small-hr"/>

                    <h2 id="references">References</h2>
                    <ul>
                        <li>Are cited references accurate?</li>
                        <li>Are any references out of date, irrelevant, or obsolete?</li>
                    </ul>

                    <hr class="small-hr"/>

                    <h2 id="quality">Quality</h2>
                    <ul>
                        <li>Will the article add to existing knowledge?</li>
                        <li>Is anything missing, cherry-picked, or otherwise misleading?</li>
                    </ul>

                    <hr class="small-hr"/>
                    
                    <h2 id="clarity">Clarity</h2>
                    <ul>
                        <li>Is the language clear and unambiguous?</li>
                        <li>Is the title clear, informative, and representative of the paper?</li>
                        <li>Is the question being addressed defined?</li>
                    </ul>

                    <hr class="small-hr"/>

                    <h2 id="intro">Abstract, introduction</h2>
                    <ul>
                        <li>Does the abstract effectively summarize the work with no inconsistencies?</li>
                        <li>Does the introduction summarize the relevant and up-to-date background?</li>
                    </ul>

                    <hr class="small-hr"/>

                    <h2 id="diagrams">Diagrams</h2>
                    <ul>
                        <li>Are figures fully described and accurate?</li>
                        <li>Are any diagrams misleading or incomplete?</li>
                    </ul>

                    <hr class="small-hr"/>
                    
                    <h2 id="other-information">Other information</h2>
                    <p>
                        Please indicate any particular part of the manuscript, data, or analyses that you feel is outside the scope of your expertise, or that you were unable to assess fully.
                        <br/><br/>
                        If the work has flaws that may prohibit its publication, please detail this to the editor.
                        <br/><br/>
                        You may also request further data or improvements outside this criteria that could strengthen the manuscript.</p>
                </div>
            </main>

            <JournalFooter />
        </div>
    );
}
