"use client";

import { Plus, Trash2, Zap } from "lucide-react";
import { useState } from "react";
import { Form } from "react-bootstrap";
import { useFieldArray, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  type AddPowerSupplyInput,
  useCreatePowerAssignmentMutation,
  useCreatePowerSupplyMutation,
  useDeletePowerAssignmentMutation,
  useGetPowerSuppliesQuery,
  useGetUserGearQuery,
} from "@/store/api";
import { PowerStatus } from "./power-status";

interface PowerSupplyForm {
  brand: string;
  model: string;
  notes: string;
  outputs: Array<{
    maxMilliAmps: string;
    voltage: string;
    currentType: "AC" | "DC";
    polarity: "CENTER_NEGATIVE" | "CENTER_POSITIVE" | "";
    isolated: boolean;
    connector: string;
  }>;
}

const defaultOutput = {
  maxMilliAmps: "500",
  voltage: "9",
  currentType: "DC" as const,
  polarity: "CENTER_NEGATIVE" as const,
  isolated: false,
  connector: "2.1 mm",
};

export function PowerManager() {
  const { t } = useTranslation("power");
  const { data, isLoading, isError } = useGetPowerSuppliesQuery();
  const { data: gearData } = useGetUserGearQuery();
  const [createSupply, { isLoading: isCreating }] = useCreatePowerSupplyMutation();
  const [createAssignment, { isLoading: isAssigning }] = useCreatePowerAssignmentMutation();
  const [deleteAssignment] = useDeletePowerAssignmentMutation();
  const [selectedGear, setSelectedGear] = useState<Record<string, string>>({});
  const { register, control, handleSubmit, reset } = useForm<PowerSupplyForm>({
    defaultValues: {
      brand: "",
      model: "",
      notes: "",
      outputs: [defaultOutput],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "outputs" });

  const submitSupply = handleSubmit(async (values) => {
    const input: AddPowerSupplyInput = {
      brand: values.brand,
      model: values.model,
      outputs: values.outputs.map((output) => ({
        number: values.outputs.indexOf(output) + 1,
        maxMilliAmps: Number(output.maxMilliAmps),
        voltage: Number(output.voltage),
        currentType: output.currentType,
        isolated: output.isolated,
        ...(output.polarity ? { polarity: output.polarity } : {}),
        ...(output.connector ? { connector: output.connector } : {}),
      })),
      ...(values.notes ? { notes: values.notes } : {}),
    };

    await createSupply(input).unwrap();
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

      <div className="power-layout">
        <section className="panel power-form-panel" aria-labelledby="add-supply-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("supplyEyebrow")}</p>
              <h2 id="add-supply-title">{t("addSupply")}</h2>
            </div>
          </div>
          <Form onSubmit={submitSupply}>
            <div className="form-grid">
              <Form.Group controlId="power-brand">
                <Form.Label>{t("fields.brand")}</Form.Label>
                <Form.Control required maxLength={100} {...register("brand")} />
              </Form.Group>
              <Form.Group controlId="power-model">
                <Form.Label>{t("fields.model")}</Form.Label>
                <Form.Control required maxLength={100} {...register("model")} />
              </Form.Group>
            </div>
            <div className="power-outputs-form">
              {fields.map((field, index) => (
                <div className="power-output-form" key={field.id}>
                  <strong>{t("outputNumber", { number: index + 1 })}</strong>
                  <Form.Group controlId={`output-${index}-voltage`}>
                    <Form.Label>{t("fields.voltage")}</Form.Label>
                    <Form.Control
                      type="number"
                      min="0.1"
                      max="100"
                      step="0.1"
                      required
                      {...register(`outputs.${index}.voltage`)}
                    />
                  </Form.Group>
                  <Form.Group controlId={`output-${index}-current`}>
                    <Form.Label>{t("fields.current")}</Form.Label>
                    <Form.Control
                      type="number"
                      min="1"
                      required
                      {...register(`outputs.${index}.maxMilliAmps`)}
                    />
                  </Form.Group>
                  <Form.Group controlId={`output-${index}-type`}>
                    <Form.Label>{t("fields.currentType")}</Form.Label>
                    <Form.Select {...register(`outputs.${index}.currentType`)}>
                      <option value="DC">DC</option>
                      <option value="AC">AC</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group controlId={`output-${index}-polarity`}>
                    <Form.Label>{t("fields.polarity")}</Form.Label>
                    <Form.Select {...register(`outputs.${index}.polarity`)}>
                      <option value="">{t("unknown")}</option>
                      <option value="CENTER_NEGATIVE">{t("polarity.centerNegative")}</option>
                      <option value="CENTER_POSITIVE">{t("polarity.centerPositive")}</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Check
                    id={`output-${index}-isolated`}
                    type="checkbox"
                    label={t("fields.isolated")}
                    {...register(`outputs.${index}.isolated`)}
                  />
                  {fields.length > 1 && (
                    <button
                      className="icon-button"
                      type="button"
                      aria-label={t("removeOutput", { number: index + 1 })}
                      onClick={() => remove(index)}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
              <button
                className="button button--secondary"
                type="button"
                onClick={() =>
                  append({
                    ...defaultOutput,
                  })
                }
              >
                <Plus size={16} aria-hidden="true" />
                {t("addOutput")}
              </button>
            </div>
            <Form.Group className="mt-3" controlId="power-notes">
              <Form.Label>{t("fields.notes")}</Form.Label>
              <Form.Control as="textarea" rows={2} maxLength={2000} {...register("notes")} />
            </Form.Group>
            <button className="button button--primary mt-3" type="submit" disabled={isCreating}>
              <Zap size={17} aria-hidden="true" />
              {isCreating ? t("saving") : t("saveSupply")}
            </button>
          </Form>
        </section>

        <section className="power-supplies">
          {isLoading && <div className="panel state-message">{t("loading")}</div>}
          {isError && (
            <div className="panel state-message state-message--error" role="alert">
              {t("loadError")}
            </div>
          )}
          {!isLoading && !isError && data?.data.length === 0 && (
            <div className="panel empty-collection">
              <span className="module-icon module-icon--green">
                <Zap size={23} aria-hidden="true" />
              </span>
              <h2>{t("emptySupplies")}</h2>
              <p>{t("emptySuppliesDescription")}</p>
            </div>
          )}
          {data?.data.map((supply) => (
            <article className="panel supply-card" key={supply.id}>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{supply.brand}</p>
                  <h2>{supply.model}</h2>
                </div>
              </div>
              {supply.notes && <p className="muted-copy">{supply.notes}</p>}
              <div className="supply-outputs">
                {supply.outputs.map((output) => (
                  <section className="supply-output" key={output.id}>
                    <div className="supply-output__header">
                      <strong>{t("outputNumber", { number: output.number })}</strong>
                      <span>
                        {output.voltage} V · {output.maxMilliAmps} mA · {output.currentType}
                      </span>
                      <small>{output.isolated ? t("isolated") : t("notIsolated")}</small>
                    </div>
                    <div className="assignment-control">
                      <Form.Select
                        value={selectedGear[output.id] ?? ""}
                        aria-label={t("selectGearForOutput", { number: output.number })}
                        onChange={(event) =>
                          setSelectedGear((current) => ({
                            ...current,
                            [output.id]: event.target.value,
                          }))
                        }
                      >
                        <option value="">{t("selectGear")}</option>
                        {gearData?.data.map((item) => (
                          <option value={item.id} key={item.id}>
                            {item.device.brand.name} {item.nickname || item.device.name}
                          </option>
                        ))}
                      </Form.Select>
                      <button
                        className="button button--secondary"
                        type="button"
                        disabled={!selectedGear[output.id] || isAssigning}
                        onClick={() => {
                          const userGearId = selectedGear[output.id];
                          if (userGearId) {
                            void createAssignment({
                              supplyId: supply.id,
                              outputId: output.id,
                              userGearId,
                            });
                          }
                        }}
                      >
                        {t("assign")}
                      </button>
                    </div>
                    <div className="power-assignments">
                      {output.assignments.map((assignment) => {
                        const requirement = assignment.userGear.device.powerRequirement;
                        const otherAssignedCurrent = output.assignments
                          .filter((other) => other.id !== assignment.id)
                          .reduce(
                            (total, other) =>
                              total +
                              (other.userGear.device.powerRequirement?.currentMilliAmps ?? 0),
                            0,
                          );
                        return (
                          <div className="power-assignment" key={assignment.id}>
                            <div>
                              <strong>{assignment.userGear.device.name}</strong>
                              <PowerStatus
                                requirement={{
                                  voltage: requirement?.voltage
                                    ? Number(requirement.voltage)
                                    : null,
                                  currentMilliAmps: requirement?.currentMilliAmps ?? null,
                                  currentType: requirement?.currentType ?? null,
                                  polarity:
                                    requirement?.polarity === "CENTER_NEGATIVE"
                                      ? "center-negative"
                                      : requirement?.polarity === "CENTER_POSITIVE"
                                        ? "center-positive"
                                        : null,
                                }}
                                output={{
                                  voltage: Number(output.voltage),
                                  maxMilliAmps: output.maxMilliAmps - otherAssignedCurrent,
                                  currentType: output.currentType,
                                  polarity:
                                    output.polarity === "CENTER_NEGATIVE"
                                      ? "center-negative"
                                      : output.polarity === "CENTER_POSITIVE"
                                        ? "center-positive"
                                        : null,
                                  isolated: output.isolated,
                                }}
                              />
                            </div>
                            <button
                              className="icon-button"
                              type="button"
                              aria-label={t("removeAssignment", {
                                device: assignment.userGear.device.name,
                              })}
                              onClick={() => void deleteAssignment(assignment.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
