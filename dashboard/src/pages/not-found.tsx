import AppLayout from "@/layouts/app-layout.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

const NotFoundPage = () => {
    return (
        <AppLayout>
            <section className="w-full h-full flex items-center justify-center">
                <div className="flex flex-col items-center gap-6 text-center p-8">
                    <AlertTriangle className="text-red-500 w-20 h-20 animate-bounce" />
                    <h1 className="text-8xl font-extrabold text-gray-800 dark:text-gray-100">404</h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Oops! The page you are looking for does not exist.
                    </p>
                    <Link to="/">
                        <Button className="mt-2 cursor-pointer text-white px-6 py-2 rounded-lg shadow-md transition-all">
                            Go to Dashboard
                        </Button>
                    </Link>
                </div>
            </section>
        </AppLayout>
    );
};

export default NotFoundPage;
