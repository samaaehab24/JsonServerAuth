import { UsersRound, Check, X, Crown } from "@/assets/Icons/Icons";
import Card from "../molecules/Card";

export default function Cards() {
  const cardFeatures = [
    
    { title: "24", text: "Total Users", icon: <UsersRound className="w-6 h-6" />, variant: "blue", trend: "+12%" },
    { title: "3", text: "Admins", icon: <Crown className="w-6 h-6" />, variant: "purple" },
    { title: "21", text: "Active Users", icon: <Check className="w-6 h-6" />, variant: "secondary" },
    { title: "3", text: "Inactive Users", icon: <X className="w-6 h-6" />, variant: "danger" },
  ];

  return (
   
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {cardFeatures.map((card, index) => (
        <Card 
          key={index}
          title={card.title}
          text={card.text}
          icon={card.icon}
          variant={card.variant as any} 
          trend={card.trend}         
        />
      ))}
    </div>
  );
}