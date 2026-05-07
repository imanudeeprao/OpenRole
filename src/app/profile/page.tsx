import type { Metadata } from "next";
import { ProfileWorkspace } from "@/components/profile/profile-workspace";

export const metadata: Metadata = {
  title: "My workspace",
  description: "Manage your profile, saved jobs, and applications.",
};

export default function ProfilePage() {
  return <ProfileWorkspace />;
}
