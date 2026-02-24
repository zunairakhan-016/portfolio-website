"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Briefcase,
    User,
    Mail,
    LogOut,
    ExternalLink
} from "lucide-react";
import toast from "react-hot-toast";

const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin" },
    { name: "Projects", icon: Briefcase, path: "/admin/projects" },
    { name: "Profile", icon: User, path: "/admin/profile" },
    { name: "Messages", icon: Mail, path: "/admin/messages" },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST" });
            toast.success("Logged out");
            router.push("/login");
        } catch (error) {
            toast.error("Logout failed");
        }
    };

    return (
        <aside className="w-64 glass border-r border-border h-screen fixed left-0 top-0 z-30 flex flex-col hidden md:flex">
            <div className="p-6">
                <Link href="/admin" className="text-xl font-bold text-gradient uppercase tracking-widest">
                    ADMIN PANEL
                </Link>
            </div>

            <nav className="flex-grow p-4 space-y-2">
                {menuItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                                ? "bg-primary text-white shadow-lg shadow-primary/20"
                                : "text-foreground/60 hover:bg-secondary hover:text-foreground"
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-semibold text-sm">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border space-y-2">
                <Link
                    href="/"
                    target="_blank"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground/60 hover:text-primary transition-colors"
                >
                    <ExternalLink size={20} />
                    <span className="font-semibold text-sm">View Site</span>
                </Link>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                >
                    <LogOut size={20} />
                    <span className="font-semibold text-sm">Logout</span>
                </button>
            </div>
        </aside>
    );
}
