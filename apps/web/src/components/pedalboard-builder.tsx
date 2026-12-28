"use client";

import { ArrowDown, ArrowUp, GripVertical, Plus, SlidersHorizontal, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { moveItem as reorderItems } from "@/lib/reorder";
import {
  useAddPedalboardItemMutation,
  useCreatePedalboardMutation,
  useGetPedalboardsQuery,
  useGetUserGearQuery,
  usePublishCommunityContentMutation,
  useReorderPedalboardMutation,
  useUpdatePedalboardSettingMutation,
} from "@/store/api";

interface BoardForm {
  name: string;
  description: string;
}

export function PedalboardBuilder() {
  const { t } = useTranslation("pedalboard");
  const { data, isLoading, isError } = useGetPedalboardsQuery();
  const { data: userGear } = useGetUserGearQuery();
  const [selectedBoardId, setSelectedBoardId] = useState("");
  const [selectedGearId, setSelectedGearId] = useState("");
  const [createBoard, { isLoading: isCreating }] = useCreatePedalboardMutation();
  const [addItem, { isLoading: isAddingItem }] = useAddPedalboardItemMutation();
  const [reorderBoard, { isLoading: isReordering }] = useReorderPedalboardMutation();
  const [updateSetting] = useUpdatePedalboardSettingMutation();
  const [publishContent] = usePublishCommunityContentMutation();
  const { register, handleSubmit, reset } = useForm<BoardForm>();

  useEffect(() => {
    if (!selectedBoardId && data?.data[0]) {
      setSelectedBoardId(data.data[0].id);
    }
  }, [data, selectedBoardId]);

  const board = data?.data.find((item) => item.id === selectedBoardId) ?? data?.data[0];

  const create = handleSubmit(async ({ name, description }) => {
    const result = await createBoard({
      name,
      ...(description ? { description } : {}),
    }).unwrap();
    setSelectedBoardId(result.data.id);
    reset();
  });

  const moveItem = async (index: number, direction: -1 | 1) => {
    if (!board) {
      return;
    }
    const target = index + direction;
    if (target < 0 || target >= board.items.length) {
      return;
    }
    const itemIds = reorderItems(
      board.items.map((item) => item.id),
      index,
      target,
    );
    await reorderBoard({ boardId: board.id, itemIds }).unwrap();
  };

  const addSelectedGear = async () => {
    if (!board || !selectedGearId) {
      return;
    }
    await addItem({ boardId: board.id, userGearId: selectedGearId }).unwrap();
    setSelectedGearId("");
  };

  return (
    <div className="content-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>{t("title")}</h1>
          <p>{t("description")}</p>
        </div>
      </section>

      <div className="pedalboard-layout">
        <aside className="panel pedalboard-sidebar" aria-labelledby="boards-title">
          <div className="section-heading">
            <h2 id="boards-title">{t("yourBoards")}</h2>
          </div>
          <div className="board-selector">
            {data?.data.map((item) => (
              <button
                className={`board-selector__item ${board?.id === item.id ? "board-selector__item--active" : ""}`}
                type="button"
                key={item.id}
                onClick={() => setSelectedBoardId(item.id)}
              >
                <span>
                  <strong>{item.name}</strong>
                  <small>{t("itemsCount", { count: item.items.length })}</small>
                </span>
                <SlidersHorizontal size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
          <Form className="create-board-form" onSubmit={create}>
            <Form.Group controlId="board-name">
              <Form.Label>{t("fields.name")}</Form.Label>
              <Form.Control
                maxLength={120}
                required
                placeholder={t("fields.namePlaceholder")}
                {...register("name")}
              />
            </Form.Group>
            <Form.Group controlId="board-description">
              <Form.Label>{t("fields.description")}</Form.Label>
              <Form.Control as="textarea" rows={2} maxLength={1000} {...register("description")} />
            </Form.Group>
            <button className="button button--primary" type="submit" disabled={isCreating}>
              <Plus size={17} aria-hidden="true" />
              {isCreating ? t("creating") : t("createBoard")}
            </button>
          </Form>
        </aside>

        <section className="panel pedalboard-workspace" aria-live="polite">
          {isLoading && <div className="state-message">{t("loading")}</div>}
          {isError && (
            <div className="state-message state-message--error" role="alert">
              {t("loadError")}
            </div>
          )}
          {!isLoading && !isError && !board && (
            <div className="empty-collection">
              <span className="module-icon module-icon--cyan">
                <Sparkles size={23} aria-hidden="true" />
              </span>
              <h2>{t("empty.title")}</h2>
              <p>{t("empty.description")}</p>
            </div>
          )}
          {board && (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t("signalChain")}</p>
                  <h2>{board.name}</h2>
                  {board.description && <p className="muted-copy">{board.description}</p>}
                </div>
                {!board.isPublic && (
                  <button
                    className="button button--secondary"
                    type="button"
                    onClick={() =>
                      void publishContent({
                        targetType: "PEDALBOARD",
                        targetId: board.id,
                        isPublic: true,
                      })
                    }
                  >
                    {t("publish")}
                  </button>
                )}
              </div>
              <div className="add-board-item">
                <Form.Select
                  value={selectedGearId}
                  aria-label={t("selectGear")}
                  onChange={(event) => setSelectedGearId(event.target.value)}
                >
                  <option value="">{t("selectGearPlaceholder")}</option>
                  {userGear?.data.map((item) => (
                    <option value={item.id} key={item.id}>
                      {item.device.brand.name} {item.nickname || item.device.name}
                    </option>
                  ))}
                </Form.Select>
                <button
                  className="button button--primary"
                  type="button"
                  disabled={!selectedGearId || isAddingItem}
                  onClick={() => void addSelectedGear()}
                >
                  <Plus size={17} aria-hidden="true" />
                  {t("addEffect")}
                </button>
              </div>
              {userGear?.data.length === 0 && (
                <p className="inline-notice">
                  {t("noOwnedGear")} <Link href="/gear">{t("addOwnedGear")}</Link>
                </p>
              )}
              <div className="signal-chain-workspace">
                <div className="signal-port signal-port--input" role="img" aria-label={t("input")}>
                  <span>IN</span>
                </div>
                <div className="signal-list">
                  {board.items.map((item, index) => (
                    <article className="signal-item" key={item.id}>
                      <div className="signal-item__order">
                        <GripVertical size={18} aria-hidden="true" />
                        <span>{index + 1}</span>
                      </div>
                      <div className="signal-item__pedal" aria-hidden="true">
                        <SlidersHorizontal size={22} />
                      </div>
                      <div className="signal-item__main">
                        <p>{item.userGear.device.brand.name}</p>
                        <h3>{item.userGear.nickname || item.userGear.device.name}</h3>
                        <div className="signal-controls">
                          {item.userGear.device.controls.map((control) => (
                            <label key={control.id}>
                              <span>{control.name}</span>
                              <input
                                type="text"
                                maxLength={100}
                                defaultValue={
                                  item.settings.find(
                                    (setting) => setting.controlName === control.name,
                                  )?.value ?? ""
                                }
                                aria-label={t("controlValue", {
                                  control: control.name,
                                  device: item.userGear.device.name,
                                })}
                                onBlur={(event) => {
                                  if (event.target.value.trim()) {
                                    void updateSetting({
                                      boardId: board.id,
                                      itemId: item.id,
                                      controlName: control.name,
                                      value: event.target.value,
                                    });
                                  }
                                }}
                              />
                            </label>
                          ))}
                        </div>
                      </div>
                      <div className="signal-item__actions">
                        <button
                          className="icon-button"
                          type="button"
                          disabled={index === 0 || isReordering}
                          aria-label={t("moveUp", { name: item.userGear.device.name })}
                          onClick={() => void moveItem(index, -1)}
                        >
                          <ArrowUp size={17} />
                        </button>
                        <button
                          className="icon-button"
                          type="button"
                          disabled={index === board.items.length - 1 || isReordering}
                          aria-label={t("moveDown", { name: item.userGear.device.name })}
                          onClick={() => void moveItem(index, 1)}
                        >
                          <ArrowDown size={17} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                <div
                  className="signal-port signal-port--output"
                  role="img"
                  aria-label={t("output")}
                >
                  <span>OUT</span>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
