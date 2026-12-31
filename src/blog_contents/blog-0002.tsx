import React from "react";
import { GradientButton } from "@/components/common/Button/GradientButton";
import Image from "next/image";

export const metadata = {
  id: "blog-0002",
  pathName: "motivation-and-behavior-continuity",
  title: "The Architecture of Motivation",
  subtitle: "Why Motivation Often Fails Long Before We Stop Caring",
  description:
    "The objective can still matter even after progress stops. See what it takes to carry intention into continued action.",
  topic: "Intention & Continuity",
  audience: ["employers", "recruiters", "candidates"] as const,
  insightNumber: "INSIGHTS 02",
  coverWord: "MOTIVATION",
  heading_highlight: "Why Motivation Often Fails Long Before We Stop Caring: ",
  heading: "You have probably experienced this before.",
  img_url: "/resources/blogs/the-architecture-of-motivation.svg",
  category: "ALIGNMENT ARCHITECTURE",
  metaTitle: "Motivation and Behavior Continuity | Connect EC",
  metaDescription:
    "Motivation begins movement, but behavior continuity keeps it going. Learn why hiring progress stalls even when goals remain the same and how alignment sustains long-term execution.",
};

export default function Blog0002() {
  return (
    <div className="space-y-sm text-xl font-medium mt-xl">
      {/* SECTION 1: Why Motivation Often Fails Long Before We Stop Caring */}
      <h3 className="text-h5 font-bold pb-sm">
        Why Motivation Often Fails Long Before We Stop Caring
      </h3>

      <p className="text-xl font-medium">
        You can genuinely want something — and still stop doing the things that could help you achieve it.
      </p>

      <p className="text-xl font-medium">You decide that this time will be different.</p>

      <p className="text-xl font-medium">
        You buy a gym membership, get new shoes, and make time in your schedule. For the first few weeks, everything feels possible. You are motivated, and you are taking action.
      </p>

      <p className="text-xl font-medium">Then one day, you miss a session.</p>

      <p className="text-xl font-medium">
        You plan to go tomorrow. But tomorrow becomes next week, and next week becomes next month.
      </p>

      <p className="text-xl font-medium">
        The membership remains active. You still want to become healthier.
      </p>

      <p className="text-xl font-medium">But the movement has stopped.</p>

      <div className="w-full border border-[#DEEDFF] my-[clamp(24px,3vw,40px)]" />

      {/* SECTION 2: The Same Pattern Appears Across Careers and Hiring */}
      <h3 className="text-h5 font-bold pb-sm">
        The Same Pattern Appears Across Careers and Hiring
      </h3>

      <p className="text-xl font-medium">
        The same experience can unfold in your career or across a hiring process.
      </p>

      <div className="ml-[2%]">
        {/* Candidate Example */}
        <h4 className="text-h5 font-bold mt-xl mb-md">
          Candidate — When Intention Doesn't Become Action
        </h4>

        <div className="ml-[2%] border-l border-[#B2D0F6] pl-5 sm:pl-8 space-y-4">
          <p className="italic text-xl font-medium">You want a better job.</p>
          <p className="italic text-xl font-medium">
            You update your resume, apply for opportunities, and accept an interview.
          </p>
          <p className="italic text-xl font-medium">
            Then a busy week arrives. Preparation gets postponed, your availability changes, and the interview day approaches.
          </p>
          <p className="italic text-xl font-medium">You still want the opportunity.</p>
          <p className="italic text-xl font-medium">But you don't show up.</p>
        </div>

        {/* Recruiter Example */}
        <h4 className="text-h5 font-bold mt-xl mb-md">
          Recruiter — When Urgency Doesn't Become Follow-Through
        </h4>

        <div className="ml-[2%] border-l border-[#B2D0F6] pl-5 sm:pl-8 space-y-4">
          <p className="italic text-xl font-medium">You want to close an urgent role.</p>
          <p className="italic text-xl font-medium">
            You leave a hiring meeting feeling motivated. The targets are clear, and you know exactly what needs to happen next.
          </p>
          <p className="italic text-xl font-medium">
            But as the day progresses, interviews get rescheduled, feedback gets delayed, and the actions you intended to take get pushed aside.
          </p>
          <p className="italic text-xl font-medium">You still want to close the role.</p>
          <p className="italic text-xl font-medium">But the movement doesn't continue.</p>
        </div>

        {/* Employer Example */}
        <h4 className="text-h5 font-bold mt-xl mb-md">
          Employer — When a Decision Remains on Hold
        </h4>

        <div className="ml-[2%] border-l border-[#B2D0F6] pl-5 sm:pl-8 space-y-4">
          <p className="italic text-xl font-medium">You urgently need the right talent.</p>
          <p className="italic text-xl font-medium">
            The interviews are complete, the preferred candidate is identified, and the hiring need remains critical.
          </p>
          <p className="italic text-xl font-medium">
            But additional discussions and competing priorities delay the final decision.
          </p>
          <p className="italic text-xl font-medium">You still need the hire.</p>
          <p className="italic text-xl font-medium">But the decision remains on hold.</p>
        </div>
      </div>

      <p className="mt-xl text-xl font-medium">Different situations.</p>
      <p className="text-xl font-medium">The same difficult question:</p>

      {/* Callout Question Card 1 */}
      <div className="mt-md p-lg rounded-md border border-[#B2D0F6] shadow-[0px_4px_35px_4px_#0668E11A]">
        <h3 className="text-h5 font-bold">
          If we still want the outcome, why do we stop moving toward it?
        </h3>
      </div>

      <div className="w-full border border-[#DEEDFF] my-[clamp(24px,3vw,40px)]" />

      {/* SECTION 3: Starting Is Not the Same as Continuing */}
      <h3 className="text-h5 font-bold pb-sm">
        Starting Is Not the Same as Continuing
      </h3>

      <p className="text-xl font-medium">The usual explanation is simple:</p>

      <p className="text-xl font-medium">“The motivation wore off.”</p>

      <p className="text-xl font-medium">And sometimes, it did.</p>

      <p className="text-xl font-medium">
        The energy that made the first action feel easy may have weakened. Other priorities may have taken over. Circumstances may have changed.
      </p>

      <p className="text-xl font-medium">
        But losing motivation does not necessarily mean losing the objective.
      </p>

      <p className="text-xl font-medium">
        You can stop feeling motivated without stopping caring about the outcome.
      </p>

      <p className="text-xl font-medium">
        You may still want to become healthier, find a better job, close an urgent role, or hire the right candidate.
      </p>

      <p className="text-xl font-medium">
        The objective can remain important even when the actions needed to achieve it no longer continue.
      </p>

      <p className="text-xl font-medium">That is the distinction we often overlook.</p>

      <h4 className="text-h5 font-bold mt-xl mb-md">
        Motivation Can Help You Begin
      </h4>

      <p className="text-xl font-medium">Motivation can create the energy for the first action.</p>

      <p className="text-xl font-medium">
        But beginning something does not mean the next action will automatically follow.
      </p>

      <p className="text-xl font-medium">The first workout proves you started exercising.</p>

      <p className="text-xl font-medium">It doesn't mean you will return next week.</p>

      <p className="text-xl font-medium">Starting creates movement.</p>

      <p className="text-xl font-medium">Continuing requires that movement to carry forward.</p>

      <p className="text-xl font-medium">And that is where Continuity matters.</p>

      <div className="w-full border border-[#DEEDFF] my-[clamp(24px,3vw,40px)]" />

      {/* SECTION 4: What Happens When Circumstances Change? */}
      <h3 className="text-h5 font-bold pb-sm">
        What Happens When Circumstances Change?
      </h3>

      <p className="text-xl font-medium">Consider a candidate who accepts an interview.</p>

      <p className="text-xl font-medium">
        When the invitation arrives, the opportunity feels important. The candidate accepts with every intention of attending.
      </p>

      <p className="text-xl font-medium">Then the situation changes.</p>

      <p className="text-xl font-medium">
        Work becomes demanding. Another interview overlaps the schedule. Preparation gets postponed.
      </p>

      <p className="text-xl font-medium">
        The candidate may still want the opportunity, but the earlier decision now has to carry through a different set of circumstances.
      </p>

      <p className="text-xl font-medium">The same challenge appears in recruitment.</p>

      <p className="text-xl font-medium">
        A recruiter leaves a hiring meeting knowing exactly what needs to happen next. But the working day introduces competing demands, and the actions planned during the meeting get pushed aside.
      </p>

      <p className="text-xl font-medium">
        An employer may remain committed to filling a critical role while additional discussions, changing priorities, or unresolved questions delay the hiring decision.
      </p>

      <p className="text-xl font-medium">In each situation, the goal may remain important.</p>

      <p className="text-xl font-medium">
        But the next action is no longer connected as clearly to what was originally intended.
      </p>

      <p className="text-xl font-medium">That does not necessarily mean someone stopped caring.</p>

      <p className="text-xl font-medium">
        It means that wanting an outcome, making a decision, and following through are different parts of the journey.
      </p>

      <h4 className="text-h5 font-bold mt-xl mb-md">
        And Those Parts Need to Remain Connected
      </h4>

      <p className="text-xl font-medium">Circumstances change.</p>
      <p className="text-xl font-medium">Priorities change.</p>
      <p className="text-xl font-medium">Information changes.</p>
      <p className="text-xl font-medium">Decisions may change.</p>

      <p className="text-xl font-medium">
        But progress still depends on maintaining a connection between what was intended and what happens next.
      </p>

      <p className="text-xl font-medium">That connection is Continuity.</p>

      <div className="w-full border border-[#DEEDFF] my-[clamp(24px,3vw,40px)]" />

      {/* SECTION 5: The Missing Connection: Continuity */}
      <h3 className="text-h5 font-extrabold pb-sm">
        The Missing Connection: Continuity
      </h3>

      <p className="text-xl font-medium">
        Imagine accepting an interview with every intention of attending.
      </p>

      <p className="text-xl font-medium">But when the interview day arrives, you don't show up.</p>

      <p className="text-xl font-medium">The visible outcome is an interview no-show.</p>

      <p className="text-xl font-medium">
        Yet the earlier intention and decision may have been genuine.
      </p>

      <h4 className="text-h5 font-bold mt-xl mb-md">
        From Intention to Action
      </h4>

      {/* From Intention to Action Card */}
      <div className="rounded-lg border border-[#B2D0F6] bg-[#F2F8FF] p-md space-y-md my-md">
        <div className="flex items-start gap-sm">
          <Image
            src="/resources/blogs/icons/awareness-icon.svg"
            width={40}
            height={40}
            alt="Intention"
            className="size-iconsize-md"
          />
          <div>
            <h5 className="text-xl font-bold uppercase tracking-wider text-[#0668E1]">
              INTENTION
            </h5>
            <p className="font-medium mt-1 text-xl">
              You want to attend the interview.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-sm">
          <Image
            src="/resources/blogs/icons/decision-icon.svg"
            width={40}
            height={40}
            alt="Decision"
            className="size-iconsize-md"
          />
          <div>
            <h5 className="text-xl font-bold uppercase tracking-wider text-[#0668E1]">
              DECISION
            </h5>
            <p className="font-medium mt-1 text-xl">
              You accept the interview invitation.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-sm">
          <Image
            src="/resources/blogs/icons/action-icon.svg"
            width={40}
            height={40}
            alt="Continuity Break"
            className="size-iconsize-md"
          />
          <div>
            <h5 className="text-xl font-bold uppercase tracking-wider text-[#0668E1]">
              CONTINUITY BREAK
            </h5>
            <p className="font-medium mt-1 text-xl">
              The decision does not carry through to attendance.
            </p>
          </div>
        </div>
      </div>

      <p className="text-xl font-medium">The intention existed.</p>

      <p className="text-xl font-medium">The decision was made.</p>

      <p className="text-xl font-medium">
        But the decision did not carry through to the next action.
      </p>

      <p className="text-xl font-medium">
        That missing connection is what Connect EC describes as a continuity break.
      </p>

      <p className="text-xl font-medium">
        The same principle applies when a recruiter intends to update a candidate but never sends the feedback, or when an employer identifies the preferred candidate but leaves the hiring decision pending.
      </p>

      <p className="text-xl font-medium">The intention may still exist.</p>

      <p className="text-xl font-medium">The next action may still be necessary.</p>

      <p className="text-xl font-medium">
        But the movement from one to the other has stopped.
      </p>


      {/* SECTION 6: Continuity Carries Movement Forward */}
      <h3 className="text-h5 font-extrabold pb-sm pt-xl">
        Continuity Carries Movement Forward
      </h3>

      <p className="text-xl font-medium">
        Continuity keeps one step connected to the next, allowing progress to carry forward even as circumstances change.
      </p>

      <p className="text-xl font-medium">
        It is not simply about maintaining the same level of motivation every day.
      </p>

      <p className="text-xl font-medium">
        It is about keeping progress connected as information, priorities, circumstances, and decisions change.
      </p>

      {/* Continuity Carries Movement Forward Card */}
      <div className="rounded-lg border border-[#B2D0F6] bg-[#F2F8FF] p-md space-y-md my-md">
        <div className="flex items-start gap-sm">
          
          <div>
            <h5 className="text-xl font-bold tracking-wider text-[#0668E1]">
              Motivation
            </h5>
            <p className="text-xl font-medium mt-1">
              Begins movement.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-sm">
          
          <div>
            <h5 className="text-xl font-bold tracking-wider text-[#0668E1]">
              Continuity
            </h5>
            <p className="text-xl font-medium mt-1">
              Carries movement forward.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-sm">
          
          <div>
            <h5 className="text-xl font-bold tracking-wider text-[#0668E1]">
              Alignment
            </h5>
            <p className="text-xl font-medium mt-1">
              Keeps that movement connected as circumstances change.
            </p>
          </div>
        </div>
      </div>

      <p className="text-xl font-medium">
        This distinction matters because motivation is not always something we can sustain at the same intensity.
      </p>

      <p className="text-xl font-medium">
        Continuity provides another way to think about progress.
      </p>

      <p className="pt-sm text-xl font-medium">Instead of asking only:</p>

      <div className="bg-[#F2F8FF] border-l-2 rounded-r-md border-[#0668E1] p-md rounded-r-md my-sm">
        <p className="font-bold italic text-xl">“How do I stay motivated?”</p>
      </div>

      <p className="pt-sm text-xl font-medium">we can also ask:</p>

      <div className="bg-[#F2F8FF] border-l-2 rounded-r-md border-[#0668E1] p-md rounded-r-md my-sm">
        <p className="font-bold italic text-xl">
          “What needs to remain connected for the next action to happen?”
        </p>
      </div>

      <div className="w-full border border-[#DEEDFF] my-[clamp(24px,3vw,40px)]" />

      {/* SECTION 7: Where Alignment Matters */}
      <h3 className="text-h5 font-extrabold pb-sm">
        Where Alignment Matters
      </h3>

      <p className="text-xl font-medium">
        If Continuity carries movement forward, what helps preserve it when circumstances change?
      </p>

      <p className="font-bold text-xl">Alignment.</p>

      <p className="text-xl font-medium">
        Alignment keeps what we understand, intend, decide, and do sufficiently connected to support the next action.
      </p>

      <p className="text-xl font-medium">
        Across hiring, this means keeping the different parts of each actor's journey connected as circumstances evolve.
      </p>

      <h4 className="text-h5 font-bold pt-md">
        How Alignment Preserves Continuity
      </h4>

      {/* 3 Column Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md py-md">
        <div className="bg-[#F2F8FF] border-l-2 rounded-r-md border-l-[#0668E1] p-md space-y-md">
          <h5 className="text-base font-bold uppercase tracking-wider text-[#0668E1]">
            CANDIDATE
          </h5>
          <p className="font-medium text-xl leading-relaxed">
            Keeps career intentions, interview decisions, and subsequent actions connected as circumstances change.
          </p>
        </div>

        <div className="bg-[#F2F8FF] border-l-2 rounded-r-md border-l-[#0668E1] p-md space-y-md">
          <h5 className="text-base font-bold uppercase tracking-wider text-[#0668E1]">
            RECRUITER
          </h5>
          <p className="font-medium text-xl leading-relaxed">
            Keeps hiring priorities connected to the coordination, feedback, and follow-through needed to move roles forward.
          </p>
        </div>

        <div className="bg-[#F2F8FF] border-l-2 rounded-r-md border-l-[#0668E1] p-md space-y-md">
          <h5 className="text-base font-bold uppercase tracking-wider text-[#0668E1]">
            EMPLOYER
          </h5>
          <p className="font-medium text-xl leading-relaxed">
            Keeps business needs, candidate evaluations, hiring decisions, and subsequent actions connected as hiring conditions evolve.
          </p>
        </div>
      </div>

      <p className="text-xl font-medium">
        Alignment does not mean circumstances will remain unchanged or that every original decision must be followed without reconsideration.
      </p>

      <p className="text-xl font-medium">
        Sometimes, new information makes changing a decision the appropriate action.
      </p>

      <p className="text-xl font-medium">
        What matters is that the next action remains connected to an informed decision rather than being lost as the situation changes.
      </p>

      <p className="text-xl font-medium">
        That is how Alignment helps preserve Continuity.
      </p>

      <div className="w-full border border-[#DEEDFF] my-[clamp(24px,3vw,40px)]" />

      {/* SECTION 8: The Connect EC Perspective */}
      <h3 className="text-h5 font-extrabold pb-sm">
        The <span className="text-[#0668E1]">Connect EC</span> Perspective
      </h3>

      <p className="text-xl font-medium">
        When progress stops, our first instinct is often to search for more motivation.
      </p>

      <p className="text-xl font-medium">
        We try to recreate the enthusiasm we felt when we started.
      </p>

      <p className="text-xl font-medium">
        But before trying to feel motivated again, there may be a more useful question:
      </p>

      {/* Question Card */}
      <div className="rounded-md border border-[#B2D0F6] bg-[#F2F8FF] p-md my-md">
        <span className="inline-block px-md md:px-sm py-xs rounded-full bg-white border border-[#B2D0F6] text-[#0668E1] text-lg font-medium uppercase tracking-wider">
          THE QUESTION THAT CHANGES THE CONVERSATION
        </span>
        <h4 className="text-h5 font-bold mt-sm">
          What stopped the intention or decision from becoming the next action?
        </h4>
      </div>

      <p className="text-xl font-medium">
        The answer may be different for each actor.
      </p>

      {/* Left Blue Line Actor Blocks  */}
      <div className="border-l-2 rounded-r-md border-[#0668E1] pl-md space-y-md my-lg">
        <div>
          <h5 className="text-base font-bold text-[#0668E1]">
            For a candidate
          </h5>
          <p className="mt-1 text-xl font-medium">
            An unresolved concern, changing availability, or uncertainty about the opportunity.
          </p>
        </div>

        <div>
          <h5 className="text-base font-bold text-[#0668E1]">
            For a recruiter
          </h5>
          <p className="mt-1 text-xl font-medium">
            Competing priorities, delayed feedback, or an action that repeatedly gets pushed aside.
          </p>
        </div>

        <div>
          <h5 className="text-base font-bold text-[#0668E1]">
            For an employer
          </h5>
          <p className="mt-1 text-xl font-medium">
            Unclear selection criteria, unresolved expectations, or a pending hiring decision.
          </p>
        </div>
      </div>

      <p className="text-xl font-medium">
        The purpose is not to assume that every delay has the same explanation.
      </p>

      <p className="text-xl font-medium">
        It is to recognise that losing movement and losing the objective are not necessarily the same thing.
      </p>

      <p className="text-xl font-medium">
        Once that distinction becomes clear, attention can shift from simply trying to restore motivation to understanding what is preventing progress from continuing.
      </p>

      <p className="text-xl font-medium">
        And that changes how we think about hiring.
      </p>

      <div className="w-full border border-[#DEEDFF] my-[clamp(24px,3vw,40px)]" />

      {/* SECTION 9: Every Stage Needs to Remain Connected */}
      <h3 className="text-h5 font-extrabold pb-sm">
        Every Stage Needs to Remain Connected
      </h3>

      <p className="text-xl font-medium">
        An accepted interview still has to become participation.
      </p>

      <p className="text-xl font-medium">
        A completed interview still has to lead to the next decision.
      </p>

      <p className="text-xl font-medium">
        An accepted offer still has to carry through to joining.
      </p>

      <p className="text-xl font-medium">
        Every stage needs to remain connected to what follows.
      </p>

      <p className="text-xl font-medium">
        Because wanting the outcome is only part of the journey.
      </p>

      {/* FINAL SUMMARY TRIAD CARD */}
      <div className="rounded-md border border-[#0668E1] bg-[#F2F8FF] p-md my-lg">
        <div className="flex flex-col md:flex-row justify-around items-center gap-md text-center">
          <div>
            <h5 className="text-base font-bold text-[#0668E1] mb-xs">Motivation</h5>
            <p className="text-xl font-medium">Begins movement.</p>
          </div>
          <div>
            <h5 className="text-base font-bold text-[#0668E1] mb-xs">Continuity</h5>
            <p className="text-xl font-medium">Carries it forward.</p>
          </div>
          <div>
            <h5 className="text-base font-bold text-[#0668E1] mb-xs">Alignment</h5>
            <p className="text-xl font-medium">Preserves that Continuity as circumstances change.</p>
          </div>
        </div>
      </div>

      <h4 className="text-h5 font-bold text-center my-md">
        Progress depends on what happens next.
      </h4>

      {/* FINAL BRAND CTA */}
      <div className="flex flex-col items-center justify-center text-center space-y-sm mt-xl pt-4">
        <h3 className="text-h5 font-extrabold text-[#0668E1]">
          Experience Hiring Alignment.
        </h3>
        <p className="text-base font-bold text-[#0668E1]">
          Connect EC® | The Hiring Alignment System™
        </p>
        <p className="italic text-xl font-medium">
          Alignment Preserves Continuity
        </p>
        <div className="pt-md flex justify-center">
          <GradientButton
            text="Unlock Connect EC for Free"
            className=""
          />
        </div>
      </div>
    </div>
  );
}
