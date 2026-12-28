"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  AudioWaveform,
  CircleAlert,
  Guitar,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  useGetPedalboardsQuery,
  useGetPowerSuppliesQuery,
  useGetToneRecipesQuery,
  useGetUserGearQuery,
} from "@/store/api";

export function Dashboard() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const { data: gearData } = useGetUserGearQuery();
  const { data: boardData } = useGetPedalboardsQuery();
  const { data: recipeData } = useGetToneRecipesQuery({});
  const { data: powerData } = useGetPowerSuppliesQuery();

  const stats = [
    {
      key: "ownedGear",
      value: String(gearData?.meta.total ?? 0),
      change: t("dashboard.stats.ownedGear.change"),
      icon: Guitar,
      tone: "blue",
    },
    {
      key: "pedalboards",
      value: String(boardData?.meta.total ?? 0),
      change: t("dashboard.stats.pedalboards.change"),
      icon: SlidersHorizontal,
      tone: "cyan",
    },
    {
      key: "toneRecipes",
      value: String(recipeData?.meta.total ?? 0),
      change: t("dashboard.stats.toneRecipes.change"),
      icon: Sparkles,
      tone: "purple",
    },
    {
      key: "powerChecks",
      value: String(powerData?.meta.total ?? 0),
      change: t("dashboard.stats.powerChecks.change"),
      icon: Zap,
      tone: "green",
    },
  ];
  const pedalboards = boardData?.data.slice(0, 3) ?? [];
  const recipes = recipeData?.data.slice(0, 3) ?? [];
  const powerNeedsCheck = (powerData?.data ?? []).some((supply) =>
    supply.outputs.some(
      (output) =>
        output.assignments.length === 0 ||
        output.assignments.some(
          (assignment) => assignment.userGear.device.powerRequirement?.voltage == null,
        ),
    ),
  );

  return (
    <div className="dashboard">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{t("dashboard.eyebrow")}</p>
          <h1>{t("dashboard.title")}</h1>
          <p>{t("dashboard.description")}</p>
        </div>
        <Link className="button button--primary" href="/gear">
          <Plus size={18} aria-hidden="true" />
          {t("actions.addGear")}
        </Link>
      </section>

      <section className="stats-grid" aria-label={t("accessibility.workspaceSummary")}>
        {stats.map(({ key, value, change, icon: Icon, tone }) => (
          <article className="stat-card" key={key}>
            <span className={`module-icon module-icon--${tone}`}>
              <Icon size={20} aria-hidden="true" />
            </span>
            <div className="stat-card__content">
              <span>{t(`dashboard.stats.${key}.label`)}</span>
              <strong>{value}</strong>
              <small>{change}</small>
            </div>
          </article>
        ))}
      </section>

      <motion.section
        className="hero-card"
        aria-labelledby="hero-title"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
      >
        <div className="hero-card__glow" aria-hidden="true" />
        <div className="hero-card__content">
          <p className="eyebrow">{t("dashboard.hero.eyebrow")}</p>
          <h2 id="hero-title">{t("dashboard.hero.title")}</h2>
          <p>{t("dashboard.hero.description")}</p>
          <Link className="button button--light" href="/tone-recipes">
            {t("actions.buildToneRecipe")}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="signal-visual" aria-hidden="true">
          <div className="signal-visual__ring" />
          <AudioWaveform size={78} />
          <span className="signal-visual__label">{t("dashboard.hero.signalReady")}</span>
        </div>
      </motion.section>

      <div className="dashboard-columns">
        <section className="panel" aria-labelledby="recent-boards">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("dashboard.recentBoards.eyebrow")}</p>
              <h2 id="recent-boards">{t("dashboard.recentBoards.title")}</h2>
            </div>
            <Link href="/pedalboards" className="text-link">
              {t("actions.viewAll")} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="board-list">
            {pedalboards.map((board) => (
              <article className="board-row" key={board.id}>
                <span className="pedal-stack pedal-stack--cyan" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <div className="board-row__content">
                  <h3>{board.name}</h3>
                  <p>{board.description ?? t("dashboard.recentBoards.noDescription")}</p>
                  <small>
                    {t("dashboard.recentBoards.pedals", { count: board.items.length })}{" "}
                    <span aria-hidden="true">·</span>{" "}
                    {new Date(board.updatedAt).toLocaleDateString()}
                  </small>
                </div>
                <button
                  className="icon-button"
                  type="button"
                  aria-label={t("accessibility.openItem", {
                    name: board.name,
                  })}
                >
                  <ArrowRight size={18} />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="panel" aria-labelledby="recipe-matches">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("dashboard.recipes.eyebrow")}</p>
              <h2 id="recipe-matches">{t("dashboard.recipes.title")}</h2>
            </div>
          </div>
          <div className="recipe-list">
            {recipes.map((recipe) => (
              <article className="recipe-row" key={recipe.id}>
                <span className="module-icon module-icon--purple">
                  <AudioWaveform size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>{recipe.name}</h3>
                  <p>{recipe.genre ?? recipe.character ?? recipe.goal}</p>
                </div>
                <strong>{recipe.matchPercent}%</strong>
              </article>
            ))}
          </div>
          {powerNeedsCheck && (
            <div className="power-notice">
              <CircleAlert size={18} aria-hidden="true" />
              <p>
                <strong>{t("dashboard.recipes.powerWarning.title")}</strong>
                {t("dashboard.recipes.powerWarning.description")}
              </p>
              <ArrowRight size={17} aria-hidden="true" />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
