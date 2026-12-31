"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Lang } from "../lib/locale";

type ResumeModule = {
  number: string;
  title: string;
  lessons: { title: string }[];
};

type LessonAssessmentProps = {
  courseKey: string;
  lessonId: string;
  exercise: string;
  answer: string;
  mistakes: string[];
  lang: Lang;
};

function shorten(value: string, limit = 240) {
  return value.length > limit ? `${value.slice(0, limit - 1).trim()}…` : value;
}

export function LessonAssessment({ courseKey, lessonId, exercise, answer, mistakes, lang }: LessonAssessmentProps) {
  const storageKey = `tch-${courseKey}-assessment-${lessonId}`;
  const [selected, setSelected] = useState<number | null>(null);
  const options = useMemo(() => {
    const raw = [
      { text: shorten(answer), correct: true },
      { text: shorten(mistakes[0] ?? (lang === "en" ? "Skip the evidence and act immediately." : "Ignorer les preuves et agir immédiatement.")), correct: false },
      { text: shorten(mistakes[1] ?? (lang === "en" ? "Treat every situation as identical to the last one." : "Traiter chaque situation comme identique à la précédente.")), correct: false },
    ];
    const shift = lessonId.split("").reduce((sum, character) => sum + character.charCodeAt(0), 0) % raw.length;
    return raw.map((_, index) => raw[(index + shift) % raw.length]);
  }, [answer, lang, lessonId, mistakes]);
  const correctIndex = options.findIndex((option) => option.correct);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(storageKey);
        if (stored !== null) setSelected(Number(stored));
      } catch {
        // Assessment remains usable when browser storage is unavailable.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [storageKey]);

  const choose = (index: number) => {
    setSelected(index);
    try {
      window.localStorage.setItem(storageKey, String(index));
    } catch {
      // Assessment remains usable when browser storage is unavailable.
    }
  };

  return <div className="lesson-assessment">
    <div className="lesson-assessment-heading">
      <div>
        <h4>{lang === "en" ? "Quick knowledge check" : "Vérification rapide"}</h4>
        <p>{lang === "en" ? "Which statement best responds to the decision exercise?" : "Quelle proposition répond le mieux à l’exercice de décision ?"}</p>
      </div>
      <span>{lang === "en" ? "Assessment" : "Évaluation"}</span>
    </div>
    <p className="assessment-prompt"><strong>{exercise}</strong></p>
    <div className="quiz-options">
      {options.map((option, index) => <button className={`quiz-option ${selected !== null && index === correctIndex ? "correct" : ""} ${selected === index && index !== correctIndex ? "incorrect" : ""}`} key={`${lessonId}-${index}`} onClick={() => choose(index)}>{option.text}</button>)}
    </div>
    {selected !== null && <p className="feedback">{selected === correctIndex
      ? (lang === "en" ? "Correct. This matches the recommended decision logic. Read the full explanation below and connect it to your workplace." : "Correct. Cette réponse correspond à la logique de décision recommandée. Lisez l’explication complète ci-dessous et reliez-la à votre terrain.")
      : (lang === "en" ? "Not quite. Revisit the evidence, procedure and management perspective before trying again." : "Pas tout à fait. Revoyez les preuves, la procédure et le regard managérial avant de réessayer.")}</p>}
    {selected !== null && <details className="assessment-explanation" open><summary>{lang === "en" ? "Show the answer explanation" : "Afficher l’explication de la réponse"}</summary><p>{answer}</p></details>}
  </div>;
}

