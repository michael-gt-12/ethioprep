import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
  ShieldCheck,
  ListFilter,
  PlusCircle,
  LayoutDashboard,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;

  if (!session || (role !== "admin" && role !== "teacher")) {
    redirect("/dashboard?error=unauthorized");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Admin Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-emerald-600 p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-display text-white">
                Teacher & Admin Portal
              </h1>
              <Badge variant="warning" className="text-[10px] uppercase">
                {role}
              </Badge>
            </div>
            <p className="text-xs text-slate-400">
              Manage national examination items, diagrams, and question banks
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Overview</span>
            </Button>
          </Link>
          <Link href="/admin/questions">
            <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
              <ListFilter className="w-3.5 h-3.5" />
              <span>All Questions</span>
            </Button>
          </Link>
          <Link href="/admin/questions/new">
            <Button variant="primary" size="sm" className="gap-1.5 text-xs">
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Add Question</span>
            </Button>
          </Link>
        </div>
      </div>

      <div>{children}</div>
    </div>
  );
}
