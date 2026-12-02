'use client'

const ErrorPage = ({ reset }: { reset: () => void }) => {
    return (
        <main className="max-w-2xl mx-auto p-6">
            <div className="bg-white rounded-xl border border-rose-200 p-8 mt-10
            text-center">
            <h2 className="text-xl font-bold text-slate-900">
            Something went wrong.
            </h2>
            <p className="text-sm text-slate-500 mt-2">
            We could not load this one. It may be us, it may be the network.
            </p>
            <button
            onClick={reset}
            className="mt-6 rounded-lg bg-blue-600 px-4 py-2 font-semibold
            text-white hover:bg-blue-700 transition cursor-pointer"
            >
            Try again
            </button>
            </div>
        </main>
    );
};

export default ErrorPage;
