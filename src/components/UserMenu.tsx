import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, User, Crown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export function UserMenu() {
  const { user, userProfile, logout, isPremium, isOwner, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  if (loading) {
    return (
      <div className="w-8 h-8 rounded-full bg-muted animate-pulse"></div>
    );
  }

  if (!user) {
    return (
      <Button
        variant="outline"
        onClick={() => navigate("/auth")}
        aria-label="Sign in to your CodeStudio account"
        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full font-semibold"
      >
        Sign In
      </Button>
    );
  }

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: "Signed out",
        description: "You've been successfully signed out.",
      });
      navigate("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not sign out. Please try again.",
        variant: "destructive",
      });
    }
  };

  const initials = userProfile?.name
    ? userProfile.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : user.email?.slice(0, 2).toUpperCase() || "U";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="relative flex items-center gap-2 focus:outline-none group">
          <Avatar className="w-9 h-9 border-2 border-primary/50 group-hover:border-primary transition-colors">
            <AvatarImage src={userProfile?.avatar_url || user.user_metadata?.avatar_url || undefined} alt={userProfile?.name || "User"} />
            <AvatarFallback className="bg-primary/20 text-primary font-semibold text-sm">
              {initials}
            </AvatarFallback>
          </Avatar>
          {isPremium && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <Crown className="w-2.5 h-2.5 text-white" />
            </div>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-background border-border">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium text-foreground">{userProfile?.name || "User"}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            {isOwner ? (
              <span className="inline-flex items-center gap-1 text-xs text-yellow-500 font-semibold">
                👑 Owner Mode
              </span>
            ) : isPremium ? (
              <span className="inline-flex items-center gap-1 text-xs text-yellow-500 font-semibold">
                <Crown className="w-3 h-3" />
                Premium Member
              </span>
            ) : null}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/dashboard" className="flex items-center gap-2 cursor-pointer">
            <User className="w-4 h-4" />
            Dashboard
          </Link>
        </DropdownMenuItem>
        {!isPremium && (
          <DropdownMenuItem asChild>
            <Link 
              to="/premium-vault"
              className="flex items-center gap-2 cursor-pointer text-yellow-500"
            >
              <Crown className="w-4 h-4" />
              Upgrade to Premium
            </Link>
          </DropdownMenuItem>
        )}
        {isPremium && (
          <DropdownMenuItem asChild>
            <Link 
              to="/premium-vault"
              className="flex items-center gap-2 cursor-pointer text-yellow-500"
            >
              <Crown className="w-4 h-4" />
              Premium Content
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          onClick={handleLogout}
          className="flex items-center gap-2 cursor-pointer text-red-400 focus:text-red-400"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
