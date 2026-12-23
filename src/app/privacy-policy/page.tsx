import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Data Privacy and Information Security Standards | Connect EC",
  description:
    "Learn how we securely manage, process, and safeguard your personal information with Connect EC.",
};

export default function page() {
  return (
    <>
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
      <div className="text-base py-[clamp(24px,calc(60/1920*100vw),60px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] md:px-[15%]">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-sm mb-lg">
          <h1 className="font-bold text-h5 sm:mb-xl">
            <span className="text-base">
              CONNECT <span className="text-[#0668E1]">EC</span>
            </span>{" "}
            <br /> <span className="text-h2">PRIVACY POLICY</span>
          </h1>
          <h2 className="text-xl text-[#505050] space-y-2 sm:space-y-4">
            Effective Date: 10 December 2025 <span className="block mt-2" />
            Last Updated: 10 December 2025
          </h2>
        </div>

        <div className="border-t border-[#DFDFDF] mb-xl"> </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">1. Introduction </h2>
          <p className="mb-xs text-xl">
            PRIMETHIC ("Company", "we", "our", or "us") owns and operates
            Connect EC, including its mobile applications, websites, hiring
            alignment tools, assessments, reports, and related services
            (collectively, the "Platform").
          </p>
          <p className="mb-xs text-xl">
            This Privacy Policy explains how PRIMETHIC collects, uses, stores,
            discloses, and protects personal data in accordance with the Digital
            Personal Data Protection Act, 2023 (India) and other applicable data
            protection laws.
          </p>
          <p className="mb-xs text-xl">
            By completing the consent process presented during registration, you acknowledge that you have read and understood this Privacy Policy and consent to the processing of your personal data for the specified purposes you accept. PRIMETHIC may carry out ongoing processing within that scope without requesting confirmation for each individual activity. Your consent remains effective unless withdrawn. Additional consent or permission will be requested only where required by applicable law or where proposed processing falls outside your existing consent. If you do not consent to processing necessary to provide a requested service, we may be unable to provide that service.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">2. About Connect EC</h2>
          <p className="mb-xs text-xl">
            Connect EC is a hiring alignment platform developed and operated by
            PRIMETHIC.
          </p>
          <p className="mb-xs text-xl">
            Connect EC helps Candidates, Recruiters, and Employers improve
            hiring decisions through alignment assessments, hiring workflows,
            visibility tools, engagement insights, predictive indicators,
            scheduling systems, and hiring coordination features.
          </p>
          <p className="mb-xs text-xl">
            Connect EC may provide hiring-related analytics, alignment
            assessments, alignment reports, predictive indicators, engagement
            signals, and workflow recommendations intended to improve hiring
            visibility, coordination, and decision-making. These insights are
            intended to support users and should not be treated as the sole
            basis for employment or hiring decisions.
          </p>
          <p className="mb-xs text-xl">
            To operate efficiently and improve service quality, PRIMETHIC
            processes personal data through Connect EC and related services in
            accordance with global privacy principles, the Digital Personal Data
            Protection Act, 2023, and other applicable regulations. This Privacy
            Policy applies to all users worldwide.
          </p>
          <p className="mb-xs text-xl">
            PRIMETHIC may develop additional products, services, assessments,
            analytics, reports, and alignment systems that operate under the
            same privacy principles described in this Privacy Policy.
          </p>
          <p className="mb-xs text-xl">
            This Privacy Policy applies to Connect EC and other services
            operated by PRIMETHIC unless a separate privacy policy is expressly
            provided.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            3. Information We Collect
          </h2>
          <p className="mb-xs text-xl">
            We collect personal information that you voluntarily provide when
            registering or using the Platform, including your name, phone
            number, email address, resume details, education, work experience,
            skills, profile photographs, uploaded documents, employer or
            recruiter identification details, job preferences, application
            history, and identity verification information where required. This
            information enables us to provide hiring and recruitment services
            effectively.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            4. Behavioural and Usage Information
          </h2>
          <p className="mb-xs text-xl">
            To enhance platform performance and hiring outcomes, we collect
            behavioural and activity-related data such as interview scheduling
            activity, feedback exchanged between users, engagement levels, EC
            Scores, Alignment Scores, Alignment Status, Alignment Board
            participation and rankings, clickstream data, navigation patterns,
            time spent on the Platform, and hiring funnel progression.
          </p>
          <p className="mb-xs text-xl">
            Behavioural and usage information may also include responses
            provided during alignment assessments, hiring scenarios, platform
            interactions, communication patterns, scheduling activity,
            engagement signals, and workflow participation.
          </p>
          <p className="mb-xs text-xl">
            Such information may be used to generate EC Scores, Alignment
            Scores, Alignment Status, Alignment Board rankings, alignment
            insights, hiring visibility indicators, engagement trends, and
            predictive signals designed to improve hiring coordination and user
            experience.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            5. Device and Technical Information
          </h2>
          <p className="mb-xs text-xl">
            We automatically collect certain technical and device-related
            information, including device model, operating system version,
            unique device identifiers, IP address, approximate location, browser
            information (for website users), crash reports, diagnostics data,
            system logs, and network performance metrics. This data is used to
            maintain platform security, stability, and performance.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">6. App Permissions</h2>
          <p className="mb-xs text-xl">
            Subject to your explicit consent, the Platform may request optional
            permissions such as access to your camera for profile images,
            storage for uploading resumes or documents, microphone for
            voice-based features, location for relevant job suggestions and
            fraud prevention, contacts for referrals, and social accounts for
            login or profile import. Denial of optional permissions may restrict
            certain features, but will not prevent basic access to the Platform.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            7. How We Use Your Information
          </h2>
          <p className="mb-xs text-xl">
            We use personal data strictly for legitimate and lawful purposes,
            including matching candidates with suitable job opportunities,
            enabling employers and recruiters to identify relevant talent,
            improving interview scheduling efficiency, providing hiring insights
            and predictive indicators, enabling in-app communication and
            notifications, personalizing user experience, improving platform
            performance, preventing fraud and misuse, securing the Platform, and
            complying with legal obligations. We do not sell personal data to
            advertisers or unrelated third parties. We do not use personal data
            for unrelated advertising purposes.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            7A. Alignment Assessments, Reports, and Automated Insights
          </h2>
          <p className="mb-xs text-xl">
            PRIMETHIC processes personal data through Connect EC and related
            services. Connect EC may generate alignment assessments, alignment
            reports, EC Scores, Alignment Scores, Alignment Status, Alignment
            Board rankings, engagement indicators, predictive insights, workflow
            recommendations, scheduling indicators, and hiring visibility
            signals using information provided by users and platform activity.
          </p>
          <p className="mb-xs text-xl">
            These outputs are intended to assist decision-making and improve
            hiring visibility and coordination. They should not be treated as
            guarantees, employment decisions, legal advice, professional advice,
            or the sole basis for hiring decisions.
          </p>
          <p className="mb-xs text-xl">
            Users remain responsible for their own recruitment, employment, and
            hiring decisions. Alignment assessments, predictive indicators,
            engagement signals, and recommendations are designed to support
            hiring workflows and platform coordination. They do not determine
            employment eligibility, suitability, selection, promotion,
            compensation, or other employment decisions.
          </p>
        </div>
        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            7B. Communications, Product Updates, and User Engagement
          </h2>
          <p className="mb-xs text-xl">
            PRIMETHIC may use the contact information you provide, including your email address, mobile number, and other communication preferences, to communicate with you regarding the operation, improvement, and enhancement of the Platform.
            Such communications may include:
          </p>
          <ul className="mb-md text-xl space-y-xs list-disc ml-1 pl-lg">
            <li>  account verification and security notifications; </li>
            <li>
              password reset and authentication messages; </li>
            <li>
              hiring workflow updates and activity notifications; </li><li>
              interview scheduling reminders and status updates; </li><li>
              assessment results, reports, recommendations, and platform-generated insights; </li><li>
              announcements relating to new features, services, products, or functionality; </li><li>
              educational resources, knowledge articles, research publications, and best practices; </li><li>
              invitations to webinars, events, user studies, surveys, beta programs, and product feedback initiatives;</li><li>
              newsletters, platform announcements, and promotional communications relating to Connect EC and other products or services offered by PRIMETHIC. </li>

          </ul>


          <p className="mb-xs text-xl">
            Where required under applicable law, promotional or marketing communications will be sent only with your consent or another lawful basis for processing. You may withdraw your consent or unsubscribe from such communications at any time through the unsubscribe mechanism provided in the communication, your account settings (where available), or by contacting us using the details provided in this Privacy Policy.
            Withdrawal of consent for promotional communications will not affect communications that are reasonably necessary for account administration, security, fraud prevention, legal compliance, or the continued provision of the Platform.

          </p>
        </div>


        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            7C. Internal Analytics and Platform Benchmarks</h2>
          <p className="mb-xs text-xl">

            PRIMETHIC may process relevant profile and job information, compensation information, recruitment activity, feedback and hiring outcomes to prepare organizational analytics, internal averages and cross-organization benchmarks, subject to an applicable lawful basis and necessary organizational authorization. Where processing is covered by consent given during registration, no repeated consent is required for each calculation, report or benchmark update.
          </p>
          <p className="mb-xs text-xl">
            Shared benchmark results are aggregated and anonymised to protect individuals and contributing organizations. They do not disclose identifiable recruitment records or confidential organizational information and may not represent the wider employment market. Statistics that have been irreversibly anonymised may remain after consent withdrawal or account closure. Organizational authorization does not replace individual consent where required.
          </p></div>
        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            7D. Jo and AI-Assisted Features</h2>
          <p className="mb-xs text-xl">

            Jo and other enabled AI-assisted features may process user questions, conversation content, relevant authorized recruitment records and generated responses to provide explanations, insights and recommendations. Contracted AI service providers may process necessary information subject to the obligations in Section 9.
          </p>      <p className="mb-xs text-xl">

            Where this processing is covered by your registration acceptance, separate confirmation is not required for each question, response or analysis within that scope. Jo does not expand your access rights or authorize processing another person’s data without an applicable lawful basis.
          </p>       <p className="mb-xs text-xl">

            AI-generated outputs may be inaccurate or incomplete and remain subject to Section 7A. Users may raise concerns through the contact details in this Policy. Recruitment records and Jo conversations are not used for general-purpose AI model training under this service. Retention is governed by Section 13.
          </p></div>




        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            8. Legal Basis for Processing
          </h2>
          <p className="mb-xs text-xl">
            Personal data is processed based on lawful grounds, including your
            freely given consent, purpose-based processing necessary for
            providing Platform services, and compliance with applicable legal
            obligations. You may withdraw your consent at any time through app
            settings or by contacting us via email. Withdrawal of consent will
            not affect the lawfulness of processing carried out prior to such
            withdrawal.
          </p>
        </div>
        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            8A. Continuing Consent and Organizational Authorization
          </h2>
          <p className="mb-xs text-xl">

            Consent given through your registration acceptance covers ongoing processing for the specified purposes presented to you and accepted at registration. PRIMETHIC will not request repeated consent merely because an activity within that scope recurs. Additional consent will be requested only where required by applicable law.
          </p>    <p className="mb-xs text-xl">
            You may withdraw consent through the channels in Section 14, with ease comparable to giving it. We stop the relevant consent-based processing, including by processors, within the applicable period unless continued processing is required or authorized by law. Withdrawal may affect services that depend on that processing.
          </p>     <p className="mb-xs text-xl">
            Optional purposes requiring consent remain subject to a voluntary choice and are not a condition of unrelated core services. Refusal or withdrawal of optional benchmarking consent does not itself affect a user’s score or ordinary recruitment participation.
          </p>   <p className="mb-xs text-xl">
            Employers and Recruiters supplying another person’s information must have the necessary authority and lawful basis. PRIMETHIC remains responsible for its own processing obligations and may retain necessary records of notices and consent for accountability and legal compliance, subject to Section 13.
          </p></div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            9. Sharing of Information
          </h2>
          <p className="mb-xs text-xl">
            PRIMETHIC does not sell personal data, behavioural data, alignment
            assessment results, EC Scores, Alignment Scores, Alignment Status,
            Alignment Board rankings, engagement indicators, predictive
            insights, or user-generated hiring information to unrelated third
            parties for commercial purposes.
          </p>
          <p className="mb-xs text-xl">
            Personal data may be shared with Employers and Recruiters when a
            Candidate applies for a role, expresses interest, or participates in
            hiring workflows. Shared data may include profile information,
            job-related activity, hiring journey status, and other information
            necessary to facilitate hiring coordination and decision-making.
          </p>
          <p className="mb-xs text-xl">
            We may also share data with trusted third-party service providers,
            including analytics providers, hosting providers, communication
            service providers, authentication providers, and security partners,
            who act as Data Processors and are contractually obligated to
            process personal data only in accordance with our instructions and
            applicable laws.
          </p>
        </div>
        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            9A. Platform Visibility and Recognition Features
          </h2>
          <p className="mb-xs text-xl">
            Connect EC includes participation, recognition, alignment, and
            hiring coordination features that may display certain user
            information, EC Scores, Alignment Scores, Alignment Status,
            Alignment Board rankings, participation indicators, hiring signals,
            and related Platform outputs to authorized users within the Connect
            EC ecosystem, subject to the user's role, permissions, and
            participation within the Platform.
          </p>
          <p className="mb-xs text-xl">
            Such visibility and recognition features are intended operational
            functions of the Platform designed to support alignment,
            coordination, transparency, trust, engagement, and hiring
            decision-making across Candidates, Recruiters, and Employers.
          </p>
        </div>
        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            10. Legal and Business Disclosures
          </h2>
          <p className="mb-xs text-xl">
            We may disclose personal data where required by law, regulation,
            court order, or government authority, or as part of compliance
            investigations. In the event of a merger, acquisition,
            restructuring, or asset transfer, personal data may be transferred
            as part of the transaction, subject to appropriate safeguards.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            11. Children’s Privacy
          </h2>
          <p className="mb-xs text-xl">
            The Platform is not intended for individuals below eighteen (18)
            years of age. We do not knowingly collect personal data from minors.
            If a minor account is identified, it will be deleted promptly.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">12. Data Security</h2>
          <p className="mb-xs text-xl">
            We implement industry-standard technical and organisational security
            measures, including encryption of data in transit and at rest,
            secure servers, access controls, monitoring, and regular audits.
            While we take reasonable steps to protect personal data, no system
            is completely secure, and users acknowledge the inherent risks of
            online platforms.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">13. Data Retention</h2>
          <p className="mb-xs text-xl">
            Personal data is retained only for as long as necessary to provide
            services, comply with legal obligations, detect fraud, resolve
            disputes, and enforce agreements. Upon receipt of a valid deletion
            request, personal data will be deleted or anonymised, except where
            retention is required by law or regulatory obligations.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">14. Your Rights</h2>
          <p className="mb-xs text-xl">
            Subject to applicable law, you may have the right to:
          </p>
          <ul className="mb-md text-xl space-y-xs list-disc ml-1 pl-lg">
            <li>
              access your personal data;</li><li>
              request correction of inaccurate or incomplete personal data;</li><li>
              request deletion or anonymisation of personal data;</li><li>
              withdraw previously granted consent where processing is based on consent;</li><li>
              manage your communication preferences;</li><li>
              opt out of newsletters, promotional communications, and marketing communications;</li><li>
              request information regarding how your personal data is processed;</li><li>
              nominate another individual to exercise applicable rights on your behalf in accordance with the Digital Personal Data Protection Act, 2023.
            </li>
          </ul>
          <p className="mb-xs text-xl">

            Requests may be submitted to hello@connectec.app, subject to appropriate identity verification.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            15. Cross-Border Data Transfers
          </h2>
          <p className="mb-xs text-xl">
            Your personal data may be stored or processed outside your country
            of residence. In such cases, we ensure appropriate safeguards,
            lawful transfer mechanisms, and compliance with cross-border data
            transfer requirements under the DPDP Act and other applicable
            regulations.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            16. Data Breach Notification
          </h2>
          <p className="mb-xs text-xl">
            In the event of a personal data breach that poses a risk to users,
            PRIMETHIC will notify  affected individuals and relevant regulatory
            authorities, including India’s Data Protection Board where
            applicable, in accordance with legal requirements.
          </p>
        </div>
        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            16A. Applicable Breach Notification Requirements</h2>

          <p className="mb-xs text-xl">
            Section 16 does not limit mandatory notification obligations to breaches meeting an additional risk threshold. PRIMETHIC will notify affected individuals and competent authorities whenever, and within the timeframes, required by applicable law.
          </p></div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            17. Changes to This Privacy Policy
          </h2>
          <p className="mb-xs text-xl">
            We may update this Privacy Policy periodically to reflect feature
            enhancements, security updates, or legal developments. Material
            changes will be communicated through in-app notifications or email.
            Continued use of the Platform after such updates constitutes
            acceptance of the revised Privacy Policy.
          </p>
        </div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            17A. Changes Within and Beyond Existing Consent</h2>
          <p className="mb-xs text-xl">
            Routine activities and feature updates within the scope of existing consent do not require repeated consent solely because an activity or update occurs. Where proposed processing falls outside that scope, PRIMETHIC will provide the relevant notice and obtain any additional consent required by law before beginning that processing.
          </p>   <p className="mb-xs text-xl">
            This applies equally to additional PRIMETHIC services and any proposed general-purpose AI model training. Continued use under Section 17 does not retrospectively authorize new purposes or replace consent where legally required. References to statutory requirements apply as those requirements come into force.
          </p></div>

        <div className="mb-xl">
          <h2 className="font-semibold text-base mb-sm">
            18. Contact Information and Grievance Redressal
          </h2>
          <p className="mb-xs text-xl">
            For questions, concerns, or requests regarding this Privacy Policy,
            you may contact PRIMETHIC at{" "}
            <span className="text-[#0668E1]">hello@connectec.app</span> or visit
            <Link
              href={"https://connectec.app"}
              target="_blank"
              className="text-[#0668E1]"
            >
              {" "}
              https://connectec.app.
            </Link>
          </p>
          <p className="mb-xs text-xl">
            Grievance Officer
            <span className="block font-bold">Saravanan P</span>
          </p>
          <p className="mb-xs text-xl">
            Email:{" "}
            <span className="text-[#0668E1]">saravananp@primethic.com</span>
          </p>
          <p className="mb-xs text-xl">
            In accordance with the Digital Personal Data Protection Act, 2023,
            grievances will be acknowledged and addressed in accordance with
            applicable legal requirements.
          </p>
        </div>
      </div>
      </div>
    </>
  );
}
