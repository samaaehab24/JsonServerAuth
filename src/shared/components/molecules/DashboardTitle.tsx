import Title from "../atoms/Title";
import Text from "../atoms/Text";
export default function DashboardTitle() {
  return (
    <div>
      <Title variant="primary" size="lg">Users Management</Title>
      <Text variant="navey" size="md">Manage all users in the system. You can create, view, update, and delete users.</Text>
    </div>
  )
}
