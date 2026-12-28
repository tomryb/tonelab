"use client";

import { Check, CircleHelp, FlaskConical, Plus, Sparkles, Trash2, Zap } from "lucide-react";
import { useState } from "react";
import { Form } from "react-bootstrap";
import { useFieldArray, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  type AddToneRecipeInput,
  useCreateToneRecipeMutation,
  useGetToneRecipesQuery,
  usePublishCommunityContentMutation,
} from "@/store/api";
import { ToneAssistant } from "./tone-assistant";

interface RecipeForm {
  name: string;
  goal: string;
  genre: string;
  character: string;
  description: string;
  steps: Array<{ effectType: string; explanation: string }>;
}

export function ToneRecipes() {
  const { t } = useTranslation("recipes");
  const [character, setCharacter] = useState("");
  const [ownedOnly, setOwnedOnly] = useState(false);
  const { data, isLoading, isError } = useGetToneRecipesQuery({ character, ownedOnly });
  const [createRecipe, { isLoading: isCreating }] = useCreateToneRecipeMutation();
  const [publishContent] = usePublishCommunityContentMutation();
  const { register, control, handleSubmit, reset } = useForm<RecipeForm>({
    defaultValues: {
      name: "",
      goal: "",
      genre: "",
      character: "",
      description: "",
      steps: [{ effectType: "", explanation: "" }],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "steps" });

  const submitRecipe = handleSubmit(async (values) => {
    const input: AddToneRecipeInput = {
      name: values.name,
      goal: values.goal,
      steps: values.steps.map((step) => ({
        effectType: step.effectType,
        alternatives: [],
        ...(step.explanation ? { explanation: step.explanation } : {}),
      })),
      ...(values.genre ? { genre: values.genre } : {}),
      ...(values.character ? { character: values.character } : {}),
      ...(values.description ? { description: values.description } : {}),
    };
    await createRecipe(input).unwrap();
    reset();
  });

  return (
    <div className="content-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>{t("title")}</h1>
          <p>{t("description")}</p>
        </div>
      </section>

      <ToneAssistant />

      <div className="recipes-layout">
        <section className="recipe-catalog">
          <div className="recipe-filters">
            <Form.Select
              value={character}
              aria-label={t("filters.character")}
              onChange={(event) => setCharacter(event.target.value)}
            >
              <option value="">{t("filters.allCharacters")}</option>
              {data?.meta.characters.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </Form.Select>
            <Form.Check
              type="switch"
              id="owned-recipes-only"
              label={t("filters.ownedOnly")}
              checked={ownedOnly}
              onChange={(event) => setOwnedOnly(event.target.checked)}
            />
          </div>

          {isLoading && <div className="panel state-message">{t("loading")}</div>}
          {isError && (
            <div className="panel state-message state-message--error" role="alert">
              {t("loadError")}
            </div>
          )}
          {!isLoading && !isError && data?.data.length === 0 && (
            <div className="panel state-message">{t("emptyResults")}</div>
          )}
          <div className="recipe-cards">
            {data?.data.map((recipe) => (
              <article className="panel recipe-card" key={recipe.id}>
                <div className="recipe-card__header">
                  <span className="module-icon module-icon--purple">
                    <Sparkles size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p>
                      {recipe.genre ?? t("customRecipe")} · {recipe.character ?? t("openCharacter")}
                    </p>
                    <h2>{recipe.name}</h2>
                  </div>
                  <strong>{recipe.matchPercent}%</strong>
                </div>
                {recipe.userId && !recipe.isPublic && (
                  <button
                    className="button button--secondary mt-2"
                    type="button"
                    onClick={() =>
                      void publishContent({
                        targetType: "TONE_RECIPE",
                        targetId: recipe.id,
                        isPublic: true,
                      })
                    }
                  >
                    {t("publish")}
                  </button>
                )}
                <p className="recipe-card__goal">{recipe.goal}</p>
                {recipe.description && <p className="muted-copy">{recipe.description}</p>}
                <div
                  className="recipe-match-bar"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={recipe.matchPercent}
                  aria-label={t("matchLabel", { value: recipe.matchPercent })}
                >
                  <span style={{ width: `${recipe.matchPercent}%` }} />
                </div>
                <div className="recipe-steps">
                  {recipe.steps.map((step, index) => (
                    <section className="recipe-step" key={step.id}>
                      <span className="recipe-step__number">{index + 1}</span>
                      <div>
                        <strong>{step.effectType}</strong>
                        <p>{step.explanation ?? t("step.experiment")}</p>
                        {step.controlHints && (
                          <div className="recipe-hints">
                            {Object.entries(step.controlHints).map(([control, value]) => (
                              <span key={control}>
                                {control}: {value}
                              </span>
                            ))}
                          </div>
                        )}
                        <small
                          className={
                            step.available
                              ? "recipe-availability recipe-availability--available"
                              : "recipe-availability"
                          }
                        >
                          {step.available ? (
                            <Check size={14} aria-hidden="true" />
                          ) : (
                            <CircleHelp size={14} aria-hidden="true" />
                          )}
                          {step.matchingGear?.name ?? t("step.missing")}
                        </small>
                        {step.alternatives.length > 0 && (
                          <p className="recipe-alternatives">
                            {step.available && step.matchedEffectType !== step.effectType
                              ? t("step.alternativeUsed", { type: step.matchedEffectType })
                              : t("step.alternatives", {
                                  types: step.alternatives.join(", "),
                                })}
                          </p>
                        )}
                      </div>
                    </section>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="panel create-recipe-panel" aria-labelledby="create-recipe-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("create.eyebrow")}</p>
              <h2 id="create-recipe-title">{t("create.title")}</h2>
            </div>
          </div>
          <Form onSubmit={submitRecipe}>
            <div className="recipe-form-fields">
              <Form.Group controlId="recipe-name">
                <Form.Label>{t("fields.name")}</Form.Label>
                <Form.Control required maxLength={120} {...register("name")} />
              </Form.Group>
              <Form.Group controlId="recipe-goal">
                <Form.Label>{t("fields.goal")}</Form.Label>
                <Form.Control required maxLength={240} {...register("goal")} />
              </Form.Group>
              <div className="form-grid">
                <Form.Group controlId="recipe-genre">
                  <Form.Label>{t("fields.genre")}</Form.Label>
                  <Form.Control maxLength={100} {...register("genre")} />
                </Form.Group>
                <Form.Group controlId="recipe-character">
                  <Form.Label>{t("fields.character")}</Form.Label>
                  <Form.Control maxLength={100} {...register("character")} />
                </Form.Group>
              </div>
              <Form.Group controlId="recipe-description">
                <Form.Label>{t("fields.description")}</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  maxLength={2000}
                  {...register("description")}
                />
              </Form.Group>
            </div>
            <div className="recipe-form-steps">
              {fields.map((field, index) => (
                <div className="recipe-form-step" key={field.id}>
                  <div className="recipe-form-step__header">
                    <strong>{t("step.number", { number: index + 1 })}</strong>
                    {fields.length > 1 && (
                      <button
                        className="icon-button"
                        type="button"
                        aria-label={t("step.remove", { number: index + 1 })}
                        onClick={() => remove(index)}
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                  <Form.Group controlId={`recipe-step-${index}-effect`}>
                    <Form.Label>{t("fields.effectType")}</Form.Label>
                    <Form.Control
                      required
                      maxLength={100}
                      {...register(`steps.${index}.effectType`)}
                    />
                  </Form.Group>
                  <Form.Group controlId={`recipe-step-${index}-explanation`}>
                    <Form.Label>{t("fields.explanation")}</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      maxLength={1000}
                      {...register(`steps.${index}.explanation`)}
                    />
                  </Form.Group>
                </div>
              ))}
              <button
                className="button button--secondary"
                type="button"
                onClick={() => append({ effectType: "", explanation: "" })}
              >
                <Plus size={16} aria-hidden="true" />
                {t("step.add")}
              </button>
            </div>
            <button className="button button--primary mt-3" type="submit" disabled={isCreating}>
              <FlaskConical size={17} aria-hidden="true" />
              {isCreating ? t("saving") : t("save")}
            </button>
          </Form>
          <p className="recipe-form-note">
            <Zap size={14} aria-hidden="true" />
            {t("startingPoint")}
          </p>
        </aside>
      </div>
    </div>
  );
}
