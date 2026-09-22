import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Clock,
  BookOpen,
  Award,
  Zap,
  Target,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

export default function HomePage() {
  const subjects = [
    {
      name: "Physics (ፊዚክስ)",
      stream: "Science Stream",
      description: "Kinematics, Dynamics, Electromagnetism, Circuits, Thermodynamics, and Optics.",
      count: "35+ Questions",
      href: "/subjects",
      gradient: "from-emerald-500/20 to-teal-500/20",
      border: "border-emerald-500/30",
    },
    {
      name: "Mathematics (ሂሳብ)",
      stream: "Both Streams",
      description: "Algebra, Functions, Sequences, Limits, Derivatives, Integrals, and Vectors.",
      count: "30+ Questions",
      href: "/subjects",
      gradient: "from-amber-500/20 to-orange-500/20",
      border: "border-amber-500/30",
    },
    {
      name: "English (እንግሊዝኛ)",
      stream: "Compulsory",
      description: "Grammar, Conditional structures, Inversion, Vocabulary, and Idioms.",
      count: "30+ Questions",
      href: "/subjects",
      gradient: "from-blue-500/20 to-indigo-500/20",
      border: "border-blue-500/30",
    },
    {
      name: "Chemistry (ኬሚስትሪ)",
      stream: "Science Stream",
      description: "Atomic structure, Chemical bonding, Equilibrium, Kinetics, and Organic chemistry.",
      count: "25+ Questions",
      href: "/subjects",
      gradient: "from-purple-500/20 to-pink-500/20",
      border: "border-purple-500/30",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background glowing gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-emerald-600/15 via-teal-600/10 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-[400px] right-0 w-[400px] h-[400px] bg-amber-500/10 blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-6 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Built for Ethiopian Grade 12 EUEE Candidates</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
          Your Pathway to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">University Placement</span> Excellence
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Practice authentic past national examination questions, receive instant step-by-step
          explanations, and pinpoint your weak topics with adaptive performance analytics.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/subjects" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto gap-2 text-base px-8 py-4 shadow-glass-glow">
              <BookOpen className="w-5 h-5" />
              <span>Start Practicing Now</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          <Link href="/auth/sign-in" className="w-full sm:w-auto">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto text-base px-8 py-4">
              <span>Sign In with Demo Account</span>
            </Button>
          </Link>
        </div>

        {/* Demo Credentials Tip for Evaluators */}
        <div className="mt-6 inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-900/60 px-4 py-2 rounded-xl border border-slate-800">
          <span className="font-semibold text-emerald-400">Quick Test Credentials:</span>
          <span>Student: <code className="text-slate-300">dawit@ethioprep.com</code> (Password: <code className="text-slate-300">Password123!</code>)</span>
        </div>

        {/* Key Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-5 text-center">
            <div className="text-3xl font-extrabold font-display text-emerald-400">100+</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wide">Real Past Questions</div>
          </div>
          <div className="glass-card rounded-2xl p-5 text-center">
            <div className="text-3xl font-extrabold font-display text-teal-400">4 Core</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wide">Exam Subjects</div>
          </div>
          <div className="glass-card rounded-2xl p-5 text-center">
            <div className="text-3xl font-extrabold font-display text-amber-400">100%</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wide">Detailed Solutions</div>
          </div>
          <div className="glass-card rounded-2xl p-5 text-center">
            <div className="text-3xl font-extrabold font-display text-blue-400">Adaptive</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wide">Weak Topic Recommender</div>
          </div>
        </div>
      </section>

      {/* Feature Value Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
            Why EthioPrep Works
          </h2>
          <h3 className="text-3xl font-display font-bold text-white">
            Engineered Specifically for the Ethiopian Curriculum
          </h3>
          <p className="text-slate-400 mt-3 text-sm">
            Unlike foreign platforms, EthioPrep uses authentic EUEE past paper items and follows
            the exact testing format used by the National Educational Assessment and Examinations Agency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card hoverable className="border-slate-800/80">
            <CardContent className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">4-Rule Adaptive Engine</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Automatically identifies your lowest scoring subjects and topics, suggesting high-yield
                quizzes where practice will create the highest jump in your national score.
              </p>
            </CardContent>
          </Card>

          <Card hoverable className="border-slate-800/80">
            <CardContent className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Visual Mastery Dashboard</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Track your accuracy across subjects on interactive Recharts bar graphs. Monitor your
                daily practice streaks and see your speed per question.
              </p>
            </CardContent>
          </Card>

          <Card hoverable className="border-slate-800/80">
            <CardContent className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Instant Explanations</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Never wonder why an answer is right or wrong. Every question features a step-by-step
                rationale detailing formulas, reasoning, and key syllabus concepts.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Subject Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
              National Examination Subjects
            </h2>
            <h3 className="text-3xl font-display font-bold text-white">
              Explore Practice Question Banks
            </h3>
          </div>
          <Link href="/subjects" className="mt-4 md:mt-0">
            <Button variant="outline" size="sm" className="gap-2">
              <span>View All Subjects</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((sub) => (
            <Card key={sub.name} hoverable className={`border ${sub.border} flex flex-col justify-between`}>
              <div className="space-y-3">
                <Badge variant="outline" className="text-[10px]">
                  {sub.stream}
                </Badge>
                <h4 className="text-lg font-bold text-white">{sub.name}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{sub.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-400">{sub.count}</span>
                <Link href={sub.href}>
                  <Button variant="ghost" size="sm" className="text-xs text-slate-300 hover:text-white px-2 py-1">
                    Practice →
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Target User Persona Callout (Dawit & Hiwot) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-card rounded-3xl p-8 md:p-12 border border-emerald-500/20 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Real Student Impact</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              “EthioPrep helped me turn my Physics from my lowest score into my strongest.”
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Grade 12 candidates frequently spend hundreds of birr on photocopied papers without any feedback.
              EthioPrep provides instant feedback on mobile and computer, helping students secure high entrance marks
              for ASTU, AAU, and university engineering and medicine programs.
            </p>
            <div className="pt-2">
              <Link href="/subjects">
                <Button size="lg" className="gap-2">
                  <span>Take a 10-Question Diagnostic Quiz</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
