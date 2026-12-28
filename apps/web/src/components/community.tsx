"use client";

import { Heart, MessageCircle, Star, Users } from "lucide-react";
import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import {
  type CommunityItem,
  useAddCommunityCommentMutation,
  useFavoriteCommunityItemMutation,
  useGetCommunityDiscoveryQuery,
  useRateCommunityItemMutation,
} from "@/store/api";

type TargetType = "TONE_RECIPE" | "PRESET" | "PEDALBOARD";

interface SelectedItem {
  type: TargetType;
  item: CommunityItem;
}

export function Community() {
  const { t } = useTranslation("community");
  const { data, isLoading, isError } = useGetCommunityDiscoveryQuery();
  const [rateItem] = useRateCommunityItemMutation();
  const [favoriteItem] = useFavoriteCommunityItemMutation();
  const [addComment] = useAddCommunityCommentMutation();
  const [selected, setSelected] = useState<SelectedItem | null>(null);
  const [comment, setComment] = useState("");

  const groups = [
    { type: "TONE_RECIPE" as const, title: t("recipes"), items: data?.data.recipes ?? [] },
    { type: "PRESET" as const, title: t("presets"), items: data?.data.presets ?? [] },
    { type: "PEDALBOARD" as const, title: t("boards"), items: data?.data.pedalboards ?? [] },
  ];

  return (
    <div className="content-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>{t("title")}</h1>
          <p>{t("description")}</p>
        </div>
      </section>
      {isLoading && <div className="panel state-message">{t("loading")}</div>}
      {isError && (
        <div className="panel state-message state-message--error" role="alert">
          {t("loadError")}
        </div>
      )}
      {groups.map((group) => (
        <section
          className="community-section"
          key={group.type}
          aria-labelledby={`group-${group.type}`}
        >
          <div className="section-heading">
            <h2 id={`group-${group.type}`}>{group.title}</h2>
          </div>
          {group.items.length === 0 ? (
            <div className="panel state-message">{t("empty")}</div>
          ) : (
            <div className="community-grid">
              {group.items.map((item) => (
                <article className="panel community-card" key={item.id}>
                  <div className="community-card__creator">
                    <Users size={16} aria-hidden="true" />
                    {item.user?.displayName ?? t("anonymous")}
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description ?? t("descriptionMissing")}</p>
                  <div className="community-stats">
                    <span>
                      <Star size={14} aria-hidden="true" />
                      {item.stats.averageRating?.toFixed(1) ?? "—"} ({item.stats.ratingCount})
                    </span>
                    <span>
                      <MessageCircle size={14} aria-hidden="true" />
                      {item.stats.commentCount}
                    </span>
                    <span>
                      <Heart size={14} aria-hidden="true" />
                      {item.stats.favoriteCount}
                    </span>
                  </div>
                  <div className="community-card__actions">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        className="rating-button"
                        type="button"
                        key={value}
                        aria-label={t("rate", { value })}
                        onClick={() =>
                          void rateItem({
                            targetType: group.type,
                            targetId: item.id,
                            value,
                          })
                            .unwrap()
                            .catch(() => undefined)
                        }
                      >
                        {value}
                      </button>
                    ))}
                    <button
                      className="icon-button"
                      type="button"
                      aria-label={t("favorite")}
                      onClick={() =>
                        void favoriteItem({
                          targetType: group.type,
                          targetId: item.id,
                        })
                          .unwrap()
                          .catch(() => undefined)
                      }
                    >
                      <Heart size={17} />
                    </button>
                    <button
                      className="button button--secondary"
                      type="button"
                      onClick={() => setSelected({ type: group.type, item })}
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      {t("comment")}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      ))}

      <Modal
        show={Boolean(selected)}
        onHide={() => setSelected(null)}
        centered
        contentClassName="tonelab-modal"
      >
        <Modal.Header closeButton closeVariant="white">
          <Modal.Title>
            {t("commentOn")}: {selected?.item.name}
          </Modal.Title>
        </Modal.Header>
        <Form
          onSubmit={async (event) => {
            event.preventDefault();
            if (!selected || !comment.trim()) return;
            try {
              await addComment({
                targetType: selected.type,
                targetId: selected.item.id,
                content: comment,
              }).unwrap();
              setComment("");
              setSelected(null);
            } catch {
              // Keep the dialog open so the user can correct or retry.
            }
          }}
        >
          <Modal.Body>
            <Form.Group controlId="community-comment">
              <Form.Label>{t("commentLabel")}</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                required
                maxLength={2000}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" type="submit">
              {t("publishComment")}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}
