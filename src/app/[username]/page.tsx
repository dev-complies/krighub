import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DEMO_CREATOR } from "@/lib/demo-data";
import { PublicPortfolio } from "@/components/portfolio/public-portfolio";

async function PortfolioContent({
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

export default function CreatorPublicPage(props: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ template?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F7F4] p-8 text-xs text-[#747474]">
          Loading portfolio...
        </div>
      }
    >
      <PortfolioContent {...props} />
    </Suspense>
  );
}
