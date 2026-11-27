import Button from "../atoms/Button";

export default function Navigation() {
  return (
    <div className="flex items-center gap-1">
          <Button variant="primary" size="lg">&lt;</Button>
          <Button className="px-3 py-1 rounded bg-indigo-600 text-white font-semibold">1</Button>
          <Button className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50">2</Button>
          <Button className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50">3</Button>
          <Button className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50">4</Button>
          <Button className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50">5</Button>
          <Button className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50">&gt;</Button>
    </div>
  )
}
