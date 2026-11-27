import { notFound } from "next/navigation";
import { DEMO_CREATOR } from "@/lib/demo-data";
import { PublicPortfolio } from "@/components/portfolio/public-portfolio";

export default async function CreatorPublicPage({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ template?: string }>;
}) {
  const { username } = await params;
  const { template } = await searchParams;
  const cleanUsername = decodeURIComponent(username).replace(/^@/, "");

  if (!cleanUsername) {
    notFound();
  }

  const creator = {
    ...DEMO_CREATOR,
    username: cleanUsername,
  };

  return <PublicPortfolio creator={creator} templateOverride={template} />;
}
