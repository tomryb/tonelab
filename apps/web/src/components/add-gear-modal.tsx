"use client";

import { useEffect } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { AddUserGearInput, GearDevice } from "@/store/api";

interface AddGearForm {
  nickname: string;
  condition: string;
  purchaseDate: string;
  purchasePrice: string;
  currency: string;
  note: string;
}

interface AddGearModalProps {
  device: GearDevice | null;
  saving: boolean;
  onHide: () => void;
  onSubmit: (input: AddUserGearInput) => Promise<void>;
}

export function AddGearModal({ device, saving, onHide, onSubmit }: Readonly<AddGearModalProps>) {
  const { t } = useTranslation("gear");
  const { register, handleSubmit, reset } = useForm<AddGearForm>({
    defaultValues: {
      nickname: "",
      condition: "",
      purchaseDate: "",
      purchasePrice: "",
      currency: "PLN",
      note: "",
    },
  });

  useEffect(() => {
    if (!device) {
      reset();
    }
  }, [device, reset]);

  const submit = handleSubmit(async (values) => {
    if (!device) {
      return;
    }

    await onSubmit({
      deviceId: device.id,
      currency: values.currency,
      ...(values.nickname ? { nickname: values.nickname } : {}),
      ...(values.condition ? { condition: values.condition } : {}),
      ...(values.purchaseDate ? { purchaseDate: values.purchaseDate } : {}),
      ...(values.purchasePrice ? { purchasePrice: Number(values.purchasePrice) } : {}),
      ...(values.note ? { note: values.note } : {}),
    });
    reset();
  });

  return (
    <Modal show={Boolean(device)} onHide={onHide} centered contentClassName="tonelab-modal">
      <Modal.Header closeButton closeVariant="white">
        <Modal.Title>
          {t("addModal.title")} {device?.brand.name} {device?.name}
        </Modal.Title>
      </Modal.Header>
      <Form onSubmit={submit}>
        <Modal.Body>
          <p className="text-secondary">{t("addModal.description")}</p>
          <Form.Group className="mb-3" controlId="gear-nickname">
            <Form.Label>{t("fields.nickname")}</Form.Label>
            <Form.Control {...register("nickname")} maxLength={100} />
          </Form.Group>
          <div className="form-grid">
            <Form.Group controlId="gear-condition">
              <Form.Label>{t("fields.condition")}</Form.Label>
              <Form.Control {...register("condition")} maxLength={100} />
            </Form.Group>
            <Form.Group controlId="gear-purchase-date">
              <Form.Label>{t("fields.purchaseDate")}</Form.Label>
              <Form.Control type="date" {...register("purchaseDate")} />
            </Form.Group>
            <Form.Group controlId="gear-price">
              <Form.Label>{t("fields.purchasePrice")}</Form.Label>
              <Form.Control type="number" min="0" step="0.01" {...register("purchasePrice")} />
            </Form.Group>
            <Form.Group controlId="gear-currency">
              <Form.Label>{t("fields.currency")}</Form.Label>
              <Form.Select {...register("currency")}>
                <option value="PLN">PLN</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </Form.Select>
            </Form.Group>
          </div>
          <Form.Group className="mt-3" controlId="gear-note">
            <Form.Label>{t("fields.note")}</Form.Label>
            <Form.Control as="textarea" rows={3} maxLength={4000} {...register("note")} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onHide} disabled={saving}>
            {t("actions.cancel")}
          </Button>
          <Button type="submit" className="button--primary" disabled={saving}>
            {saving ? t("adding") : t("addToCollection")}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
