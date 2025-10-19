import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Home, Sprout, TrendingUp, Package, Users, Settings, BarChart3, Calendar,MailIcon} from "lucide-react"


export default function DashboardPage() {
  const posts = [
    {
      id: 1,
     
      image: "/tomato-farm-field.jpg",
      
    },
    {
      id: 2,
      
      image: "/lettuce-greenhouse.jpg",
     
    },
    {
      id: 3,
      image: "/carrot-harvest.png",
     },
    {
      id: 4,
      image: "/pepper-plants.jpg",

    },
    {
      id: 5,
      image: "/farm-irrigation.png",
    },
    {
      id: 6,
      image: "/corn-field-sunset.jpg",
     },
  ]
  return (
      
      <div className="space-y-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Crops</h1>
          <p className="text-muted-foreground mt-1">See what's happening on farm link JA</p>
        </div>
  
  
        <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              {/* Post Header */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                                 
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
  
              {/* Post Image */}
              <div className="relative aspect-square">
                <img src={post.image || "/placeholder.svg"} alt="Farm post" className="w-full h-full object-cover" />
              </div>
             
            </Card>
          ))}
        </div>
      </div>
    )
 
}
