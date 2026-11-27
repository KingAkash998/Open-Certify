import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getOutline } from "@/lib/content";
import CertificationView from "@/components/certification/CertificationView";

export const revalidate = 60;

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const cert = await getOutline(slug);
  if (!cert) return { title: "Certification not found" };
  return { title: cert.title, description: cert.shortDescription };
}

export default async function CertificationPage({ params }: { params: Params }) {
  const { slug } = await params;
  const cert = await getOutline(slug);
  if (!cert) notFound();

  return <CertificationView cert={cert} />;
}
