import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Form } from "@/components/ui/form"
import { Link } from "@/components/ui/link"
import { TextField } from "@/components/ui/text-field"
import DashboardLayout from "@/layouts/dashboard-layout"
import SettingsLayout from "@/pages/settings/settings-layout"
import type { SharedData } from "@/types/shared"
import { Head, useForm, usePage } from "@inertiajs/react"
import { useEffect, useState } from "react"

interface Props {
  mustVerifyEmail: boolean
  status?: string
}

const title = "Profile"

export default function Profile({ mustVerifyEmail, status }: Props) {
  const { auth } = usePage<SharedData>().props
  const { data, setData, post, transform, errors, processing, recentlySuccessful } = useForm({
    name: auth.user.name ?? "",
    email: auth.user.email ?? "",
    profile_photo: null as File | null,
  })
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!data.profile_photo) {
      setPreviewUrl(null)
      return
    }

    const objectUrl = URL.createObjectURL(data.profile_photo)
    setPreviewUrl(objectUrl)

    return () => URL.revokeObjectURL(objectUrl)
  }, [data.profile_photo])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    transform((formData) => ({ ...formData, _method: "patch" }))
    post("/settings/profile", {
      forceFormData: true,
      preserveScroll: true,
    })
  }

  return (
    <>
      <Head title={title} />
      <h1 className="sr-only">{title}</h1>
      <Card>
        <Card.Header>
          <Card.Title>Profile Information</Card.Title>
          <Card.Description>
            Update your account details and the photo shown on your portfolio.
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <Form validationErrors={errors} onSubmit={submit} className="max-w-xl space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <img
                src={previewUrl ?? auth.user.profile_photo_url ?? auth.user.gravatar}
                alt={`${auth.user.name}'s profile`}
                className="size-20 rounded-full border object-cover"
              />
              <div className="min-w-0">
                <label htmlFor="profile_photo" className="mb-1 block font-medium text-sm">
                  Profile photo
                </label>
                <input
                  id="profile_photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => setData("profile_photo", event.target.files?.[0] ?? null)}
                  className="block w-full max-w-sm text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-2 file:font-medium file:text-secondary-fg hover:file:bg-muted"
                />
                <p className="mt-1 text-muted-fg text-xs">JPG, PNG, or WebP. Maximum size 5 MB.</p>
                {errors.profile_photo && (
                  <p className="mt-1 text-danger text-sm">{errors.profile_photo}</p>
                )}
              </div>
            </div>
            <TextField
              id="name"
              label="Name"
              type="text"
              value={data.name}
              onChange={(v) => setData("name", v)}
              isRequired
              errorMessage={errors.name}
              autoFocus
              autoComplete="name"
            />
            <TextField
              id="email"
              type="email"
              label="Email"
              value={data.email}
              onChange={(v) => setData("email", v)}
              isRequired
              errorMessage={errors.email}
              autoComplete="email"
            />

            {mustVerifyEmail && auth.user.email_verified_at === null && (
              <div>
                <p className="mt-2 text-sm">
                  Your email address is unverified.
                  <Link
                    href="/email/verification-notification"
                    intent="secondary"
                    routerOptions={{
                      method: "post",
                    }}
                  >
                    Click here to re-send the verification email.
                  </Link>
                </p>

                {status === "verification-link-sent" && (
                  <div className="mt-2 font-medium text-green-600 text-sm">
                    A new verification link has been sent to your email address.
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-4">
              <Button type="submit" isDisabled={processing}>
                {processing ? "Saving..." : "Save changes"}
              </Button>
              {recentlySuccessful && <p className="text-muted-fg text-sm">Saved.</p>}
            </div>
          </Form>
        </Card.Content>
      </Card>
    </>
  )
}

Profile.layout = (page: any) => (
  <DashboardLayout>
    <SettingsLayout children={page} />
  </DashboardLayout>
)
