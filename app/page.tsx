import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar, Pen, CheckSquare, BookOpen } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen paper-bg">
      {/* Navigation */}
      <nav className="border-b border-gray-200/50 bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            <span className="text-xl font-semibold handwritten">Schedule Calendar</span>
          </div>
          <div className="flex gap-4">
            <Link href="/auth/signin">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold handwritten text-primary">
            A Digital Planner That Feels Like Paper
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Write, plan, and organize your life with the freedom of handwriting and the convenience of digital.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8">
                Start Planning
              </Button>
            </Link>
            <Link href="/auth/signin">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto">
          <div className="paper-bg paper-shadow rounded-xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Pen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold handwritten">Natural Handwriting</h3>
            <p className="text-muted-foreground">
              Write tasks, notes, and schedules just like you would on paper. No forms, just freeform writing.
            </p>
          </div>

          <div className="paper-bg paper-shadow rounded-xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold handwritten">Month & Week Views</h3>
            <p className="text-muted-foreground">
              Switch between monthly overview and detailed weekly planning with a single click.
            </p>
          </div>

          <div className="paper-bg paper-shadow rounded-xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckSquare className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold handwritten">Smart To-Do Lists</h3>
            <p className="text-muted-foreground">
              Automatically extract tasks from your handwritten notes and track them effortlessly.
            </p>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="mt-24 max-w-3xl mx-auto paper-bg paper-shadow rounded-xl p-12 text-center space-y-6">
          <BookOpen className="w-12 h-12 text-primary mx-auto" />
          <h2 className="text-3xl font-semibold handwritten">Visual-First Planning</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            This isn't a productivity dashboard. It's your notebook, your planner, your space to think and plan without the noise of metrics and analytics.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Write before you type. Plan before you track. Create with the freedom of paper, backed by the power of digital.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200/50 mt-24 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 Schedule Calendar. Made with intention.</p>
        </div>
      </footer>
    </div>
  );
}

