"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { sendJson, signOut } from "@/features/auth/client";
import type { ClientUser } from "@/features/auth/client";
import { FormMessage, TextField, inputClass } from "@/components/forms/fields";
import { computeStreak, useProgress } from "@/features/progress/progress";

const ROLE_TEXT = {
  owner: "Owner: full access to everything.",
  admin: "Admin: can add and change content. Changes wait for the owner's approval.",
  student: "Student: can read lessons and track progress.",
};

type Notice = { kind: "error" | "success"; text: string } | null;

// UTC, so the server and the browser always print the same date
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function Section({ title, children, tone }: { title: string; children: React.ReactNode; tone?: "danger" }) {
  return (
    <section className={`glass space-y-4 rounded-lg p-5 ${tone === "danger" ? "border-danger/40" : ""}`}>
      <h2 className={`text-lg font-semibold ${tone === "danger" ? "text-danger" : ""}`}>{title}</h2>
      {children}
    </section>
  );
}

// A round picture made from the first letter, with a color that always stays the same for the same name
function Avatar({ name }: { name: string }) {
  const hue = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
  return (
    <span
      aria-hidden="true"
      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-3xl font-bold text-white shadow-lg"
      style={{ background: `linear-gradient(135deg, hsl(${hue} 75% 55%), hsl(${(hue + 50) % 360} 80% 45%))` }}
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-lg p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
    </div>
  );
}

function DetailsSection({ user }: { user: ClientUser }) {
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    setBusy(true);
    const result = await sendJson(
      "/api/profile",
      { name: data.get("name"), bio: data.get("bio"), location: data.get("location") },
      "PATCH",
    );
    if (result.ok) {
      window.location.reload();
      return;
    }
    setNotice({ kind: "error", text: result.data.error ?? "Could not save." });
    setBusy(false);
  }

  return (
    <Section title="Profile details">
      <form onSubmit={handleSubmit} className="space-y-3">
        <TextField id="profile-name" name="name" label="Name" defaultValue={user.name} minLength={2} maxLength={60} required />
        <TextField id="profile-location" name="location" label="Location" defaultValue={user.location} maxLength={60} placeholder="City, Country" />
        <div className="space-y-1.5">
          <label htmlFor="profile-bio" className="text-sm font-medium">
            About you
          </label>
          <textarea id="profile-bio" name="bio" rows={3} maxLength={200} defaultValue={user.bio} className={inputClass} placeholder="A short line about you, up to 200 characters." />
        </div>
        {notice && <FormMessage kind={notice.kind}>{notice.text}</FormMessage>}
        <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", size: "sm" })}>
          {busy ? "Saving…" : "Save changes"}
        </button>
      </form>
    </Section>
  );
}

function RoleSection({ user }: { user: ClientUser }) {
  const [notice, setNotice] = useState<Notice>(null);
  const [applied, setApplied] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleApply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    setBusy(true);
    const result = await sendJson("/api/profile/apply-admin", { message: data.get("message") });
    if (result.ok) {
      setApplied(true);
      setNotice(null);
    } else {
      setNotice({ kind: "error", text: result.data.error ?? "Could not send the application." });
    }
    setBusy(false);
  }

  const pending = applied || user.adminApplication?.status === "pending";

  return (
    <Section title="Your role">
      <p className="text-sm text-muted-foreground">{ROLE_TEXT[user.role]}</p>

      {user.role === "student" && (
        <div className="space-y-3">
          <h3 className="font-medium">Apply to become an admin</h3>

          {pending ? (
            <FormMessage kind="success">Your application was sent. You will see your new role here once the owner approves it.</FormMessage>
          ) : (
            <form onSubmit={handleApply} className="space-y-3">
              {user.adminApplication?.status === "rejected" && (
                <FormMessage kind="error">Your last application was not approved. You can apply again.</FormMessage>
              )}
              <div className="space-y-1.5">
                <label htmlFor="apply-message" className="text-sm font-medium">
                  Why would you like to help?
                </label>
                <textarea
                  id="apply-message"
                  name="message"
                  rows={4}
                  minLength={10}
                  maxLength={500}
                  required
                  className={inputClass}
                  placeholder="For example: I know Python well and would like to add lessons and fix mistakes."
                />
              </div>
              {notice && <FormMessage kind={notice.kind}>{notice.text}</FormMessage>}
              <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", size: "sm" })}>
                {busy ? "Sending…" : "Apply for admin"}
              </button>
            </form>
          )}
        </div>
      )}

      {(user.role === "admin" || user.role === "owner") && (
        <Link href="/admin" className={buttonClasses({ variant: "primary", size: "sm" })}>
          Open the {user.role === "owner" ? "owner" : "admin"} panel
        </Link>
      )}
    </Section>
  );
}

