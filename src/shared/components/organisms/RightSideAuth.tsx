import Input from "../atoms/Input";
import CheckBox from "../atoms/CheckBox";
import Link from "../atoms/Link";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import Title from "../atoms/Title";
import Text from "../atoms/Text";

export interface AuthField{
  type:string;
  name:string;
  label:string;
  placeholder:string;
  leftIcon?:React.ReactNode;
  rightIcon?:React.ReactNode;
}
interface RightSideProps{
  logoIcon:React.ReactNode;
  logoTitle:React.ReactNode;
  heading:string;
  subheading:string;
  fields:AuthField[];
  submitText:string;
  submitIcon:React.ReactNode;
  showRememberMe?:string;
  bottomText:string;
  bottomLinkText:string;
  bottomLinkhref:string;
}
export default function RightSideLogin({
  logoIcon,
  logoTitle,
  heading,
  subheading,
  fields,
  submitText,
  submitIcon,
  showRememberMe = false,
  bottomText,
  bottomLinkText,
  bottomLinkHref,
}: RightSideProps) {
  return (
    <div className="w-full flex flex-col gap-5 justify-center p-8 lg:p-12 bg-white rounded-r-xl">
      <div className="flex flex-col justify-center items-center gap-3">
        <Icon size="xl" variant="main">{logoIcon}</Icon>
        <Title size="md" variant="primary">{logoTitle}</Title>
      </div>
      <div className="flex flex-col">
        <Title size="lg" variant="primary">{heading}</Title>
        <Text size="md" variant="primary">{subheading}</Text>
      </div>

      <form className="flex flex-col gap-5 w-full max-w-md mx-auto">
        {fields.map((field, index) => (
          <Input 
            key={index}
            type={field.type}
            placeholder={field.placeholder}
            inputSize="md"
            variant="primary"
            label={field.label}
            leftIcon={field.leftIcon}
            rightIcon={field.rightIcon}
          />
        ))}
        {showRememberMe &&(
          <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <CheckBox />
            <label className="ds-text-alt font-medium text-sm">Remember me</label>
          </div>
          
          <Link href="/forgot-password" className="ds-text-main font-semibold text-md hover:underline">
            Forgot password?
          </Link>
        </div>
        )}
        <Button tag="button" variant="primary" size="md" fullWidth={true} className="flex items-center justify-center gap-2">
          {submitText}
          <Icon size="sm" variant="white">{submitIcon}</Icon>
        </Button>

      </form>
      <div className="flex justify-center items-center">
        <Text size="md" variant="primary">{bottomText}</Text>
        <Link href={bottomLinkHref} className="ds-text-main font-semibold text-md hover:underline">
            {bottomLinkText}
          </Link>
      </div>
    </div>
  );
}
