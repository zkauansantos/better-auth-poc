"use client";

import { authClient, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session } = useSession();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <nav className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                Dashboard
              </h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleSignOut}
                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-6 shadow dark:bg-zinc-900">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Welcome back!
          </h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                User Information
              </h3>
              <dl className="mt-2 space-y-2">
                <div>
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                    Name
                  </dt>
                  <dd className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {session?.user.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                    Email
                  </dt>
                  <dd className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {session?.user.email}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                    User ID
                  </dt>
                  <dd className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {session?.user.id}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-md bg-green-50 p-4 dark:bg-green-900/20">
              <p className="text-sm text-green-800 dark:text-green-200">
                You are successfully authenticated! This is a protected route.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
