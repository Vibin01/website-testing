import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoleSolutionPageView from "@/components/solutions/role-solutions/RoleSolutionShared";
import { ROLE_SOLUTIONS_CONFIRMED } from "@/components/solutions/role-solutions/roleSolutionsConfirmedData";
import {
  RecruiterEvaluatorWidget,
  RecruiterFacilitatorWidget,
  RecruiterPredictorWidget,
  RecruiterSchedulerWidget,
} from "@/components/solutions/role-solutions/RecruiterSolutionWidgets";
import {
  CandidateEvaluatorWidget,
  CandidateFacilitatorWidget,
  CandidateReviewerWidget,
  CandidateSchedulerWidget,
} from "@/components/solutions/role-solutions/CandidateSolutionWidgets";

type RoleSlug = keyof typeof ROLE_SOLUTIONS_CONFIRMED;

type PageProps = {
  params: Promise<{
    role: string;
    solution: string;
  }>;
};

export function generateStaticParams() {
  const paths: { role: string; solution: string }[] = [];
  (Object.keys(ROLE_SOLUTIONS_CONFIRMED) as RoleSlug[]).forEach((role) => {
    Object.keys(ROLE_SOLUTIONS_CONFIRMED[role]).forEach((solution) => {
      paths.push({ role, solution });
    });
  });
  return paths;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { role, solution } = await params;
  const roleMap = ROLE_SOLUTIONS_CONFIRMED[role as RoleSlug];
  const config = roleMap?.[solution];

  if (!config) {
    return {
      title: "Not Found | Connect EC",
      description: "The requested page could not be found.",
    };
  }

  return {
    title: config.metadata.title,
    description: config.metadata.description,
  };
}

function renderHeroWidget(role: RoleSlug, solution: string) {
  if (role === "recruiter-alignment-system") {
    switch (solution) {
      case "collect-interview-feedback":
        return <RecruiterEvaluatorWidget />;
      case "improve-offer-to-joining-conversion":
        return <RecruiterFacilitatorWidget />;
      case "predict-interview-no-shows":
        return <RecruiterPredictorWidget />;
      case "manage-interview-scheduling":
        return <RecruiterSchedulerWidget />;
    }
  } else if (role === "candidate-alignment-system") {
    switch (solution) {
      case "interview-feedback-for-candidates":
        return <CandidateEvaluatorWidget />;
      case "manage-job-offers":
        return <CandidateFacilitatorWidget />;
      case "verified-employer-interview-insights":
        return <CandidateReviewerWidget />;
      case "manage-interview-schedule":
        return <CandidateSchedulerWidget />;
    }
  }
  return null;
}

export default async function Page({ params }: PageProps) {
  const { role, solution } = await params;
  const roleKey = role as RoleSlug;
  const roleMap = ROLE_SOLUTIONS_CONFIRMED[roleKey];
  const config = roleMap?.[solution];

  if (!config) {
    notFound();
  }

  return (
    <RoleSolutionPageView
      config={config}
      heroWidget={renderHeroWidget(roleKey, solution)}
    />
  );
}
