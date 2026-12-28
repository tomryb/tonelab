"use client";

import { Users } from "lucide-react";
import { useEffect } from "react";
import { Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useGetCommunityProfileQuery, useUpdateCommunityProfileMutation } from "@/store/api";

interface ProfileForm {
  displayName: string;
  bio: string;
  location: string;
  website: string;
  isPublic: boolean;
}

export function CommunityProfileSettings() {
  const { t } = useTranslation("community");
  const { data, isLoading } = useGetCommunityProfileQuery();
  const [updateProfile, { isLoading: isSaving }] = useUpdateCommunityProfileMutation();
  const { register, handleSubmit, reset } = useForm<ProfileForm>();

  useEffect(() => {
    if (data?.data) {
      reset({
        displayName: data.data.displayName,
        bio: data.data.bio ?? "",
        location: data.data.location ?? "",
        website: data.data.website ?? "",
        isPublic: data.data.isPublic,
      });
    }
  }, [data, reset]);

  const submit = handleSubmit(async (values) => {
    await updateProfile({
      displayName: values.displayName,
      isPublic: values.isPublic,
      ...(values.bio ? { bio: values.bio } : {}),
      ...(values.location ? { location: values.location } : {}),
      ...(values.website ? { website: values.website } : {}),
    }).unwrap();
  });

  return (
    <section className="panel profile-settings" aria-labelledby="profile-settings-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <Users size={14} aria-hidden="true" /> {t("profile.eyebrow")}
          </p>
          <h2 id="profile-settings-title">{t("profile.title")}</h2>
        </div>
      </div>
      <p>{t("profile.description")}</p>
      <Form onSubmit={submit}>
        <div className="form-grid">
          <Form.Group controlId="profile-name">
            <Form.Label>{t("profile.displayName")}</Form.Label>
            <Form.Control
              required
              disabled={isLoading}
              maxLength={100}
              {...register("displayName")}
            />
          </Form.Group>
          <Form.Group controlId="profile-location">
            <Form.Label>{t("profile.location")}</Form.Label>
            <Form.Control disabled={isLoading} maxLength={100} {...register("location")} />
          </Form.Group>
          <Form.Group controlId="profile-website">
            <Form.Label>{t("profile.website")}</Form.Label>
            <Form.Control disabled={isLoading} type="url" {...register("website")} />
          </Form.Group>
          <Form.Group controlId="profile-bio">
            <Form.Label>{t("profile.bio")}</Form.Label>
            <Form.Control
              disabled={isLoading}
              as="textarea"
              maxLength={1000}
              {...register("bio")}
            />
          </Form.Group>
        </div>
        <Form.Check
          className="mt-3"
          type="switch"
          id="profile-public"
          label={t("profile.public")}
          {...register("isPublic")}
        />
        <button
          className="button button--primary mt-3"
          type="submit"
          disabled={isSaving || isLoading}
        >
          {isSaving ? t("profile.saving") : t("profile.save")}
        </button>
      </Form>
    </section>
  );
}