function PasswordSection() {
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("newPassword") !== data.get("confirm")) {
      setNotice({ kind: "error", text: "The two new passwords do not match." });
      return;
    }

    setBusy(true);
    const result = await sendJson("/api/profile/password", {
      currentPassword: data.get("currentPassword"),
      newPassword: data.get("newPassword"),
    });
    if (result.ok) {
      form.reset();
      setNotice({ kind: "success", text: "Your password was changed. Other devices were signed out." });
    } else {
      setNotice({ kind: "error", text: result.data.error ?? "Could not change the password." });
    }
    setBusy(false);
  }

  return (
    <Section title="Change password">
      <form onSubmit={handleSubmit} className="space-y-3">
        <TextField id="current-password" name="currentPassword" type="password" label="Current password" autoComplete="current-password" required />
        <TextField id="new-password" name="newPassword" type="password" label="New password" autoComplete="new-password" hint="At least 8 characters." minLength={8} required />
        <TextField id="confirm-password" name="confirm" type="password" label="Confirm new password" autoComplete="new-password" required />
        {notice && <FormMessage kind={notice.kind}>{notice.text}</FormMessage>}
        <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", size: "sm" })}>
          {busy ? "Saving…" : "Change password"}
        </button>
      </form>
    </Section>
  );
}

