import Icon from "../atoms/Icon";
import Title from "../atoms/Title";
import { Layers} from "@/assets/Icons/Icons";
export default function DashboardLogo() {
  return (
    <div>
      <div className="flex justify-center items-center gap-3">
              <Icon size="xl" variant="main"><Layers className="w-10 h-10"/></Icon>
              <Title size="md" variant="primary">Json Server Auth</Title>
            </div>
    </div>
  )
}
