import ExternalLink from "@/components/ExternalLink";
import Head from "next/head";
import { useTheme } from "@/context/ThemeContext";

export default function Home() {
  const { isDarkMode } = useTheme();

  const cardClass = isDarkMode
    ? "bg-neo-card-dark border-4 border-black shadow-neo"
    : "bg-neo-card border-4 border-black shadow-neo";

  const sectionTitleClass = "text-2xl md:text-3xl font-syne font-bold border-b-4 border-black mb-4 pb-2";

  return (
    <>
      <Head>
        <title>Karan Nehra</title>
      </Head>

      {/* About Section */}
      <section className={`${cardClass} p-6 mb-6`}>
        <h2 className={sectionTitleClass}>About</h2>
        <p className="font-mono font-light mb-4">
          An Engineer, Coder and Problem Solver. I love to learn new things,
          tinker with stuff and just expand my horizons in any way I can.
        </p>
        <p className="font-mono font-light mb-4">
          I currently work with{" "}
          <ExternalLink href="https://celigo.com">Celigo</ExternalLink> as a{" "}
          <span className="font-bold">Senior Backend Engineer II</span>. My work
          involves building and dealing with large-scale distributed systems. I
          frequently write technical specs for new features and large systems,
          while also being involved in bug fixing and product enhancement. I am
          also a big advocate for developer productivity, bringing process
          improvements across the board.
        </p>
        <p className="font-mono font-light mb-4">
          Although I have been primarily working with the Mongo/Express/React/Node
          stack, I am a <span className="font-bold">Framework Agnostic Engineer</span>.
          I have dabbled with Django/Python, Ruby on Rails, Golang and some Rust
          too, alongside countless JavaScript frameworks.
        </p>
        <p className="font-mono font-light">
          Find me on{" "}
          <ExternalLink href="https://www.linkedin.com/in/karanehra/">
            LinkedIn
          </ExternalLink>{" "}
          and{" "}
          <ExternalLink href="https://leetcode.com/u/karanehra/">
            LeetCode
          </ExternalLink>
        </p>
      </section>

      {/* Career Section */}
      <section className={`${cardClass} p-6`}>
        <h2 className={sectionTitleClass}>Career</h2>
        <p className="font-mono font-light mb-4">
          I have been working professionally for{" "}
          <span className="font-bold">6 years</span>. I started off with odd jobs,
          side hustles, internships and freelance work. I love to learn new things
          and experiment with the latest technologies.
        </p>

        <h3 className="font-mono font-bold text-xl mt-6 mb-2">Celigo</h3>
        <p className="font-mono font-light italic mb-2">
          <span className="font-bold">Senior Backend Engineer</span> — July ’23 - Current
        </p>
        <ul className="list-disc ml-6 font-mono font-light space-y-1 mb-4">
          <li>Serving as a <span className="font-bold">Senior Backend Engineer</span> on the <span className="font-bold">Core team</span> focusing on system design, feature development, and infrastructure hardening</li>
          <li>Designed and developed a new internal service using <span className="font-bold">Kubernetes</span>, <span className="font-bold">Kafka</span>, and <span className="font-bold">kNative</span> to support an event-driven architecture</li>
          <li>Wrote the technical specification and led implementation for a <span className="font-bold">Flow Pause/Delay feature</span> using <span className="font-bold">MongoDB Change Streams</span></li>
          <li>Worked on the <span className="font-bold">multi-environment feature</span> in integrator.io enabling customers to separate resources by environment lanes</li>
          <li>Led technical design efforts for several critical features and internal improvements across the platform</li>
          <li>Resolved complex system crashes and memory issues by analyzing <span className="font-bold">V8 heap snapshots</span> and logs</li>
          <li>Created <span className="font-bold">Splunk</span> and <span className="font-bold">NewRelic dashboards</span> to monitor pod health, feature adoption, and system stability</li>
          <li>Led design and rollout of Celigo’s new pricing model, resulting in improved feature adoption and revenue growth</li>
          <li>Ported authentication APIs (Cookies, JWT, MFA, SSO) from the monolith into a new microservice with over 90% Jest coverage</li>
          <li>Improved developer experience by building internal documentation including engineering wiki, onboarding guides, and FAQs</li>
        </ul>

        <hr className="border-t-2 border-black my-6" />

        <h3 className="font-mono font-bold text-xl mt-6 mb-2">Affinidi India</h3>
        <p className="font-mono font-light italic mb-2">
          <span className="font-bold">Full Stack Engineer</span> — November '22 - July '23
        </p>
        <ul className="list-disc ml-6 font-mono font-light space-y-1 mb-4">
          <li>Worked on <span className="font-bold">Affinidi Secure Authentication</span> (browser extension edge wallet + Beta Developer program)</li>
          <li>Built documentation, test projects and blog posts</li>
          <li> Developed <span className="font-bold">Affinidi OAuth project</span> with <span className="font-bold">AWS IAM</span>, <span className="font-bold">Auth0</span>, and <span className="font-bold">Azure AD</span> integration</li>
          <li>Introduced <span className="font-bold">CodePush</span> and <span className="font-bold">AppCenter</span> to GitLab pipelines, cutting Android deployment time by 500%</li>
          <li>Built <span className="font-bold">ElasticSearch node</span> for complex business rule-based queries</li>
          <li>Worked on <span className="font-bold">Asli ID Wallet</span> Android app (React Native, TypeScript, Redux)</li>
          <li>Led R&D on internal <span className="font-bold">UI library</span> to standardize product UI</li>
          <li>Led development of <span className="font-bold">Asli ID Skills PWA</span> with React + SCSS, highest test coverage in org</li>
        </ul>

        <hr className="border-t-2 border-black my-6" />

        <h3 className="font-mono font-bold text-xl mt-6 mb-2">Tophatter</h3>
        <p className="font-mono font-light italic mb-2">
          <span className="font-bold">Software Development Engineer 2</span> — September '21 - November '22
        </p>
        <ul className="list-disc ml-6 font-mono font-light space-y-1 mb-4">
          <li>Worked across <span className="font-bold">Tophatter web & mobile apps</span> using Ruby on Rails, React, React Native</li>
          <li>Created shared internal <span className="font-bold">NPM package</span> to eliminate code duplication</li>
          <li>Optimized infrastructure, saving thousands in monthly deployment costs</li>
          <li>Handled on-call shifts via PagerDuty and performed incident management</li>
          <li>Standardized UI testing with React Testing Library</li>
          <li>Built high-coverage client and server code in RSpec and Jest</li>
          <li>Built Rails/HAML admin tools to improve internal team efficiency</li>
          <li>Led complete UI overhaul and Storybook component design</li>
          <li>Used Datadog, Rollbar, Crashalytics for logging and monitoring</li>
        </ul>

        <hr className="border-t-2 border-black my-6" />

        <h3 className="font-mono font-bold text-xl mt-6 mb-2">HDFC Life</h3>
        <p className="font-mono font-light italic mb-2">
          <span className="font-bold">Senior Software Engineer</span> — July '19 - September '21
        </p>
        <ul className="list-disc ml-6 font-mono font-light space-y-1">
          <li>Lead Node.js engineer for <span className="font-bold">Rider Renewal</span> project (SMS campaign platform)</li>
          <li>Lead React engineer for <span className="font-bold">InstaPRL onboarding suite</span></li>
          <li>Integrated payment gateways (Google Pay, Ingenico, RazorPay)</li>
          <li>Migrated tools from DynamoDB to MongoDB, saving significant infra costs</li>
          <li>Created a React frontend template with detailed contribution guidelines</li>
          <li>Built internal crypto utility dashboard for InfoSec team</li>
          <li>Actively contributed to innovation spikes and tech improvements</li>
        </ul>
      </section>
    </>
  );
}
