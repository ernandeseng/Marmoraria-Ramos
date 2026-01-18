"use server";

import { z } from "zod";

export type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    whatsapp?: string[];
    message?: string[];
  };
  success: boolean;
};

const FormSchema = z.object({
  name: z.string().min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, insira um email válido." }),
  whatsapp: z.string().min(10, { message: "Por favor, insira um número de WhatsApp válido." }),
  message: z.string().optional(),
});

export async function submitInquiry(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    whatsapp: formData.get("whatsapp"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Erro de validação. Por favor, corrija os campos.",
      success: false,
    };
  }

  try {
    // In a real application, you would send an email, save to a database, etc.
    console.log("New Inquiry:", validatedFields.data);

    return {
      message: "Mensagem enviada com sucesso! Entraremos em contato em breve.",
      success: true,
    };
  } catch (e) {
    return {
      message: "Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.",
      success: false,
    };
  }
}
