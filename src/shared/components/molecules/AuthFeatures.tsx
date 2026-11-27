import Icon from "../atoms/Icon"
import Title from "../atoms/Title"
import Text from "../atoms/Text"
interface AuthFeaturesProps{
  icon:React.ReactNode;
  title:string;
  text:string;
}
export default function AuthFeatures({icon, title, text}:AuthFeaturesProps) {
  return (
    <div className="flex items-center gap-4">
      <Icon variant="primary" size="lg" isRounded={true}
      className="shrink-0">{icon}</Icon>
      <div className="flex flex-col ">
        <Title variant="white" size="md" className="bold">{title}</Title>
        <Text size="sm" variant="secondary">{text}</Text>
      </div>
    </div>
  )
}
