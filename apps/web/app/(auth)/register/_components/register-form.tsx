"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import FormInput from "@/components/form-input";
import { useRouter } from "next/navigation";

const schema = z
  .object({
    name: z.string("Nome obrigatório").min(1, "Nome obrigatório"),
    email: z.email("E-mail obrigatório"),
    password: z.string("Senha obrigatória").min(1, "Senha obrigatória"),
    confirmPassword: z
      .string("Confirme sua senha")
      .min(1, "Confirme sua senha"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

const resolver = zodResolver(schema);

type TSchema = z.infer<typeof schema>;

export default function RegisterForm() {
  const router = useRouter();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<TSchema>({
    resolver,
  });

  const handleSubmitForm = handleSubmit(async (data) => {
    await authClient.signUp.email(
      {
        name: data.name,
        email: data.email,
        password: data.password,
      },
      {
        onError: (error) => {
          const err = error.error;

          if (err.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
            toast.error("E-mail já cadastrado!");
          }
        },
        onSuccess: () => {
          toast.success("Conta criada com sucesso!");
          router.push("/dashboard");
        },
      },
    );
  });

  const handleGoToLogin = () => {
    router.push("/login");
  };

  return (
    <div className="max-w-[300px] w-full">
      <form onSubmit={handleSubmitForm} className="space-y-4">
        <FormInput
          label="Nome"
          placeholder="Digite seu nome"
          {...register("name")}
          error={errors.name?.message}
        />
        <FormInput
          label="E-mail"
          placeholder="Digite seu e-mail"
          {...register("email")}
          error={errors.email?.message}
        />
        <FormInput
          label="Senha"
          placeholder="Digite sua senha"
          password
          {...register("password")}
          error={errors.password?.message}
        />
        <FormInput
          label="Confirmar Senha"
          placeholder="Confirme sua senha"
          password
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />
        <Button type="submit" className=" w-full">
          Entrar
        </Button>
        <Button
          type="button"
          className="w-full"
          variant={"link"}
          onClick={handleGoToLogin}
        >
          Não tem uma conta? Cadastre-se aqui
        </Button>
      </form>
    </div>
  );
}