// The code goes to the new address, so only the person who owns it can switch to it
function EmailSection({ user }: { user: ClientUser }) {
  const [step, setStep] = useState<"form" | "code">("form");
  const [newEmail, setNewEmail] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  async function handleRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("newEmail") ?? "").trim().toLowerCase();

    setBusy(true);
    setNotice(null);
    const result = await sendJson("/api/profile/email", { newEmail: email, password: data.get("password") });
    if (result.ok) {
      setNewEmail(email);
      setStep("code");
    } else {
      setNotice({ kind: "error", text: result.data.error ?? "Could not start the change." });
    }
    setBusy(false);
  }

  async function handleConfirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    setBusy(true);
    setNotice(null);
    const result = await sendJson("/api/profile/email/confirm", { newEmail, code: data.get("code") });
    if (result.ok) {
      window.location.reload();
      return;
    }
    setNotice({ kind: "error", text: result.data.error ?? "The code could not be checked." });
    setBusy(false);
  }

  return (
    <Section title="Email address">
      <p className="text-sm text-muted-foreground">
        Current email: <strong className="text-foreground">{user.email}</strong>
      </p>

      {step === "form" ? (
        <form onSubmit={handleRequest} className="space-y-3">
          <TextField id="new-email" name="newEmail" type="email" label="New email" autoComplete="email" required />
          <TextField id="email-password" name="password" type="password" label="Your password" autoComplete="current-password" required />
          {notice && <FormMessage kind={notice.kind}>{notice.text}</FormMessage>}
          <button type="submit" disabled={busy} className={buttonClasses({ variant: "secondary", size: "sm" })}>
            {busy ? "Sending…" : "Send code to the new email"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleConfirm} className="space-y-3">
          <FormMessage kind="success">
            We sent a code to <strong>{newEmail}</strong>. Enter it to confirm the change.
          </FormMessage>
          <TextField id="email-code" name="code" label="Code" inputMode="numeric" maxLength={6} className="font-mono tracking-widest" required />
          {notice && <FormMessage kind={notice.kind}>{notice.text}</FormMessage>}
          <div className="flex gap-2">
            <button type="submit" disabled={busy} className={buttonClasses({ variant: "primary", size: "sm" })}>
              {busy ? "Checking…" : "Confirm new email"}
            </button>
            <button type="button" onClick={() => setStep("form")} className={buttonClasses({ variant: "ghost", size: "sm" })}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </Section>
  );
}

function SecuritySection() {
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  async function signOutOthers() {
    setBusy(true);
    const result = await sendJson("/api/profile/sessions");
    setNotice(
      result.ok
        ? { kind: "success", text: "Every other device was signed out. This one stays signed in." }
        : { kind: "error", text: result.data.error ?? "That did not work." },
    );
    setBusy(false);
  }

  return (
    <Section title="Devices and your data">
      <p className="text-sm text-muted-foreground">
        Signed in somewhere you no longer use? Sign out of all other devices. You can also download a copy of everything the site
        stores about you.
      </p>
      {notice && <FormMessage kind={notice.kind}>{notice.text}</FormMessage>}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={signOutOthers} disabled={busy} className={buttonClasses({ variant: "secondary", size: "sm" })}>
          Sign out of other devices
        </button>
        <a href="/api/profile/export" download className={buttonClasses({ variant: "secondary", size: "sm" })}>
          Download my data
        </a>
      </div>
    </Section>
  );
}

function DeleteSection({ user }: { user: ClientUser }) {
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  async function handleDelete(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    if (!window.confirm("This permanently deletes your account and your progress. Continue?")) return;

    setBusy(true);
    const result = await sendJson("/api/profile", { password: data.get("password"), confirm: data.get("confirm") }, "DELETE");
    if (result.ok) {
      window.location.assign("/");
      return;
    }
    setNotice({ kind: "error", text: result.data.error ?? "The account could not be deleted." });
    setBusy(false);
  }

  return (
    <Section title="Delete account" tone="danger">
      {user.role === "owner" ? (
        <p className="text-sm text-muted-foreground">
          The owner account cannot be deleted from here, because the site would be left without an owner.
        </p>
      ) : (
        <form onSubmit={handleDelete} className="space-y-3">
          <p className="text-sm text-muted-foreground">
            This removes your account and your saved progress for good. It cannot be undone.
          </p>
          <TextField id="delete-password" name="password" type="password" label="Your password" autoComplete="current-password" required />
          <TextField id="delete-confirm" name="confirm" label="Type DELETE to confirm" autoComplete="off" required />
          {notice && <FormMessage kind={notice.kind}>{notice.text}</FormMessage>}
          <button type="submit" disabled={busy} className={buttonClasses({ variant: "destructive", size: "sm" })}>
            {busy ? "Deleting…" : "Delete my account"}
          </button>
        </form>
      )}
    </Section>
  );
}

export default function ProfileView({ user }: { user: ClientUser }) {
  const { ready, completed } = useProgress();
  const done = Object.keys(completed).length;

  return (
    <PageContainer maxWidth="lg" className="space-y-5 py-10">
      <header className="glass flex flex-wrap items-center gap-5 rounded-lg p-6">
        <Avatar name={user.name} />
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">{user.name}</h1>
            <Badge variant={user.role === "student" ? "secondary" : "primary"}>{user.role}</Badge>
          </div>
          <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          {user.location && <p className="text-sm text-muted-foreground">{user.location}</p>}
          {user.bio && <p className="pt-1 text-sm">{user.bio}</p>}
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Lessons completed" value={ready ? String(done) : "–"} />
        <Stat label="Day streak" value={ready ? String(computeStreak(completed)) : "–"} />
        <Stat label="Member since" value={formatDate(user.createdAt)} />
      </div>

      <DetailsSection user={user} />
      <RoleSection user={user} />
      <PasswordSection />
      <EmailSection user={user} />
      <SecuritySection />
      <DeleteSection user={user} />

      <div>
        <button type="button" onClick={signOut} className={buttonClasses({ variant: "outline" })}>
          Sign out
        </button>
      </div>
    </PageContainer>
  );
}
