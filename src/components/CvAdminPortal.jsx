import { useEffect, useState } from "react";
import { ArrowLeft, LogOut, RefreshCw } from "lucide-react";
import { supabaseClient } from "../supabase.js";

export default function CvAdminPortal() {
  const [session, setSession] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(Boolean(supabaseClient));
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoadingRequests, setIsLoadingRequests] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);
  const [requests, setRequests] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [portalError, setPortalError] = useState("");
  const userId = session?.user?.id;

  useEffect(() => {
    if (!supabaseClient) return undefined;

    let isActive = true;
    const loadSession = async () => {
      const { data, error } = await supabaseClient.auth.getSession();
      if (!isActive) return;
      if (error) setAuthError(error.message);
      setSession(data.session);
      setIsAuthLoading(false);
    };
    void loadSession();

    const {
      data: { subscription },
    } = supabaseClient.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsAdmin(false);
      setRequests([]);
      setPortalError("");
      setIsAuthLoading(false);
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabaseClient || !userId) return undefined;

    let isActive = true;
    const loadRequests = async () => {
      setIsLoadingRequests(true);
      setPortalError("");

      try {
        const { data: admin, error: adminError } = await supabaseClient
          .from("cv_download_admins")
          .select("user_id")
          .eq("user_id", userId)
          .maybeSingle();

        if (adminError) throw adminError;
        if (!admin) {
          if (isActive) setIsAdmin(false);
          return;
        }

        const { data, error } = await supabaseClient
          .from("cv_downloads")
          .select("id, email, requested_at")
          .order("requested_at", { ascending: false })
          .limit(100);

        if (error) throw error;
        if (isActive) {
          setIsAdmin(true);
          setRequests(data ?? []);
        }
      } catch (error) {
        if (isActive) {
          setPortalError(
            error instanceof Error
              ? error.message
              : "Could not load CV requests.",
          );
        }
      } finally {
        if (isActive) setIsLoadingRequests(false);
      }
    };

    void loadRequests();
    return () => {
      isActive = false;
    };
  }, [userId, refreshCount]);

  const signIn = async (event) => {
    event.preventDefault();
    if (!supabaseClient) return;

    setAuthError("");
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) setAuthError(error.message);
  };

  const signOut = async () => {
    if (!supabaseClient) return;
    const { error } = await supabaseClient.auth.signOut();
    if (error) setAuthError(error.message);
  };

  return (
    <main className="min-h-screen bg-[#050806] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-lime-300"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to portfolio
        </a>

        <header className="mt-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-lime-300">
              Private admin
            </p>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
              CV request portal
            </h1>
          </div>
          {session && (
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-lime-400/40 hover:text-lime-300"
            >
              <LogOut size={16} aria-hidden="true" />
              Sign out
            </button>
          )}
        </header>

        {!supabaseClient ? (
          <p className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-5 text-sm text-amber-100/80">
            Supabase is not configured for this deployment.
          </p>
        ) : isAuthLoading ? (
          <p className="mt-8 text-sm text-white/60" role="status">
            Checking your session...
          </p>
        ) : !session ? (
          <form
            onSubmit={signIn}
            className="mt-8 max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <h2 className="text-lg font-semibold">Admin sign in</h2>
            <label
              htmlFor="cv-admin-email"
              className="mt-5 block text-sm text-white/75"
            >
              Email
            </label>
            <input
              id="cv-admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm outline-none focus:border-lime-400/50"
            />
            <label
              htmlFor="cv-admin-password"
              className="mt-4 block text-sm text-white/75"
            >
              Password
            </label>
            <input
              id="cv-admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm outline-none focus:border-lime-400/50"
            />
            <button
              type="submit"
              className="mt-5 rounded-full bg-lime-400 px-5 py-3 text-sm font-medium text-black transition hover:bg-lime-300"
            >
              Sign in
            </button>
            {authError && (
              <p className="mt-4 text-sm text-rose-300" role="alert">
                {authError}
              </p>
            )}
          </form>
        ) : (
          <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Recent CV requests</h2>
                <p className="mt-1 text-sm text-white/50">
                  Signed in as {session.user.email}
                </p>
              </div>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setRefreshCount((count) => count + 1)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-lime-400/40 hover:text-lime-300"
                >
                  <RefreshCw size={15} aria-hidden="true" />
                  Refresh
                </button>
              )}
            </div>

            {isLoadingRequests ? (
              <p className="mt-6 text-sm text-white/60" role="status">
                Loading requests...
              </p>
            ) : portalError ? (
              <p className="mt-6 text-sm text-rose-300" role="alert">
                {portalError}
              </p>
            ) : !isAdmin ? (
              <p className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-4 text-sm leading-6 text-amber-100/80">
                This account is signed in but is not authorized to view CV
                requests.
              </p>
            ) : requests.length === 0 ? (
              <p className="mt-6 text-sm text-white/55">
                No CV requests have been recorded yet.
              </p>
            ) : (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-white/45">
                      <th scope="col" className="pb-3 pr-4 font-medium">
                        Email entered
                      </th>
                      <th scope="col" className="pb-3 font-medium">
                        Request time
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((request) => (
                      <tr
                        key={request.id}
                        className="border-b border-white/5 last:border-0"
                      >
                        <td className="py-4 pr-4 text-white/85">
                          {request.email}
                        </td>
                        <td className="py-4 text-white/60">
                          {new Date(request.requested_at).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4 text-xs leading-5 text-white/40">
                  Showing up to the latest 100 requests. Email addresses are
                  visitor-provided and are not independently verified.
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
