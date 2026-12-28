"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { type GearDevice, useAddUserGearMutation, useGetGearQuery } from "@/store/api";
import { AddGearModal } from "./add-gear-modal";
import { GearCard } from "./gear-card";

export function GearCatalog() {
  const { t } = useTranslation(["gear", "common"]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [selectedDevice, setSelectedDevice] = useState<GearDevice | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const { data, isLoading, isError } = useGetGearQuery({ search, category });
  const [addUserGear, { isLoading: isAdding }] = useAddUserGearMutation();

  const addGear = async (input: Parameters<typeof addUserGear>[0]) => {
    await addUserGear(input).unwrap();
    setAddedId(input.deviceId);
    setSelectedDevice(null);
  };

  return (
    <div className="content-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{t("catalogEyebrow")}</p>
          <h1>{t("databaseTitle")}</h1>
          <p>{t("catalogDescription")}</p>
        </div>
      </section>

      <section className="gear-toolbar" aria-label={t("filtersLabel")}>
        <label className="search-field gear-toolbar__search">
          <Search size={18} aria-hidden="true" />
          <span className="visually-hidden">{t("searchLabel")}</span>
          <input
            type="search"
            value={search}
            placeholder={t("searchPlaceholder")}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label className="gear-toolbar__filter">
          <span>{t("categoryLabel")}</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">{t("allCategories")}</option>
            {data?.meta.categories.map((item) => (
              <option value={item.slug} key={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </section>

      {isLoading && <div className="panel state-message">{t("loading")}</div>}
      {isError && (
        <div className="panel state-message state-message--error" role="alert">
          {t("loadError")}
        </div>
      )}
      {!isLoading && !isError && data?.data.length === 0 && (
        <div className="panel state-message">{t("emptyResults")}</div>
      )}
      {!isLoading && !isError && (
        <>
          <p className="result-count">{t("resultCount", { count: data?.meta.total ?? 0 })}</p>
          <section className="gear-grid" aria-live="polite">
            {data?.data.map((device) => (
              <GearCard
                device={device}
                key={device.id}
                onAdd={setSelectedDevice}
                added={addedId === device.id}
              />
            ))}
          </section>
        </>
      )}

      <AddGearModal
        device={selectedDevice}
        saving={isAdding}
        onHide={() => setSelectedDevice(null)}
        onSubmit={addGear}
      />
    </div>
  );
}
