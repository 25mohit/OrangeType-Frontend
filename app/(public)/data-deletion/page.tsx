import StaticPageShell from '@/app/components/StaticContent/StaticPageShell'

const page = () => {
    return (
        <StaticPageShell
            title="Data Deletion Instructions"
            eyebrow="Privacy controls"
            description="Request deletion of your OrangeType account information and connected authentication data."
            updated="January 2026"
            back
        >
                <article className="static-prose">

                    <p className="mb-4">
                        At <span className="static-accent">orangetype.in</span>,
                        we respect your privacy and are committed to protecting your data.
                    </p>

                    <p className="mb-6">
                        If you have logged into our application using Facebook and would like
                        to request deletion of your data, please follow the instructions
                        below.
                    </p>

                    <section className="mb-8">
                        <h2 className="text-xl font-semibold text-primary mb-3">
                            How to Request Data Deletion
                        </h2>

                        <ol className="list-decimal list-inside space-y-2">
                            <li>
                                Send an email to{" "}
                                <span className="static-accent">
                                    support@orangetype.in
                                </span>
                            </li>
                            <li>
                                Use the subject line:{" "}
                                <span className="static-accent">
                                    “Facebook Data Deletion Request”
                                </span>
                            </li>
                            <li>
                                Mention your Facebook-registered email ID or Facebook User ID
                            </li>
                            <li>
                                Clearly state that you want your data deleted
                            </li>
                        </ol>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-xl font-semibold text-primary mb-3">
                            What Data Will Be Deleted
                        </h2>

                        <ul className="list-disc list-inside space-y-2">
                            <li>User profile information</li>
                            <li>Email address (if provided)</li>
                            <li>Authentication identifiers</li>
                            <li>Any activity or usage data associated with your account</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-xl font-semibold text-primary mb-3">
                            Deletion Timeline
                        </h2>

                        <p>
                            Once we receive your request, we will process the data deletion
                            within <span className="static-accent">7 business days</span>. After
                            completion, you will receive a confirmation email.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-xl font-semibold text-primary mb-3">
                            Automatic Deletion via Facebook
                        </h2>

                        <p>
                            You can also remove our app directly from your Facebook account:
                        </p>

                        <ol className="list-decimal list-inside space-y-2 mt-2">
                            <li>Go to Facebook Settings</li>
                            <li>Select “Apps and Websites”</li>
                            <li>Find <span className="static-accent">orangetype.in</span></li>
                            <li>Click “Remove”</li>
                        </ol>

                        <p className="mt-3">
                            This will automatically trigger a data deletion request from
                            Facebook’s side.
                        </p>
                    </section>

                    <footer className="static-note">
                        <p>
                            If you have any questions, contact us at{" "}
                            <span className="static-accent">
                                support@orangetype.in
                            </span>
                        </p>
                    </footer>
                </article>
        </StaticPageShell>
    )
}

export default page
