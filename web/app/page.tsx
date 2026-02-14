import NavBar from "@/components/navbar";
import Button from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <NavBar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 bg-white dark:bg-black">
        <section className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-700 mb-4">
            School Signage Platform
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-200 mb-8">
            Empower your school with a modern signage platform. Register
            devices, manage content, and monitor screens in real time—all from a
            single admin dashboard.
          </p>
          <Link href="/auth/signup">
            <Button>Get Started</Button>
          </Link>
        </section>

        <section className="mt-16 grid gap-10 md:grid-cols-3 w-full max-w-5xl mx-auto">
          <div className="bg-zinc-100 dark:bg-zinc-900 p-6 rounded-lg shadow text-center">
            <h2 className="text-xl font-bold mb-2 text-indigo-600">
              Device Registration
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Admins can easily register new signage devices for classrooms,
              halls, or any school area.
            </p>
          </div>
          <div className="bg-zinc-100 dark:bg-zinc-900 p-6 rounded-lg shadow text-center">
            <h2 className="text-xl font-bold mb-2 text-indigo-600">
              Content Management
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Organize content by groups or assign directly to devices. Schedule
              announcements, events, and more.
            </p>
          </div>
          <div className="bg-zinc-100 dark:bg-zinc-900 p-6 rounded-lg shadow text-center">
            <h2 className="text-xl font-bold mb-2 text-indigo-600">
              Real-Time Monitoring
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              See which content is currently displayed and check device status
              (active/offline) instantly from the dashboard.
            </p>
          </div>
        </section>

        <section className="mt-20 text-center max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 text-indigo-700">
            Why Choose Our Platform?
          </h3>
          <ul className="text-gray-700 dark:text-gray-200 space-y-2 text-lg">
            <li>• Simple device onboarding for schools</li>
            <li>• Flexible content grouping and scheduling</li>
            <li>• Real-time device and content insights</li>
            <li>• Secure, admin-only access</li>
            <li>• Designed for education environments</li>
          </ul>
        </section>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm bg-zinc-100 dark:bg-zinc-900 mt-8">
        &copy; {new Date().getFullYear()} School Signage Platform. All rights
        reserved.
      </footer>
    </div>
  );
}
