"use client";

import { Field } from "@/components/admin/form/Field";
import { FieldGrid } from "@/components/admin/form/FieldGrid";
import { ResourceForm, type FormAction } from "@/components/admin/form/ResourceForm";
import { TextArea } from "@/components/admin/form/TextArea";
import { TextInput } from "@/components/admin/form/TextInput";
import type { Hobby } from "@/data/types";

export function HobbyForm({ action, item }: { action: FormAction; item?: Hobby }) {
  return (
    <ResourceForm action={action} cancelHref="/admin/hobbies">
      {(errors) => (
        <>
          <FieldGrid>
            <Field label="Nome" error={errors.name}>
              <TextInput name="name" defaultValue={item?.name} invalid={!!errors.name} />
            </Field>
            <Field label="Link" error={errors.href} hint="Opcional">
              <TextInput name="href" defaultValue={item?.href} invalid={!!errors.href} />
            </Field>
            <Field label="Texto do botão" error={errors.linkLabel} hint="Opcional. Ex.: Backloggd">
              <TextInput name="linkLabel" defaultValue={item?.linkLabel} invalid={!!errors.linkLabel} />
            </Field>
          </FieldGrid>
          <Field label="Descrição" error={errors.description}>
            <TextArea name="description" defaultValue={item?.description} invalid={!!errors.description} />
          </Field>
        </>
      )}
    </ResourceForm>
  );
}
