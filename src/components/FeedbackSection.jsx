import { useEffect, useState } from "react";
import { Send, Star } from "lucide-react";
import { supabaseClient } from "../supabase.js";

export default function FeedbackSection() {
  const [feedbackItems, setFeedbackItems] = useState([]);
  const [isFeedbackLoading, setIsFeedbackLoading] = useState(
    Boolean(supabaseClient),
  );
  const [isFeedbackSubmitting, setIsFeedbackSubmitting] = useState(false);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackLoadError, setFeedbackLoadError] = useState("");
  const [feedbackSubmitError, setFeedbackSubmitError] = useState("");
  const [feedbackSuccess, setFeedbackSuccess] = useState("");

  const submitFeedback = async (event) => {
    event.preventDefault();
    const comment = feedbackComment.trim();

    if (comment.length < 5) {
      setFeedbackSubmitError("Please enter at least 5 characters.");
      return;
    }

    if (!supabaseClient) {
      setFeedbackSubmitError("Feedback storage is not configured yet.");
      return;
    }

    setIsFeedbackSubmitting(true);
    setFeedbackSubmitError("");
    setFeedbackSuccess("");

    try {
      const { data, error } = await supabaseClient
        .from("portfolio_feedback")
        .insert({ comment, rating: feedbackRating })
        .select("id, comment, rating")
        .single();

      if (error) throw error;
      if (!data) throw new Error("The feedback was not returned after saving.");

      setFeedbackItems((current) => [data, ...current].slice(0, 50));
      setFeedbackComment("");
      setFeedbackRating(5);
      setFeedbackSuccess("Thanks for sharing your feedback.");
    } catch (error) {
      setFeedbackSubmitError(
        error instanceof Error
          ? `Could not save feedback: ${error.message}`
          : "Could not save feedback because of an unexpected error.",
      );
    } finally {
      setIsFeedbackSubmitting(false);
    }
  };

  useEffect(() => {
    if (!supabaseClient) return undefined;

    let isActive = true;
    const loadFeedback = async () => {
      try {
        const { data, error } = await supabaseClient
          .from("portfolio_feedback")
          .select("id, comment, rating")
          .order("id", { ascending: false })
          .limit(50);

        if (error) throw error;
        if (isActive) setFeedbackItems(data ?? []);
      } catch (error) {
        if (isActive) {
          setFeedbackLoadError(
            error instanceof Error
              ? `Could not load feedback: ${error.message}`
              : "Could not load feedback because of an unexpected error.",
          );
        }
      } finally {
        if (isActive) setIsFeedbackLoading(false);
      }
    };

    void loadFeedback();
    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section
      id="feedback"
      className="reveal-on-scroll relative z-10 mx-auto max-w-6xl px-6 pb-20 md:pb-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-lime-300">
          Visitor feedback
        </p>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Share your thoughts
        </h2>
        <p className="mt-4 leading-7 text-white/60">
          Leave a rating and a comment. No name or email is requested.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <form
          onSubmit={submitFeedback}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        >
          <h3 className="text-lg font-semibold">Leave a comment</h3>
          {!supabaseClient && (
            <p
              className="mt-4 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-4 text-sm leading-6 text-amber-100/80"
              role="status"
            >
              Feedback storage is not connected yet. Configure the Supabase
              environment variables and run the supplied database setup before
              enabling submissions.
            </p>
          )}

          <fieldset
            disabled={!supabaseClient || isFeedbackSubmitting}
            className="mt-6 min-w-0 space-y-5 border-0 p-0"
          >
            <legend className="text-sm font-medium text-white/80">
              Your rating
            </legend>
            <div>
              <div
                className="mt-2 flex gap-2"
                role="group"
                aria-label="Choose a rating from 1 to 5 stars"
              >
                {Array.from({ length: 5 }, (_, index) => {
                  const rating = index + 1;
                  return (
                    <button
                      key={rating}
                      type="button"
                      aria-label={`${rating} star${rating === 1 ? "" : "s"}`}
                      aria-pressed={feedbackRating === rating}
                      onClick={() => setFeedbackRating(rating)}
                      className="rounded p-1 text-lime-300 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                    >
                      <Star
                        size={24}
                        fill={
                          feedbackRating >= rating
                            ? "currentColor"
                            : "transparent"
                        }
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="feedback-comment"
                className="text-sm font-medium text-white/80"
              >
                Comment
              </label>
              <textarea
                id="feedback-comment"
                required
                minLength={5}
                maxLength={500}
                rows={5}
                value={feedbackComment}
                onChange={(event) => setFeedbackComment(event.target.value)}
                placeholder="What did you think of the site?"
                className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-white/30 focus:border-lime-400/50"
              />
              <p className="mt-1 text-right text-xs text-white/40">
                {feedbackComment.length}/500
              </p>
            </div>

            <p className="text-xs leading-5 text-white/45">
              Only your comment and rating are saved. Submitted feedback is
              visible to all visitors.
            </p>

            <button
              type="submit"
              disabled={
                !supabaseClient ||
                isFeedbackSubmitting ||
                feedbackComment.trim().length < 5
              }
              className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-medium text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={16} aria-hidden="true" />
              {isFeedbackSubmitting ? "Saving feedback..." : "Submit feedback"}
            </button>
          </fieldset>

          {feedbackSubmitError && (
            <p className="mt-4 text-sm text-rose-300" role="alert">
              {feedbackSubmitError}
            </p>
          )}
          {feedbackSuccess && (
            <p className="mt-4 text-sm text-lime-300" role="status">
              {feedbackSuccess}
            </p>
          )}
        </form>

        <section
          aria-labelledby="feedback-list-title"
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 id="feedback-list-title" className="text-lg font-semibold">
              Recent feedback
            </h3>
            {supabaseClient && (
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                {feedbackItems.length} shown
              </span>
            )}
          </div>

          {!supabaseClient ? (
            <p className="mt-5 text-sm leading-6 text-white/50">
              Comments will appear here after Supabase is connected.
            </p>
          ) : isFeedbackLoading ? (
            <p className="mt-5 text-sm text-white/50" role="status">
              Loading feedback...
            </p>
          ) : feedbackLoadError ? (
            <p className="mt-5 text-sm leading-6 text-rose-300" role="alert">
              {feedbackLoadError}
            </p>
          ) : feedbackItems.length === 0 ? (
            <p className="mt-5 text-sm leading-6 text-white/50">
              No feedback yet. You can be the first to leave a rating.
            </p>
          ) : (
            <ul className="mt-5 max-h-[30rem] space-y-3 overflow-y-auto pr-2">
              {feedbackItems.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-white/8 bg-black/15 p-4"
                >
                  <div
                    className="flex items-center gap-1 text-lime-300"
                    role="img"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={15}
                        fill={
                          index < item.rating ? "currentColor" : "transparent"
                        }
                        aria-hidden="true"
                      />
                    ))}
                    <span className="ml-2 text-xs text-white/45">
                      {item.rating}/5
                    </span>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-white/75">
                    {item.comment}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}
