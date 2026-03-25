import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetSubmittedCustomerInfo,
  useHasSubmittedInfo,
  useSubmitCustomerInfo,
} from "../hooks/useQueries";

interface FormData {
  fullName: string;
  address: string;
  phoneNumber: string;
  email: string;
  sareePreferences: string;
}

export default function FormPage() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const [showSuccess, setShowSuccess] = useState(false);

  const { data: hasSubmitted, isLoading: checkingSubmission } =
    useHasSubmittedInfo();
  const { data: existingInfo } = useGetSubmittedCustomerInfo();
  const submitMutation = useSubmitCustomerInfo();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    defaultValues: existingInfo || {},
  });

  const onSubmit = async (data: FormData) => {
    if (!identity) {
      toast.error("Please login first to submit the form");
      return;
    }

    try {
      await submitMutation.mutateAsync(data);
      setShowSuccess(true);
      reset();
      toast.success(
        "Thank you! Your information has been submitted successfully.",
      );
      setTimeout(() => setShowSuccess(false), 5000);
    } catch {
      toast.error("Failed to submit form. Please try again.");
    }
  };

  if (!identity) {
    return (
      <div className="flex flex-col">
        <section className="relative overflow-hidden bg-gradient-to-br from-saree-primary/5 via-saree-accent/5 to-saree-secondary/5">
          <div className="absolute inset-0 bg-[url('/assets/generated/textile-pattern-bg.dim_400x400.jpg')] opacity-5 bg-repeat" />
          <div className="container relative py-20 md:py-32">
            <div className="max-w-2xl mx-auto text-center space-y-8 animate-in fade-in zoom-in-95 duration-700">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Get in <span className="text-saree-primary">Touch</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Please login to submit your information and preferences
              </p>
              <Button
                size="lg"
                onClick={login}
                disabled={loginStatus === "logging-in"}
                className="bg-saree-primary hover:bg-saree-primary/90 text-white"
              >
                {loginStatus === "logging-in" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Login to Continue"
                )}
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (checkingSubmission) {
    return (
      <div className="container py-20 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-saree-primary" />
      </div>
    );
  }

  if (hasSubmitted && existingInfo) {
    return (
      <div className="flex flex-col">
        <section className="relative overflow-hidden bg-gradient-to-br from-saree-primary/5 via-saree-accent/5 to-saree-secondary/5">
          <div className="absolute inset-0 bg-[url('/assets/generated/textile-pattern-bg.dim_400x400.jpg')] opacity-5 bg-repeat" />
          <div className="container relative py-20 md:py-32">
            <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
              <Card className="border-2">
                <CardHeader className="text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                  </div>
                  <CardTitle className="text-3xl">Thank You!</CardTitle>
                  <CardDescription className="text-base">
                    We have received your information. Our team will contact you
                    soon.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4 rounded-lg bg-muted/50 p-6">
                    <h3 className="font-semibold text-lg">
                      Your Submitted Information:
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <User className="h-4 w-4 mt-0.5 text-saree-primary flex-shrink-0" />
                        <div>
                          <p className="font-medium">Full Name</p>
                          <p className="text-muted-foreground">
                            {existingInfo.fullName}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="h-4 w-4 mt-0.5 text-saree-primary flex-shrink-0" />
                        <div>
                          <p className="font-medium">Address</p>
                          <p className="text-muted-foreground">
                            {existingInfo.address}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="h-4 w-4 mt-0.5 text-saree-primary flex-shrink-0" />
                        <div>
                          <p className="font-medium">Phone Number</p>
                          <p className="text-muted-foreground">
                            {existingInfo.phoneNumber}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Mail className="h-4 w-4 mt-0.5 text-saree-primary flex-shrink-0" />
                        <div>
                          <p className="font-medium">Email</p>
                          <p className="text-muted-foreground">
                            {existingInfo.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 text-saree-primary flex-shrink-0" />
                        <div>
                          <p className="font-medium">Saree Preferences</p>
                          <p className="text-muted-foreground">
                            {existingInfo.sareePreferences}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saree-primary/5 via-saree-accent/5 to-saree-secondary/5">
        <div className="absolute inset-0 bg-[url('/assets/generated/textile-pattern-bg.dim_400x400.jpg')] opacity-5 bg-repeat" />
        <div className="container relative py-20 md:py-32">
          <div className="text-center space-y-6 animate-in fade-in slide-in-from-top-8 duration-700">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Get in <span className="text-saree-primary">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto md:text-xl">
              Share your preferences and let us help you find the perfect saree
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="container py-20 md:py-32">
        <div className="max-w-2xl mx-auto">
          {showSuccess && (
            <Alert className="mb-8 border-green-500/50 bg-green-500/10 animate-in fade-in slide-in-from-top-4">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-600">
                Thank you! Your information has been submitted successfully.
                We'll be in touch soon.
              </AlertDescription>
            </Alert>
          )}

          <Card className="border-2 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <CardHeader>
              <CardTitle className="text-2xl">
                Customer Information Form
              </CardTitle>
              <CardDescription>
                Please fill in your details and preferences. All fields are
                required.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2 group">
                  <Label htmlFor="fullName" className="text-base">
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    {...register("fullName", {
                      required: "Full name is required",
                    })}
                    className="transition-all focus:ring-2 focus:ring-saree-primary/20"
                  />
                  {errors.fullName && (
                    <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 group">
                  <Label htmlFor="address" className="text-base">
                    Address *
                  </Label>
                  <Textarea
                    id="address"
                    placeholder="Enter your complete address"
                    rows={3}
                    {...register("address", {
                      required: "Address is required",
                    })}
                    className="transition-all focus:ring-2 focus:ring-saree-primary/20 resize-none"
                  />
                  {errors.address && (
                    <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 group">
                  <Label htmlFor="phoneNumber" className="text-base">
                    Phone Number *
                  </Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    placeholder="+91 98765 43210"
                    {...register("phoneNumber", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[+]?[\d\s-()]+$/,
                        message: "Please enter a valid phone number",
                      },
                    })}
                    className="transition-all focus:ring-2 focus:ring-saree-primary/20"
                  />
                  {errors.phoneNumber && (
                    <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1">
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 group">
                  <Label htmlFor="email" className="text-base">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Please enter a valid email address",
                      },
                    })}
                    className="transition-all focus:ring-2 focus:ring-saree-primary/20"
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 group">
                  <Label htmlFor="sareePreferences" className="text-base">
                    Saree Preferences *
                  </Label>
                  <Textarea
                    id="sareePreferences"
                    placeholder="Tell us about your preferences (e.g., silk sarees, designer collection, color preferences, occasion, budget range)"
                    rows={4}
                    {...register("sareePreferences", {
                      required: "Please share your preferences",
                    })}
                    className="transition-all focus:ring-2 focus:ring-saree-primary/20 resize-none"
                  />
                  {errors.sareePreferences && (
                    <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1">
                      {errors.sareePreferences.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-saree-primary hover:bg-saree-primary/90 text-white"
                  disabled={submitMutation.isPending}
                >
                  {submitMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Information"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