export function CourseResume({ lang, modules, completed, onResume }: { lang: Lang; modules: ResumeModule[]; completed: string[]; onResume: (moduleIndex: number) => void }) {
  let nextModuleIndex = -1;
  let nextLesson: { number: string; title: string; lessonIndex: number } | null = null;
  modules.some((module, moduleIndex) => module.lessons.some((lesson, lessonIndex) => {
    const lessonId = `${module.number}.${lessonIndex + 1}`;
    if (!completed.includes(lessonId)) {
      nextModuleIndex = moduleIndex;
      nextLesson = { number: module.number, title: lesson.title, lessonIndex: lessonIndex + 1 };
      return true;
    }
    return false;
  }));

  if (!nextLesson) {
    return <div className="resume-learning complete"><strong>{lang === "en" ? "Course complete" : "Cours terminé"}</strong><span>{lang === "en" ? "You have marked every lesson complete in this browser." : "Vous avez marqué toutes les leçons comme terminées dans ce navigateur."}</span></div>;
  }

  return <div className="resume-learning">
    <div><strong>{lang === "en" ? "Resume learning" : "Reprendre l’apprentissage"}</strong><span>{lang === "en" ? `Next: Module ${nextLesson.number}, lesson ${nextLesson.lessonIndex} — ${nextLesson.title}` : `Suite : module ${nextLesson.number}, leçon ${nextLesson.lessonIndex} — ${nextLesson.title}`}</span></div>
    <button className="button button-dark" onClick={() => onResume(nextModuleIndex)}>{lang === "en" ? "Open next module" : "Ouvrir le module suivant"}</button>
  </div>;
}

const learnerCourses = [
  { key: "revenue-management", storageKey: "tch-rm-course-progress-v2", title: { en: "Revenue Management", fr: "Gestion des revenus hôteliers" }, level: { en: "Beginner → Advanced", fr: "Débutant → Avancé" }, lessons: 33, modules: 8, href: "/courses/revenue-management" },
  { key: "reservations-management", storageKey: "tch-reservations-course-progress-v1", title: { en: "Reservations Management", fr: "Gestion des réservations" }, level: { en: "Beginner → Advanced", fr: "Débutant → Avancé" }, lessons: 39, modules: 13, href: "/courses/reservations-management" },
  { key: "online-distribution", storageKey: "tch-ota-course-progress-v1", title: { en: "Online Distribution and OTAs", fr: "Distribution en ligne et OTA" }, level: { en: "Beginner → Advanced", fr: "Débutant → Avancé" }, lessons: 58, modules: 15, href: "/courses/online-distribution" },
  { key: "b2b-wholesale", storageKey: "tch-b2b-wholesale-course-progress-v1", title: { en: "B2B & Wholesale Distribution", fr: "Distribution B2B et wholesale" }, level: { en: "Intermediate → Advanced", fr: "Intermédiaire → Avancé" }, lessons: 39, modules: 13, href: "/courses/b2b-wholesale" },
  { key: "front-office", storageKey: "tch-front-office-course-progress-v1", title: { en: "Front Office Management", fr: "Gestion de la réception" }, level: { en: "Beginner → Advanced", fr: "Débutant → Avancé" }, lessons: 39, modules: 13, href: "/courses/front-office" },
  { key: "forecasting-business-analysis", storageKey: "tch-forecasting-business-analysis-course-progress-v1", title: { en: "Forecasting & Business Analysis", fr: "Prévision et analyse commerciale" }, level: { en: "Beginner → Advanced", fr: "Débutant → Avancé" }, lessons: 42, modules: 14, href: "/courses/forecasting-business-analysis" },
  { key: "hotel-commercial-strategy", storageKey: "tch-hotel-commercial-strategy-course-progress-v1", title: { en: "Hotel Commercial Strategy", fr: "Stratégie commerciale hôtelière" }, level: { en: "Intermediate → Executive", fr: "Intermédiaire → Direction" }, lessons: 42, modules: 14, href: "/courses/hotel-commercial-strategy" },
  { key: "hotel-management", storageKey: "tch-hotel-management-course-progress-v1", title: { en: "Hotel Management", fr: "Management hôtelier" }, level: { en: "Beginner → Advanced", fr: "Débutant → Avancé" }, lessons: 39, modules: 13, href: "/courses/hotel-management" },
  { key: "restaurant-management", storageKey: "tch-restaurant-management-course-progress-v1", title: { en: "Restaurant Management", fr: "Management de la restauration" }, level: { en: "Beginner → Advanced", fr: "Débutant → Avancé" }, lessons: 39, modules: 13, href: "/courses/restaurant-management" },
] as const;

