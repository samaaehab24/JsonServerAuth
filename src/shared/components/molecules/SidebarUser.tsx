import Icon from "../atoms/Icon";
import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { ChevronDown } from "@/assets/Icons/Icons"; 

interface SidebarUserProps {
  name: string;
  email: string;
  avatarIcon: React.ReactNode; 
}

export default function SidebarUser({ name, email, avatarIcon }: SidebarUserProps) {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl  ds-bg shadow-sm cursor-pointer hover:border-gray-200 transition-all">

      <div className="flex items-center gap-3">
        <Icon variant="primary" size="lg" isRounded={true}>
          {avatarIcon}
        </Icon>
        <div className="flex flex-col">
          <Title variant="primary" size="sm" >
            {name}
          </Title>
          <Text variant="primary" size="sm" >
            {email}
          </Text>
        </div>
      </div>

      <div>
        <Icon variant="default" size="lg" isRounded={true}>
          <ChevronDown className="w-5 h-5" />
        </Icon>
        
      </div>

    </div>
  );
}
