import AppLayout from "@/layouts/app-layout"

import { CardHeader } from "@/components/ui/card"
import { Container } from "@/components/ui/container"
import { Head } from "@inertiajs/react"
import SkillSet from "./skill-set"

interface HomeProps {
  profilePhotoUrl: string
}

export default function Home({ profilePhotoUrl }: HomeProps) {
  return (
    <>
      <Head title="Hi, I'm Ilman S" />
      <Container className="py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
          <CardHeader className="text-left lg:w-1/2">
            <h2 className="font-bold text-2xl">
              Hi, I'm Ilman S <span className="animate-pulse text-teal-400">_</span>{" "}
            </h2>
            <p className="text-muted-fg">5+ years of experience</p>
            <p className="text-muted-fg">
              Hai, salam kenal. Saya Ilman, orang yang suka ngulik apa saja. Mulai dari teknologi,
              ide-ide baru, sampai hal-hal kecil yang sering bikin penasaran. Kadang berhasil jadi
              karya, kadang cuma jadi catatan, yang terpenting, selalu ada hal baru untuk
              dipelajari.
            </p>
          </CardHeader>

          <div className="h-32 w-32 overflow-hidden rounded-full border md:h-48 md:w-48">
            <img
              src={profilePhotoUrl}
              loading="lazy"
              alt="Ilman S"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
      <SkillSet />
    </>
  )
}

Home.layout = (page: any) => <AppLayout children={page} />