function readCourseProgress() {
  const progress: Record<string, string[]> = {};
  for (const course of learnerCourses) {
    try {
      const stored = window.localStorage.getItem(course.storageKey);
      progress[course.key] = stored ? JSON.parse(stored) as string[] : [];
    } catch {
      progress[course.key] = [];
    }
  }
  return progress;
}

export function LearningDashboard({ lang }: { lang: Lang }) {
  const [progressByCourse, setProgressByCourse] = useState<Record<string, string[]>>({});

  useEffect(() => {
    const refresh = () => setProgressByCourse(readCourseProgress());
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const totalLessons = learnerCourses.reduce((sum, course) => sum + course.lessons, 0);
  const completedLessons = learnerCourses.reduce((sum, course) => sum + Math.min(progressByCourse[course.key]?.length ?? 0, course.lessons), 0);
  const academyProgress = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const nextCourse = learnerCourses.find((course) => (progressByCourse[course.key]?.length ?? 0) < course.lessons) ?? learnerCourses[0];

  return <section className="section section-light learner-dashboard">
    <div className="container">
      <div className="section-heading"><div><div className="section-kicker">{lang === "en" ? "Your academy dashboard" : "Votre tableau de bord"}</div><h2>{lang === "en" ? "One view of your connected learning" : "Une vue de votre apprentissage connecté"}</h2></div><p>{lang === "en" ? "Your progress is saved only in this browser. No account is required, and you can return to the next unfinished course whenever you are ready." : "Votre progression est enregistrée uniquement dans ce navigateur. Aucun compte n’est requis et vous pouvez reprendre le prochain cours non terminé quand vous le souhaitez."}</p></div>
      <div className="dashboard-summary">
        <div><span>{lang === "en" ? "Academy progress" : "Progression académie"}</span><strong>{academyProgress}%</strong><p>{completedLessons} / {totalLessons} {lang === "en" ? "lessons complete" : "leçons terminées"}</p></div>
        <div className="dashboard-summary-track"><div className="progress-track"><div className="progress-fill" style={{ width: `${academyProgress}%` }} /></div><p>{lang === "en" ? `Next recommended course: ${nextCourse.title.en}` : `Prochain cours recommandé : ${nextCourse.title.fr}`}</p><Link className="button button-dark" href={`/${lang}${nextCourse.href}`}>{lang === "en" ? "Continue learning" : "Continuer l’apprentissage"}</Link></div>
      </div>
      <div className="dashboard-course-grid">
        {learnerCourses.map((course) => {
          const completed = Math.min(progressByCourse[course.key]?.length ?? 0, course.lessons);
          const percent = course.lessons ? Math.round((completed / course.lessons) * 100) : 0;
          return <article className="dashboard-course-card" key={course.key}><div className="course-meta"><span>{course.modules} {lang === "en" ? "modules" : "modules"}</span><span>{course.level[lang]}</span></div><h3>{course.title[lang]}</h3><div className="dashboard-course-progress"><strong>{percent}%</strong><span>{completed}/{course.lessons} {lang === "en" ? "lessons" : "leçons"}</span></div><div className="progress-track"><div className="progress-fill" style={{ width: `${percent}%` }} /></div><Link className="card-link" href={`/${lang}${course.href}`}>{percent === 100 ? (lang === "en" ? "Review course" : "Revoir le cours") : percent > 0 ? (lang === "en" ? "Resume course" : "Reprendre le cours") : (lang === "en" ? "Start course" : "Commencer le cours")}</Link></article>;
        })}
      </div>
    </div>
  </section>;
}
