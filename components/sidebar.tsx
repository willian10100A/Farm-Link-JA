"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Home, Sprout, TrendingUp, Package, Users, Settings, BarChart3, Calendar,MailIcon} from "lucide-react"



const navItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: Home,
  },
  // {
  //   title: "Messages",
  //   href: "/messages",
  //   icon: MailIcon,
  // },
  {
    title: "Crops",
    href: "/Crops",
    icon: Sprout,
  },
  {
    title: "Analytics",
    href: "/Analytics",
    icon: TrendingUp,
  },
  {
    title: "Inventory",
    href: "/Inventory",
    icon: Package,
  },
  {
    title: "Reports",
    href: "/Reports",
    icon: BarChart3,
  },
  {
    title: "Schedule",
    href: "/Schedule",
    icon: Calendar,
  },
  // {
  //   title: "Team",
  //   href: "/team",
  //   icon: Users,
  // },
  {
    title: "Settings",
    href: "/Settings",
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
  
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border">
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-16 items-center border-b border-sidebar-border px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Sprout className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-sidebar-foreground">farm link JA</span>
          </Link>
        </div>



        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
                {item.title}
              </Link>
            )
          })}


       <div className="p-4 border-t border-border">
          <div className="flex flex-col gap-2">
            <Button variant="outline" size="sm" asChild className="w-full">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild className="w-full">
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
          </div>
     </nav>

        
        {/* Footer */}
    


      </div>
    </aside>
  
  )
}
