import { cn } from "@softsurgery/lib";
import { Button } from "@softsurgery/ui";
import { Input } from "@softsurgery/ui";
import { Label } from "@softsurgery/ui";
import { signIn } from "next-auth/react";
import React from "react";
import { useRouter } from "next/router";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";

interface AuthenticationFormProps {
  className?: string;
}

export function AuthenticationForm({ className }: AuthenticationFormProps) {
  const [usernameOrEmail, setUsernameOrEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const router = useRouter();

  const { mutate: signInMutator, isPending: isSignInPending } = useMutation({
    mutationFn: async (data: {
      usernameOrEmail: string;
      password: string;
    }) => {
      const result = await signIn("credentials", {
        redirect: false,
        callbackUrl: "/",
        usernameOrEmail: data.usernameOrEmail,
        password: data.password,
      });
      if (result?.error) {
        throw new Error(result.error);
      }
      return result;
    },
    onSuccess: () => {
      router.push("/");
      toast.success("Welcome back!");
    },
    onError: (error: any) => {
      let message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Invalid email or password";

      if (message === "CredentialsSignin") {
        message = "Invalid email or password";
      }

      toast.error(message);
    },
  });

  const handleSignIn = () => {
    signInMutator({ usernameOrEmail, password });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isSignInPending) {
      handleSignIn();
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignInPending) {
      handleSignIn();
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Login to your account</h1>
        <p className="text-balance text-sm text-muted-foreground">
          Enter your email below to login to your account
        </p>
      </div>

      <form onSubmit={handleFormSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email/Username</Label>
          <Input
            id="email"
            type="text"
            value={usernameOrEmail}
            onChange={(e) => setUsernameOrEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isSignInPending}
          />
        </div>

        <div className="grid gap-2">
          <div className="flex items-center">
            <Label htmlFor="password">Password</Label>
            <a
              href="#"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="•••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isSignInPending}
          />
        </div>

        <Button type="submit" className="w-full" disabled={isSignInPending}>
          Login
        </Button>
      </form>
    </div>
  );
}
