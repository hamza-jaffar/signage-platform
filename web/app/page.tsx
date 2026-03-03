import NavBar from "@/components/navbar";
import Button from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-indigo-100 selection:text-indigo-900">
      <NavBar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-48 hero-gradient">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 text-center lg:text-left animate-reveal">
                <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-700/10 mb-6 dark:bg-indigo-950/30 dark:text-indigo-400">
                  New v2.0 is now live
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-slate-900 dark:text-white">
                  Transform Your{" "}
                  <span className="gradient-text">School Communication</span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl leading-relaxed">
                  The modern digital signage platform built for education.
                  Manage every screen across your campus from one intuitive
                  dashboard.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link href="/auth/signup">
                    <Button className="h-12 px-8 text-lg bg-primary hover:bg-primary-dark shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5">
                      Get Started for Free
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="h-12 px-8 text-lg glass hover:bg-white/50 dark:hover:bg-slate-800/50 transition-all"
                  >
                    Watch Demo
                  </Button>
                </div>
              </div>

              <div className="flex-1 relative animate-reveal [animation-delay:200ms]">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-slate-200 dark:ring-slate-800 animate-float">
                  <Image
                    src="/hero-mockup.png"
                    alt="School Signage Mockup"
                    width={800}
                    height={600}
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Decorative blobs */}
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Logo Cloud Section - New */}
        <section className="py-12 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 overflow-hidden">
          <div className="container mx-auto px-4">
            <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">
              Trusted by leading institutions
            </p>
            <div className="relative flex overflow-hidden group">
              <div className="flex space-x-12 animate-marquee whitespace-nowrap py-4">
                {[
                  "Oakwood Academy",
                  "North Shore High",
                  "Westfield University",
                  "St. Jude Secondary",
                  "Riverside Institute",
                  "Summit Preparatory",
                ].map((name, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default"
                  >
                    <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                    <span className="text-xl font-bold text-slate-400 dark:text-slate-600 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                      {name}
                    </span>
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {[
                  "Oakwood Academy",
                  "North Shore High",
                  "Westfield University",
                  "St. Jude Secondary",
                  "Riverside Institute",
                  "Summit Preparatory",
                ].map((name, i) => (
                  <div
                    key={`dup-${i}`}
                    className="flex items-center space-x-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default"
                  >
                    <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                    <span className="text-xl font-bold text-slate-400 dark:text-slate-600 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 sm:py-32 bg-white dark:bg-slate-950">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-20 animate-reveal">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl mb-4">
                Everything you need to manage your campus
              </h2>
              <p className="text-lg leading-8 text-slate-600 dark:text-slate-400">
                Powerful tools that make digital signage accessible for every
                department.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  title: "Smart Registration",
                  description:
                    "Connect devices in seconds. Plug, play, and start managing with zero configuration.",
                  icon: "🔌",
                },
                {
                  title: "Content Control",
                  description:
                    "Centralized media library with support for videos, images, and live school feeds.",
                  icon: "📁",
                },
                {
                  title: "Live Monitoring",
                  description:
                    "Real-time health checks and status updates for every screen on your network.",
                  icon: "📊",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="p-8 rounded-3xl transition-all hover:scale-[1.02] hover:shadow-xl dark:bg-slate-900/50 animate-reveal"
                  style={{ animationDelay: `${(i + 1) * 150}ms` }}
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-100 text-2xl mb-6 dark:bg-slate-800/50">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it Works Section - Refined Color */}
        <section className="py-24 sm:py-32 bg-slate-950 text-white overflow-hidden relative">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20 animate-reveal">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-white">
                Simple as 1-2-3
              </h2>
              <p className="text-lg leading-8 text-slate-400">
                Get your digital signage up and running in minutes, not hours.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {/* Connecting lines for desktop */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-indigo-500/10 -translate-y-1/2 z-0" />

              {[
                {
                  step: "01",
                  title: "Connect",
                  desc: "Add your devices to the network and instantly see them on your dashboard.",
                },
                {
                  step: "02",
                  title: "Design",
                  desc: "Use our drag-and-drop editor or upload your own school media.",
                },
                {
                  step: "03",
                  title: "Publish",
                  desc: "Schedule and push content to any screen, group, or campus area.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="relative z-10 text-center animate-reveal"
                  style={{ animationDelay: `${(i + 1) * 200}ms` }}
                >
                  <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-8 shadow-2xl shadow-indigo-500/20 outline outline-8 outline-slate-900">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed max-w-xs mx-auto">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section - Refined */}
        <section className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2 animate-reveal">
                <h2 className="text-4xl font-bold mb-8 dark:text-white">
                  Designed for the{" "}
                  <span className="gradient-text">Entire School</span>
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      label: "Classrooms",
                      text: "Deliver lesson insights, daily schedules, and teacher announcements directly to the room.",
                      icon: "🏫",
                    },
                    {
                      label: "Common Areas",
                      text: "Showcase student achievements, event countdowns, and real-time social feeds.",
                      icon: "👥",
                    },
                    {
                      label: "Emergency Alerts",
                      text: "Instantly override all screens for critical safety updates and campus-wide alerts.",
                      icon: "🚨",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-4 p-6 rounded-3xl bg-white dark:bg-slate-800/50 border border-transparent hover:border-indigo-500/30 hover:shadow-lg transition-all cursor-default group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1 dark:text-white">
                          {item.label}
                        </h4>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2 animate-reveal [animation-delay:300ms]">
                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-1 rounded-3xl shadow-2xl glow-indigo">
                  <div className="bg-slate-900 rounded-[calc(1.5rem-4px)] p-8 text-white relative overflow-hidden">
                    <div className="flex items-center justify-between mb-8 relative z-10">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <span className="text-xs font-mono text-slate-400">
                        Live Preview: Hallway-Screen-04
                      </span>
                    </div>
                    <div className="space-y-6 relative z-10">
                      <div className="h-8 w-3/4 bg-slate-800/50 rounded-lg animate-pulse" />
                      <div className="h-4 w-1/2 bg-slate-800/50 rounded-lg animate-pulse" />
                      <div className="aspect-video w-full bg-slate-800/30 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-700/50 group hover:border-indigo-500/50 transition-colors">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
                            <span className="text-2xl">📡</span>
                          </div>
                          <span className="text-slate-400 font-medium group-hover:text-indigo-400 transition-colors">
                            Waiting for Signal...
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* Abstract background shapes */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section - New */}
        <section className="py-24 sm:py-32 bg-white dark:bg-slate-950 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-20 animate-reveal">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 dark:text-white">
                Loved by educators everywhere
              </h2>
              <p className="text-lg leading-8 text-slate-600 dark:text-slate-400">
                Don't just take our word for it. Here's what schools are saying.
              </p>
            </div>

            <div className="flex overflow-hidden group">
              <div className="flex space-x-8 animate-reverse-marquee whitespace-nowrap py-8">
                {[
                  {
                    name: "Sarah Jenkins",
                    role: "IT Director",
                    school: "Oakwood Academy",
                    text: "The easiest deployment we've ever done. Our hallways look incredible.",
                  },
                  {
                    name: "Mark Thompson",
                    role: "Principal",
                    school: "North Shore High",
                    text: "Communication has improved 100% since we started using this platform.",
                  },
                  {
                    name: "Dr. Elena Rossi",
                    role: "Superintendent",
                    school: "Westfield Schools",
                    text: "A premium solution that finally matches our school's vision.",
                  },
                  {
                    name: "James Wilson",
                    role: "Tech Coord",
                    school: "St. Jude's",
                    text: "The scheduling features are a lifesaver for our busy events calendar.",
                  },
                ].map((testimonial, i) => (
                  <div
                    key={i}
                    className="p-8 rounded-3xl w-[400px] shrink-0 whitespace-normal hover:border-indigo-500/50 transition-colors bg-slate-900/50"
                  >
                    <p className="text-slate-600 dark:text-slate-400 italic mb-6">
                      "{testimonial.text}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-full" />
                      <div>
                        <h4 className="font-bold dark:text-white">
                          {testimonial.name}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {testimonial.role}, {testimonial.school}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {[
                  {
                    name: "Sarah Jenkins",
                    role: "IT Director",
                    school: "Oakwood Academy",
                    text: "The easiest deployment we've ever done. Our hallways look incredible.",
                  },
                  {
                    name: "Mark Thompson",
                    role: "Principal",
                    school: "North Shore High",
                    text: "Communication has improved 100% since we started using this platform.",
                  },
                  {
                    name: "Dr. Elena Rossi",
                    role: "Superintendent",
                    school: "Westfield Schools",
                    text: "A premium solution that finally matches our school's vision.",
                  },
                  {
                    name: "James Wilson",
                    role: "Tech Coord",
                    school: "St. Jude's",
                    text: "The scheduling features are a lifesaver for our busy events calendar.",
                  },
                ].map((testimonial, i) => (
                  <div
                    key={`dup-${i}`}
                    className="p-8 rounded-3xl w-[400px] shrink-0 whitespace-normal hover:border-indigo-500/50 transition-colors bg-slate-900/50"
                  >
                    <p className="text-slate-600 dark:text-slate-400 italic mb-6">
                      "{testimonial.text}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-full" />
                      <div>
                        <h4 className="font-bold dark:text-white">
                          {testimonial.name}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {testimonial.role}, {testimonial.school}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section - New */}
        <section className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  q: "Is it compatible with existing hardware?",
                  a: "Yes! Our platform works with any ChromeOS, Android, or Web-enabled smart screen.",
                },
                {
                  q: "Can we manage multiple campuses?",
                  a: "Absolutely. Our multi-tenancy dashboard allows you to switch between schools instantly.",
                },
                {
                  q: "Do you offer emergency overrides?",
                  a: "Yes, we have a dedicated emergency API that overrides all content within 1 second.",
                },
                {
                  q: "What about data security?",
                  a: "We use enterprise-grade encryption and offer local server options for high-security environments.",
                },
              ].map((faq, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 animate-reveal"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <h4 className="font-bold mb-2 dark:text-white">{faq.q}</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - Refined Color */}
        <section className="py-20 animate-reveal">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-indigo-500/40">
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
                  Ready to upgrade your school?
                </h2>
                <p className="text-indigo-100 text-lg mb-10 max-w-xl mx-auto">
                  Join hundreds of schools already using our platform to connect
                  with their students and staff.
                </p>
                <Link href="/auth/signup">
                  <Button className="bg-sky-500 text-white hover:bg-sky-600 h-14 px-10 text-xl font-bold rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95">
                    Start Your Trial
                  </Button>
                </Link>
              </div>
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-80 h-80 bg-sky-400/20 rounded-full blur-3xl" />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6 group">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl shadow-lg transition-transform group-hover:scale-110" />
                <span className="text-2xl font-bold dark:text-white">
                  SignageOS
                </span>
              </Link>
              <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-8 leading-relaxed">
                Empowering educational institutions with smart, real-time
                digital communication solutions. Built by educators, for
                educators.
              </p>
              <div className="flex gap-4">
                {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                  <Link
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:bg-indigo-600 hover:text-white transition-all"
                  >
                    <span className="sr-only">{social}</span>
                    <div
                      className="w-5 h-5 bg-current"
                      style={{
                        WebkitMask: `url(/icons/${social.toLowerCase()}.svg) no-repeat center`,
                        mask: `url(/icons/${social.toLowerCase()}.svg) no-repeat center`,
                      }}
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase text-xs tracking-widest">
                Platform
              </h4>
              <ul className="space-y-4">
                {["Features", "Hardware", "Security", "Use Cases"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href="#"
                        className="text-slate-500 hover:text-indigo-600 transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase text-xs tracking-widest">
                Connect
              </h4>
              <div className="p-6 rounded-2xl border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  Subscribe for updates
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Email"
                    className="bg-transparent border-b border-slate-300 dark:border-slate-700 text-sm py-1 focus:outline-none focus:border-indigo-600 w-full"
                  />
                  <button className="text-indigo-600 font-bold hover:scale-110 transition-transform">
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} SignageOS Platform. All rights
              reserved.
            </p>
            <div className="flex gap-8 text-sm">
              <Link
                href="#"
                className="text-slate-500 hover:text-indigo-600 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-slate-500 hover:text-indigo-600 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
