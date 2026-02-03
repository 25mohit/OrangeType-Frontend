// app/(public)/typing-speed-test/page.tsx
import PageLayout from "@/app/Layout/PageLayout";
import TypingSpeedClient from "./TypingSpeedClient";

const CONTAINER = "w-full flex flex-col gap-15 px-10 max-sm:px-5 xl:px-0 ";

export default function TypingSpeedTestPage() {
    return (
        <PageLayout>
        <main className={`${CONTAINER} my-16 text-gray-300`}>

            {/* ================= FAQ SCHEMA ================= */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What is a good typing speed?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text":
                                        "A good typing speed is around 40 WPM for beginners and 60+ WPM for professionals. Accuracy is equally important for real-world typing."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Is this typing speed test free?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text":
                                        "Yes, OrangeType provides a completely free typing speed test with real-time WPM and accuracy tracking."
                                }
                            }
                        ]
                    })
                }}
            />

            {/* ================= HERO / INTRO ================= */}
            <section className={`text-secondary flex flex-col gap-8`}>
                <h1 className="text-5xl max-sm:text-3xl font-bold leading-tight">
                    Free Typing Speed Test – Check Your WPM, Accuracy & Consistency Online
                </h1>

                <p>
                    OrangeType offers a free, accurate, and modern typing speed test that
                    helps you measure your real typing performance. Instantly check your
                    words per minute (WPM), typing accuracy, error rate, and overall typing
                    consistency using a distraction-free interface designed for focus and
                    improvement.
                </p>

                <p>
                    Whether you are a student preparing for exams, a professional improving
                    productivity, a programmer writing code daily, or a job seeker practicing
                    for typing-based assessments, this typing speed test helps you understand
                    your current skill level and track progress over time.
                </p>

                <p>
                    Unlike basic typing tests, OrangeType focuses on both speed and accuracy.
                    This ensures your results reflect real-world typing ability instead of
                    inflated scores. With detailed analytics and instant feedback, you can
                    practice smarter and improve faster.
                </p>
            </section>

            {/* ================= CORE SEO CONTENT ================= */}
            <section className={`flex flex-col gap-8`}>

                <SeoBlock
                    title="What Is a Typing Speed Test?"
                    text={`A typing speed test is an online assessment used to measure how fast and accurately a person can type on a keyboard. The primary metric used
is Words Per Minute (WPM), which represents how many standard five-character
words you can type within one minute.

In addition to speed, modern typing speed tests also measure typing
accuracy, which reflects how many characters were typed correctly
without errors. This combination of speed and accuracy gives a more
realistic picture of a user’s actual typing ability.

Typing speed tests are widely used by students, professionals, data entry
operators, programmers, writers, and competitive typists to evaluate
keyboard proficiency, productivity, and improvement over time.`}
                />

                <SeoBlock
                    title="How Is Typing Speed (WPM) Calculated?"
                    text={`Typing speed is calculated using a standardized formula where every
          five characters (including spaces) are counted as one word. The total
          number of correctly typed characters is divided by five and adjusted
          based on the time taken to complete the test.

          For example, if you type 300 characters in one minute, your typing speed
          is calculated as 60 WPM. Errors, backspaces, and corrections reduce the
          effective typing speed, which is why accuracy plays a critical role in
          final results.

          OrangeType performs real-time WPM calculations and tracks raw speed,
          corrected speed, and error frequency, ensuring your results are both
          fair and realistic.`}
                />

                <SeoBlock
                    title="Average Typing Speed by User Type"
                    text={`Average typing speed varies depending on experience, profession, and
          daily keyboard usage. Beginners typically type at speeds between 25 to
          35 WPM, while average users fall within the 40 to 50 WPM range.

          Professionals who rely heavily on typing, such as office workers,
          programmers, writers, and journalists, usually achieve typing speeds
          between 60 and 80 WPM. Advanced typists and transcription experts can
          exceed 90 to 120 WPM with high accuracy.

          Understanding average typing speeds helps users set realistic goals and
          measure improvement. Consistent daily practice is the most reliable way
          to move from average to advanced typing levels.`}
                />

                <SeoBlock
                    title="How to Improve Your Typing Speed"
                    text={`Improving typing speed requires consistent practice, correct finger
          placement, and a strong focus on accuracy before speed. Beginners should
          start by learning proper touch typing techniques and avoid looking at
          the keyboard while typing.

          Short daily practice sessions of 10 to 20 minutes are more effective
          than occasional long sessions. Timed typing tests help build muscle
          memory, while accuracy-focused drills reduce long-term error habits.

          OrangeType supports structured improvement by offering real-time
          feedback, mistake analysis, and performance tracking, allowing users
          to practice with purpose rather than randomly.`}
                />

                <SeoBlock
                    title="Why Accuracy Matters More Than Speed"
                    text={`Typing fast with poor accuracy leads to frequent corrections,
          backspacing, and reduced productivity. In real-world scenarios such as
          writing documents, coding, or taking exams, accuracy is far more valuable
          than raw speed.

          High accuracy ensures smoother workflow, better focus, and less mental
          fatigue. As accuracy improves, speed naturally increases over time
          without conscious effort.

          OrangeType prioritizes accuracy tracking alongside speed to help users
          build reliable typing habits that translate into practical benefits.`}
                />

                <SeoBlock
                    title="Why Use OrangeType for Typing Practice?"
                    text={`OrangeType is designed to be more than just a basic typing test. It
          combines a clean, modern interface with advanced analytics to help users
          understand and improve their typing performance.

          Features such as real-time WPM tracking, detailed accuracy analysis,
          error breakdowns, and consistency metrics make OrangeType suitable for
          both beginners and advanced typists.

          Whether your goal is exam preparation, job readiness, or personal
          productivity, OrangeType provides the tools needed for long-term
          typing improvement.`}
                />

            </section>

            {/* ================= CLIENT / TEST UI ================= */}
            <TypingSpeedClient />

            {/* ================= EXTENDED SEO / FAQs ================= */}
            <section className={`flex flex-col gap-8`}>

                <SeoBlock
                    title="Is Typing Speed Important for Jobs?"
                    text={`Typing speed is an essential skill for many modern jobs. Roles such
          as data entry, customer support, administration, content writing, and
          software development rely heavily on efficient keyboard usage.

          Faster and more accurate typing improves productivity, reduces errors,
          and allows professionals to focus on problem-solving rather than manual
          input. Many employers use typing speed tests during hiring to evaluate
          candidates objectively.`}
                />

                <SeoBlock
                    title="What Is a Good Typing Speed for Programmers?"
                    text={`For programmers, a typing speed of 60 WPM or higher is generally
          considered good. However, accuracy is far more important than speed
          when writing code, as errors can lead to bugs and wasted debugging time.

          Programmers benefit from consistent typing habits, muscle memory, and
          familiarity with keyboard shortcuts rather than chasing extreme speeds.
          Balanced speed and accuracy lead to better coding efficiency.`}
                />

                <SeoBlock
                    title="How Long Does It Take to Improve Typing Speed?"
                    text={`Most users notice measurable improvements in typing speed within
          two to four weeks of consistent practice. Beginners may see faster gains
          initially, while advanced typists experience gradual improvements over
          longer periods.

          Improvement speed depends on practice frequency, accuracy focus, and
          proper technique. Tracking progress using regular typing tests helps
          maintain motivation and identify areas for improvement.`}
                />

                <div>
                    <h2 className="text-2xl font-semibold text-primary mb-6">
                        Frequently Asked Questions
                    </h2>

                    <div className="space-y-4">
                        <Faq
                            q="Is this typing speed test free?"
                            a="Yes, OrangeType offers a completely free typing speed test with real-time WPM and accuracy tracking."
                        />
                        <Faq
                            q="Does accuracy affect typing speed?"
                            a="Yes. Low accuracy leads to corrections and backspacing, which reduces effective typing speed and productivity."
                        />
                        <Faq
                            q="Can I practice typing daily on OrangeType?"
                            a="Absolutely. OrangeType is designed for daily practice and long-term typing improvement."
                        />
                    </div>
                </div>

            </section>
        </main>
        </PageLayout>
    );
}

function SeoBlock({ title, text }: { title: string; text: string }) {
    return (
        <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-primary">{title}</h2>
            <p className="text-gray-400">{text}</p>
        </section>
    );
}

function Faq({ q, a }: { q: string; a: string }) {
    return (
        <div className="bg-[#121212] border border-gray-800 rounded-lg p-4">
            <p className="text-white font-medium">{q}</p>
            <p className="text-gray-400 mt-2">{a}</p>
        </div>
    );
}
