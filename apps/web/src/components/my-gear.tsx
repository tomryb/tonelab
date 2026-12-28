"use client";

import { CalendarDays, Guitar, Plus, Trash2, Zap } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useDeleteUserGearMutation, useGetUserGearQuery } from "@/store/api";

export function MyGear() {
  const { t } = useTranslation("gear");
  const { data, isLoading, isError } = useGetUserGearQuery();
  const [deleteUserGear, { isLoading: isDeleting }] = useDeleteUserGearMutation();

  return (
    <div className="content-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{t("collectionEyebrow")}</p>
          <h1>{t("title")}</h1>
          <p>{t("collectionDescription")}</p>
        </div>
        <Link className="button button--primary" href="/gear">
          <Plus size={18} aria-hidden="true" />
          {t("addToCollection")}
        </Link>
      </section>

      {isLoading && <div className="panel state-message">{t("loading")}</div>}
      {isError && (
        <div className="panel state-message state-message--error" role="alert">
          {t("loadCollectionError")}
        </div>
      )}
      {!isLoading && !isError && data?.data.length === 0 && (
        <div className="panel empty-collection">
          <span className="module-icon module-icon--blue">
            <Guitar size={24} aria-hidden="true" />
          </span>
          <h2>{t("emptyCollection.title")}</h2>
          <p>{t("emptyCollection.description")}</p>
          <Link href="/gear" className="button button--primary">
            {t("emptyCollection.action")}
          </Link>
        </div>
      )}
      {data && data.data.length > 0 && (
        <section className="collection-list" aria-live="polite">
          {data.data.map((item) => (
            <article className="collection-card" key={item.id}>
              <div className="collection-card__visual" aria-hidden="true">
                <Guitar size={32} />
              </div>
              <div className="collection-card__main">
                <p className="gear-card__brand">{item.device.brand.name}</p>
                <h2>{item.nickname || item.device.name}</h2>
                {item.nickname && <p>{item.device.name}</p>}
                <div className="gear-card__meta">
                  <span>{item.device.effectType ?? item.device.category.name}</span>
                  {item.device.powerRequirement?.voltage && (
                    <span>
                      <Zap size={14} aria-hidden="true" />
                      {item.device.powerRequirement.voltage} V
                    </span>
                  )}
                </div>
              </div>
              <div className="collection-card__details">
                {item.purchaseDate && (
                  <span>
                    <CalendarDays size={15} aria-hidden="true" />
                    {new Date(item.purchaseDate).toLocaleDateString()}
                  </span>
                )}
                {item.condition && <span>{item.condition}</span>}
                {item.purchasePrice && (
                  <strong>
                    {item.purchasePrice} {item.currency}
                  </strong>
                )}
              </div>
              <button
                className="icon-button"
                type="button"
                aria-label={t("actions.remove", {
                  name: item.nickname || item.device.name,
                })}
                disabled={isDeleting}
                onClick={() => void deleteUserGear(item.id)}
              >
                <Trash2 size={18} />
              </button>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
