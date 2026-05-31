'use client';

import { signIn, signOut, useSession } from 'next-auth/react';

export function GoogleAuthButton() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <button
        type="button"
        className="rounded-2xl border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm text-slate-300"
        disabled
      >
        Checking Google login...
      </button>
    );
  }

  if (session?.user) {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-700 bg-slate-950/80 p-3 text-sm text-slate-200">
        <span>Signed in as {session.user.email ?? session.user.name}</span>
        <button
          type="button"
          className="rounded-2xl bg-rose-500 px-3 py-2 text-sm text-white transition hover:bg-rose-400"
          onClick={() => signOut()}
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
      onClick={() => signIn('google')}
    >
      Connect with Google
    </button>
  );
}
