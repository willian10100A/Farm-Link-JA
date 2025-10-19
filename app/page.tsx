import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Home, Sprout, TrendingUp, Package, Users, Settings, BarChart3, Calendar,MailIcon} from "lucide-react"


export default function DashboardPage() {
  const posts = [
    {
      id: 1,
      user: { name: "Marcus Brown", avatar: "/diverse-farmers-harvest.png", initials: "MB" },
      image: "/tomato-farm-field.jpg",
      caption: "Beautiful harvest today! Our tomatoes are looking amazing this season 🍅",
      likes: 124,
      comments: 18,
      timeAgo: "2 hours ago",
    },
    {
      id: 2,
      user: { name: "Sarah Johnson", avatar: "/female-farmer.png", initials: "SJ" },
      image: "/lettuce-greenhouse.jpg",
      caption: "Fresh lettuce from the greenhouse. Ready for market tomorrow morning!",
      likes: 89,
      comments: 12,
      timeAgo: "5 hours ago",
    },
    {
      id: 3,
      user: { name: "David Chen", avatar: "/asian-farmer.png", initials: "DC" },
      image: "/carrot-harvest.png",
      caption: "Carrot planting complete! Can't wait to see these grow 🥕",
      likes: 156,
      comments: 24,
      timeAgo: "1 day ago",
    },
    {
      id: 4,
      user: { name: "Emily Rodriguez", avatar: "/latina-farmer.png", initials: "ER" },
      image: "/pepper-plants.jpg",
      caption: "Our pepper plants are thriving! The organic fertilizer is working wonders 🌶️",
      likes: 203,
      comments: 31,
      timeAgo: "2 days ago",
    },
    {
      id: 5,
      user: { name: "James Wilson", avatar: "/young-farmer.jpg", initials: "JW" },
      image: "/farm-irrigation.png",
      caption: "New irrigation system installed! This will make watering so much easier.",
      likes: 178,
      comments: 27,
      timeAgo: "3 days ago",
    },
    {
      id: 6,
      user: { name: "Lisa Anderson", avatar: "/woman-farmer.jpg", initials: "LA" },
      image: "/corn-field-sunset.jpg",
      caption: "Golden hour at the corn field. Nature is beautiful 🌽✨",
      likes: 245,
      comments: 42,
      timeAgo: "4 days ago",
    },
  ]

  return (
    
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Marketplace</h1>
        <p className="text-muted-foreground mt-1">See what's happening on farm link JA</p>
      </div>


      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.id} className="overflow-hidden">
            {/* Post Header */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={post.user.avatar || "/placeholder.svg"} alt={post.user.name} />
                  <AvatarFallback>{post.user.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-foreground">{post.user.name}</p>
                  <p className="text-xs text-muted-foreground">{post.timeAgo}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>

            {/* Post Image */}
            <div className="relative aspect-square">
              <img src={post.image || "/placeholder.svg"} alt="Farm post" className="w-full h-full object-cover" />
            </div>

            {/* Post Actions */}
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="h-8 gap-2 px-2">
                  <Heart className="h-5 w-5" />
                  <span className="text-sm">{post.likes}</span>
                </Button>
                <Button variant="ghost" size="sm" className="h-8 gap-2 px-2">
                  <MessageCircle className="h-5 w-5" />
                  <span className="text-sm">{post.comments}</span>
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-2 ml-auto">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>

              {/* Post Caption */}
              <p className="text-sm text-foreground leading-relaxed">
                <span className="font-semibold">{post.user.name.split(" ")[0]}</span> {post.caption}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

