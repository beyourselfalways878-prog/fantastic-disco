import AuthForm from '@/components/auth/AuthForm';

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-3xl" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-3xl" />
            </div>

            <div className="relative z-10 w-full">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                        Indian IMEI Checker Pro
                    </h1>
                    <p className="text-slate-500 mt-2">Professional Device Analytics Platform</p>
                </div>
                <AuthForm />
            </div>
        </div>
    );
}
