import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getOutline } from "@/lib/content";
import CertificateView from "@/components/certification/CertificateView";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const cert = await getOutline(slug);
  return { title: cert ? `Certificate: ${cert.title}` : "Certificate" };
}

export default async function CertificatePage({ params }: { params: Params }) {
  const { slug } = await params;
  const cert = await getOutline(slug);
  if (!cert || cert.modules.length === 0) notFound();

  return <CertificateView cert={cert} />;
}
