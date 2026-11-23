import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCertificationBySlug } from "@/data";
import { toOutline } from "@/lib/outline";
import CertificationView from "@/components/certification/CertificationView";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const cert = getCertificationBySlug(slug);
  if (!cert) return { title: "Certification not found" };
  return { title: cert.title, description: cert.shortDescription };
}

export default async function CertificationPage({ params }: { params: Params }) {
  const { slug } = await params;
  const cert = getCertificationBySlug(slug);
  if (!cert) notFound();

  return <CertificationView cert={toOutline(cert)} />;
}
