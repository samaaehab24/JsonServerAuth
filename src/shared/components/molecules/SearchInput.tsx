import Input from "../atoms/Input";
import Icon from "../atoms/Icon";
import Button from "../atoms/Button";
import {Search,Plus} from "@/assets/Icons/Icons";
export default function SearchInput() {
  return (
    <div className="flex items-center gap-4">
      <div>
        <Input 
            type="text"
            placeholder="Search by name or email..."
            inputSize="md"
            variant="primary"
            leftIcon={<Search className="w-6 h-6"/>}
          />
      </div>
      <Button variant="primary" size="sm">
        <Icon variant="white" size="md"><Plus className="w-6 h-6"/></Icon>
        Create User
      </Button>
    </div>
  )
}
