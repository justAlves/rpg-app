"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import FormInput from "@/components/form-input";
import { useRouter } from "next/navigation";

const schema = z.object({
  email: z.email("E-mail obrigatório"),
  password: z.string("Senha obrigatória").min(1, "Senha obrigatória"),
});

const resolver = zodResolver(schema);

type TSchema = z.infer<typeof schema>;

export default function LoginForm() {
  const router = useRouter();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<TSchema>({
    resolver,
  });

  const handleSubmitForm = handleSubmit(async (data) => {
    await authClient.signIn.email(
      {
        email: data.email,
        password: data.password,
      },
      {
        onError: (error) => {
          const err = error.error;

          if (err.code === "INVALID_EMAIL_OR_PASSWORD") {
            toast.error("E-mail ou senha inválidos");
          }
        },
        onSuccess: () => {
          router.push("/dashboard");
        },
      },
    );
  });

  const handleForgotPassword = () => {
    router.push("/forgot-password");
  };

  const handleGoToRegister = () => {
    router.push("/register");
  };

  return (
    <div className="max-w-[300px] w-full">
      <form onSubmit={handleSubmitForm} className="space-y-4 ">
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
        <div className="flex justify-end w-full">
          <Button type="button" variant={"link"} onClick={handleForgotPassword}>
            Esqueceu sua senha?
          </Button>
        </div>
        <Button type="submit" className=" w-full">
          Entrar
        </Button>
        <Button
          type="button"
          className="w-full"
          variant={"link"}
          onClick={handleGoToRegister}
        >
          Não tem uma conta? Cadastre-se aqui
        </Button>
      </form>
    </div>
  );
}
