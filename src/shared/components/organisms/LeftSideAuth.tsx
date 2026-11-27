import Title from "../atoms/Title";
import Text from "../atoms/Text";
import AuthFeatures from "../molecules/AuthFeatures";
import Images from "../atoms/Images";

export interface FeatureItem{
  title:string;
  text:string;
  icon:React.ReactNode;
}
interface LeftSideProps{
  title:string;
  description:string;
  features:FeatureItem[];
  bgImage:any;
}

export default function LeftSideLogin({ title, description, features, bgImage }:LeftSideProps) {
  return (
    <div className="relative h-full flex flex-col justify-center p-10 overflow-hidden rounded-l-xl">
      
      <Images 
        src={bgImage}
        alt="background"
        fill={true}
        className="absolute inset-0 z-0 object-cover"
      />
      
      
      <div className="absolute inset-0 z-10 bg-indigo-950/60" />

      
      <div className="relative z-20 flex flex-col gap-6 max-w-lg text-white mb-8">
        <div className="absolute inset-0 flex flex-col gap-3 ">
          <div className="flex flex-col gap-2 justify-center ">
          <Title variant="white" size="lg" className="font-bold text-center">
            {title}
          </Title>
          <Text variant="secondary" size="md" className="text-center max-w-[280px] mx-auto">
            {description}
          </Text>
        </div>

        <div className="flex flex-col gap-4 mt-4 mx-auto">
          {features.map((feature,index)=>(
            <AuthFeatures 
              key={index}
              title={feature.title} 
              text={feature.text} 
              icon={feature.icon} 
            />
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}