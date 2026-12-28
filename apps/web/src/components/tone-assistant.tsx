"use client";

import { Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useRecommendToneMutation, useSendToneFeedbackMutation } from "@/store/api";

export function ToneAssistant() {
  const { t } = useTranslation("recipes");
  const [prompt, setPrompt] = useState("");
  const [recommend, { data, isLoading, isError }] = useRecommendToneMutation();
  const [sendFeedback] = useSendToneFeedbackMutation();
  const [ratedIds, setRatedIds] = useState<Set<string>>(new Set());

  const submit = async () => {
    if (prompt.trim().length < 3) return;
    await recommend({ prompt }).unwrap();
    setRatedIds(new Set());
  };

  return (
    <section className="panel tone-assistant" aria-labelledby="tone-assistant-title">
      <div className="tone-assistant__heading">
        <span className="module-icon module-icon--purple">
          <Sparkles size={20} aria-hidden="true" />
        </span>
        <div>
          <p className="eyebrow">{t("assistant.eyebrow")}</p>
          <h2 id="tone-assistant-title">{t("assistant.title")}</h2>
          <p>{t("assistant.description")}</p>
        </div>
      </div>
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <label className="visually-hidden" htmlFor="tone-prompt">
          {t("assistant.promptLabel")}
        </label>
        <textarea
          id="tone-prompt"
          value={prompt}
          minLength={3}
          maxLength={1000}
          placeholder={t("assistant.placeholder")}
          onChange={(event) => setPrompt(event.target.value)}
        />
        <button className="button button--primary" type="submit" disabled={isLoading}>
          <Sparkles size={16} aria-hidden="true" />
          {isLoading ? t("assistant.analyzing") : t("assistant.analyze")}
        </button>
      </Form>
      {isError && (
        <p className="state-message--error" role="alert">
          {t("assistant.error")}
        </p>
      )}
      {data && (
        <div className="assistant-results" aria-live="polite">
          {data.data.recommendations.map(
            ({ recipe, matchPercent, missingGear, reasons }, index) => (
              <article className="assistant-recommendation" key={recipe.id}>
                <div>
                  <span>#{index + 1}</span>
                  <h3>{recipe.name}</h3>
                  <p>{recipe.goal}</p>
                  <small>{t("assistant.match", { value: matchPercent })}</small>
                  {missingGear.length > 0 && (
                    <p className="assistant-missing">
                      {t("assistant.missing", { effects: missingGear.join(", ") })}
                    </p>
                  )}
                  {reasons.slice(0, 2).map((reason) => (
                    <p className="assistant-reason" key={reason}>
                      {reason}
                    </p>
                  ))}
                </div>
                <div className="assistant-feedback">
                  <button
                    className="icon-button"
                    type="button"
                    disabled={ratedIds.has(recipe.id)}
                    aria-label={t("assistant.helpful")}
                    onClick={async () => {
                      try {
                        await sendFeedback({
                          prompt,
                          recipeId: recipe.id,
                          rating: 5,
                          useful: true,
                        }).unwrap();
                        setRatedIds((current) => new Set(current).add(recipe.id));
                      } catch {
                        // RTK Query keeps the recommendation visible for retry.
                      }
                    }}
                  >
                    <ThumbsUp size={16} />
                  </button>
                  <button
                    className="icon-button"
                    type="button"
                    disabled={ratedIds.has(recipe.id)}
                    aria-label={t("assistant.notHelpful")}
                    onClick={async () => {
                      try {
                        await sendFeedback({
                          prompt,
                          recipeId: recipe.id,
                          rating: 2,
                          useful: false,
                        }).unwrap();
                        setRatedIds((current) => new Set(current).add(recipe.id));
                      } catch {
                        // RTK Query keeps the recommendation visible for retry.
                      }
                    }}
                  >
                    <ThumbsDown size={16} />
                  </button>
                </div>
              </article>
            ),
          )}
          <small className="assistant-disclaimer">{t("assistant.disclaimer")}</small>
        </div>
      )}
    </section>
  );
}
