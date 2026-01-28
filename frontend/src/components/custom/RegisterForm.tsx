import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import axios from "@/utils/axios"

const formSchema = z.object({
  firstName: z.string().min(1,{message:"First name is required"}),
  lastName: z.string(),
  email: z.string().min(1,{message:"Email is required"}).includes("@", "Invalid email address"),
  password: z.string().min(6,{message:"Password must be at least 6 characters long"}),
});

export default function RegisterForm() {
const navigate = useNavigate();
const [showPassword, setShowPassword] = useState(false);
    
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const registerData = { fullName:{firstName: values.firstName, lastName: values.lastName}, email: values.email, password: values.password}
    try {
      await axios.post("auth/register", registerData,{withCredentials:true})
      toast.success("Registered successfully");
      form.reset();
      navigate("/");
    } catch (error:any) {
      toast.error(`Failed to register. ${error.response.data.message}`);
    }
  }

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 max-w-3xl mx-auto py-4"
      >
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-6">
            <Field>
              <FieldLabel htmlFor="firstName">First Name</FieldLabel>
              <Input
                id="firstName"
                placeholder="John"
                {...form.register("firstName")}
              />
              <FieldError>
                {form.formState.errors.firstName?.message}
              </FieldError>
            </Field>
          </div>

          <div className="col-span-6">
            <Field>
              <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
              <Input
                id="lastName"
                placeholder="Doe"
                {...form.register("lastName")}
              />
              <FieldError>
                {form.formState.errors.lastName?.message}
              </FieldError>
            </Field>
          </div>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            placeholder="Enter your email"
            {...form.register("email")}
          />
          <FieldError>
            {form.formState.errors.email?.message}
          </FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...form.register("password")}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {!showPassword ? <EyeClosed size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <FieldError>
            {form.formState.errors.password?.message}
          </FieldError>
        </Field>
        <Button type="submit">Register your account</Button>
      </form>
    </FormProvider>
  );
}
