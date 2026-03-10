import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Home() {
  const t = useTranslations("Header");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>aaaaaaaaaaaaaaaaa {t("title")}</h1>
      <div>
        <i className="icon-Database text-7xl"></i>
        <i className="icon-LineSegments text-7xl"></i>
      </div>
      <Image
        className="dark:invert"
        src="/next.svg"
        alt="Next.js logo"
        width={100}
        height={20}
        priority
      />
    </div>
  );
}
