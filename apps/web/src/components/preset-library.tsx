"use client";

import { CheckCircle2, Library, Plus, Settings2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  type AddPresetInput,
  useCreatePresetMutation,
  useGetPresetsQuery,
  useGetUserGearQuery,
  usePublishCommunityContentMutation,
} from "@/store/api";

interface PresetForm {
  name: string;
  description: string;
  genre: string;
  character: string;
}

export function PresetLibrary() {
  const { t } = useTranslation("presets");
  const { data, isLoading, isError } = useGetPresetsQuery();
  const { data: gearData } = useGetUserGearQuery();
  const [createPreset, { isLoading: isCreating }] = useCreatePresetMutation();
  const [publishContent] = usePublishCommunityContentMutation();
  const [selectedGearId, setSelectedGearId] = useState("");
  const [controlValues, setControlValues] = useState<Record<string, string>>({});
  const [query, setQuery] = useState("");
  const { register, handleSubmit, reset } = useForm<PresetForm>();

  const selectedGear = gearData?.data.find((item) => item.id === selectedGearId);
  const presets = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return data?.data ?? [];
    }
    return (data?.data ?? []).filter((preset) =>
      [preset.name, preset.genre, preset.character, preset.description]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(normalized)),
    );
  }, [data, query]);

  const submit = handleSubmit(async (values) => {
    if (!selectedGearId) {
      return;
    }
    const input: AddPresetInput = {
      name: values.name,
      devices: [
        {
          userGearId: selectedGearId,
          values: Object.entries(controlValues)
            .filter(([, value]) => value.trim())
            .map(([controlName, value]) => ({ controlName, value })),
        },
      ],
      ...(values.description ? { description: values.description } : {}),
      ...(values.genre ? { genre: values.genre } : {}),
      ...(values.character ? { character: values.character } : {}),
    };
    await createPreset(input).unwrap();
    reset();
    setSelectedGearId("");
    setControlValues({});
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

      <div className="presets-layout">
        <section className="preset-catalog">
          <label className="search-field preset-search">
            <Library size={17} aria-hidden="true" />
            <span className="visually-hidden">{t("search")}</span>
            <input
              type="search"
              value={query}
              placeholder={t("searchPlaceholder")}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          {isLoading && <div className="panel state-message">{t("loading")}</div>}
          {isError && (
            <div className="panel state-message state-message--error" role="alert">
              {t("loadError")}
            </div>
          )}
          {!isLoading && !isError && presets.length === 0 && (
            <div className="panel state-message">{t("emptyResults")}</div>
          )}
          <div className="preset-grid">
            {presets.map((preset) => (
              <article className="panel preset-card" key={preset.id}>
                <div className="preset-card__header">
                  <span className="module-icon module-icon--amber">
                    <Settings2 size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <p>
                      {preset.isPublic ? t("editorial") : t("private")} ·{" "}
                      {preset.authorName ?? t("unknownAuthor")}
                    </p>
                    <h2>{preset.name}</h2>
                  </div>
                </div>
                <p className="muted-copy">{preset.description ?? t("descriptionMissing")}</p>
                <div className="preset-device-list">
                  {preset.devices.map((device) => (
                    <section className="preset-device" key={device.id}>
                      <strong>
                        {device.gearDevice.brand.name} {device.gearDevice.name}
                      </strong>
                      <div className="preset-values">
                        {device.controlValues.map((control) => (
                          <span key={control.id}>
                            {control.controlName}: {control.value}
                          </span>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
                <div
                  className={`preset-availability ${
                    preset.isAvailable ? "preset-availability--available" : ""
                  }`}
                >
                  <CheckCircle2 size={15} aria-hidden="true" />
                  {preset.isAvailable
                    ? t("available")
                    : t("partlyAvailable", {
                        available: preset.availableDeviceCount,
                        total: preset.devices.length,
                      })}
                </div>
                {preset.userId && !preset.isPublic && (
                  <button
                    className="button button--secondary mt-2"
                    type="button"
                    onClick={() =>
                      void publishContent({
                        targetType: "PRESET",
                        targetId: preset.id,
                        isPublic: true,
                      })
                    }
                  >
                    {t("publish")}
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>

        <aside className="panel create-preset-panel" aria-labelledby="create-preset-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("create.eyebrow")}</p>
              <h2 id="create-preset-title">{t("create.title")}</h2>
            </div>
          </div>
          <Form onSubmit={submit}>
            <div className="recipe-form-fields">
              <Form.Group controlId="preset-name">
                <Form.Label>{t("fields.name")}</Form.Label>
                <Form.Control required maxLength={120} {...register("name")} />
              </Form.Group>
              <div className="form-grid">
                <Form.Group controlId="preset-genre">
                  <Form.Label>{t("fields.genre")}</Form.Label>
                  <Form.Control maxLength={100} {...register("genre")} />
                </Form.Group>
                <Form.Group controlId="preset-character">
                  <Form.Label>{t("fields.character")}</Form.Label>
                  <Form.Control maxLength={100} {...register("character")} />
                </Form.Group>
              </div>
              <Form.Group controlId="preset-description">
                <Form.Label>{t("fields.description")}</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  maxLength={2000}
                  {...register("description")}
                />
              </Form.Group>
              <Form.Group controlId="preset-gear">
                <Form.Label>{t("fields.device")}</Form.Label>
                <Form.Select
                  required
                  value={selectedGearId}
                  onChange={(event) => {
                    setSelectedGearId(event.target.value);
                    setControlValues({});
                  }}
                >
                  <option value="">{t("selectDevice")}</option>
                  {gearData?.data.map((item) => (
                    <option value={item.id} key={item.id}>
                      {item.device.brand.name} {item.nickname || item.device.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </div>
            {selectedGear && (
              <div className="preset-control-fields">
                {selectedGear.device.controls?.map((control) => (
                  <Form.Group controlId={`preset-control-${control.id}`} key={control.id}>
                    <Form.Label>{control.name}</Form.Label>
                    <Form.Control
                      maxLength={100}
                      value={controlValues[control.name] ?? ""}
                      onChange={(event) =>
                        setControlValues((current) => ({
                          ...current,
                          [control.name]: event.target.value,
                        }))
                      }
                    />
                  </Form.Group>
                ))}
              </div>
            )}
            <button
              className="button button--primary mt-3"
              type="submit"
              disabled={isCreating || !selectedGearId}
            >
              <Plus size={17} aria-hidden="true" />
              {isCreating ? t("saving") : t("save")}
            </button>
          </Form>
        </aside>
      </div>
    </div>
  );
}
